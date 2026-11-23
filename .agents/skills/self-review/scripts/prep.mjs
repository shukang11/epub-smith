#!/usr/bin/env node
// 自审开场。不读提交说明、trailer、tag。
// 锚点定不下来，或锚点不在 HEAD 历史上时，只输出「无法计算」并以非零状态退出，不能报成没有新提交。
// 本轮修复的 patch-id 全部对不上时写「无法计算」，不写被打回条数：squash 会让逐条 patch-id 都对不上。
// 接入提交用 git log --reverse -S，取最早一次。只改 seed 记号里的 rev 不会改变出现次数，锚点不跟着挪。
// git log -1 --reverse 在 git 2.54 上会空输出，所以不用 -1，取 --reverse 的第一行。
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { parseArgs } from 'node:util';

const LEDGER = '.agents/review-ledger.md';
const USAGE = `用法：node prep.mjs [选项]

  --anchor <rev>        覆盖锚点。默认有账本时取最后一次改动「轮次:」行的提交；没有账本时取根 AGENTS.md 引入 <!-- seed:begin 的提交
  --max-files <n>       每批文件数上限，默认 40
  --worktree            建或续接审查 worktree（分支 review/<日期>）。锚点以来没有新提交时不建
  --date <yyyy-mm-dd>   审查日期，默认本地今天
  --setup <cmd>         建好 worktree 后在其中执行的装依赖命令`;

const { values: opt } = parseArgs({
  options: {
    anchor: { type: 'string' },
    'max-files': { type: 'string', default: '40' },
    worktree: { type: 'boolean', default: false },
    date: { type: 'string' },
    setup: { type: 'string' },
    help: { type: 'boolean', short: 'h' },
  },
});

if (opt.help) {
  console.log(USAGE);
  process.exit(0);
}

function git(args, cwd) {
  const r = spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 64 << 20 });
  if (r.error) throw r.error;
  if (r.status !== 0) {
    const detail = `${r.stderr ?? ''}${r.stdout ?? ''}`.trim();
    throw new Error(detail || `git ${args[0]} 退出 ${r.status}`);
  }
  return r.stdout ?? '';
}

function fatal(message) {
  const line = `无法计算：${message}`;
  console.log(line);
  console.error(line);
  process.exit(1);
}

let repo;
try {
  repo = git(['rev-parse', '--show-toplevel'], process.cwd()).trim();
} catch {
  fatal('当前目录不是 git 仓库。');
}

const maxFiles = Number(opt['max-files']);
if (!Number.isInteger(maxFiles) || maxFiles < 1) fatal('--max-files 需要正整数。');

const date = opt.date ?? today();
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fatal('--date 要用 yyyy-mm-dd。');

let head;
try {
  head = git(['rev-parse', 'HEAD'], repo).trim();
} catch {
  fatal('仓库还没有提交。');
}

const anchor = resolveAnchor();
if (!(spawnSync('git', ['merge-base', '--is-ancestor', anchor.sha, head], { cwd: repo }).status === 0)) {
  fatal(`锚点 ${anchor.sha} 不在 HEAD 的历史上。`);
}

const commits = git(['log', '--no-merges', '--reverse', '--format=%H', `${anchor.sha}..${head}`], repo)
  .split('\n')
  .filter(Boolean);

const out = [
  `## 范围 ${anchor.sha}..${head}（${commits.length} 个提交）`,
  '',
  anchor.source,
  '',
  '### 批次',
  '',
];

if (commits.length === 0) out.push('锚点以来无新提交。');
else {
  const batches = buildBatches(commits);
  out.push('| 批 | 提交 | 文件数 | 路径 |', '|---|---|---|---|');
  batches.forEach((b, i) => out.push(`| ${i + 1} | ${b.sha} | ${b.files.length} | ${b.paths} |`));
  const split = batches.filter((b) => b.paths !== '全部');
  if (split.length) {
    out.push('', '拆开的批次文件清单：');
    for (const b of split) out.push(`- ${b.sha} ${b.paths}：${b.files.join(' ')}`);
  }
}

const ledgerText = showHead(LEDGER);
out.push('', ledgerText === null ? '### 账本' : `### 账本（轮次 ${parseRound(ledgerText) ?? '读不出'}）`, '');
const ledger = ledgerText === null ? null : parseLedger(ledgerText);
if (!ledger) out.push('无账本（首轮）。');
else {
  if (ledger.warning) out.push(ledger.warning);
  if (ledger.categories.length === 0) out.push('- 无活跃类别');
  for (const row of ledger.categories) {
    const guard = row.guard ? `防护 ${row.guard}` : '防护无';
    const rounds = row.count ? `${row.count} 轮` : '轮次数空';
    out.push(`- ${row.name}：${rounds}，最近 ${row.last || '无'}，${guard}`);
  }
  if (ledger.thisRound) out.push('', ledger.thisRound);
}

out.push('', '### 防护指针失效', '');
const broken = (ledger?.categories ?? []).filter((row) => row.guard && !existsAtHead(row.guard));
out.push(broken.length ? broken.map((row) => `- ${row.name}：${row.guard}`).join('\n') : '无');

out.push('', '### 账本表格被开发提交改动', '');
const tableEdits = commitsTouchingLedgerTable(anchor.sha, head);
out.push(
  tableEdits.length
    ? `${tableEdits.map((sha) => `- ${sha}`).join('\n')}\n\n这些提交改了表格行，没有改到轮次行，所以锚点没跟着走。`
    : '无',
);

out.push('', '### 人的裁决', '');
if (!ledger || ledger.decisions.length === 0) out.push('无');
else {
  for (const row of ledger.decisions) {
    out.push(`- ${row.category}：${row.decision}，${row.count || '轮次数空'}，已落到 ${row.landed || '无'}`);
  }
}

out.push('', '### 人工改动', '');
out.push(humanEdits(ledger));

if (opt.worktree && commits.length === 0) {
  out.push('', '### worktree', '', '未建 worktree：锚点以来无新提交。');
}

if (opt.worktree && commits.length > 0) {
  const branch = `review/${date}`;
  const wt = join(dirname(repo), `${basename(repo)}.review-${date}`);
  const branchExists = spawnSync('git', ['show-ref', '--verify', '--quiet', `refs/heads/${branch}`], { cwd: repo }).status === 0;
  let state;
  if (existsSync(wt)) state = '已存在，续接';
  else if (branchExists) {
    git(['worktree', 'add', wt, branch], repo);
    state = '分支已存在，续接';
  } else {
    git(['worktree', 'add', '-b', branch, wt, 'HEAD'], repo);
    state = '新建';
  }
  const listPath = join(wt, '.review.local', 'list.md');
  out.push('', '### worktree', '', `- 路径：${wt}（${state}）`, `- 分支：${branch}`, `- 清单：${listPath}`);
  if (opt.setup) {
    const r = spawnSync(opt.setup, { cwd: wt, shell: true, encoding: 'utf8', maxBuffer: 64 << 20 });
    if (r.status !== 0) {
      console.log(out.join('\n'));
      console.error(`装依赖失败（exit ${r.status}）：${opt.setup}`);
      const detail = `${r.stderr ?? ''}${r.stdout ?? ''}`.trim();
      if (detail) console.error(detail);
      process.exit(1);
    }
  }
  const done = existsSync(listPath)
    ? [...readFileSync(listPath, 'utf8').matchAll(/^批 (\d+) 完成/gm)].map((m) => m[1])
    : [];
  out.push(`- 已完成批次：${done.length ? done.join(', ') : '无'}`);
  mkdirSync(dirname(listPath), { recursive: true });
}

console.log(out.join('\n'));

function resolveAnchor() {
  if (opt.anchor) {
    const sha = resolveRev(opt.anchor);
    if (!sha) fatal(`解析不了锚点 ${opt.anchor}。`);
    return { sha, source: '锚点来源：--anchor' };
  }
  if (showHead(LEDGER) !== null) {
    const sha = git(['log', '-1', '-G', '^轮次:', '--format=%H', '--', LEDGER], repo).trim();
    if (!sha) fatal('账本在 HEAD 上，但历史里没有改动过「轮次:」行的提交。请用 --anchor <rev> 指定锚点后重跑。');
    return { sha, source: '锚点来源：账本（最后一次改动轮次行）' };
  }
  const introduced = git(['log', '--reverse', '-S', '<!-- seed:begin', '--format=%H', '--', 'AGENTS.md'], repo)
    .split('\n')
    .find(Boolean);
  if (!introduced) {
    fatal('没有账本，也找不到在根 AGENTS.md 引入 <!-- seed:begin 的提交。请用 --anchor <rev> 指定锚点后重跑。');
  }
  return { sha: introduced, source: '锚点来源：接入提交（AGENTS.md 引入 <!-- seed:begin）' };
}

function resolveRev(rev) {
  const r = spawnSync('git', ['rev-parse', '--verify', '--quiet', `${rev}^{commit}`], {
    cwd: repo,
    encoding: 'utf8',
  });
  if (r.status !== 0) return null;
  return r.stdout.trim();
}

function showHead(path) {
  const r = spawnSync('git', ['show', `HEAD:${path}`], { cwd: repo, encoding: 'utf8', maxBuffer: 64 << 20 });
  if (r.status !== 0) return null;
  return r.stdout ?? '';
}

function existsAtHead(path) {
  const rel = path.replace(/^\.\//, '').trim();
  if (!rel || rel.startsWith('/') || rel.split('/').includes('..')) return false;
  return spawnSync('git', ['cat-file', '-e', `HEAD:${rel}`], { cwd: repo }).status === 0;
}

function buildBatches(shas) {
  const batches = [];
  for (const sha of shas) {
    const files = git(['diff-tree', '--no-commit-id', '--name-only', '-r', sha], repo).split('\n').filter(Boolean);
    if (files.length <= maxFiles) {
      batches.push({ sha, files, paths: '全部' });
      continue;
    }
    const groups = new Map();
    for (const file of files) {
      const group = groupOf(file);
      groups.set(group, [...(groups.get(group) ?? []), file]);
    }
    for (const [group, list] of groups) {
      for (let i = 0; i < list.length; i += maxFiles) {
        const part = list.slice(i, i + maxFiles);
        const suffix = list.length > maxFiles ? ` 第 ${i / maxFiles + 1} 段` : '';
        batches.push({ sha, files: part, paths: `${group}${suffix}` });
      }
    }
  }
  return batches;
}

function groupOf(file) {
  const slash = file.indexOf('/');
  if (slash === -1) return '(根目录)';
  return file.slice(0, slash + 1);
}

function parseRound(text) {
  return text.match(/^轮次:\s*(\d+)\s*$/m)?.[1] ?? null;
}

function parseLedger(raw) {
  const text = raw.replaceAll('\r\n', '\n');
  const lines = text.split('\n');
  const tables = [];
  for (let i = 0; i < lines.length; i += 1) {
    const header = splitRow(lines[i]);
    const sep = splitRow(lines[i + 1] ?? '');
    if (!header || !sep || !isSeparator(sep)) continue;
    const rows = [];
    i += 2;
    while (i < lines.length) {
      const row = splitRow(lines[i]);
      if (!row || isSeparator(row)) break;
      rows.push(row);
      i += 1;
    }
    i -= 1;
    tables.push({ header, rows });
  }
  const categories = [];
  const decisions = [];
  let sawFinding = false;
  let sawDecision = false;
  let legacyCount = false;
  for (const table of tables) {
    if (table.header.some((value) => value === '次数') && !table.header.some((value) => value === '轮次数')) {
      legacyCount = true;
    }
    if (table.header.some((value) => value === '类别') && table.header.some((value) => value.includes('防护'))) {
      sawFinding = true;
      for (const row of table.rows) {
        categories.push({
          name: cell(table.header, row, (value) => value === '类别'),
          count: roundCount(table.header, row),
          last: cell(table.header, row, (value) => value.startsWith('最近一次')),
          guard: guardPath(cell(table.header, row, (value) => value.includes('防护'))),
        });
      }
    } else if (table.header.some((value) => value === '问题类别')) {
      sawDecision = true;
      for (const row of table.rows) {
        decisions.push({
          category: cell(table.header, row, (value) => value === '问题类别'),
          decision: cell(table.header, row, (value) => value === '裁决'),
          count: roundCount(table.header, row),
          landed: guardPath(cell(table.header, row, (value) => value.startsWith('已落到'))),
        });
      }
    }
  }
  categories.sort((a, b) => (parseInt(b.count, 10) || 0) - (parseInt(a.count, 10) || 0) || a.name.localeCompare(b.name, 'zh'));
  const fixLine = [...lines].reverse().find((line) => line.startsWith('本轮修复:'));
  const thisRound = lines.find((line) => line.startsWith('本轮:') && !line.startsWith('本轮修复:')) ?? null;
  const hasPipe = lines.some((line) => line.trim().startsWith('|'));
  const warnings = [];
  if (hasPipe && !sawFinding && !sawDecision) warnings.push('账本里有表格，但表头不是约定的两张表。');
  if (legacyCount) warnings.push('账本表头仍是「次数」，这一列不是轮次数。');
  const warning = warnings.length ? warnings.join(' ') : null;
  return {
    categories: categories.filter((row) => row.name),
    decisions: decisions.filter((row) => row.category),
    fixTokens: fixLine === undefined ? null : tokenizeFix(fixLine),
    thisRound,
    warning,
  };
}

function roundCount(header, row) {
  if (!header.some((value) => value === '轮次数')) return '';
  return cell(header, row, (value) => value === '轮次数');
}

function cell(header, row, pred) {
  const index = header.findIndex(pred);
  if (index < 0) return '';
  return row[index] ?? '';
}

function splitRow(line) {
  const trimmed = line.trim();
  if (!trimmed.startsWith('|')) return null;
  return trimmed.split('|').slice(1, -1).map((value) => value.trim());
}

function isSeparator(cells) {
  return cells.length > 0 && cells.every((value) => /^:?-+:?$/.test(value));
}

function guardPath(value) {
  const text = value.replaceAll('`', '').trim();
  if (!text || text === '无' || text === '-' || text === '—') return '';
  return text;
}

function tokenizeFix(line) {
  const rest = line.slice('本轮修复:'.length).trim();
  if (!rest) return [];
  return rest.split(/[\s,，]+/).map((token) => token.replaceAll('`', '')).filter(Boolean);
}

function commitsTouchingLedgerTable(anchorSha, headSha) {
  const shas = git(['log', '--format=%H', `${anchorSha}..${headSha}`, '--', LEDGER], repo).split('\n').filter(Boolean);
  return shas.filter((sha) => {
    const parent = spawnSync('git', ['rev-parse', '--verify', '--quiet', `${sha}^`], { cwd: repo, encoding: 'utf8' });
    if (parent.status !== 0) return false;
    const diff = git(['diff', '-U0', parent.stdout.trim(), sha, '--', LEDGER], repo);
    return diff.split('\n').some((line) => /^[+-]\|/.test(line) && !/^[+-]\|[\s|:-]+\|$/.test(line));
  });
}

function humanEdits(ledger) {
  const tokens = ledger?.fixTokens;
  if (!tokens || tokens.length === 0) return '无上一轮修复记录。';
  const history = historyPatchIds();
  const missing = tokens.filter((token) => {
    const id = token.toLowerCase();
    return !/^[0-9a-f]{40}$/.test(id) || !history.has(id);
  }).length;
  if (missing === tokens.length) return `无法计算：本轮修复 ${tokens.length} 条的 patch-id 全部不在历史里。`;
  return `被打回 ${missing} 条（本轮修复 ${tokens.length} 条）。`;
}

// 与技能里写入账本的命令同一条。历史里每一笔非合并提交都算，不限于本区间。
function historyPatchIds() {
  const shas = git(['rev-list', '--no-merges', 'HEAD'], repo).split('\n').filter(Boolean);
  const ids = new Set();
  for (const sha of shas) {
    const diff = git(['diff-tree', '--patch', '--no-commit-id', '--find-renames', '--root', '-r', sha], repo);
    if (!diff.trim()) continue;
    const r = spawnSync('git', ['patch-id', '--stable'], { input: diff, encoding: 'utf8', maxBuffer: 64 << 20 });
    if (r.status !== 0) continue;
    const id = (r.stdout ?? '').trim().split(/\s+/)[0];
    if (id) ids.add(id.toLowerCase());
  }
  return ids;
}

function today() {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
