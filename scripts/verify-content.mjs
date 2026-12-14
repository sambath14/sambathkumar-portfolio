import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const IGNORED_DIRS = new Set(['node_modules', 'dist', '.git']);
const IGNORED_FILES = new Set([
  'package-lock.json',
  'bun.lock',
  'yarn.lock',
  'pnpm-lock.yaml',
]);

const FORBIDDEN_PATTERNS = [
  { label: 'placeholder phone 0000000000', regex: /0000000000/i },
  { label: 'placeholder domain example.com', regex: /example\.com/i },
  { label: 'design-system name "Floating Product Universe"', regex: /Floating Product Universe/i },
  { label: 'unapproved framework word "Expo"', regex: /\bExpo\b/ },
  { label: 'unapproved API term "GraphQL"', regex: /\bGraphQL\b/i },
  { label: 'invented rating "4.8"', regex: /\b4\.8\b/ },
];

function collectFiles(dir, extensions) {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name) || IGNORED_FILES.has(entry.name)) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, extensions));
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

// Strictly scan only src/ and index.html (never node_modules, dist, or lockfiles)
const sourceFiles = [
  path.join(ROOT, 'index.html'),
  ...collectFiles(path.join(ROOT, 'src'), ['.ts', '.tsx', '.css']),
];

const failures = [];

for (const filePath of sourceFiles) {
  const rel = path.relative(ROOT, filePath);
  const content = fs.readFileSync(filePath, 'utf8');

  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(content)) {
      failures.push(`[${rel}] Forbidden ${rule.label} matched`);
    }
  }
}

// Validate single-source SITE_URL constant exists and is a valid http(s) URL
const siteConfigPath = path.join(ROOT, 'src/config/site.ts');
if (!fs.existsSync(siteConfigPath)) {
  failures.push('[src/config/site.ts] Missing SITE_URL configuration file');
} else {
  const siteConfigSource = fs.readFileSync(siteConfigPath, 'utf8');
  if (!/export const SITE_URL\s*=\s*['"]https?:\/\/[^'"]+['"]/.test(siteConfigSource)) {
    failures.push('[src/config/site.ts] SITE_URL must be a valid http(s) URL string');
  }
}

// Validate MorningPail badge and Hero stat '4' (not '4+')
const portfolioPath = path.join(ROOT, 'src/data/portfolio.ts');
const portfolioSource = fs.readFileSync(portfolioPath, 'utf8');

if (!portfolioSource.includes("badge: 'Full-stack case study project'")) {
  failures.push('[src/data/portfolio.ts] MorningPail badge must be "Full-stack case study project"');
}

if (/value:\s*'4\+'/.test(portfolioSource) || /4\+ live store apps/i.test(portfolioSource)) {
  failures.push('[src/data/portfolio.ts] Hero stat must read "4" live store apps, not "4+"');
}

// Validate BENCHMARK_CLAIMS items with verified: false are never rendered directly or bypassed
const claimsBlockMatch = portfolioSource.match(
  /export const BENCHMARK_CLAIMS[\s\S]*?=\s*\[([\s\S]*?)\];/
);
if (claimsBlockMatch) {
  const claimMatches = [
    ...claimsBlockMatch[1].matchAll(/text:\s*'([^']+)'[\s\S]*?verified:\s*(true|false)/g),
  ];
  const unverifiedTexts = claimMatches
    .filter((m) => m[2] === 'false')
    .map((m) => m[1]);

  const componentFiles = [
    path.join(ROOT, 'src/App.tsx'),
    ...collectFiles(path.join(ROOT, 'src/components'), ['.ts', '.tsx']),
  ];

  for (const compPath of componentFiles) {
    const rel = path.relative(ROOT, compPath);
    const compSrc = fs.readFileSync(compPath, 'utf8');

    if (
      compSrc.includes('BENCHMARK_CLAIMS') &&
      !/BENCHMARK_CLAIMS\.filter\(\s*\(?[a-zA-Z_]+\)?\s*=>\s*[a-zA-Z_]+\.verified\s*\)/.test(
        compSrc
      )
    ) {
      failures.push(
        `[${rel}] Uses BENCHMARK_CLAIMS without strictly filtering .filter((c) => c.verified)`
      );
    }

    for (const unverifiedText of unverifiedTexts) {
      if (compSrc.includes(unverifiedText)) {
        failures.push(`[${rel}] Renders unverified benchmark text: "${unverifiedText}"`);
      }
    }
  }
}

if (failures.length > 0) {
  console.error(
    '\n❌ Content safety verification failed:\n' +
      failures.map((f) => `  - ${f}`).join('\n') +
      '\n'
  );
  process.exit(1);
}

console.log(
  `✓ Content safety verification passed across ${sourceFiles.length} files in src/ & index.html (0 forbidden strings, 0 unverified claims).`
);
