"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  Download,
  MapPin,
  ChevronDown,
  GraduationCap,
} from "lucide-react";
import {
  programs,
  programPath,
  courses,
  committees,
  slugify,
} from "@/lib/catalog";
import { download } from "@/lib/demo";
import { useDemo, useDocumentTitle, useI18n } from "./provider";
import { Modal, Login } from "./shell";
import { MarqueeRows } from "./marquee-rows";
import { GalleryCarousel } from "./gallery-carousel";
import { AnimatedWords } from "./site-motion";
import { PhotoChoreography } from "./photo-choreography";
import { LegacyBody } from "./legacy-blocks";
import { PageArt } from "./page-art";
import { PAGE_ART } from "@/lib/page-art";
import {
  getLocalizedCampusMarquee,
  getLocalizedCampusPhoto,
  getLocalizedClubCategory,
  getLocalizedCommittee,
  getLocalizedCourse,
  getLocalizedLegacyPage,
  getLocalizedLegacyTitle,
  getLocalizedNews,
  getLocalizedProgram,
  getLocalizedStatus,
  getLocalizedTender,
  lookupRaw,
} from "@/lib/i18n";

export type Legacy = {
  slug: string;
  title: string;
  text: string;
  links: { label: string; url: string }[];
  images: string[];
  source: string;
};

export function PageHero({
  title,
  kicker,
  description,
}: {
  title: string;
  kicker?: string;
  description?: string;
}) {
  const { t } = useI18n();
  const resolvedKicker = kicker || t("header.exploreKicker");
  const cleanKicker = resolvedKicker.replace(/^EXPLORE\s+/i, "");

  useDocumentTitle(title ? `${title} | ${t("common.instituteShort")}` : "");

  return (
    <section className="page-hero">
      <div className="breadcrumb">
        <Link href="/">{t("common.home")}</Link>
        <span>/</span>
        {cleanKicker}
      </div>
      <h1>
        <AnimatedWords text={title} />
      </h1>
      {description && <p>{description}</p>}
    </section>
  );
}

export function ProgramBrowser({ code }: { code?: string }) {
  const [level, setLevel] = useState("All");
  const [q, setQ] = useState("");
  const { lang, t } = useI18n();
  const rawProgram = programs.find((p) => p.code === code);
  const p = rawProgram ? getLocalizedProgram(rawProgram, lang) : undefined;
  const qLower = q.toLowerCase();

  return (
    <>
      <PageHero
        title={p ? `${p.degree} ${p.name}` : t("academics.defaultTitle")}
        kicker={t("academics.kicker")}
        description={p?.description || t("academics.defaultDescription")}
      />
      <section className="section">
        {p ? (
          <>
            <div className="fact-grid">
              <div>
                <span>{t("academics.degree")}</span>
                <strong>{p.degree}</strong>
              </div>
              <div>
                <span>{t("academics.level")}</span>
                <strong>{t(`common.levels.${p.level}`)}</strong>
              </div>
              <div>
                <span>{t("academics.duration")}</span>
                <strong>
                  {p.duration}
                  {p.code === "phd" ? "+" : ""} {t("common.yearsLower")}
                </strong>
              </div>
              <div>
                <span>{t("academics.learning")}</span>
                <strong>{t("academics.onCampus")}</strong>
              </div>
            </div>
            <div className="two-col">
              <article>
                <h2>{t("academics.foundationTitle")}</h2>
                <p>
                  {p.description} {t("academics.foundationBody")}
                </p>
                <h3>{t("academics.admissionPathway")}</h3>
                <p>
                  {p.level === "Undergraduate"
                    ? t("academics.pathwayUG")
                    : p.code === "mtech-cs"
                      ? t("academics.pathwayMtech")
                      : t("academics.pathwayOther")}{" "}
                  {t("academics.eligibilityNote")}
                </p>
                <Link className="btn" href="/admissions">
                  {t("academics.admissionGuide")} <ArrowUpRight size={17} />
                </Link>
              </article>
              <div className="panel">
                <h3>{t("academics.yourResources")}</h3>
                {[
                  [
                    t("academics.exploreCurriculum"),
                    "/academics/course-structure",
                  ],
                  [t("academics.academicCalendar"), "/academics/calendar"],
                  [t("academics.feesScholarships"), "/academics/fees"],
                  [t("academics.meetFaculty"), "/people/faculty"],
                ].map(([n, href]) => (
                  <Link className="list-link" key={href} href={href}>
                    {n}
                    <ArrowRight size={17} />
                  </Link>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="filter-bar">
              <div className="tabs">
                {["All", "Undergraduate", "Postgraduate", "Doctoral"].map(
                  (l) => (
                    <button
                      key={l}
                      className={level === l ? "selected" : ""}
                      onClick={() => setLevel(l)}
                    >
                      {l === "All" ? t("common.all") : t(`common.levels.${l}`)}
                    </button>
                  ),
                )}
              </div>
              <label className="search-input">
                <Search size={18} />
                <input
                  aria-label={t("academics.searchAria")}
                  placeholder={t("academics.searchPlaceholder")}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </label>
            </div>
            <div className="program-grid">
              {programs
                .filter((raw) => {
                  const lp = getLocalizedProgram(raw, lang);
                  return (
                    (level === "All" || raw.level === level) &&
                    `${raw.name} ${raw.degree} ${lp.name} ${lp.degree}`
                      .toLowerCase()
                      .includes(qLower)
                  );
                })
                .map((raw) => {
                  const lp = getLocalizedProgram(raw, lang);
                  return (
                    <Link
                      key={raw.code}
                      className="program-card"
                      href={programPath(raw)}
                    >
                      <div className="card-top">
                        <GraduationCap />
                        <ArrowUpRight />
                      </div>
                      <span className="eyebrow">
                        {lp.degree} · {lp.duration} {t("common.years")}
                      </span>
                      <h3>{lp.name}</h3>
                      <p>{lp.description}</p>
                      <span className="text-link">
                        {t("academics.exploreProgramArrow")}
                      </span>
                    </Link>
                  );
                })}
            </div>
          </>
        )}
      </section>
    </>
  );
}

export function Curriculum() {
  const [program, setProgram] = useState("csai");
  const [semester, setSemester] = useState("3");
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("All");
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const { data } = useDemo();
  const { lang, t } = useI18n();

  const rawSelected = courses.find((c) => c.code === selectedCode) || null;
  const selected = rawSelected ? getLocalizedCourse(rawSelected, lang) : null;
  const syllabusText =
    selected &&
    selected.code === "CS301" &&
    data.syllabus &&
    data.syllabus !== courses[0].description
      ? data.syllabus
      : selected?.description || "";
  const currentProgram = programs.find((p) => p.code === program)!;
  const localizedCurrentProgram = getLocalizedProgram(currentProgram, lang);
  const qLower = q.toLowerCase();

  return (
    <>
      <PageHero
        title={t("curriculum.title")}
        kicker={t("curriculum.kicker")}
        description={t("curriculum.description")}
      />
      <section className="section">
        <div className="demo-note">{t("curriculum.demoNote")}</div>
        <div className="filter-bar">
          <label>
            {t("curriculum.programLabel")}
            <select
              value={program}
              onChange={(e) => {
                setProgram(e.target.value);
                setSemester("1");
              }}
            >
              {programs.map((raw) => {
                const lp = getLocalizedProgram(raw, lang);
                return (
                  <option key={raw.code} value={raw.code}>
                    {lp.degree} {lp.name}
                  </option>
                );
              })}
            </select>
          </label>
          <label>
            {t("curriculum.semesterLabel")}
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              {Array.from({ length: currentProgram.duration * 2 }, (_, i) => (
                <option key={i} value={String(i + 1)}>
                  {i + 1}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("curriculum.subjectTypeLabel")}
            <select value={kind} onChange={(e) => setKind(e.target.value)}>
              {["All", "Core", "Elective"].map((s) => (
                <option key={s} value={s}>
                  {t(`common.courseArea.${s}`)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("curriculum.findSubjectLabel")}
            <input
              placeholder={t("curriculum.findSubjectPlaceholder")}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
        </div>
        <div className="section-heading">
          <h2>{t("curriculum.semesterHeading", { n: semester })}</h2>
          <button className="btn secondary" onClick={() => window.print()}>
            <Download size={17} /> {t("curriculum.printPdf")}
          </button>
        </div>
        <p className="muted">
          {t("curriculum.illustrativeMeta", {
            program: localizedCurrentProgram.name,
          })}
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t("curriculum.colCourse")}</th>
                <th>{t("curriculum.colSubject")}</th>
                <th>{t("curriculum.colType")}</th>
                <th>{t("curriculum.colLtp")}</th>
                <th>{t("curriculum.colCredits")}</th>
                <th>{t("curriculum.colDetails")}</th>
              </tr>
            </thead>
            <tbody>
              {courses
                .filter((raw) => {
                  const lc = getLocalizedCourse(raw, lang);
                  return (
                    (kind === "All" || raw.area === kind) &&
                    `${raw.name} ${raw.code} ${lc.name}`
                      .toLowerCase()
                      .includes(qLower)
                  );
                })
                .map((raw) => {
                  const c = getLocalizedCourse(raw, lang);
                  return (
                    <tr key={c.code}>
                      <td className="mono">{c.code}</td>
                      <td>
                        <strong>{c.name}</strong>
                      </td>
                      <td>
                        <span className="badge">{c.areaLabel}</span>
                      </td>
                      <td>{c.ltp}</td>
                      <td>{c.credits}</td>
                      <td>
                        <button
                          className="text-link"
                          onClick={() => setSelectedCode(c.code)}
                        >
                          {t("curriculum.syllabusBtn")}{" "}
                          <ArrowUpRight size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
        <Modal
          title={selected?.name || t("curriculum.subjectDetailsFallback")}
          open={!!selected}
          onOpenChange={(v) => !v && setSelectedCode(null)}
        >
          {selected && (
            <>
              <span className="badge">
                {t("curriculum.badgeCredits", {
                  code: selected.code,
                  credits: selected.credits,
                })}
              </span>
              <h3>{t("curriculum.whatYouLearn")}</h3>
              <p>{syllabusText}</p>
              <h3>{t("curriculum.prerequisites")}</h3>
              <p>{selected.prerequisite}</p>
              <h3>{t("curriculum.assessmentHeading")}</h3>
              <p>{t("curriculum.assessmentText")}</p>
              <button
                className="btn secondary"
                onClick={() =>
                  download(
                    `${selected.code}-syllabus.txt`,
                    `${selected.name}\n${t("curriculum.syllabusFileHeader")}\n${syllabusText}\n${t("curriculum.syllabusFilePrereq")}: ${selected.prerequisite}`,
                  )
                }
              >
                <Download size={16} /> {t("curriculum.downloadSyllabus")}
              </button>
            </>
          )}
        </Modal>
      </section>
    </>
  );
}

export function Admissions() {
  const [tab, setTab] = useState("Undergraduate");
  const { t } = useI18n();
  return (
    <>
      <PageHero
        title={t("admissions.title")}
        kicker={t("admissions.kicker")}
        description={t("admissions.description")}
      />
      <section className="section">
        <div className="tabs">
          {["Undergraduate", "Postgraduate", "Doctoral"].map((lvl) => (
            <button
              className={tab === lvl ? "selected" : ""}
              key={lvl}
              onClick={() => setTab(lvl)}
            >
              {t(`common.levels.${lvl}`)}
            </button>
          ))}
        </div>
        <div className="two-col">
          <div>
            <h2>{t("admissions.clearPath")}</h2>
            {[0, 1, 2, 3].map((i) => (
              <div className="step" key={i}>
                <b>0{i + 1}</b>
                <div>
                  <h3>{t(`admissions.steps.${tab}.${i}`)}</h3>
                  <p>{t(`admissions.stepDescs.${i}`)}</p>
                </div>
              </div>
            ))}
          </div>
          <aside className="panel">
            <h3>{t("admissions.panelTitle")}</h3>
            <p>{t("admissions.panelDesc")}</p>
            {[
              [t("admissions.programCatalog"), "/academics"],
              [t("admissions.feeStructure"), "/academics/fees"],
              [t("admissions.scholarships"), "/legacy/scholarships-offered"],
              [t("admissions.contactAdmissions"), "/contact"],
            ].map(([n, p]) => (
              <Link className="list-link" key={p} href={p}>
                {n}
                <ArrowUpRight size={16} />
              </Link>
            ))}
            <a
              className="btn"
              href={
                tab === "Undergraduate"
                  ? "https://josaa.nic.in/"
                  : tab === "Postgraduate"
                    ? "https://ccmt.admissions.nic.in/"
                    : "https://iiitl.ac.in/index.php/phd-advertisement-3/"
              }
              target="_blank"
              rel="noreferrer"
            >
              {t("admissions.officialInfoCta")} <ArrowUpRight size={17} />
            </a>
          </aside>
        </div>
        <h2>{t("admissions.faqHeading")}</h2>
        {[0, 1, 2].map((i) => (
          <details key={i}>
            <summary>
              {t(`admissions.faqs.${i}.q`)}
              <ChevronDown size={18} />
            </summary>
            <p>{t(`admissions.faqs.${i}.a`)}</p>
          </details>
        ))}
      </section>
    </>
  );
}

export function Calendar() {
  const [month, setMonth] = useState(9);
  const { lang, t } = useI18n();
  const events = [
    { date: "2026-09-14", type: "Academic" },
    { date: "2026-10-02", type: "Holiday" },
    { date: "2026-10-12", type: "Research" },
    { date: "2026-11-23", type: "Academic" },
    { date: "2026-12-21", type: "Research" },
  ].map((e) => ({
    ...e,
    title: t(`calendar.events.${e.date}`),
    typeLabel: t(`calendar.eventTypes.${e.type}`),
  }));
  const visible = events.filter((e) => +e.date.slice(5, 7) === month);
  const weekdays = (lookupRaw(lang, "calendar.weekdays") as string[]) || [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ];

  return (
    <>
      <PageHero
        title={t("calendar.title")}
        kicker={t("calendar.kicker")}
        description={t("calendar.description")}
      />
      <section className="section">
        <div className="demo-note">{t("calendar.demoNote")}</div>
        <div className="filter-bar">
          <label>
            {t("calendar.monthLabel")}
            <select value={month} onChange={(e) => setMonth(+e.target.value)}>
              {Array.from({ length: 12 }, (_, i) => (
                <option value={i + 1} key={i}>
                  {new Date(2026, i).toLocaleString(
                    lang === "hi" ? "hi-IN" : "en",
                    { month: "long" },
                  )}{" "}
                  2026
                </option>
              ))}
            </select>
          </label>
          <button
            className="btn secondary"
            onClick={() =>
              download(
                "iiitl-demo-calendar.ics",
                `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//IIITL//Demo//EN\r\n${visible.map((e) => `BEGIN:VEVENT\r\nUID:${e.date}-demo@iiitl.local\r\nDTSTAMP:20260929T000000Z\r\nDTSTART;VALUE=DATE:${e.date.replaceAll("-", "")}\r\nSUMMARY:[DEMO] ${e.title}\r\nEND:VEVENT`).join("\r\n")}\r\nEND:VCALENDAR`,
                "text/calendar",
              )
            }
          >
            <Download size={16} /> {t("calendar.exportIcs")}
          </button>
        </div>
        <div className="calendar-grid">
          {weekdays.map((d) => (
            <b key={d}>{d}</b>
          ))}
          {Array.from(
            { length: new Date(2026, month - 1, 1).getDay() },
            (_, i) => (
              <div key={`b${i}`} className="calendar-empty" />
            ),
          )}
          {Array.from(
            { length: new Date(2026, month, 0).getDate() },
            (_, i) => (
              <div key={i}>
                <span>{i + 1}</span>
                {visible
                  .filter((e) => +e.date.slice(8) === i + 1)
                  .map((e) => (
                    <small key={e.date}>{e.title}</small>
                  ))}
              </div>
            ),
          )}
        </div>
        <h2>{t("calendar.onCalendar")}</h2>
        {visible.length ? (
          visible.map((e) => (
            <div className="list-link" key={e.date}>
              <span>
                <span className="badge">{e.typeLabel}</span> {e.title}
              </span>
              <time>{e.date}</time>
            </div>
          ))
        ) : (
          <p>{t("calendar.noEvents")}</p>
        )}
      </section>
    </>
  );
}

export function Tenders() {
  const { data } = useDemo();
  const { lang, t } = useI18n();
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const rawTender = data.tenders.find((item) => item.id === selected);
  const tender = rawTender ? getLocalizedTender(rawTender, lang) : undefined;
  const qLower = q.toLowerCase();

  return (
    <>
      <PageHero
        title={t("tenders.title")}
        kicker={t("tenders.kicker")}
        description={t("tenders.description")}
      />
      <section className="section">
        <div className="demo-note">{t("tenders.demoNote")}</div>
        <div className="filter-bar">
          <div className="tabs">
            {["All", "Active", "Extended", "Archived", "Corrigenda"].map(
              (s) => (
                <button
                  className={filter === s ? "selected" : ""}
                  key={s}
                  onClick={() => setFilter(s)}
                >
                  {s === "All" ? t("common.all") : getLocalizedStatus(s, lang)}
                </button>
              ),
            )}
          </div>
          <label className="search-input">
            <Search size={16} />
            <input
              placeholder={t("tenders.searchPlaceholder")}
              aria-label={t("tenders.searchAria")}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
        </div>
        {data.tenders
          .filter((raw) => {
            const lt = getLocalizedTender(raw, lang);
            return (
              (filter === "All" ||
                (filter === "Corrigenda"
                  ? !!raw.corrigenda
                  : raw.status === filter)) &&
              `${raw.title} ${raw.id} ${lt.title}`
                .toLowerCase()
                .includes(qLower)
            );
          })
          .map((raw) => {
            const item = getLocalizedTender(raw, lang);
            const days = Math.max(
              0,
              Math.ceil(
                (new Date(item.closing + "T23:59:59+05:30").getTime() -
                  Date.now()) /
                  86400000,
              ),
            );
            return (
              <button
                className="tender-card"
                key={item.id}
                onClick={() => setSelected(item.id)}
              >
                <div>
                  <span className="mono">{item.id}</span>
                  <h3>{item.title}</h3>
                  <span>
                    {t("tenders.closingMeta", { date: item.closing, days })}
                  </span>
                </div>
                <span className="badge green">
                  {getLocalizedStatus(item.status, lang)}
                </span>
                <ArrowUpRight />
              </button>
            );
          })}
        <a
          className="text-link"
          href="https://gem.gov.in/"
          target="_blank"
          rel="noreferrer"
        >
          {t("tenders.gemLink")} <ArrowUpRight size={17} />
        </a>
        <Modal
          title={tender?.title || t("tenders.modalFallback")}
          open={!!tender}
          onOpenChange={(v) => !v && setSelected(null)}
        >
          {tender && (
            <>
              <span className="badge">{tender.id}</span>
              <p>{tender.description}</p>
              <p>{t("tenders.closingDateLabel", { date: tender.closing })}</p>
              {tender.corrigenda && (
                <div className="demo-note">
                  <strong>{t("tenders.corrigendum")}</strong>
                  <p>{tender.corrigenda}</p>
                </div>
              )}
              <button
                className="btn secondary"
                onClick={() =>
                  download(
                    `${tender.id.replaceAll("/", "-")}.txt`,
                    `${t("tenders.downloadHeader")}\n${tender.title}\n${tender.description}\n${t("tenders.closingDateLabel", { date: tender.closing })}\n${tender.corrigenda}`,
                  )
                }
              >
                <Download size={16} /> {t("tenders.downloadNotice")}
              </button>
            </>
          )}
        </Modal>
      </section>
    </>
  );
}

export function ContactForm({ grievance = false }: { grievance?: boolean }) {
  const { update, toast } = useDemo();
  const { lang, t } = useI18n();
  const [done, setDone] = useState("");
  const topicsPath = grievance
    ? "contact.grievanceTopics"
    : "contact.enquiryTopics";
  const topics = (lookupRaw(lang, topicsPath) as string[]) || [];
  const topicsEn = (lookupRaw("en", topicsPath) as string[]) || topics;

  return (
    <form
      className="panel"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const id = `REQ-${Date.now().toString().slice(-7)}`;
        update(
          (d) => ({
            ...d,
            requests: [
              ...d.requests,
              {
                id,
                type: grievance ? "Grievance" : "Enquiry",
                text: String(f.get("message")),
                status: "Submitted",
              },
            ],
          }),
          "Demo request created",
        );
        setDone(id);
        toast(t("contact.savedToast"));
        e.currentTarget.reset();
      }}
    >
      <h3>
        {grievance
          ? t("contact.formGrievanceTitle")
          : t("contact.formConnectTitle")}
      </h3>
      <p className="muted">{t("contact.formNote")}</p>
      {!grievance && (
        <label>
          {t("contact.yourName")}
          <input name="name" required />
        </label>
      )}
      <label>
        {t("contact.email")} {grievance ? t("contact.emailOptional") : ""}
        <input name="email" type="email" required={!grievance} />
      </label>
      <label>
        {t("contact.regarding")}
        <select name="topic">
          {topics.map((topic, idx) => {
            const val = topicsEn[idx] || topic;
            return (
              <option key={val} value={val}>
                {topic}
              </option>
            );
          })}
        </select>
      </label>
      <label>
        {t("contact.yourMessage")}
        <textarea name="message" rows={5} required minLength={10} />
      </label>
      <button className="btn">
        {t("contact.submitBtn")} <ArrowRight size={16} />
      </button>
      {done && (
        <p role="status" className="success">
          {t("contact.savedStatus", { id: done })}
        </p>
      )}
    </form>
  );
}

export function Contact() {
  const { t } = useI18n();
  return (
    <>
      <PageHero
        title={t("contact.title")}
        kicker={t("contact.kicker")}
        description={t("contact.description")}
      />
      <section className="section two-col">
        <div>
          <MapPin size={32} />
          <h2>{t("contact.heading")}</h2>
          <p>
            {t("contact.address1")}
            <br />
            {t("contact.address2")}
            <br />
            {t("contact.address3")}
          </p>
          <a
            className="btn secondary"
            href="https://www.google.com/maps/search/?api=1&query=IIIT+Lucknow"
            target="_blank"
            rel="noreferrer"
          >
            {t("contact.openDirections")} <ArrowUpRight size={18} />
          </a>
          <div className="contact-photo">
            <img
              src="/assets/images/homepage/institute-pic-f.jpg"
              alt={t("contact.buildingAlt")}
            />
          </div>
          <Link className="text-link" href="/legacy/reach-us">
            {t("contact.directoryLink")} <ArrowRight size={16} />
          </Link>
        </div>
        <ContactForm />
      </section>
    </>
  );
}

export function LegacyPage({
  page,
  title,
  isNirf = false,
}: {
  page: Legacy | null;
  title: string;
  isNirf?: boolean;
}) {
  const { lang, t } = useI18n();
  const localizedPage = page ? getLocalizedLegacyPage(page, lang) : null;
  const resolvedTitle = isNirf
    ? t("legacy.nirfTitle")
    : localizedPage?.title || title;
  const art = page ? PAGE_ART[page.slug as keyof typeof PAGE_ART] : undefined;

  return (
    <>
      <PageHero title={resolvedTitle} kicker={t("legacy.kicker")} />
      <section className="section">
        <div className="legacy-layout">
          <article className="prose">
            {art ? (
              <PageArt name={art} />
            ) : (
              localizedPage?.images[0] && (
                <img
                  className="legacy-image"
                  src={localizedPage.images[0]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                />
              )
            )}
            {localizedPage?.text ? (
              <LegacyBody text={localizedPage.text} />
            ) : (
              <>
                <h2>{resolvedTitle}</h2>
                <p>
                  {t("legacy.fallbackBody", {
                    title:
                      lang === "hi"
                        ? resolvedTitle
                        : resolvedTitle.toLowerCase(),
                  })}
                </p>
                <div className="demo-note">{t("legacy.pendingNote")}</div>
              </>
            )}
            {localizedPage && (
              <a
                className="text-link"
                href={localizedPage.source}
                target="_blank"
                rel="noreferrer"
              >
                {t("legacy.viewOriginal")} <ArrowUpRight size={17} />
              </a>
            )}
          </article>
          <aside className="panel">
            <h3>{t("legacy.resourcesHeading")}</h3>
            {localizedPage?.links.length ? (
              localizedPage.links.map((l, i) => (
                <a
                  className="list-link"
                  key={i}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.label}
                  <ArrowUpRight size={16} />
                </a>
              ))
            ) : (
              <>
                <Link className="list-link" href="/forms">
                  {t("legacy.formsDownloads")} <ArrowUpRight size={16} />
                </Link>
                <Link className="list-link" href="/contact">
                  {t("legacy.contactInstitute")} <ArrowUpRight size={16} />
                </Link>
              </>
            )}
            <p className="muted small">{t("legacy.sourceDisclaimer")}</p>
          </aside>
        </div>
        {/ICC|SGRC|Ragging|grievance/i.test(title) && <ContactForm grievance />}
      </section>
    </>
  );
}

export function NewsPage({
  items,
}: {
  items: {
    title: string;
    slug: string;
    date: string;
    text: string;
    source: string;
  }[];
}) {
  const { data } = useDemo();
  const { lang, t } = useI18n();
  const [q, setQ] = useState("");
  const [limit, setLimit] = useState(12);
  const qLower = q.toLowerCase();
  const matches = items
    .map((raw) => ({ raw, localized: getLocalizedNews(raw, lang) }))
    .filter(
      ({ raw, localized }) =>
        raw.title.toLowerCase().includes(qLower) ||
        localized.title.toLowerCase().includes(qLower),
    );

  return (
    <>
      <PageHero title={t("news.title")} kicker={t("news.kicker")} />
      <section className="section">
        <label className="search-input">
          <Search size={18} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label={t("news.searchAria")}
            placeholder={t("news.searchPlaceholder")}
          />
        </label>
        {data.notices.map((n, i) => (
          <article className="tender-card" key={i}>
            <div>
              <span className="badge">{t("news.demoPublication")}</span>
              <h3>{n.title}</h3>
              <p>{n.body}</p>
            </div>
          </article>
        ))}
        <div className="news-grid">
          {matches.slice(0, limit).map(({ localized: n }) => (
            <Link href={`/news/${n.slug}`} className="news-card" key={n.slug}>
              <time>{n.date}</time>
              <h3>{n.title}</h3>
              <span className="text-link">
                {t("news.readNotice")} <ArrowUpRight size={17} />
              </span>
            </Link>
          ))}
        </div>
        {matches.length === 0 && (
          <p className="empty-state">{t("news.noMatches")}</p>
        )}
        {matches.length > limit && (
          <button
            className="btn secondary"
            onClick={() => setLimit((n) => n + 12)}
          >
            {t("news.showMore", { count: matches.length - limit })}
          </button>
        )}
      </section>
    </>
  );
}

export function NewsDetail({
  item,
}: {
  item: {
    title: string;
    slug: string;
    date: string;
    text: string;
    source: string;
  };
}) {
  const { lang, t } = useI18n();
  const n = getLocalizedNews(item, lang);
  return (
    <>
      <PageHero
        title={n.title}
        kicker={t("news.kicker")}
        description={n.date}
      />
      <article className="section prose">
        <p>{n.text || t("news.detailFallback")}</p>
        <a
          className="btn secondary"
          href={n.source}
          target="_blank"
          rel="noreferrer"
        >
          {t("news.officialNoticeCta")}
        </a>
      </article>
    </>
  );
}

export function DemoAbout() {
  const { t } = useI18n();
  return (
    <>
      <PageHero title={t("demoAbout.title")} kicker={t("demoAbout.kicker")} />
      <article className="section prose">
        <h2>{t("demoAbout.heading")}</h2>
        <p>{t("demoAbout.p1")}</p>
        <p>{t("demoAbout.p2")}</p>
        <h3>{t("demoAbout.subHeading")}</h3>
        <p>{t("demoAbout.p3")}</p>
        <Link href="/" className="text-link">
          {t("demoAbout.exploreLink")}
        </Link>
      </article>
    </>
  );
}

const CAMPUS_MARQUEE = [
  {
    kicker: "Clubs",
    title: "Find your people",
    href: "/campus-life/clubs",
    thumbnail: "/assets/images/dsc_0650.jpg",
  },
  {
    kicker: "Sports",
    title: "Bring your A-game",
    href: "/campus-life/sports",
    thumbnail: "/assets/images/table_tennis_team.jpg",
  },
  {
    kicker: "Convocation",
    title: "A thousand little moments",
    href: "/campus-life/gallery",
    thumbnail: "/assets/images/convocation-pics.jpg",
  },
  {
    kicker: "Hostels",
    title: "Your home on campus",
    href: "/campus-life/hostels",
    thumbnail: "/assets/images/girls_hostel_galary_2.jpg",
  },
  {
    kicker: "Wellbeing",
    title: "Space to be heard",
    href: "/campus-life/counselling",
    thumbnail: "/assets/images/reception_area.jpg",
  },
  {
    kicker: "Culture",
    title: "Equinox, every year",
    href: "/campus-life/cultural",
    thumbnail: "/assets/images/equinox1.jpg",
  },
];

function CampusChoreography() {
  const { t } = useI18n();
  return (
    <PhotoChoreography
      label={t("campus.choreoLabel")}
      images={{
        topLeft: "/assets/images/girls_hostel_galary_2.jpg",
        topRight: "/assets/images/homepage/institute-pic-f.jpg",
        bottomLeft: "/assets/images/lab2_1.jpg",
        bottomRight: "/assets/images/convocation-pics.jpg",
      }}
    />
  );
}

const CAMPUS_PHOTOS = [
  {
    src: "/assets/images/convocation-pics.jpg",
    alt: "Convocation celebrations on the main ground",
    title: "Convocation",
    subtitle: "The day the class of the year walks out",
  },
  {
    src: "/assets/images/dsc_0650.jpg",
    alt: "Students taking part in Equinox",
    title: "Equinox",
    subtitle: "The annual socio-cultural-technical festival",
  },
  {
    src: "/assets/images/lab2_1.jpg",
    alt: "Students working in a laboratory",
    title: "In the lab",
    subtitle: "Where theory gets its hands dirty",
  },
  {
    src: "/assets/images/table_tennis_team.jpg",
    alt: "The institute table tennis team",
    title: "Table tennis",
    subtitle: "A little friendly rivalry",
  },
  {
    src: "/assets/images/girls_hostel_galary_2.jpg",
    alt: "Life in the girls hostel",
    title: "Hostel life",
    subtitle: "Home between terms",
  },
  {
    src: "/assets/images/reception_area.jpg",
    alt: "Reception and common area at the institute",
    title: "Common ground",
    subtitle: "Between classes, everyone ends up here",
  },
  {
    src: "/assets/images/iiitl_building.jpg",
    alt: "The institute building at night",
    title: "The campus",
    subtitle: "The place, after hours",
  },
  {
    src: "/assets/images/republic_day22.jpg",
    alt: "Republic Day celebrations on campus",
    title: "Republic Day",
    subtitle: "Flags, speeches and a full campus",
  },
];

function CampusCoverflow() {
  const [open, setOpen] = useState<{ src: string; alt: string } | null>(null);
  const { lang, t } = useI18n();
  const slides = CAMPUS_PHOTOS.map((photo) =>
    getLocalizedCampusPhoto(photo, lang),
  );
  return (
    <div className="marquee-wrap">
      <h2>
        {t("campus.coverflowHeadingPre")}{" "}
        <em>{t("campus.coverflowHeadingAccent")}</em>
      </h2>
      <GalleryCarousel
        slides={slides}
        autoRotate={3000}
        label={t("campus.coverflowLabel")}
        onSelect={(slide) => setOpen({ src: slide.src, alt: slide.alt })}
      />
      <Modal
        title={open?.alt || t("campus.photoModalFallback")}
        open={!!open}
        onOpenChange={(v) => !v && setOpen(null)}
      >
        {open && (
          <img className="lightbox-image" src={open.src} alt={open.alt} />
        )}
      </Modal>
    </div>
  );
}

function CampusMarquee() {
  const { lang, t } = useI18n();
  const cards = CAMPUS_MARQUEE.map((card) =>
    getLocalizedCampusMarquee(card, lang),
  );
  return (
    <div className="marquee-wrap">
      <h2>
        {t("campus.marqueeHeadingPre")}{" "}
        <em>{t("campus.marqueeHeadingAccent")}</em>
      </h2>
      <MarqueeRows cards={cards} />
    </div>
  );
}

export function Landing({ type }: { type: string }) {
  const { t } = useI18n();
  return (
    <>
      <PageHero
        title={t(`landing.titles.${type}`)}
        kicker={t(`landing.kickers.${type}`)}
      />
      <LandingBody type={type} />
    </>
  );
}

export function LandingBody({ type }: { type: string }) {
  const { lang, t } = useI18n();
  const isCampus = type === "campus-life";
  const isResearch = type === "research";
  const isGovern = type === "governance";

  const hrefsByType: Record<string, string[]> = {
    "campus-life": [
      "/campus-life/clubs",
      "/campus-life/hostels",
      "/campus-life/counselling",
      "/campus-life/gallery",
    ],
    research: [
      "/research/cdsai",
      "/research/wcarl",
      "/research/create",
      "/research/publications",
    ],
    careers: [
      "/legacy/faculty-positions",
      "/legacy/advertisement-for-non-teaching",
      "/legacy/project-vacancy",
    ],
    about: ["/people/faculty", "/academics", "/contact"],
  };

  const cards: [string, string, string][] = isGovern
    ? committees.map((c) => [
        getLocalizedCommittee(c, lang),
        t("landing.committeeCardDesc"),
        `/governance/${slugify(c)}`,
      ])
    : (hrefsByType[type] || hrefsByType.about).map((href, idx) => {
        const cardKey = type in hrefsByType ? type : "about";
        return [
          t(`landing.cards.${cardKey}.${idx}.title`),
          t(`landing.cards.${cardKey}.${idx}.desc`),
          href,
        ];
      });

  return (
    <>
      <section className="section">
        {isCampus && (
          <img
            className="wide-photo"
            src="/assets/images/convocation-pics.jpg"
            alt={t("campus.widePhotoAlt")}
          />
        )}
        {isCampus && <CampusCoverflow />}
        {isCampus && <CampusMarquee />}
        {isCampus && <CampusChoreography />}
        {type === "placements" && (
          <div className="two-col">
            <div>
              <h2>{t("landing.placementsHeading")}</h2>
              <p>{t("landing.placementsBody")}</p>
              <a
                className="btn"
                href="https://placements.iiitl.ac.in/"
                target="_blank"
                rel="noreferrer"
              >
                {t("landing.placementsPortalCta")} <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="panel">
              <h3>{t("landing.forRecruiters")}</h3>
              <p>{t("landing.forRecruitersBody")}</p>
              <Link href="/contact" className="text-link">
                {t("landing.contactIndustry")}
              </Link>
            </div>
          </div>
        )}
        <div className="resource-grid">
          {cards.map(([n, d, p]) => (
            <Link className="resource-card" href={p} key={p}>
              <ArrowUpRight />
              <h3>{n}</h3>
              <p>{d}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export function Clubs({ club }: { club?: string }) {
  const { lang, t } = useI18n();
  const clubs = [
    ["Axios", "Technical community", "axios"],
    ["Zephyr", "Dance society", "zephyr"],
    ["Goonj", "Drama society", "goonj"],
    ["Utkrisht", "Fine arts society", "utkrisht"],
    ["After Dark", "Photography society", "after-dark"],
    ["Estrella", "Music society", "estrella"],
    ["Crotonia", "Literary society", "crotonia"],
    ["Eifer", "Sports community", "eifer"],
    ["E-Cell", "Entrepreneurship", "e-cell"],
  ];
  return (
    <>
      <PageHero
        title={
          club
            ? clubs.find((c) => c[2] === club)?.[0] || t("clubs.fallbackClub")
            : t("clubs.defaultTitle")
        }
        kicker={t("clubs.kicker")}
        description={t("clubs.description")}
      />
      <section className="section resource-grid">
        {clubs
          .filter((c) => !club || c[2] === club)
          .map(([n, d, s]) => (
            <div className="resource-card" key={s}>
              <span className="eyebrow">
                {getLocalizedClubCategory(s, d, lang)}
              </span>
              <h2>{n}</h2>
              <p>{t("clubs.cardDesc")}</p>
              {club ? (
                <>
                  <Link className="text-link" href="/news">
                    {t("clubs.findEvents")}
                  </Link>
                  <Login
                    trigger={
                      <button className="btn secondary">
                        {t("clubs.exploreStudent")}
                      </button>
                    }
                  />
                </>
              ) : (
                <Link className="text-link" href={`/campus-life/clubs/${s}`}>
                  {t("clubs.exploreCommunity")} <ArrowUpRight size={16} />
                </Link>
              )}
            </div>
          ))}
      </section>
    </>
  );
}

export function Directory({
  pages,
}: {
  pages: { title: string; slug: string }[];
}) {
  const [q, setQ] = useState("");
  const { lang, t } = useI18n();
  const qLower = q.toLowerCase();

  return (
    <>
      <PageHero title={t("directory.title")} kicker={t("directory.kicker")} />
      <section className="section">
        <label className="search-input">
          <Search size={18} />
          <input
            placeholder={t("directory.searchPlaceholder")}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <div className="resource-grid">
          {pages
            .map((p) => ({
              ...p,
              localizedTitle: getLocalizedLegacyTitle(p.slug, p.title, lang),
            }))
            .filter(
              (p) =>
                p.title.toLowerCase().includes(qLower) ||
                p.localizedTitle.toLowerCase().includes(qLower),
            )
            .map((p) => (
              <Link
                className="list-link"
                key={p.slug}
                href={`/legacy/${p.slug}`}
              >
                {p.localizedTitle}
                <ArrowUpRight size={15} />
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}
