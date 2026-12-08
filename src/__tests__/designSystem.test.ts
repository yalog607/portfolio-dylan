import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT_DIR = path.resolve(__dirname, '../..');
const DESIGN_SYSTEM_DIR = path.join(ROOT_DIR, 'design-system');
const TOKENS_DIR = path.join(DESIGN_SYSTEM_DIR, 'tokens');
const LIVE_TOKENS_CSS = path.join(ROOT_DIR, 'src/styles/tokens.css');

const FORBIDDEN_PERSONAL_PATTERN = /\b(dylan|kmin|itoj|vihallu|phobert|nguyen)\b/i;

function parseCssCustomProperties(css: string): Record<string, string> {
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const props: Record<string, string> = {};
  const regex = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(withoutComments)) !== null) {
    props[match[1].trim()] = match[2].trim();
  }
  return props;
}

function collectLeafTokens(
  node: unknown,
  trail: string[] = []
): Array<{ path: string; $type: unknown; $value: unknown }> {
  if (!node || typeof node !== 'object' || Array.isArray(node)) {
    return [];
  }
  const record = node as Record<string, unknown>;
  if ('$value' in record || '$type' in record) {
    return [{ path: trail.join('.'), $type: record.$type, $value: record.$value }];
  }
  const results: Array<{ path: string; $type: unknown; $value: unknown }> = [];
  for (const [key, value] of Object.entries(record)) {
    if (key.startsWith('$')) continue;
    results.push(...collectLeafTokens(value, [...trail, key]));
  }
  return results;
}

function listFilesRecursive(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...listFilesRecursive(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

describe('Architectural Ivory Design System — Task 1: Multi-Format Tokens & Base CSS', () => {
  const tokenFiles = [
    'tokens.json',
    'tokens.css',
    'tailwind-theme.css',
    'base.css',
  ];

  it('creates all 4 token files under design-system/tokens/', () => {
    for (const file of tokenFiles) {
      const fullPath = path.join(TOKENS_DIR, file);
      expect(fs.existsSync(fullPath), `Missing ${file}`).toBe(true);
      expect(fs.readFileSync(fullPath, 'utf8').trim().length).toBeGreaterThan(0);
    }
  });

  it('defines a valid W3C DTCG tokens.json with all 6 top-level groups and typed leaves', () => {
    const raw = fs.readFileSync(path.join(TOKENS_DIR, 'tokens.json'), 'utf8');
    const parsed = JSON.parse(raw) as Record<string, unknown>;

    for (const group of ['color', 'typography', 'layout', 'radius', 'shadow', 'motion']) {
      expect(parsed, `Missing group ${group}`).toHaveProperty(group);
    }

    const leaves = collectLeafTokens(parsed);
    expect(leaves.length).toBeGreaterThanOrEqual(35);
    for (const leaf of leaves) {
      expect(typeof leaf.$type, `${leaf.path} missing string $type`).toBe('string');
      expect((leaf.$type as string).trim().length).toBeGreaterThan(0);
      expect(leaf.$value, `${leaf.path} missing $value`).toBeDefined();
      expect(String(leaf.$value).trim().length, `${leaf.path} empty $value`).toBeGreaterThan(0);
    }
  });

  it('keeps 100% parity between live src/styles/tokens.css and design-system/tokens/tokens.css plus extended tokens', () => {
    const liveVars = parseCssCustomProperties(fs.readFileSync(LIVE_TOKENS_CSS, 'utf8'));
    const dsCss = fs.readFileSync(path.join(TOKENS_DIR, 'tokens.css'), 'utf8');
    const dsVars = parseCssCustomProperties(dsCss);

    for (const [key, value] of Object.entries(liveVars)) {
      expect(dsVars[key], `Token ${key} drifted from live src/styles/tokens.css`).toBe(value);
    }

    const extendedRequired: Record<string, string> = {
      '--bg-inset': '#F3EFE6',
      '--text-display-cta': 'clamp(2.5rem, 6vw, 5.25rem)',
      '--text-body': '1rem',
      '--text-ui': '0.875rem',
      '--text-meta': '0.75rem',
      '--text-eyebrow': '0.6875rem',
      '--text-micro': '0.625rem',
      '--container-nav': '1320px',
      '--radius-chip': '0.5rem',
      '--radius-inset': '0.75rem',
      '--radius-card': '1rem',
      '--radius-plate': '1.5rem',
      '--radius-pill': '9999px',
      '--shadow-inset-plate': '0 12px 28px -16px rgba(18, 20, 26, 0.22)',
      '--shadow-chip': '0 4px 12px -6px rgba(18, 20, 26, 0.22)',
      '--shadow-row-hover': '0 4px 14px -10px rgba(18, 20, 26, 0.28)',
      '--ring-cobalt-halo': '0 0 0 4px var(--accent-cobalt-soft)',
      '--ring-vermilion-halo': '0 0 0 4px var(--accent-vermilion-soft)',
      '--duration-fast': '200ms',
      '--duration-base': '300ms',
      '--duration-media': '500ms',
      '--duration-reveal': '850ms',
      '--ease-out-ui': 'cubic-bezier(0.22, 1, 0.36, 1)',
      '--ease-out-editorial': 'cubic-bezier(0.16, 1, 0.3, 1)',
      '--ease-pulse': 'cubic-bezier(0.4, 0, 0.6, 1)',
    };

    for (const [key, expected] of Object.entries(extendedRequired)) {
      expect(dsVars[key], `Extended token ${key} mismatch`).toBe(expected);
    }

    expect(dsCss).toContain('fonts.googleapis.com');
    expect(dsCss).toContain('Newsreader');
    expect(dsCss).toContain('Plus+Jakarta+Sans');
    expect(dsCss).toContain('JetBrains+Mono');
  });

  it('keeps tokens.json core values synchronized with tokens.css', () => {
    const parsed = JSON.parse(fs.readFileSync(path.join(TOKENS_DIR, 'tokens.json'), 'utf8'));
    const dsVars = parseCssCustomProperties(
      fs.readFileSync(path.join(TOKENS_DIR, 'tokens.css'), 'utf8')
    );

    const pairs: Array<[unknown, string]> = [
      [parsed.color.surface.paper.$value, dsVars['--bg-paper']],
      [parsed.color.surface.surface.$value, dsVars['--bg-surface']],
      [parsed.color.surface.muted.$value, dsVars['--bg-muted']],
      [parsed.color.surface.inset.$value, dsVars['--bg-inset']],
      [parsed.color.surface.glass.$value, dsVars['--bg-glass']],
      [parsed.color.border.hairline.$value, dsVars['--border-hairline']],
      [parsed.color.border.strong.$value, dsVars['--border-strong']],
      [parsed.color.ink.primary.$value, dsVars['--ink-primary']],
      [parsed.color.ink.secondary.$value, dsVars['--ink-secondary']],
      [parsed.color.ink.muted.$value, dsVars['--ink-muted']],
      [parsed.color.ink.ghost.$value, dsVars['--ink-ghost']],
      [parsed.color.accent.cobalt.$value, dsVars['--accent-cobalt']],
      [parsed.color.accent.cobaltDeep.$value, dsVars['--accent-cobalt-deep']],
      [parsed.color.accent.cobaltSoft.$value, dsVars['--accent-cobalt-soft']],
      [parsed.color.accent.vermilion.$value, dsVars['--accent-vermilion']],
      [parsed.color.accent.vermilionSoft.$value, dsVars['--accent-vermilion-soft']],
      [parsed.color.accent.emerald.$value, dsVars['--accent-emerald']],
      [parsed.color.accent.emeraldSoft.$value, dsVars['--accent-emerald-soft']],
      [parsed.typography.fontFamily.serif.$value, dsVars['--font-serif']],
      [parsed.typography.fontFamily.sans.$value, dsVars['--font-sans']],
      [parsed.typography.fontFamily.mono.$value, dsVars['--font-mono']],
      [parsed.layout.containerMax.$value, dsVars['--container-max']],
      [parsed.layout.containerNav.$value, dsVars['--container-nav']],
      [parsed.layout.railOffsetDesktop.$value, dsVars['--rail-offset-desktop']],
      [parsed.layout.railOffsetMobile.$value, dsVars['--rail-offset-mobile']],
    ];

    for (const [jsonVal, cssVal] of pairs) {
      expect(jsonVal).toBe(cssVal);
    }
  });

  it('maps Tailwind v4 @theme tokens accurately in tailwind-theme.css', () => {
    const twCss = fs.readFileSync(path.join(TOKENS_DIR, 'tailwind-theme.css'), 'utf8');
    expect(twCss).toContain('@theme {');

    const twVars = parseCssCustomProperties(twCss);
    const expectedTheme: Record<string, string> = {
      '--color-paper': '#F6F3EC',
      '--color-surface': '#FDFBF7',
      '--color-muted': '#EDE8DE',
      '--color-inset': '#F3EFE6',
      '--color-hairline': '#D8D1C4',
      '--color-border-strong': '#BFB6A6',
      '--color-ink-primary': '#12141A',
      '--color-ink-secondary': '#4A4E59',
      '--color-ink-muted': '#7A7E8A',
      '--color-ink-ghost': '#C4BDB0',
      '--color-accent-cobalt': '#2554FF',
      '--color-accent-cobalt-deep': '#1A3FD1',
      '--color-accent-vermilion': '#D94E28',
      '--color-accent-emerald': '#137A55',
      '--font-editorial': "'Newsreader', Georgia, 'Times New Roman', serif",
      '--font-ui': "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      '--font-tech': "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
      '--radius-chip': '0.5rem',
      '--radius-inset': '0.75rem',
      '--radius-card': '1rem',
      '--radius-plate': '1.5rem',
      '--radius-pill': '9999px',
      '--shadow-card': '0 1px 2px rgba(18, 20, 26, 0.04), 0 18px 40px -24px rgba(18, 20, 26, 0.14)',
      '--shadow-drawer': '-18px 0 48px -16px rgba(18, 20, 26, 0.16)',
    };

    for (const [key, expected] of Object.entries(expectedTheme)) {
      expect(twVars[key], `Tailwind theme token ${key} mismatch`).toBe(expected);
    }
  });

  it('provides editorial utilities, reduced-motion guards, and valid token references in base.css', () => {
    const baseCss = fs.readFileSync(path.join(TOKENS_DIR, 'base.css'), 'utf8');
    const dsVars = parseCssCustomProperties(
      fs.readFileSync(path.join(TOKENS_DIR, 'tokens.css'), 'utf8')
    );

    const requiredSnippets = [
      '@import "./tokens.css";',
      '::selection',
      ':focus-visible',
      '.font-editorial',
      '.font-ui',
      '.font-tech',
      '.mask-line',
      '.editorial-shell',
      '.paper-grain',
      '.hairline-t',
      '.hairline-b',
      '.hairline-box',
      '@keyframes pulse-dot',
      '@keyframes dash-flow',
      '@keyframes float-gentle',
      '@keyframes wave-drift-left',
      '@keyframes wave-drift-right',
      '@media (prefers-reduced-motion: reduce)',
    ];

    for (const snippet of requiredSnippets) {
      expect(baseCss, `base.css missing ${snippet}`).toContain(snippet);
    }

    const varRefs = [...baseCss.matchAll(/var\((--[a-z0-9-]+)\)/gi)].map((m) => m[1]);
    expect(varRefs.length).toBeGreaterThan(0);
    for (const ref of varRefs) {
      expect(dsVars, `base.css references undefined custom property ${ref}`).toHaveProperty(ref);
    }
  });

  it('contains zero personal or portfolio-specific identifiers in design-system/tokens/', () => {
    const files = listFilesRecursive(TOKENS_DIR);
    expect(files.length).toBe(4);
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, `Personal identifier leaked in ${file}`).not.toMatch(
        FORBIDDEN_PERSONAL_PATTERN
      );
    }
  });
});

describe('Architectural Ivory Design System — Task 2: Brand Guidelines Manual', () => {
  const brandGuidelinesPath = path.join(DESIGN_SYSTEM_DIR, 'BRAND_GUIDELINES.md');

  it('creates design-system/BRAND_GUIDELINES.md with all 9 required spec sections', () => {
    expect(fs.existsSync(brandGuidelinesPath)).toBe(true);
    const md = fs.readFileSync(brandGuidelinesPath, 'utf8');

    const requiredSectionPatterns = [
      /^##\s+1\.\s+Brand Essence/m,
      /^##\s+2\.\s+Neutral Identity & Mark Anatomy/m,
      /^##\s+3\.\s+Color System/m,
      /^##\s+4\.\s+Typography/m,
      /^##\s+5\.\s+Layout, Grid & Architectural Framing/m,
      /^##\s+6\.\s+Surface Craft & Atmosphere/m,
      /^##\s+7\.\s+Core UI Patterns/m,
      /^##\s+8\.\s+Motion & Accessibility/m,
      /^##\s+9\.\s+Voice, Tone & Editorial Copywriting/m,
    ];

    for (const pattern of requiredSectionPatterns) {
      expect(md, `BRAND_GUIDELINES.md missing section matching ${pattern}`).toMatch(pattern);
    }
  });

  it('documents exact neutral monogram geometry, 80/15/5 color proportions, WCAG table, and Vietnamese typography', () => {
    const md = fs.readFileSync(brandGuidelinesPath, 'utf8');

    const requiredDetails = [
      '64×64',
      'rx="14"',
      'XX.',
      '80%',
      '15%',
      '5%',
      'WCAG',
      'Newsreader',
      'Plus Jakarta Sans',
      'JetBrains Mono',
      'tabular-nums',
      'Vietnamese',
      'paper-grain',
      '1.5px',
      'prefers-reduced-motion',
      ':focus-visible',
    ];

    for (const detail of requiredDetails) {
      expect(md, `BRAND_GUIDELINES.md missing required detail: ${detail}`).toContain(detail);
    }

    const canonicalHexes = [
      '#F6F3EC',
      '#FDFBF7',
      '#EDE8DE',
      '#F3EFE6',
      '#D8D1C4',
      '#BFB6A6',
      '#12141A',
      '#4A4E59',
      '#7A7E8A',
      '#C4BDB0',
      '#2554FF',
      '#1A3FD1',
      '#D94E28',
      '#137A55',
    ];

    for (const hex of canonicalHexes) {
      expect(md, `BRAND_GUIDELINES.md missing canonical color ${hex}`).toContain(hex);
    }
  });

  it('keeps BRAND_GUIDELINES.md completely brand-neutral', () => {
    const md = fs.readFileSync(brandGuidelinesPath, 'utf8');
    expect(md).not.toMatch(FORBIDDEN_PERSONAL_PATTERN);
  });
});
