import en from "./locales/en.json";
import hi from "./locales/hi.json";
import {
  groups,
  programs,
  courses,
  committees,
  roles,
  stages,
  type Role,
} from "../catalog";
import {
  GROUP_HI,
  PROGRAMS_HI,
  COURSES_HI,
  COMMITTEES_HI,
  ROLES_HI,
  STAGES_HI,
  FEE_CATEGORIES_HI,
  DEMO_TENDERS_HI,
  FACULTY_HIGHLIGHTS_HI,
  CAMPUS_MARQUEE_HI,
  CAMPUS_PHOTOS_HI,
  GALLERY_ALTS_HI,
  CLUB_CATEGORIES_HI,
  NEWS_CURATED_HI,
  localizeFacultyDescriptionHi,
  localizeFacultyQualificationHi,
  localizeNewsTitleHi,
  getLocalizedAuditEntry,
} from "./data-hi";
import {
  localizeLegacyTextHi,
  localizeLegacyTitleHi,
  localizeLegacyLinkLabelHi,
  normalizeLegacyTitleEn,
} from "./legacy-hi";

export type Locale = "en" | "hi";
export const DEFAULT_LOCALE: Locale = "en";
export const LANG_STORAGE_KEY = "iiitl-lang";

export const dictionaries = { en, hi } as const;

function lookup(obj: unknown, path: string): string | undefined {
  let cur: unknown = obj;
  for (const part of path.split(".")) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = (cur as Record<string, unknown>)[part];
  }
  return typeof cur === "string" ? cur : undefined;
}

export function lookupRaw(lang: Locale, path: string): unknown {
  let cur: unknown = dictionaries[lang];
  for (const part of path.split(".")) {
    if (cur == null || typeof cur !== "object") {
      cur = undefined;
      break;
    }
    cur = (cur as Record<string, unknown>)[part];
  }
  if (cur !== undefined) return cur;
  let fb: unknown = dictionaries.en;
  for (const part of path.split(".")) {
    if (fb == null || typeof fb !== "object") return undefined;
    fb = (fb as Record<string, unknown>)[part];
  }
  return fb;
}

export function translate(
  lang: Locale,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const raw =
    lookup(dictionaries[lang], key) ??
    lookup(dictionaries.en, key) ??
    key.split(".").at(-1) ??
    key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, k) =>
    k in vars ? String(vars[k]) : `{${k}}`,
  );
}

export function getLocalizedGroups(lang: Locale) {
  if (lang === "en") return groups;
  return groups.map((g) => {
    const hiGroup = GROUP_HI[g.path];
    return {
      ...g,
      name: hiGroup?.name || g.name,
      links: g.links.map(([label, href]) => [
        hiGroup?.links[href] || label,
        href,
      ]) as [string, string][],
    };
  });
}

export function getLocalizedProgram(
  p: (typeof programs)[number],
  lang: Locale,
) {
  if (lang === "en") return p;
  const hiProg = PROGRAMS_HI[p.code];
  const levelLabel = translate(lang, `common.levels.${p.level}`);
  return {
    ...p,
    name: hiProg?.name || p.name,
    degree: hiProg?.degree || p.degree,
    levelLabel,
    description: hiProg?.description || p.description,
  };
}

export function getLocalizedCourse(c: (typeof courses)[number], lang: Locale) {
  if (lang === "en") return { ...c, areaLabel: c.area };
  const hiCourse = COURSES_HI[c.code];
  return {
    ...c,
    name: hiCourse?.name || c.name,
    areaLabel: translate(lang, `common.courseArea.${c.area}`),
    prerequisite: hiCourse?.prerequisite || c.prerequisite,
    description: hiCourse?.description || c.description,
  };
}

export function getLocalizedCommittee(name: string, lang: Locale): string {
  return lang === "hi" ? COMMITTEES_HI[name] || name : name;
}

export function getLocalizedRole(role: Role | string, lang: Locale): string {
  return lang === "hi" ? ROLES_HI[role] || role : role;
}

export function getLocalizedStage(stage: string, lang: Locale): string {
  return lang === "hi" ? STAGES_HI[stage] || stage : stage;
}

export function getLocalizedFeeName(name: string, lang: Locale): string {
  return lang === "hi" ? FEE_CATEGORIES_HI[name] || name : name;
}

export function getLocalizedStatus(status: string, lang: Locale): string {
  if (lang === "en") return status;
  return lookup(dictionaries.hi, `common.statuses.${status}`) ?? status;
}

export function getLocalizedTender<
  T extends {
    id: string;
    title: string;
    description: string;
    corrigenda?: string;
    status: string;
  },
>(tender: T, lang: Locale): T {
  if (lang === "en") return tender;
  const hiTender = DEMO_TENDERS_HI[tender.id];
  if (!hiTender) return tender;
  return {
    ...tender,
    title: hiTender.title,
    description: hiTender.description,
    corrigenda: hiTender.corrigenda ?? tender.corrigenda,
  };
}

export function getLocalizedFaculty<
  T extends {
    name: string;
    qualification: string;
    description: string;
  },
>(f: T, lang: Locale): T {
  if (lang === "en") return f;
  return {
    ...f,
    qualification: localizeFacultyQualificationHi(f.qualification),
    description: localizeFacultyDescriptionHi(f.description),
  };
}

export function getLocalizedFacultyHighlight<
  T extends { id: string; stat: string; quote: string; role: string },
>(slide: T, lang: Locale): T {
  if (lang === "en") return slide;
  const hiSlide = FACULTY_HIGHLIGHTS_HI[slide.id];
  if (!hiSlide) return slide;
  return { ...slide, ...hiSlide };
}

export function getLocalizedCampusMarquee<
  T extends { href: string; kicker: string; title: string },
>(card: T, lang: Locale): T {
  if (lang === "en") return card;
  const hiCard = CAMPUS_MARQUEE_HI[card.href];
  return hiCard ? { ...card, ...hiCard } : card;
}

export function getLocalizedCampusPhoto<
  T extends { src: string; title: string; subtitle: string; alt: string },
>(photo: T, lang: Locale): T {
  if (lang === "en") return photo;
  const hiPhoto = CAMPUS_PHOTOS_HI[photo.src];
  return hiPhoto ? { ...photo, ...hiPhoto } : photo;
}

export function getLocalizedGalleryAlt(src: string, alt: string, lang: Locale) {
  if (lang === "en") return alt;
  return GALLERY_ALTS_HI[src] || alt;
}

export function getLocalizedClubCategory(
  slug: string,
  fallback: string,
  lang: Locale,
) {
  if (lang === "en") return fallback;
  return CLUB_CATEGORIES_HI[slug] || fallback;
}

export function getLocalizedNews<
  T extends { slug: string; title: string; text?: string },
>(item: T, lang: Locale): T {
  if (lang === "en") return item;
  const curated = NEWS_CURATED_HI[item.slug];
  return {
    ...item,
    title: localizeNewsTitleHi(item.slug, item.title),
    text: curated?.text ?? item.text,
  };
}

export function getLocalizedLegacyPage<
  T extends {
    slug: string;
    title: string;
    text: string;
    links?: { label: string; url: string }[];
  },
>(page: T, lang: Locale): T {
  if (lang === "en") {
    return {
      ...page,
      title: normalizeLegacyTitleEn(page.slug, page.title),
    };
  }
  return {
    ...page,
    title: localizeLegacyTitleHi(page.slug, page.title),
    text: localizeLegacyTextHi(page.slug, page.text),
    links: page.links?.map((l) => ({
      ...l,
      label: localizeLegacyLinkLabelHi(l.label),
    })),
  };
}

export function getLocalizedLegacyTitle(
  slug: string,
  title: string,
  lang: Locale,
): string {
  return lang === "hi"
    ? localizeLegacyTitleHi(slug, title)
    : normalizeLegacyTitleEn(slug, title);
}

export {
  committees,
  roles,
  stages,
  getLocalizedAuditEntry,
  normalizeLegacyTitleEn,
};
