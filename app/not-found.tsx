"use client";
import Link from "next/link";
import { useDocumentTitle, useI18n } from "@/components/provider";

export default function NotFound() {
  const { t } = useI18n();
  useDocumentTitle(`404 · ${t("common.instituteShort")}`);
  return (
    <main className="not-found">
      <span className="eyebrow">{t("notFound.eyebrow")}</span>
      <h1>
        {t("notFound.titleLine1")}
        <br />
        {t("notFound.titleLine2")}
      </h1>
      <p>{t("notFound.body")}</p>
      <div className="button-row">
        <Link className="btn" href="/">
          {t("notFound.returnHome")}
        </Link>
        <Link className="btn secondary" href="/directory">
          {t("notFound.browseAll")}
        </Link>
      </div>
    </main>
  );
}
