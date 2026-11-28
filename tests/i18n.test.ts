import test from "node:test";
import assert from "node:assert/strict";
import {
  dictionaries,
  translate,
  getLocalizedGroups,
  getLocalizedProgram,
  getLocalizedCourse,
  getLocalizedCommittee,
  getLocalizedRole,
  getLocalizedStage,
  getLocalizedLegacyPage,
  getLocalizedLegacyTitle,
  getLocalizedAuditEntry,
} from "../lib/i18n";
import {
  groups,
  programs,
  courses,
  committees,
  roles,
  stages,
} from "../lib/catalog";
import legacy from "../lib/legacy.json";

function collectLeafPaths(obj: unknown, prefix = ""): string[] {
  if (Array.isArray(obj)) {
    return obj.flatMap((v, idx) => collectLeafPaths(v, `${prefix}.${idx}`));
  }
  if (obj && typeof obj === "object") {
    return Object.entries(obj).flatMap(([k, v]) =>
      collectLeafPaths(v, prefix ? `${prefix}.${k}` : k),
    );
  }
  return [prefix];
}

test("en and hi dictionaries have identical keys and non-empty strings", () => {
  const enKeys = collectLeafPaths(dictionaries.en);
  const hiKeys = collectLeafPaths(dictionaries.hi);
  assert.deepEqual(hiKeys, enKeys);

  for (const key of enKeys) {
    const enVal = translate("en", key);
    const hiVal = translate("hi", key);
    assert.ok(enVal.trim().length > 0, `empty en value for ${key}`);
    assert.ok(hiVal.trim().length > 0, `empty hi value for ${key}`);
  }
});

test("missing translation key falls back gracefully without throwing", () => {
  assert.equal(translate("hi", "nonexistent.section.missingKey"), "missingKey");
  assert.equal(translate("en", "another.missing_key"), "missing_key");
});

test("all catalog entities localize cleanly in Hindi", () => {
  const hiGroups = getLocalizedGroups("hi");
  assert.equal(hiGroups.length, groups.length);
  for (const g of hiGroups) {
    assert.match(g.name, /[\u0900-\u097F]/);
    for (const [label] of g.links) {
      assert.match(label, /[\u0900-\u097F]/);
    }
  }

  for (const p of programs) {
    const lp = getLocalizedProgram(p, "hi");
    assert.match(lp.name, /[\u0900-\u097F]/);
    assert.match(lp.description, /[\u0900-\u097F]/);
  }

  for (const c of courses) {
    const lc = getLocalizedCourse(c, "hi");
    assert.match(lc.name, /[\u0900-\u097F]/);
    assert.match(lc.description, /[\u0900-\u097F]/);
  }

  for (const cm of committees) {
    assert.match(getLocalizedCommittee(cm, "hi"), /[\u0900-\u097F]/);
  }

  for (const r of roles) {
    assert.match(getLocalizedRole(r, "hi"), /[\u0900-\u097F]/);
  }

  for (const st of stages) {
    assert.match(getLocalizedStage(st, "hi"), /[\u0900-\u097F]/);
  }
});

test("key institutional legacy pages have Hindi translations", () => {
  for (const slug of [
    "directorate",
    "founding-director-message",
    "at-a-glance",
    "internal-complaints-committee-icc",
    "disciplinary-committee",
    "sgrc",
    "rti",
    "official-forms-format",
    "officer-staff",
    "scholarships-offered",
    "reach-us",
    "cdsai",
    "research-scholars",
  ]) {
    const page = legacy.find((p) => p.slug === slug);
    assert.ok(page, `missing legacy slug ${slug}`);
    const localized = getLocalizedLegacyPage(page, "hi");
    assert.match(localized.title, /[\u0900-\u097F]/);
    assert.match(localized.text, /[\u0900-\u097F]/);
  }
});

test("all legacy directory pages have readable EN titles and Devanagari HI titles", () => {
  for (const page of legacy) {
    const enPage = getLocalizedLegacyPage(page, "en");
    assert.ok(
      enPage.title.trim().length > 0,
      `empty en title for ${page.slug}`,
    );
    assert.notEqual(enPage.title.trim(), ".", `dot title for ${page.slug}`);

    const hiPage = getLocalizedLegacyPage(page, "hi");
    assert.match(
      hiPage.title,
      /[\u0900-\u097F]/,
      `missing Devanagari title in getLocalizedLegacyPage for ${page.slug}: ${hiPage.title}`,
    );
    const dirTitle = getLocalizedLegacyTitle(page.slug, page.title, "hi");
    assert.match(
      dirTitle,
      /[\u0900-\u097F]/,
      `missing Devanagari title in getLocalizedLegacyTitle for ${page.slug}: ${dirTitle}`,
    );
  }
});

test("audit trail entries localize cleanly in Hindi and stay verbatim in English", () => {
  const samples = [
    "10:00:00 · Marks workbook imported",
    "10:01:00 · Accounts reconciled Hostel rent",
    "10:02:00 · Super Admin approved Central Library",
    "10:03:00 · Demo request created",
  ];
  for (const line of samples) {
    assert.equal(getLocalizedAuditEntry(line, "en"), line);
    const hiLine = getLocalizedAuditEntry(line, "hi");
    assert.match(hiLine, /[\u0900-\u097F]/);
    assert.ok(hiLine.startsWith(line.slice(0, 8)));
  }
});
