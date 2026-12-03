import { describe, it, expect } from 'vitest';
import { PORTFOLIO_DATA, type LocalizedText } from '../data/portfolio';

function isLocalizedText(value: unknown): value is LocalizedText {
  return (
    typeof value === 'object' &&
    value !== null &&
    'en' in value &&
    'vi' in value &&
    typeof (value as LocalizedText).en === 'string' &&
    typeof (value as LocalizedText).vi === 'string' &&
    Object.keys(value).length === 2
  );
}

function collectLocalizedLeaves(node: unknown, path = 'root'): Array<{ path: string; value: LocalizedText }> {
  if (isLocalizedText(node)) {
    return [{ path, value: node }];
  }
  if (Array.isArray(node)) {
    return node.flatMap((item, index) => collectLocalizedLeaves(item, `${path}[${index}]`));
  }
  if (typeof node === 'object' && node !== null) {
    return Object.entries(node).flatMap(([key, val]) => collectLocalizedLeaves(val, `${path}.${key}`));
  }
  return [];
}

describe('PORTFOLIO_DATA bilingual integrity', () => {
  it('has non-empty English and Vietnamese strings for every localized entry', () => {
    const leaves = collectLocalizedLeaves(PORTFOLIO_DATA);
    expect(leaves.length).toBeGreaterThan(30);

    for (const { path, value } of leaves) {
      expect(value.en.trim().length, `${path}.en should not be empty`).toBeGreaterThan(0);
      expect(value.vi.trim().length, `${path}.vi should not be empty`).toBeGreaterThan(0);
      expect(value.en, `${path}.en should not contain placeholder template text`).not.toMatch(
        /template ready|editable dates|update url|portfolio\.ts/i
      );
      expect(value.vi, `${path}.vi should not contain placeholder template text`).not.toMatch(
        /giới thiệu mẫu|có thể cập nhật thời gian|cập nhật link|portfolio\.ts/i
      );
    }
  });

  it('contains Dylan Nguyen personal anchor details and Kmin Academy experience', () => {
    expect(PORTFOLIO_DATA.profile.name).toBe('Dylan Nguyen');
    expect(PORTFOLIO_DATA.experience.length).toBeGreaterThanOrEqual(1);

    const kmin = PORTFOLIO_DATA.experience.find((item) => item.organization.includes('Kmin'));
    expect(kmin).toBeDefined();
    expect(kmin?.role.en).toContain('Software Engineer');
    expect(kmin?.role.en).toContain('Team Leader');
    expect(kmin?.role.en).not.toMatch(/Tech Lead/i);
  });

  it('contains all three required featured projects & AI research', () => {
    expect(PORTFOLIO_DATA.projects).toHaveLength(3);

    const titlesEn = PORTFOLIO_DATA.projects.map((p) => p.title.en);
    const titlesVi = PORTFOLIO_DATA.projects.map((p) => p.title.vi);

    expect(
      titlesEn.some((t) => t.includes('Fine-grained Claim Verification for Explainable Vietnamese Hallucination Detection'))
    ).toBe(true);
    expect(titlesVi.some((t) => t.includes('kiểm chứng mệnh đề đa mức độ'))).toBe(true);
    expect(titlesEn.some((t) => t.toLowerCase().includes('multi-agent'))).toBe(true);
    expect(titlesEn.some((t) => t.includes('ITOJ'))).toBe(true);

    const hallucinationProject = PORTFOLIO_DATA.projects.find((p) => p.diagram === 'hallucination');
    expect(hallucinationProject?.architecture.en).toContain('PhoBERT');
    expect(hallucinationProject?.architecture.en).toContain('BM25');
    expect(hallucinationProject?.architecture.en).toContain('ViHallu');
  });

  it('has 4 skill architecture columns and 6 section navigation waypoints', () => {
    expect(PORTFOLIO_DATA.skills.categories).toHaveLength(4);
    expect(PORTFOLIO_DATA.sections).toHaveLength(6);
  });
});
