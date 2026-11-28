"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatedWords, CountUp } from "./site-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Network,
  Briefcase,
  MoveUpRight,
  CalendarDays,
} from "lucide-react";
import { programs, programPath } from "@/lib/catalog";
import { initialState } from "@/lib/demo";
import { getLocalizedNews, getLocalizedProgram } from "@/lib/i18n";
import { Logo } from "./logo";
import { LandingBody } from "./public-pages";
import { CampusScene } from "./campus-scene";
import { ImageStreamHero } from "./image-stream-hero";
import { useDemo, useDocumentTitle, useI18n } from "./provider";

// Backdrop only, so a small, varied set is enough for the corridor to read.
const STREAM_IMAGES = [
  { src: "/assets/images/landing-inner-campustour.jpg", alt: "" },
  { src: "/assets/images/lab2_1.jpg", alt: "" },
  { src: "/assets/images/convocation-pics.jpg", alt: "" },
  { src: "/assets/images/equinox1.jpg", alt: "" },
  { src: "/assets/images/reception_area.jpg", alt: "" },
  { src: "/assets/images/lab1.jpg", alt: "" },
  { src: "/assets/images/girls_hostel_galary_2.jpg", alt: "" },
  { src: "/assets/images/table_tennis_team.jpg", alt: "" },
];

export function Home({
  news,
}: {
  news: { title: string; date: string; slug: string }[];
}) {
  const { data } = useDemo();
  const { lang, t } = useI18n();
  const [tab, setTab] = useState("Undergraduate");
  useDocumentTitle(t("meta.homeTitle"));

  const isDefaultHero = data.hero === initialState.hero;
  const heroTitle =
    lang === "hi" && isDefaultHero ? t("home.defaultHero") : data.hero;
  const heroAccent =
    lang === "hi" && isDefaultHero ? t("home.defaultHeroAccent") : "tomorrow";

  const localizedNews = news.map((item) => getLocalizedNews(item, lang));

  return (
    <main id="main">
      <ImageStreamHero
        className="home-hero is-backdrop"
        images={STREAM_IMAGES}
        cards={7}
        speed={34}
        axis={58}
        path={{ exitHeight: 21, railExit: 34, turnExit: 22 }}
      >
        <div className="hero-copy">
          <h1>
            <AnimatedWords text={heroTitle} accent={heroAccent} />
          </h1>
          <div className="hero-bottom">
            <p>
              {t("home.heroSub1")}
              <br />
              {t("home.heroSub2")}
            </p>
            <div className="button-row">
              <Link className="btn" href="/academics">
                {t("home.findProgram")} <ArrowUpRight size={18} />
              </Link>
              <Link className="btn secondary" href="/admissions">
                {t("home.admissions")} <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
          <b>
            ज्ञानम्
            <br />
            अनन्तम्
          </b>
          <i>{t("common.mottoEnglish")}</i>
        </div>
      </ImageStreamHero>
      <CampusScene />
      <div className="announcement-strip">
        <span className="live-dot" />
        <strong>{t("home.onNoticeboard")}</strong>
        <Link href={`/news/${localizedNews[0]?.slug}`}>
          {localizedNews[0]?.title || t("home.noticeFallback")}
        </Link>
        <Link className="notice-all" href="/news">
          {t("home.allNotices")} <ArrowRight size={17} />
        </Link>
      </div>
      <section
        className="director-message-section"
        aria-labelledby="director-message-heading"
      >
        <div className="director-message-frame">
          <div className="director-message-left">
            <div className="director-message-bg" aria-hidden="true" />
            <div className="director-message-content">
              <h2 id="director-message-heading">{t("home.directorHeading")}</h2>
              <p>{t("home.directorBody")}</p>
              <Link className="director-read-more" href="/about/directorate">
                {t("home.directorCta")}
              </Link>
            </div>
          </div>
          <div className="director-message-right">
            <img
              src="/assets/images/dr-manindra-agrawal.png"
              alt={t("home.directorAlt")}
              className="director-portrait"
            />
          </div>
        </div>
      </section>
      <section className="section emblem-section" data-reveal>
        <div className="emblem-art">
          <span className="emblem-plate" aria-hidden="true" />
          <Logo
            variant="square"
            title={t("home.emblemTitle")}
            className="emblem-logo"
          />
        </div>
        <div className="emblem-copy">
          <h2>
            {t("home.emblemHeadingPre")}
            <br />
            <em>{t("home.emblemHeadingAccent")}</em>
          </h2>
          <p className="large-copy">{t("home.emblemLead")}</p>
          <p>{t("home.emblemBody")}</p>
          <ul className="emblem-specs">
            <li>
              <strong>{t("home.spec1Title")}</strong>
              <span>{t("home.spec1Desc")}</span>
            </li>
            <li>
              <strong>{t("home.spec2Title")}</strong>
              <span>{t("home.spec2Desc")}</span>
            </li>
            <li>
              <strong>{t("home.spec3Title")}</strong>
              <span>{t("home.spec3Desc")}</span>
            </li>
          </ul>
          <Link className="text-link" href="/about">
            {t("home.emblemCta")} <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="stats-grid section" data-reveal>
        {[
          [data.stats[0], t("home.stat1Title"), t("home.stat1Desc")],
          [data.stats[1], t("home.stat2Title"), t("home.stat2Desc")],
          [data.stats[2], t("home.stat3Title"), t("home.stat3Desc")],
          ["∞", t("home.stat4Title"), t("home.stat4Desc")],
        ].map(([n, title, desc], index) => (
          <div key={index}>
            <strong>{index < 2 ? <CountUp value={n} /> : n}</strong>
            <h3>{title}</h3>
            <span>{desc}</span>
          </div>
        ))}
      </section>
      <section className="program-section section" data-reveal>
        <div className="section-heading">
          <div>
            <h2>
              {t("home.programsHeadingPre")}{" "}
              <em>{t("home.programsHeadingAccent")}</em>
            </h2>
          </div>
          <Link className="text-link" href="/academics">
            {t("home.allPrograms")} <ArrowUpRight size={18} />
          </Link>
        </div>
        <div
          className="tabs"
          role="tablist"
          aria-label={t("home.programTabsLabel")}
        >
          {["Undergraduate", "Postgraduate", "Doctoral"].map((lvl) => (
            <button
              role="tab"
              aria-selected={lvl === tab}
              key={lvl}
              onClick={() => setTab(lvl)}
            >
              {t(`common.levels.${lvl}`)}
              <span>{programs.filter((p) => p.level === lvl).length}</span>
            </button>
          ))}
        </div>
        <div className="program-grid">
          {programs
            .filter((p) => p.level === tab)
            .map((p, i) => {
              const Icon = [Code2, BrainCircuit, Network, Briefcase][i % 4];
              const lp = getLocalizedProgram(p, lang);
              return (
                <Link
                  href={programPath(p)}
                  className="program-card"
                  key={p.code}
                >
                  <div className="card-top">
                    <Icon size={29} strokeWidth={1.3} />
                    <ArrowUpRight size={21} />
                  </div>
                  <span className="eyebrow">
                    {lp.degree} · {lp.duration} {t("common.years")}
                  </span>
                  <h3>{lp.name}</h3>
                  <p>{lp.description}</p>
                  <span className="card-link">
                    {t("home.exploreProgram")} <ArrowRight size={16} />
                  </span>
                </Link>
              );
            })}
        </div>
      </section>
      <section className="section research-section" data-reveal>
        <div className="research-art" aria-hidden="true">
          <div className="research-grid" />
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className={`research-ring ring-${i}`} />
          ))}
          <span>{t("home.researchWhatIf")}</span>
          <small>{t("home.researchQuestions")}</small>
        </div>
        <div>
          <h2>
            {t("home.researchHeadingLine1")}
            <br />
            {t("home.researchHeadingPre")}{" "}
            <em>{t("home.researchHeadingAccent")}</em>
          </h2>
          <p>{t("home.researchBody")}</p>
          <div className="research-links">
            {[
              [t("home.researchLink1"), "/research/cdsai"],
              [t("home.researchLink2"), "/research/wcarl"],
              [t("home.researchLink3"), "/research/create"],
            ].map(([n, p]) => (
              <Link href={p} key={p}>
                {n}
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
          <Link className="text-link" href="/research">
            {t("home.exploreResearch")} <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <LandingBody type="campus-life" />
      <section className="section news-section" data-reveal>
        <div className="section-heading">
          <div>
            <h2>
              {t("home.happeningPre")} <em>{t("home.happeningAccent")}</em>
            </h2>
          </div>
          <Link className="text-link" href="/news">
            {t("home.newsAnnouncements")} <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="news-grid">
          {localizedNews.slice(0, 3).map((n) => (
            <Link className="news-card" key={n.slug} href={`/news/${n.slug}`}>
              <h3>{n.title}</h3>
              <div>
                <span>
                  <CalendarDays size={14} />
                  {new Date(n.date).toLocaleDateString(
                    lang === "hi" ? "hi-IN" : "en-IN",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    },
                  )}
                </span>
                <ArrowUpRight size={21} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="vision-banner">
        <h2>
          {t("home.visionLine1")}
          <br />
          <em>{t("home.visionAccent1")}</em> {t("home.visionAnd")}{" "}
          <em>{t("home.visionAccent2")}</em>
        </h2>
        <Link className="btn white" href="/admissions">
          {t("home.beginAtIIITL")} <MoveUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}
