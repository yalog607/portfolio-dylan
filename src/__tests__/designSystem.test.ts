import { describe, expect, it } from 'vitest';
import liveTokensCss from '../styles/tokens.css?raw';

const RAW_DESIGN_SYSTEM_FILES = import.meta.glob<string>(
  '../../design-system/**/*',
  { query: '?raw', import: 'default', eager: true }
);

const DESIGN_SYSTEM_FILES: Record<string, string> = Object.fromEntries(
  Object.entries(RAW_DESIGN_SYSTEM_FILES).map(([globKey, content]) => [
    globKey.replace(/^\.\.\/\.\.\/design-system\//, ''),
    content,
  ])
);

const FORBIDDEN_PERSONAL_PATTERN =
  /(dylan|nguyen|kmin|itoj|vihallu|phobert|yalog|hcmc|\bdn\.)/i;

function readDsFile(relPath: string): string {
  const content = DESIGN_SYSTEM_FILES[relPath];
  if (content === undefined) {
    throw new Error(`Missing design-system/${relPath}`);
  }
  return content;
}

function resolvePosixPath(baseDir: string, relativeTarget: string): string {
  const parts = [...(baseDir ? baseDir.split('/') : []), ...relativeTarget.split('/')];
  const resolved: string[] = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') {
      resolved.pop();
    } else {
      resolved.push(part);
    }
  }
  return resolved.join('/');
}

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

interface DtcgShadowLayer {
  color: string;
  offsetX: string;
  offsetY: string;
  blur: string;
  spread: string;
}

function normalizeZeroPx(val: string): string {
  return val === '0px' ? '0' : val;
}

function serializeDtcgShadow(value: DtcgShadowLayer | DtcgShadowLayer[]): string {
  const layers = Array.isArray(value) ? value : [value];
  return layers
    .map((l) => {
      const ox = normalizeZeroPx(l.offsetX);
      const oy = normalizeZeroPx(l.offsetY);
      const blur = normalizeZeroPx(l.blur);
      const spread = normalizeZeroPx(l.spread);
      return spread === '0'
        ? `${ox} ${oy} ${blur} ${l.color}`
        : `${ox} ${oy} ${blur} ${spread} ${l.color}`;
    })
    .join(', ');
}

function serializeDtcgFontFamily(value: string[]): string {
  return value.map((f) => (f.includes(' ') ? `'${f}'` : f)).join(', ');
}

function serializeDtcgCubicBezier(value: number[]): string {
  return `cubic-bezier(${value.join(', ')})`;
}

function isValidDtcgShadowLayer(obj: unknown): obj is DtcgShadowLayer {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return false;
  const layer = obj as Record<string, unknown>;
  return (
    typeof layer.color === 'string' &&
    typeof layer.offsetX === 'string' &&
    typeof layer.offsetY === 'string' &&
    typeof layer.blur === 'string' &&
    typeof layer.spread === 'string'
  );
}

function collectLeafTokens(
  node: unknown,
  trail: string[] = []
): Array<{ path: string; $type: unknown; $value: unknown; $extensions?: unknown }> {
  if (!node || typeof node !== 'object' || Array.isArray(node)) {
    return [];
  }
  const record = node as Record<string, unknown>;
  if ('$value' in record || '$type' in record) {
    return [
      {
        path: trail.join('.'),
        $type: record.$type,
        $value: record.$value,
        $extensions: record.$extensions,
      },
    ];
  }
  const results: Array<{ path: string; $type: unknown; $value: unknown; $extensions?: unknown }> =
    [];
  for (const [key, value] of Object.entries(record)) {
    if (key.startsWith('$')) continue;
    results.push(...collectLeafTokens(value, [...trail, key]));
  }
  return results;
}

describe('Architectural Ivory Design System — Task 1: Multi-Format Tokens & Base CSS', () => {
  const tokenFiles = [
    'tokens/tokens.json',
    'tokens/tokens.css',
    'tokens/tailwind-theme.css',
    'tokens/base.css',
  ];

  it('creates all 4 token files under design-system/tokens/', () => {
    for (const file of tokenFiles) {
      expect(DESIGN_SYSTEM_FILES[file], `Missing ${file}`).toBeDefined();
      expect(readDsFile(file).trim().length).toBeGreaterThan(0);
    }
  });

  it('defines a strict W3C DTCG tokens.json with valid per-$type value schemas', () => {
    const parsed = JSON.parse(readDsFile('tokens/tokens.json')) as Record<string, unknown>;

    for (const group of ['color', 'typography', 'layout', 'radius', 'shadow', 'motion']) {
      expect(parsed, `Missing group ${group}`).toHaveProperty(group);
    }

    const leaves = collectLeafTokens(parsed);
    expect(leaves.length).toBeGreaterThanOrEqual(35);

    for (const leaf of leaves) {
      expect(typeof leaf.$type, `${leaf.path} missing string $type`).toBe('string');
      expect(leaf.$value, `${leaf.path} missing $value`).toBeDefined();

      switch (leaf.$type) {
        case 'color':
          expect(typeof leaf.$value, `${leaf.path} color must be string`).toBe('string');
          expect(leaf.$value as string).toMatch(/^(#[0-9A-Fa-f]{6}|rgba?\(.+\))$/);
          break;
        case 'dimension':
          expect(typeof leaf.$value, `${leaf.path} dimension must be string`).toBe('string');
          expect(
            leaf.$value as string,
            `${leaf.path} dimension must be a numeric CSS unit (no clamp())`
          ).toMatch(/^-?\d+(\.\d+)?(px|rem|em)$/);
          break;
        case 'duration':
          expect(typeof leaf.$value, `${leaf.path} duration must be string`).toBe('string');
          expect(leaf.$value as string).toMatch(/^\d+(\.\d+)?(ms|s)$/);
          break;
        case 'fontFamily':
          expect(
            Array.isArray(leaf.$value),
            `${leaf.path} fontFamily must be a DTCG string array`
          ).toBe(true);
          expect((leaf.$value as unknown[]).every((v) => typeof v === 'string')).toBe(true);
          break;
        case 'cubicBezier':
          expect(
            Array.isArray(leaf.$value),
            `${leaf.path} cubicBezier must be a 4-number DTCG tuple`
          ).toBe(true);
          expect((leaf.$value as unknown[]).length).toBe(4);
          expect((leaf.$value as unknown[]).every((v) => typeof v === 'number')).toBe(true);
          break;
        case 'shadow':
          if (Array.isArray(leaf.$value)) {
            expect(leaf.$value.length).toBeGreaterThan(0);
            expect(
              leaf.$value.every(isValidDtcgShadowLayer),
              `${leaf.path} shadow array items must be DTCG shadow objects`
            ).toBe(true);
          } else {
            expect(
              isValidDtcgShadowLayer(leaf.$value),
              `${leaf.path} shadow must be a DTCG shadow object`
            ).toBe(true);
          }
          break;
        case 'number':
          expect(typeof leaf.$value, `${leaf.path} number must be numeric`).toBe('number');
          break;
        default:
          throw new Error(`Unexpected DTCG $type "${String(leaf.$type)}" at ${leaf.path}`);
      }
    }
  });

  it('keeps 100% parity between live src/styles/tokens.css and design-system/tokens/tokens.css plus extended tokens', () => {
    const liveVars = parseCssCustomProperties(liveTokensCss);
    const dsCss = readDsFile('tokens/tokens.css');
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

  it('keeps all tokens.json groups (colors, fonts, scales, layout, radii, shadows, motion) synchronized with tokens.css', () => {
    const parsed = JSON.parse(readDsFile('tokens/tokens.json'));
    const dsVars = parseCssCustomProperties(readDsFile('tokens/tokens.css'));

    const exactPairs: Array<[unknown, string]> = [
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
      [
        serializeDtcgFontFamily(parsed.typography.fontFamily.serif.$value),
        dsVars['--font-serif'].replace(/'Newsreader'/g, 'Newsreader'),
      ],
      [
        serializeDtcgFontFamily(parsed.typography.fontFamily.sans.$value),
        dsVars['--font-sans'],
      ],
      [
        serializeDtcgFontFamily(parsed.typography.fontFamily.mono.$value),
        dsVars['--font-mono'],
      ],
      [parsed.typography.scale.hero.$extensions.architecturalIvory.fluidCss, dsVars['--text-hero']],
      [
        parsed.typography.scale.displayCta.$extensions.architecturalIvory.fluidCss,
        dsVars['--text-display-cta'],
      ],
      [
        parsed.typography.scale.section.$extensions.architecturalIvory.fluidCss,
        dsVars['--text-section'],
      ],
      [
        parsed.typography.scale.subhead.$extensions.architecturalIvory.fluidCss,
        dsVars['--text-subhead'],
      ],
      [
        parsed.typography.scale.bodyLg.$extensions.architecturalIvory.fluidCss,
        dsVars['--text-body-lg'],
      ],
      [parsed.typography.scale.body.$value, dsVars['--text-body']],
      [parsed.typography.scale.ui.$value, dsVars['--text-ui']],
      [parsed.typography.scale.meta.$value, dsVars['--text-meta']],
      [parsed.typography.scale.eyebrow.$value, dsVars['--text-eyebrow']],
      [parsed.typography.scale.micro.$value, dsVars['--text-micro']],
      [parsed.layout.containerMax.$value, dsVars['--container-max']],
      [parsed.layout.containerNav.$value, dsVars['--container-nav']],
      [parsed.layout.railOffsetDesktop.$value, dsVars['--rail-offset-desktop']],
      [parsed.layout.railOffsetMobile.$value, dsVars['--rail-offset-mobile']],
      [parsed.radius.chip.$value, dsVars['--radius-chip']],
      [parsed.radius.inset.$value, dsVars['--radius-inset']],
      [parsed.radius.card.$value, dsVars['--radius-card']],
      [parsed.radius.plate.$value, dsVars['--radius-plate']],
      [parsed.radius.pill.$value, dsVars['--radius-pill']],
      [serializeDtcgShadow(parsed.shadow.card.$value), dsVars['--shadow-card']],
      [serializeDtcgShadow(parsed.shadow.drawer.$value), dsVars['--shadow-drawer']],
      [serializeDtcgShadow(parsed.shadow.insetPlate.$value), dsVars['--shadow-inset-plate']],
      [serializeDtcgShadow(parsed.shadow.chip.$value), dsVars['--shadow-chip']],
      [serializeDtcgShadow(parsed.shadow.rowHover.$value), dsVars['--shadow-row-hover']],
      [
        serializeDtcgShadow(parsed.shadow.ringCobaltHalo.$value),
        '0 0 0 4px rgba(37, 84, 255, 0.10)',
      ],
      [
        serializeDtcgShadow(parsed.shadow.ringVermilionHalo.$value),
        '0 0 0 4px rgba(217, 78, 40, 0.11)',
      ],
      [parsed.motion.duration.fast.$value, dsVars['--duration-fast']],
      [parsed.motion.duration.base.$value, dsVars['--duration-base']],
      [parsed.motion.duration.media.$value, dsVars['--duration-media']],
      [parsed.motion.duration.reveal.$value, dsVars['--duration-reveal']],
      [serializeDtcgCubicBezier(parsed.motion.easing.outUi.$value), dsVars['--ease-out-ui']],
      [
        serializeDtcgCubicBezier(parsed.motion.easing.outEditorial.$value),
        dsVars['--ease-out-editorial'],
      ],
      [serializeDtcgCubicBezier(parsed.motion.easing.pulse.$value), dsVars['--ease-pulse']],
    ];

    for (const [jsonVal, cssVal] of exactPairs) {
      expect(jsonVal).toBe(cssVal);
    }
  });

  it('maps all Tailwind v4 @theme color, font, radius, and shadow tokens in tailwind-theme.css', () => {
    const twCss = readDsFile('tokens/tailwind-theme.css');
    expect(twCss).toContain('@theme {');

    const twVars = parseCssCustomProperties(twCss);
    const expectedTheme: Record<string, string> = {
      '--color-paper': '#F6F3EC',
      '--color-surface': '#FDFBF7',
      '--color-muted': '#EDE8DE',
      '--color-inset': '#F3EFE6',
      '--color-glass': 'rgba(246, 243, 236, 0.86)',
      '--color-hairline': '#D8D1C4',
      '--color-border-strong': '#BFB6A6',
      '--color-ink-primary': '#12141A',
      '--color-ink-secondary': '#4A4E59',
      '--color-ink-muted': '#7A7E8A',
      '--color-ink-ghost': '#C4BDB0',
      '--color-accent-cobalt': '#2554FF',
      '--color-accent-cobalt-deep': '#1A3FD1',
      '--color-accent-cobalt-soft': 'rgba(37, 84, 255, 0.10)',
      '--color-accent-vermilion': '#D94E28',
      '--color-accent-vermilion-soft': 'rgba(217, 78, 40, 0.11)',
      '--color-accent-emerald': '#137A55',
      '--color-accent-emerald-soft': 'rgba(19, 122, 85, 0.11)',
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
      '--shadow-inset-plate': '0 12px 28px -16px rgba(18, 20, 26, 0.22)',
      '--shadow-chip': '0 4px 12px -6px rgba(18, 20, 26, 0.22)',
      '--shadow-row-hover': '0 4px 14px -10px rgba(18, 20, 26, 0.28)',
    };

    for (const [key, expected] of Object.entries(expectedTheme)) {
      expect(twVars[key], `Tailwind theme token ${key} mismatch`).toBe(expected);
    }
  });

  it('layers base.css rules cleanly for Tailwind v4 compatibility, reduced-motion, and valid token references', () => {
    const baseCss = readDsFile('tokens/base.css');
    const dsVars = parseCssCustomProperties(readDsFile('tokens/tokens.css'));

    const requiredSnippets = [
      '@import "./tokens.css";',
      '@layer base {',
      '@layer utilities {',
      '@layer components {',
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

    const varRefs = [...baseCss.matchAll(/var\(\s*(--[a-z0-9-]+)(?:\s*,[^)]+)?\)/gi)].map(
      (m) => m[1]
    );
    expect(varRefs.length).toBeGreaterThan(0);
    for (const ref of varRefs) {
      expect(dsVars, `base.css references undefined custom property ${ref}`).toHaveProperty(ref);
    }
  });

  it('contains zero personal or portfolio-specific identifiers in design-system/tokens/', () => {
    const files = Object.entries(DESIGN_SYSTEM_FILES).filter(([rel]) => rel.startsWith('tokens/'));
    expect(files.length).toBe(4);
    for (const [file, content] of files) {
      expect(content, `Personal identifier leaked in ${file}`).not.toMatch(
        FORBIDDEN_PERSONAL_PATTERN
      );
    }
  });
});

describe('Architectural Ivory Design System — Task 2: Brand Guidelines Manual', () => {
  it('creates design-system/BRAND_GUIDELINES.md with all 9 required spec sections', () => {
    const md = readDsFile('BRAND_GUIDELINES.md');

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
    const md = readDsFile('BRAND_GUIDELINES.md');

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
    const md = readDsFile('BRAND_GUIDELINES.md');
    expect(md).not.toMatch(FORBIDDEN_PERSONAL_PATTERN);
  });
});

describe('Architectural Ivory Design System — Task 3: DESIGN.md, README.md & Cross-File Integrity', () => {
  it('contains all 7 specified files in design-system/ and none are empty', () => {
    const expectedFiles = [
      'README.md',
      'BRAND_GUIDELINES.md',
      'DESIGN.md',
      'tokens/tokens.json',
      'tokens/tokens.css',
      'tokens/tailwind-theme.css',
      'tokens/base.css',
    ];

    for (const relPath of expectedFiles) {
      expect(DESIGN_SYSTEM_FILES[relPath], `Missing ${relPath}`).toBeDefined();
      expect(readDsFile(relPath).trim().length).toBeGreaterThan(0);
    }

    expect(Object.keys(DESIGN_SYSTEM_FILES).length).toBe(7);
  });

  it('defines DESIGN.md with all 6 required sections, all 9 component recipes, and a 10-point checklist', () => {
    const md = readDsFile('DESIGN.md');

    const requiredSections = [
      /^##\s+1\.\s+System Identity/m,
      /^##\s+2\.\s+Quick Token Reference/m,
      /^##\s+3\.\s+Hard Visual Rules/m,
      /^##\s+4\.\s+Layout & Page Skeletons/m,
      /^##\s+5\.\s+Copy-Paste Component Recipes/m,
      /^##\s+6\.\s+Pre-Ship Verification Checklist/m,
    ];

    for (const pattern of requiredSections) {
      expect(md, `DESIGN.md missing section matching ${pattern}`).toMatch(pattern);
    }

    const requiredRecipes = [
      'Primary Pill Button',
      'Secondary Pill Button',
      'Segmented Pill Toggle',
      'Section Eyebrow + Display Heading',
      'Editorial Pillar Card',
      'Stacking Feature Plate',
      'Recessed Media Stage with Telemetry Chips',
      'Slide-Over Drawer',
      'Blueprint Skill Row',
    ];

    for (const recipe of requiredRecipes) {
      expect(md, `DESIGN.md missing component recipe: ${recipe}`).toContain(recipe);
    }

    const checklistSection = md.split(/^##\s+6\.\s+Pre-Ship Verification Checklist/m)[1] ?? '';
    const checkboxes = checklistSection.match(/^- \[ \]/gm) ?? [];
    expect(checkboxes.length).toBe(10);
  });

  it('defines README.md with all 5 integration guides and accurate cross-file token customization instructions', () => {
    const md = readDsFile('README.md');

    const requiredTopics = [
      'Plain HTML',
      'Tailwind CSS v4',
      'React',
      'Figma',
      'AI Coding Agents',
      'DESIGN.md',
      'BRAND_GUIDELINES.md',
      'Customizing',
      '--color-accent-cobalt',
      'color.accent.cobalt',
    ];

    for (const topic of requiredTopics) {
      expect(md, `README.md missing integration/customization topic: ${topic}`).toContain(topic);
    }
  });

  it('resolves every relative markdown link across design-system docs to an existing file', () => {
    const docFiles = ['README.md', 'DESIGN.md', 'BRAND_GUIDELINES.md'];
    const linkRegex = /\[[^\]]+\]\(([^)]+)\)/g;

    for (const docFile of docFiles) {
      const content = readDsFile(docFile);
      const baseDir = docFile.includes('/') ? docFile.slice(0, docFile.lastIndexOf('/')) : '';
      for (const match of content.matchAll(linkRegex)) {
        const rawTarget = match[1].trim();
        if (
          rawTarget.startsWith('http://') ||
          rawTarget.startsWith('https://') ||
          rawTarget.startsWith('#') ||
          rawTarget.startsWith('mailto:')
        ) {
          continue;
        }
        const targetPath = rawTarget.split('#')[0];
        if (!targetPath) continue;
        const resolved = resolvePosixPath(baseDir, targetPath);
        expect(
          DESIGN_SYSTEM_FILES[resolved],
          `Broken link "${rawTarget}" in ${docFile}`
        ).toBeDefined();
      }
    }
  });

  it('passes full-directory brand-neutrality scan across all files in design-system/', () => {
    const allFiles = Object.entries(DESIGN_SYSTEM_FILES);
    expect(allFiles.length).toBe(7);
    for (const [file, content] of allFiles) {
      expect(content, `Personal identifier leaked in ${file}`).not.toMatch(
        FORBIDDEN_PERSONAL_PATTERN
      );
    }
  });
});
