#!/usr/bin/env node
// 提交前敏感信息扫描：默认只扫描暂存区（staged）的改动。
// 用法：
//   node scripts/check-secrets.mjs          扫描 git add 之后、尚未 commit 的内容
//   node scripts/check-secrets.mjs --all    扫描全部被 git 跟踪的文件（用于一次性审计）

import { execFileSync } from 'node:child_process';

const EXCLUDED_FILES = new Set(['scripts/check-secrets.mjs']);
const MAX_FILE_BYTES = 2 * 1024 * 1024;
const ALLOW_MARKER = /allowlist[-_ ]?secret|pragma:\s*allowlist secret/i;

const RULES = [
  {
    id: 'private-key',
    label: 'Private key block',
    source: String.raw`-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----`,
  },
  {
    id: 'anthropic-api-key',
    label: 'Anthropic API Key',
    source: String.raw`\bsk-ant-[A-Za-z0-9_-]{20,}\b`,
  },
  {
    id: 'openai-api-key',
    label: 'OpenAI API Key',
    source: String.raw`\bsk-(?!ant-|xxx|x{3,}|\.\.\.)[A-Za-z0-9_-]{20,}\b`,
  },
  {
    id: 'github-token',
    label: 'GitHub token',
    source: String.raw`\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{30,})\b`,
  },
  {
    id: 'aws-access-key',
    label: 'AWS access key',
    source: String.raw`\b(?:AKIA|ASIA)[0-9A-Z]{16}\b`,
  },
  {
    id: 'google-api-key',
    label: 'Google API Key',
    source: String.raw`\bAIza[0-9A-Za-z_-]{35}\b`,
  },
  {
    id: 'slack-token',
    label: 'Slack token',
    source: String.raw`\bxox[baprs]-[A-Za-z0-9-]{10,}\b`,
  },
  {
    id: 'stripe-live-key',
    label: 'Stripe live key',
    source: String.raw`\b(?:sk|rk)_live_[A-Za-z0-9]{16,}\b`,
  },
  {
    id: 'secret-assignment',
    label: 'Hard-coded secret assignment',
    source: String.raw`\b(KEY_VAULTS_SECRET|AUTH_SECRET|DEEPSEEK_API_KEY|OPENAI_API_KEY|ANTHROPIC_API_KEY|S3_SECRET_ACCESS_KEY|S3_ACCESS_KEY_ID|POSTGRES_PASSWORD|REDIS_PASSWORD|QSTASH_TOKEN|CLERK_SECRET_KEY|NEXTAUTH_SECRET|DATABASE_URL)\s*[:=]\s*(?:"|')?([^"'\s#]+)`,
  },
  {
    id: 'bearer-token',
    label: 'Bearer token',
    source: String.raw`\bBearer\s+[A-Za-z0-9._-]{20,}\b`,
  },
];

function isPlaceholder(value) {
  const v = String(value ?? '').trim();
  if (!v || v.length < 8) return true;
  if (/^(?:x{3,}|\*{3,}|<.*>|\[.*\]|\.\.\.)/i.test(v)) return true;
  if (v.includes('xxxxxxxx') || v.includes('....')) return true;
  if (/^sk-(?:xxx|x{3,}|\.\.\.)/i.test(v)) return true;
  if (/(?:^|[^a-z])(?:your[_-]?|change[_-]?this|placeholder|example|sample|mock|e2e[_-]?|eval[_-]?|test[_-]?|dummy|redacted|xxx)(?:$|[^a-z])/i.test(v)) return true;
  return false;
}

function lineOf(text, index) {
  let line = 1;
  for (let i = 0; i < index; i++) {
    if (text.charCodeAt(i) === 10) line++;
  }
  return line;
}

function listFiles() {
  const scanAll = process.argv.includes('--all');
  const args = scanAll
    ? ['ls-files', '-z']
    : ['diff', '--cached', '--name-only', '--diff-filter=ACM', '-z'];
  const out = execFileSync('git', args, {
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
  });
  return out.split('\0').filter(Boolean).filter((file) => !EXCLUDED_FILES.has(file));
}

function getBlobSize(file) {
  try {
    const out = execFileSync('git', ['cat-file', '-s', `:${file}`], {
      encoding: 'utf8',
    });
    return Number(out.trim());
  } catch {
    return 0;
  }
}

function getStagedContent(file) {
  return execFileSync('git', ['show', `:${file}`], {
    encoding: 'utf8',
    maxBuffer: MAX_FILE_BYTES + 1024 * 1024,
  });
}

function scanFile(file, content, findings) {
  const lines = content.split('\n');

  for (const rule of RULES) {
    const re = new RegExp(rule.source, 'g');
    let match;

    while ((match = re.exec(content)) !== null) {
      const value = match[2] ?? match[1] ?? match[0];

      if (isPlaceholder(value)) {
        if (match[0].length === 0) re.lastIndex++;
        continue;
      }

      const line = lineOf(content, match.index);
      const lineText = lines[line - 1] ?? '';
      if (ALLOW_MARKER.test(lineText)) {
        if (match[0].length === 0) re.lastIndex++;
        continue;
      }

      findings.push({ file, line, rule: rule.label });
      if (match[0].length === 0) re.lastIndex++;
    }
  }
}

function main() {
  const scanAll = process.argv.includes('--all');
  const files = listFiles();
  const findings = [];

  for (const file of files) {
    const size = getBlobSize(file);
    if (size > MAX_FILE_BYTES) {
      console.warn(`[skip] ${file} (${size} bytes, too large)`);
      continue;
    }

    let content;
    try {
      content = getStagedContent(file);
    } catch {
      continue;
    }

    if (content.includes('\0')) continue;
    scanFile(file, content, findings);
  }

  const scope = scanAll ? 'All tracked files' : 'Staged changes';
  if (findings.length === 0) {
    console.log(`[OK] ${scope}: no potential secret found.`);
    return;
  }

  console.error(`[!] ${scope}: found ${findings.length} potential secret(s):`);
  for (const finding of findings) {
    console.error(`  ${finding.file}:${finding.line}  ${finding.rule}  (value hidden)`);
  }
  console.error('');
  console.error('处理办法：删除明文密钥、改用环境变量/占位符，或在误报的那一行加上 `# allowlist-secret`。');
  console.error('Commit aborted.');
  process.exitCode = 1;
}

main();
