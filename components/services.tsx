"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { PageHero, ContactForm } from "./public-pages";
import { Login } from "./shell";
import { useI18n } from "./provider";

export function StudentServices({ kind }: { kind: string }) {
  const { t } = useI18n();
  const serviceKey =
    kind === "hostels"
      ? "hostels"
      : kind === "sports"
        ? "sports"
        : "counselling";

  const linkTargets: Record<string, string[]> = {
    hostels: ["/legacy/room-allotment", "/forms", "/academics/fees"],
    sports: ["/campus-life/clubs/eifer", "/news"],
    counselling: [
      "/contact",
      "/governance/sgrc",
      "/governance/anti-ragging",
      "/governance/icc",
    ],
  };

  const imageSrc =
    serviceKey === "hostels"
      ? "/assets/images/girls_hostel_galary_2.jpg"
      : serviceKey === "sports"
        ? "/assets/images/table_tennis_team.jpg"
        : "/assets/images/homepage/institute-pic-f.jpg";

  const targets = linkTargets[serviceKey];

  return (
    <>
      <PageHero
        title={t(`services.${serviceKey}.heroTitle`)}
        kicker={t("services.kicker")}
        description={t(`services.${serviceKey}.heroDesc`)}
      />
      <section className="section">
        <div className="two-col">
          <div>
            <img
              className="wide-photo"
              src={imageSrc}
              alt={t(`services.${serviceKey}.photoAlt`)}
            />
            <h2>{t(`services.${serviceKey}.heading`)}</h2>
            <p>{t(`services.${serviceKey}.body`)}</p>
          </div>
          <aside className="panel">
            <h3>{t(`services.${serviceKey}.asideHeading`)}</h3>
            {targets.map((href, idx) => (
              <Link className="list-link" key={href} href={href}>
                {t(`services.${serviceKey}.links.${idx}`)}
                <ArrowUpRight size={17} />
              </Link>
            ))}
            <div style={{ marginTop: 25 }}>
              <Login
                trigger={
                  <button className="btn">
                    {t("services.exploreStudentServices")}{" "}
                    <ArrowUpRight size={17} />
                  </button>
                }
              />
            </div>
            <p className="muted small" style={{ marginTop: 20 }}>
              {t("services.studentPortalNote")}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}

export function RtiExtras() {
  const [pages, setPages] = useState(0);
  const [exempt, setExempt] = useState(false);
  const { t } = useI18n();
  return (
    <section className="section">
      <div className="two-col">
        <div className="panel">
          <h2>{t("services.rti.heading")}</h2>
          <p>{t("services.rti.desc")}</p>
          <label>
            {t("services.rti.pagesLabel")}
            <input
              type="number"
              min={0}
              value={pages}
              onChange={(e) => setPages(Math.max(0, Number(e.target.value)))}
            />
          </label>
          <label className="toggle">
            <input
              type="checkbox"
              checked={exempt}
              onChange={(e) => setExempt(e.target.checked)}
            />{" "}
            {t("services.rti.exemptLabel")}
          </label>
          <div className="ledger-total">
            {t("services.rti.estimateLabel")}
            <strong>₹{exempt ? 0 : 10 + pages * 2}</strong>
          </div>
          <p className="small" style={{ marginTop: 15 }}>
            {t("services.rti.sampleNote")}
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function ResearchDetail({ kind }: { kind: string }) {
  const { t } = useI18n();
  const urls: Record<string, string> = {
    wcarl: "https://iiitl.ac.in/index.php/research/",
    create: "https://iiitl.ac.in/index.php/incubation-centrecreate/",
    publications: "https://iiitl.irins.org/",
  };
  const key = kind in urls ? kind : "wcarl";
  return (
    <>
      <PageHero
        title={t(`services.research.items.${key}.title`)}
        kicker={t("services.research.kicker")}
        description={t(`services.research.items.${key}.description`)}
      />
      <section className="section">
        <div className="resource-grid">
          {[0, 1, 2].map((i) => (
            <div className="resource-card" key={i}>
              <BookOpen size={26} />
              <h3>{t(`services.research.items.${key}.areas.${i}`)}</h3>
              <Link className="text-link" href="/people/faculty">
                {t("services.research.connectFaculty")}{" "}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          ))}
        </div>
        <div className="two-col">
          <div>
            <h2>{t("services.research.collabHeading")}</h2>
            <p>{t("services.research.collabBody")}</p>
            <Link className="btn" href="/contact">
              {t("services.research.collabCta")} <ArrowUpRight size={17} />
            </Link>
          </div>
          <aside className="panel">
            <h3>{t("services.research.sourceHeading")}</h3>
            <p>{t("services.research.sourceBody")}</p>
            <a
              className="text-link"
              href={urls[key]}
              target="_blank"
              rel="noreferrer"
            >
              {t("services.research.sourceCta")} <ArrowUpRight size={17} />
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
