"use client";
import Link from "next/link";
import { useState } from "react";
import { Search, ArrowUpRight, Mail, UserRound } from "lucide-react";
import { PageHero } from "./public-pages";
import faculty from "@/lib/faculty.json";
import { FacultyCarousel, type FacultySlide } from "./faculty-carousel";
import { useI18n } from "./provider";
import { getLocalizedFaculty, getLocalizedFacultyHighlight } from "@/lib/i18n";

/* Highlights for the carousel, drawn from real directory entries. */
const FACULTY_HIGHLIGHTS: FacultySlide[] = [
  {
    id: "rahul-kumar-verma",
    stat: "Head of Department, Computer Science",
    quote:
      "Teaching and research in computing, with the department carrying the institute's core computer science programme and its industry-facing work.",
    author: "Dr. Rahul Kumar Verma",
    role: "Assistant Professor",
    defaultImage: "/assets/images/dr.jpg",
    alt: "Dr. Rahul Kumar Verma",
  },
  {
    id: "nishu-gupta",
    stat: "Head of Department, Information Technology",
    quote:
      "Postdoctoral research at NTNU in Norway and VTT in Finland, bringing an international perspective to how technology is taught here.",
    author: "Dr. Nishu Gupta",
    role: "Assistant Professor",
    defaultImage: "/assets/images/dr_1.png",
    alt: "Dr. Nishu Gupta",
  },
  {
    id: "sirsendu-sekhar-barman",
    stat: "Head of Department, Mathematics",
    quote:
      "A department that anchors the quantitative side of every programme, and a PhD from IIT Kharagpur behind it.",
    author: "Dr. Sirsendu Sekhar Barman",
    role: "Assistant Professor",
    defaultImage: "/assets/images/dr.png",
    alt: "Dr. Sirsendu Sekhar Barman",
  },
  {
    id: "padma-tripathi",
    stat: "Head of Department, Management & Humanities",
    quote:
      "Faculty In-Charge for Research, with a PhD from IIM Lucknow and the department's work across management, policy and the humanities.",
    author: "Dr. Padma Tripathi",
    role: "Assistant Professor",
    defaultImage: "/assets/images/b34ae523-dr.png",
    alt: "Dr. Padma Tripathi",
  },
];

export function People({ slug }: { slug?: string }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");
  const { lang, t } = useI18n();
  const rawSelected = faculty.find((f) => f.slug === slug);
  const selected = rawSelected
    ? getLocalizedFaculty(rawSelected, lang)
    : undefined;
  const highlights = FACULTY_HIGHLIGHTS.map((s) =>
    getLocalizedFacultyHighlight(s, lang),
  );
  const qLower = q.toLowerCase();

  const filteredFaculty = faculty.filter((f) => {
    const lf = getLocalizedFaculty(f, lang);
    const matchesSearch =
      `${f.name} ${f.qualification} ${f.description} ${lf.qualification} ${lf.description}`
        .toLowerCase()
        .includes(qLower);
    const matchesFilter = filter === "All" || f.description.includes(filter);
    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <PageHero
        title={selected?.name || t("people.defaultTitle")}
        kicker={t("people.kicker")}
        description={selected?.qualification || t("people.defaultDesc")}
      />
      <section className="section">
        {selected ? (
          <div className="two-col">
            <div>
              {selected.image ? (
                <img
                  className="faculty-portrait"
                  src={selected.image}
                  alt={selected.name}
                />
              ) : (
                <UserRound size={100} />
              )}
              <h2>{selected.name}</h2>
              <p>{selected.qualification}</p>
              <p>{selected.description}</p>
              {selected.email && (
                <a className="text-link" href={`mailto:${selected.email}`}>
                  <Mail size={17} />
                  {selected.email}
                </a>
              )}
            </div>
            <aside className="panel">
              <h3>{t("people.academicProfile")}</h3>
              <p>{t("people.profileDesc")}</p>
              <a
                className="btn"
                href={selected.source}
                target="_blank"
                rel="noreferrer"
              >
                {t("people.fullProfile")} <ArrowUpRight size={17} />
              </a>
              <a
                className="list-link"
                href="https://iiitl.irins.org/"
                target="_blank"
                rel="noreferrer"
              >
                {t("people.irinsLink")} <ArrowUpRight size={17} />
              </a>
              <Link className="list-link" href="/research">
                {t("people.researchCentres")} <ArrowUpRight size={17} />
              </Link>
              <p className="muted small">{t("people.directoryNote")}</p>
            </aside>
          </div>
        ) : (
          <>
            <FacultyCarousel items={highlights} />
            <div className="filter-bar">
              <label className="search-input">
                <Search size={18} />
                <input
                  aria-label={t("people.searchAria")}
                  placeholder={t("people.searchPlaceholder")}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </label>
              <label>
                {t("people.appointmentLabel")}
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  {[
                    "All",
                    "Assistant Professor",
                    "Associate Professor",
                    "Professor",
                  ].map((v) => (
                    <option key={v} value={v}>
                      {t(`people.appointments.${v}`)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="faculty-grid">
              {filteredFaculty.map((f) => {
                const lf = getLocalizedFaculty(f, lang);
                return (
                  <Link
                    className="faculty-card"
                    href={`/people/faculty/${f.slug}`}
                    key={f.slug}
                  >
                    {lf.image ? (
                      <img loading="lazy" src={lf.image} alt={lf.name} />
                    ) : (
                      <div className="faculty-placeholder">
                        <UserRound size={60} />
                      </div>
                    )}
                    <div>
                      <h3>{lf.name}</h3>
                      <p>{lf.qualification}</p>
                      <span className="text-link">
                        {t("people.viewProfile")} <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
            {filteredFaculty.length === 0 && (
              <div className="empty-state">{t("people.emptyState")}</div>
            )}
          </>
        )}
      </section>
    </>
  );
}
