"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  LayoutDashboard,
  ClipboardCheck,
  FileText,
  Users,
  Download,
  Upload,
  Check,
  Clock,
  Plus,
  RotateCcw,
  Building2,
  Shield,
  LogOut,
} from "lucide-react";
import { useDemo, useDocumentTitle, useI18n } from "./provider";
import { LanguageSwitcher, Login, Modal } from "./shell";
import { roles, Role, courses } from "@/lib/catalog";
import { download, gradePoint, gpa, validMarks, DemoState } from "@/lib/demo";
import {
  getLocalizedAuditEntry,
  getLocalizedCourse,
  getLocalizedFeeName,
  getLocalizedRole,
  getLocalizedStage,
  getLocalizedStatus,
  getLocalizedTender,
  lookupRaw,
} from "@/lib/i18n";

const roleModules: Record<Role, string[]> = {
  Student: ["overview", "results", "fees", "no-dues", "hostel", "requests"],
  Faculty: ["overview", "grades", "curriculum", "clearance"],
  "Exam Cell": ["overview", "moderation"],
  Accounts: ["overview", "accounts", "clearance"],
  Registrar: ["overview", "tenders"],
  "Institute Admin": [
    "overview",
    "content",
    "media",
    "curriculum",
    "users",
    "tenders",
    "accounts",
  ],
  "Super Admin": [
    "overview",
    "content",
    "media",
    "curriculum",
    "grades",
    "moderation",
    "accounts",
    "clearance",
    "users",
    "roles",
    "tenders",
    "audit",
  ],
};

export function Portal({
  roleSlug,
  module = "overview",
}: {
  roleSlug: string;
  module?: string;
}) {
  const role =
    roles.find((r) => r.toLowerCase().replaceAll(" ", "-") === roleSlug) ||
    "Student";
  const { data, reset } = useDemo();
  const { lang, t } = useI18n();
  const allowed = roleModules[role].includes(module);
  const localizedRole = getLocalizedRole(role, lang);
  const moduleLabel = (m: string) =>
    t(`portal.modules.${m}`) || t("portal.headerModuleFallback");

  useDocumentTitle(
    `${allowed ? moduleLabel(module) : t("portal.unauthorizedTitle")} · ${localizedRole} | ${t("common.instituteShort")}`,
  );

  return (
    <div className="portal">
      <aside className="portal-sidebar">
        <Link href="/" className="portal-brand">
          <img src="/assets/logos/iiitl_crest_logo.png" alt="" />
          <div>
            {t("common.instituteShort")}
            <small>{t("portal.campusPortal")}</small>
          </div>
        </Link>
        <span className="sidebar-caption">{t("portal.yourWorkspace")}</span>
        <nav aria-label={t("portal.navAria")}>
          {roleModules[role].map((m, i) => (
            <Link
              href={`/dashboard/${roleSlug}${m === "overview" ? "" : "/" + m}`}
              key={m}
              className={module === m ? "active" : ""}
            >
              {
                [
                  <LayoutDashboard key="a" size={18} />,
                  <BookOpen key="b" size={18} />,
                  <ClipboardCheck key="c" size={18} />,
                  <FileText key="d" size={18} />,
                ][i % 4]
              }
              {moduleLabel(m)}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <Login
            trigger={
              <button>
                <Users size={17} /> {t("portal.switchRole")}
              </button>
            }
          />
          <Modal
            title={t("portal.resetModalTitle")}
            trigger={
              <button>
                <RotateCcw size={17} /> {t("portal.resetMenuBtn")}
              </button>
            }
          >
            <p>{t("portal.resetBody")}</p>
            <button className="btn" onClick={reset}>
              {t("portal.resetConfirm")}
            </button>
          </Modal>
          <Link href="/">
            <LogOut size={17} /> {t("portal.backToWebsite")}
          </Link>
        </div>
      </aside>
      <div className="portal-body">
        <header className="portal-header">
          <span>
            {t("portal.headerPortal")}{" "}
            <span className="muted">/ {moduleLabel(module)}</span>
          </span>
          <div>
            <LanguageSwitcher className="portal-lang-switch" />
            <span className="badge green">{t("portal.demoBadge")}</span>
            <div className="avatar">{role[0]}</div>
            <strong>{localizedRole}</strong>
          </div>
        </header>
        <main id="main" className="portal-main">
          <div className="demo-note">{t("portal.demoNote")}</div>
          {allowed ? (
            <>
              <div className="portal-title">
                <div>
                  <span className="eyebrow">
                    {role === "Student"
                      ? t("portal.studentEyebrow")
                      : t("portal.roleWorkspace", {
                          role: localizedRole.toUpperCase(),
                        })}
                  </span>
                  <h1>
                    {module === "overview"
                      ? role === "Student"
                        ? t("portal.welcomeStudent")
                        : t("portal.welcomeStaff")
                      : moduleLabel(module)}
                  </h1>
                </div>
                <span className="muted">{t("common.instituteShort")}</span>
              </div>
              {module === "overview" ? (
                <Overview role={role} roleSlug={roleSlug} />
              ) : module === "grades" ? (
                <Grades />
              ) : module === "moderation" ? (
                <Moderation />
              ) : module === "results" ? (
                <Results />
              ) : module === "fees" || module === "accounts" ? (
                <Finance
                  editable={
                    module === "accounts" &&
                    (role === "Accounts" || role === "Super Admin")
                  }
                />
              ) : module === "no-dues" || module === "clearance" ? (
                <Clearance role={role} />
              ) : module === "requests" ? (
                <Requests />
              ) : module === "hostel" ? (
                <Hostel />
              ) : module === "content" ? (
                <Content />
              ) : module === "tenders" ? (
                <TenderManager />
              ) : module === "users" || module === "roles" ? (
                <Access mode={module} />
              ) : module === "curriculum" ? (
                <CurriculumEditor />
              ) : module === "media" ? (
                <MediaManager />
              ) : (
                <div className="panel">
                  <h3>{t("portal.audit.heading")}</h3>
                  {data.audit.length ? (
                    data.audit.map((a, i) => (
                      <p className="audit-line" key={i}>
                        {getLocalizedAuditEntry(a, lang)}
                      </p>
                    ))
                  ) : (
                    <p>{t("portal.audit.empty")}</p>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="panel">
              <Shield />
              <h2>{t("portal.unauthorizedTitle")}</h2>
              <Link className="btn" href={`/dashboard/${roleSlug}`}>
                {t("portal.returnOverview")}
              </Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function Overview({ role, roleSlug }: { role: Role; roleSlug: string }) {
  const { data } = useDemo();
  const { lang, t } = useI18n();
  const pending = data.fees
    .filter((f) => f.status !== "Paid")
    .reduce((s, f) => s + f.amount, 0);

  return (
    <>
      <div className="dashboard-stats">
        {(role === "Student"
          ? [
              [
                t("portal.overview.currentSemester"),
                t("portal.overview.semesterValue"),
                t("portal.overview.programShort"),
              ],
              [
                t("portal.overview.results"),
                data.gradeStatus === "Published"
                  ? t("portal.overview.published")
                  : t("portal.overview.awaitingRelease"),
                t("portal.overview.examCell"),
              ],
              [
                t("portal.overview.feesPending"),
                `₹${pending.toLocaleString("en-IN")}`,
                t("portal.overview.hostelMessLedger"),
              ],
              [
                t("portal.overview.clearance"),
                `${data.stages.filter((s) => s.status === "Approved").length} / 7`,
                t("portal.overview.deptApprovals"),
              ],
            ]
          : [
              [
                t("portal.overview.gradeSubmission"),
                getLocalizedStatus(data.gradeStatus, lang),
                t("portal.overview.batchLabel"),
              ],
              [
                t("portal.overview.studentRecords"),
                String(data.marks.length),
                t("portal.overview.demoCohort"),
              ],
              [
                t("portal.overview.pendingFees"),
                `₹${pending.toLocaleString("en-IN")}`,
                t("portal.overview.sampleLedger"),
              ],
              [
                t("portal.overview.openRequests"),
                String(data.requests.length),
                t("portal.overview.campusServices"),
              ],
            ]
        ).map(([n, v, d]) => (
          <div className="stat-card" key={n}>
            <span>{n}</span>
            <strong>{v}</strong>
            <small>{d}</small>
          </div>
        ))}
      </div>
      <div className="two-col">
        <section className="panel">
          <div className="section-heading">
            <h2>{t("portal.overview.nextSteps")}</h2>
            <ArrowUpRight size={20} />
          </div>
          {roleModules[role]
            .filter((m) => m !== "overview")
            .slice(0, 5)
            .map((m) => (
              <Link
                className="list-link"
                key={m}
                href={`/dashboard/${roleSlug}/${m}`}
              >
                <span>{t(`portal.modules.${m}`)}</span>
                <ArrowRight size={18} />
              </Link>
            ))}
        </section>
        <section className="panel blue-panel">
          <span className="eyebrow">
            {t("portal.overview.connectedEyebrow")}
          </span>
          <h2>
            {t("portal.overview.connectedLine1")}
            <br />
            {t("portal.overview.connectedLine2")}
          </h2>
          <p>{t("portal.overview.connectedBody")}</p>
          <Link className="text-link" href="/academics/calendar">
            {t("portal.overview.openCalendar")} <ArrowUpRight size={18} />
          </Link>
        </section>
      </div>
      <section className="panel">
        <h3>{t("portal.overview.recentActivity")}</h3>
        {data.audit.slice(0, 5).map((a, i) => (
          <p className="audit-line" key={i}>
            {getLocalizedAuditEntry(a, lang)}
          </p>
        ))}
        {!data.audit.length && (
          <p className="muted">{t("portal.overview.recentEmpty")}</p>
        )}
      </section>
    </>
  );
}

async function workbookDownload(kind: "marks" | "fees", data: DemoState) {
  const ExcelJS = await import("exceljs");
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet(kind === "marks" ? "Marks" : "Fees");
  sheet.addRow(
    kind === "marks"
      ? [
          "Roll number",
          "Student name",
          "Quiz (20)",
          "Midsem (30)",
          "Endsem (50)",
        ]
      : ["Fee category", "Amount", "Status", "UTR"],
  );
  (kind === "marks"
    ? data.marks.map((r) => [r.roll, r.name, r.quiz, r.mid, r.end])
    : data.fees.map((f) => [f.name, f.amount, f.status, f.utr])
  ).forEach((r) => sheet.addRow(r));
  sheet.columns.forEach((c) => (c.width = 26));
  sheet.getRow(1).font = { bold: true };
  const buffer = await workbook.xlsx.writeBuffer();
  const url = URL.createObjectURL(
    new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = `iiitl-demo-${kind}.xlsx`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Grades() {
  const { data, update, toast } = useDemo();
  const { lang, t } = useI18n();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const locked = ["Submitted", "Approved", "Published"].includes(
    data.gradeStatus,
  );

  async function importFile(file: File) {
    setError("");
    setBusy(true);
    try {
      if (file.size > 2e6) throw Error(t("portal.grades.errSize"));
      const ExcelJS = await import("exceljs");
      const book = new ExcelJS.Workbook();
      await book.xlsx.load(await file.arrayBuffer());
      const sheet = book.worksheets[0];
      if (!sheet || sheet.rowCount !== 4)
        throw Error(t("portal.grades.errRowCount"));
      const rows = data.marks.map((r, i) => ({
        roll: String(sheet.getCell(i + 2, 1).value),
        name: String(sheet.getCell(i + 2, 2).value),
        quiz:
          typeof sheet.getCell(i + 2, 3).value === "number"
            ? Number(sheet.getCell(i + 2, 3).value)
            : NaN,
        mid:
          typeof sheet.getCell(i + 2, 4).value === "number"
            ? Number(sheet.getCell(i + 2, 4).value)
            : NaN,
        end:
          typeof sheet.getCell(i + 2, 5).value === "number"
            ? Number(sheet.getCell(i + 2, 5).value)
            : NaN,
      }));
      if (!validMarks(rows)) throw Error(t("portal.grades.errMarks"));
      update(
        (d) => ({ ...d, marks: rows, gradeStatus: "Draft" }),
        "Marks workbook imported",
      );
      toast(t("portal.grades.toastImported"));
    } catch (e) {
      setError(
        e instanceof Error ? e.message : t("portal.grades.errUnreadable"),
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="panel">
        <div className="filter-bar">
          <label>
            {t("portal.grades.program")}
            <select>
              <option>B.Tech CSAI</option>
            </select>
          </label>
          <label>
            {t("portal.grades.batch")}
            <select>
              <option>2023</option>
            </select>
          </label>
          <label>
            {t("portal.grades.assignedCourse")}
            <select>
              <option>{t("portal.grades.courseOption")}</option>
            </select>
          </label>
        </div>
        <div className="button-row">
          <button
            className="btn secondary"
            onClick={() =>
              workbookDownload("marks", data).catch(() =>
                setError(t("portal.grades.errGen")),
              )
            }
          >
            <Download size={17} /> {t("portal.grades.downloadTemplate")}
          </button>
          <label className={`btn secondary ${locked ? "disabled" : ""}`}>
            <Upload size={17} />
            {busy
              ? t("portal.grades.readingWorkbook")
              : t("portal.grades.importExcel")}
            <input
              className="sr-only"
              type="file"
              accept=".xlsx"
              disabled={locked || busy}
              onChange={(e) => {
                if (e.target.files?.[0]) importFile(e.target.files[0]);
                e.target.value = "";
              }}
            />
          </label>
          <span className="badge">
            {getLocalizedStatus(data.gradeStatus, lang)}
          </span>
        </div>
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        {data.moderationNote && (
          <div className="demo-note">
            {t("portal.grades.feedbackPrefix")} {data.moderationNote}
          </div>
        )}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t("portal.grades.colStudent")}</th>
                <th>{t("portal.grades.colQuiz")}</th>
                <th>{t("portal.grades.colMid")}</th>
                <th>{t("portal.grades.colEnd")}</th>
                <th>{t("portal.grades.colTotal")}</th>
                <th>{t("portal.grades.colGp")}</th>
              </tr>
            </thead>
            <tbody>
              {data.marks.map((r, i) => (
                <tr key={r.roll}>
                  <td>
                    <strong>{r.name}</strong>
                    <small className="block mono">{r.roll}</small>
                  </td>
                  {(["quiz", "mid", "end"] as const).map((k, j) => (
                    <td key={k}>
                      <input
                        className="mark-input"
                        aria-label={`${r.name} ${k}`}
                        type="number"
                        min="0"
                        max={[20, 30, 50][j]}
                        disabled={locked}
                        value={Number.isFinite(r[k]) ? r[k] : ""}
                        onChange={(e) =>
                          update((d) => ({
                            ...d,
                            marks: d.marks.map((x, n) =>
                              n === i
                                ? {
                                    ...x,
                                    [k]:
                                      e.target.value === ""
                                        ? NaN
                                        : Number(e.target.value),
                                  }
                                : x,
                            ),
                          }))
                        }
                      />
                    </td>
                  ))}
                  <td>{r.quiz + r.mid + r.end}</td>
                  <td>{gradePoint(r.quiz + r.mid + r.end)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="panel-footer">
          <p className="muted">{t("portal.grades.gradingNote")}</p>
          <button
            className="btn"
            disabled={locked || !validMarks(data.marks)}
            onClick={() => {
              update(
                (d) => ({ ...d, gradeStatus: "Submitted", moderationNote: "" }),
                "Faculty submitted CS301 for moderation",
              );
              toast(t("portal.grades.toastSubmitted"));
            }}
          >
            {t("portal.grades.submitBtn")} <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </>
  );
}

function Moderation() {
  const { data, update, toast } = useDemo();
  const { lang, t } = useI18n();
  const [note, setNote] = useState("");
  return (
    <div className="panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{t("portal.moderation.eyebrow")}</span>
          <h2>{t("portal.moderation.heading")}</h2>
        </div>
        <span className="badge">
          {getLocalizedStatus(data.gradeStatus, lang)}
        </span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{t("portal.moderation.colRoll")}</th>
              <th>{t("portal.moderation.colName")}</th>
              <th>{t("portal.moderation.colTotal")}</th>
              <th>{t("portal.moderation.colGp")}</th>
            </tr>
          </thead>
          <tbody>
            {data.marks.map((r) => (
              <tr key={r.roll}>
                <td>{r.roll}</td>
                <td>{r.name}</td>
                <td>{r.quiz + r.mid + r.end}</td>
                <td>{gradePoint(r.quiz + r.mid + r.end)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <label>
        {t("portal.moderation.noteLabel")}
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t("portal.moderation.notePlaceholder")}
        />
      </label>
      <div className="button-row">
        <button
          className="btn secondary"
          disabled={data.gradeStatus !== "Submitted" || !note.trim()}
          onClick={() => {
            update(
              (d) => ({ ...d, gradeStatus: "Returned", moderationNote: note }),
              "Exam Cell returned marks for correction",
            );
            toast(t("portal.moderation.toastReturned"));
          }}
        >
          {t("portal.moderation.returnBtn")}
        </button>
        <button
          className="btn"
          disabled={data.gradeStatus !== "Submitted"}
          onClick={() => {
            update(
              (d) => ({ ...d, gradeStatus: "Approved", moderationNote: note }),
              "Exam Cell approved grades",
            );
            toast(t("portal.moderation.toastApproved"));
          }}
        >
          {t("portal.moderation.approveBtn")} <Check size={17} />
        </button>
        <button
          className="btn"
          disabled={data.gradeStatus !== "Approved"}
          onClick={() => {
            update(
              (d) => ({ ...d, gradeStatus: "Published" }),
              "Results published locally; email dispatch simulated",
            );
            toast(t("portal.moderation.toastPublished"));
          }}
        >
          {t("portal.moderation.publishBtn")} <ArrowUpRight size={17} />
        </button>
      </div>
      <p className="muted">{t("portal.moderation.helpText")}</p>
    </div>
  );
}

function Results() {
  const { data } = useDemo();
  const { lang, t } = useI18n();
  const rows = courses.map((raw, i) => {
    const c = getLocalizedCourse(raw, lang);
    return {
      ...c,
      points:
        i === 0
          ? gradePoint(
              data.marks[0].quiz + data.marks[0].mid + data.marks[0].end,
            )
          : [9, 8, 9, 8][i - 1],
    };
  });
  return (
    <div className="panel printable">
      <span className="eyebrow">{t("portal.results.eyebrow")}</span>
      <h2>{t("portal.results.heading")}</h2>
      {data.gradeStatus !== "Published" ? (
        <div className="empty-state">
          <Clock size={36} />
          <h3>{t("portal.results.unpublishedTitle")}</h3>
          <p>{t("portal.results.unpublishedBody")}</p>
          <Login
            trigger={
              <button className="btn secondary">
                {t("portal.results.switchRoleBtn")}
              </button>
            }
          />
        </div>
      ) : (
        <>
          <p>{t("portal.results.studentMeta")}</p>
          <div className="dashboard-stats">
            <div className="stat-card">
              <span>{t("portal.results.sgpa")}</span>
              <strong>{gpa(rows).toFixed(2)}</strong>
              <small>
                {t("portal.results.creditsCount", {
                  count: rows.reduce((s, r) => s + r.credits, 0),
                })}
              </small>
            </div>
            <div className="stat-card">
              <span>{t("portal.results.cgpa")}</span>
              <strong>
                {gpa([...rows, { credits: 40, points: 8.4 }]).toFixed(2)}
              </strong>
              <small>{t("portal.results.priorCredits")}</small>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{t("portal.results.colCourse")}</th>
                  <th>{t("portal.results.colSubject")}</th>
                  <th>{t("portal.results.colCredits")}</th>
                  <th>{t("portal.results.colGp")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.code}>
                    <td>{r.code}</td>
                    <td>{r.name}</td>
                    <td>{r.credits}</td>
                    <td>{r.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted">{t("portal.results.disclaimer")}</p>
          <button className="btn secondary" onClick={() => window.print()}>
            <Download size={17} /> {t("portal.results.printBtn")}
          </button>
        </>
      )}
    </div>
  );
}

function Finance({ editable }: { editable: boolean }) {
  const { data, update, toast } = useDemo();
  const { lang, t } = useI18n();
  const [q, setQ] = useState("");
  const [utr, setUtr] = useState("");
  const [fee, setFee] = useState("Hostel rent");
  const [error, setError] = useState("");

  async function importFees(file: File) {
    try {
      if (file.size > 2e6) throw Error(t("portal.finance.errSize"));
      const ExcelJS = await import("exceljs");
      const book = new ExcelJS.Workbook();
      await book.xlsx.load(await file.arrayBuffer());
      const s = book.worksheets[0];
      if (!s || s.rowCount !== 5) throw Error(t("portal.finance.errRows"));
      const rows = data.fees.map((r, i) => ({
        name: String(s.getCell(i + 2, 1).value),
        amount: Number(s.getCell(i + 2, 2).value),
        status: String(s.getCell(i + 2, 3).value),
        utr: String(s.getCell(i + 2, 4).value || ""),
      }));
      if (
        rows.some(
          (r, i) =>
            r.name !== data.fees[i].name ||
            r.amount !== data.fees[i].amount ||
            !["Paid", "Pending", "Partial"].includes(r.status) ||
            (r.status === "Paid" && !r.utr.trim()),
        )
      )
        throw Error(t("portal.finance.errFormat"));
      update((d) => ({ ...d, fees: rows }), "Bank workbook reconciled");
      toast(t("portal.finance.toastReconciled"));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : t("portal.finance.errInvalid"));
    }
  }

  return (
    <>
      <div className="panel">
        <div className="section-heading">
          <h2>{t("portal.finance.heading")}</h2>
          <button
            className="btn secondary"
            onClick={() =>
              workbookDownload("fees", data).catch(() =>
                setError(t("portal.finance.errExport")),
              )
            }
          >
            <Download size={16} /> {t("portal.finance.exportExcel")}
          </button>
        </div>
        <label>
          {t("portal.finance.findStudent")}
          <input
            placeholder={t("portal.finance.findPlaceholder")}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        {!q ||
        "bcsa i2023001 bc sai2023001 bcsai2023001 aarav sharma".includes(
          q.toLowerCase(),
        ) ? (
          <>
            <p>
              <strong>Aarav Sharma</strong> · BCSAI2023001 ·{" "}
              {t("portal.finance.studentHeader")}
            </p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{t("portal.finance.colCategory")}</th>
                    <th>{t("portal.finance.colAmount")}</th>
                    <th>{t("portal.finance.colStatus")}</th>
                    <th>{t("portal.finance.colRef")}</th>
                    <th>{t("portal.finance.colReceipt")}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.fees.map((f) => (
                    <tr key={f.name}>
                      <td>{getLocalizedFeeName(f.name, lang)}</td>
                      <td>₹{f.amount.toLocaleString("en-IN")}</td>
                      <td>
                        <span
                          className={`badge ${f.status === "Paid" ? "green" : ""}`}
                        >
                          {getLocalizedStatus(f.status, lang)}
                        </span>
                      </td>
                      <td>{f.utr || "—"}</td>
                      <td>
                        {f.status === "Paid" ? (
                          <button
                            className="text-link"
                            onClick={() =>
                              download(
                                "demo-receipt.txt",
                                `${t("portal.finance.receiptHeader")}\nAarav Sharma BCSAI2023001\n${getLocalizedFeeName(f.name, lang)}: INR ${f.amount}\nRef: ${f.utr}`,
                              )
                            }
                          >
                            {t("portal.finance.download")}{" "}
                            <Download size={15} />
                          </button>
                        ) : (
                          "—"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="ledger-total">
              {t("portal.finance.outstandingBalance")}{" "}
              <strong>
                ₹
                {data.fees
                  .filter((f) => f.status !== "Paid")
                  .reduce((s, f) => s + f.amount, 0)
                  .toLocaleString("en-IN")}
              </strong>
            </div>
          </>
        ) : (
          <div className="empty-state">{t("portal.finance.noStudent")}</div>
        )}
      </div>
      {editable ? (
        <div className="panel">
          <h3>{t("portal.finance.reconcileHeading")}</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              update(
                (d) => ({
                  ...d,
                  fees: d.fees.map((f) =>
                    f.name === fee ? { ...f, status: "Paid", utr } : f,
                  ),
                }),
                "Accounts reconciled " + fee,
              );
              toast(t("portal.finance.toastMarkedPaid"));
              setUtr("");
            }}
          >
            <div className="filter-bar">
              <label>
                {t("portal.finance.feeLabel")}
                <select value={fee} onChange={(e) => setFee(e.target.value)}>
                  {data.fees.map((f) => (
                    <option key={f.name} value={f.name}>
                      {getLocalizedFeeName(f.name, lang)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("portal.finance.utrLabel")}
                <input
                  required
                  minLength={4}
                  value={utr}
                  onChange={(e) => setUtr(e.target.value)}
                  placeholder={t("portal.finance.utrPlaceholder")}
                />
              </label>
              <button className="btn">
                {t("portal.finance.markPaidBtn")} <Check size={16} />
              </button>
            </div>
          </form>
          <label className="btn secondary">
            <Upload size={16} /> {t("portal.finance.importBank")}
            <input
              className="sr-only"
              type="file"
              accept=".xlsx"
              onChange={(e) => {
                if (e.target.files?.[0]) importFees(e.target.files[0]);
                e.target.value = "";
              }}
            />
          </label>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </div>
      ) : (
        <div className="panel">
          <h3>{t("portal.finance.paymentOptionsHeading")}</h3>
          <p>{t("portal.finance.paymentOptionsBody")}</p>
          <Login
            trigger={
              <button className="btn secondary">
                {t("portal.finance.switchStaffBtn")}
              </button>
            }
          />
        </div>
      )}
    </>
  );
}

function Clearance({ role }: { role: Role }) {
  const { data, update, toast } = useDemo();
  const { lang, t } = useI18n();
  const [note, setNote] = useState("");
  const student = role === "Student";
  const complete = data.stages.every((s) => s.status === "Approved");
  const pending = data.fees
    .filter((f) => f.status !== "Paid")
    .reduce((s, f) => s + f.amount, 0);
  const reasons =
    (lookupRaw(lang, "portal.clearance.reasons") as string[]) || [];
  const reasonEn = ["Graduation", "Withdrawal", "Caution money refund"];
  const reasonDisplay = (() => {
    const idx = reasonEn.indexOf(data.reason);
    return idx >= 0 && reasons[idx] ? reasons[idx] : data.reason;
  })();

  return (
    <>
      <div className="panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t("portal.clearance.eyebrow")}</span>
            <h2>{t("portal.clearance.heading")}</h2>
          </div>
          <span className="badge green">
            {t("portal.clearance.approvedCount", {
              count: data.stages.filter((s) => s.status === "Approved").length,
            })}
          </span>
        </div>
        {student && !data.clearance ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              update(
                (d) => ({ ...d, clearance: true }),
                "Student initiated no-dues request",
              );
              toast(t("portal.clearance.toastInitiated"));
            }}
          >
            <label>
              {t("portal.clearance.reasonLabel")}
              <select
                value={data.reason}
                onChange={(e) =>
                  update((d) => ({ ...d, reason: e.target.value }))
                }
              >
                {reasonEn.map((r, idx) => (
                  <option key={r} value={r}>
                    {reasons[idx] || r}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("portal.clearance.bankLabel")}
              <input
                required
                minLength={4}
                value={data.bank}
                onChange={(e) =>
                  update((d) => ({ ...d, bank: e.target.value }))
                }
                placeholder={t("portal.clearance.bankPlaceholder")}
              />
            </label>
            <button className="btn">
              {t("portal.clearance.initiateBtn")} <ArrowRight size={17} />
            </button>
          </form>
        ) : !data.clearance ? (
          <p>{t("portal.clearance.noRequest")}</p>
        ) : (
          <>
            <p>
              {t("portal.clearance.summaryLine", {
                reason: reasonDisplay,
                bank: data.bank,
              })}
            </p>
            <div className="clearance-progress">
              <span
                style={{
                  width: `${(data.stages.filter((s) => s.status === "Approved").length / 7) * 100}%`,
                }}
              />
            </div>
            <div className="clearance-list">
              {data.stages.map((s, i) => {
                const authorized =
                  role === "Super Admin" ||
                  (role === "Faculty" && i === 2) ||
                  (role === "Accounts" && i === 6);
                const previous = data.stages
                  .slice(0, i)
                  .every((st) => st.status === "Approved");
                const stageLabel = getLocalizedStage(s.name, lang);
                return (
                  <div key={s.name}>
                    <span
                      className={`step-icon ${s.status === "Approved" ? "done" : ""}`}
                    >
                      {s.status === "Approved" ? <Check size={17} /> : i + 1}
                    </span>
                    <div>
                      <strong>{stageLabel}</strong>
                      <small>
                        {s.note || t(`portal.clearance.stageDescs.${i}`)}
                      </small>
                    </div>
                    <span className="badge">
                      {getLocalizedStatus(s.status, lang)}
                    </span>
                    {!student && authorized && (
                      <div className="button-row">
                        <button
                          className="btn small"
                          disabled={
                            !previous ||
                            s.status === "Approved" ||
                            (i === 6 && pending > 0)
                          }
                          onClick={() => {
                            update(
                              (d) => ({
                                ...d,
                                stages: d.stages.map((x, n) =>
                                  n === i
                                    ? { ...x, status: "Approved", note }
                                    : x,
                                ),
                              }),
                              `${role} approved ${s.name}`,
                            );
                            toast(
                              t("portal.clearance.toastStageApproved", {
                                stage: stageLabel,
                              }),
                            );
                          }}
                        >
                          {t("portal.clearance.approveBtn")}
                        </button>
                        <button
                          className="text-link"
                          disabled={!note.trim() || s.status === "Approved"}
                          onClick={() =>
                            update(
                              (d) => ({
                                ...d,
                                stages: d.stages.map((x, n) =>
                                  n === i
                                    ? { ...x, status: "Needs action", note }
                                    : x,
                                ),
                              }),
                              "Clearance clarification requested",
                            )
                          }
                        >
                          {t("portal.clearance.needsActionBtn")}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {!student && (
              <>
                <label>
                  {t("portal.clearance.reviewNoteLabel")}
                  <input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t("portal.clearance.reviewNotePlaceholder")}
                  />
                </label>
                <p className="muted">{t("portal.clearance.workflowNote")}</p>
              </>
            )}
            {complete && (
              <div className="success">
                <h3>{t("portal.clearance.clearedHeading")}</h3>
                <p>{t("portal.clearance.clearedBody")}</p>
                <button
                  className="btn secondary"
                  onClick={() => window.print()}
                >
                  <Download size={17} /> {t("portal.clearance.printCertBtn")}
                </button>
                <p>{t("portal.clearance.demoCertNote")}</p>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}

function Requests() {
  const { data, update, toast } = useDemo();
  const { lang, t } = useI18n();
  const reqTypesEn = [
    "Bonafide certificate",
    "Transcript",
    "Leave application",
    "Hostel maintenance",
    "Fee clarification",
    "Grievance",
  ];
  const reqTypes =
    (lookupRaw(lang, "portal.requests.types") as string[]) || reqTypesEn;

  return (
    <>
      <form
        className="panel"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          update(
            (d) => ({
              ...d,
              requests: [
                ...d.requests,
                {
                  id: `REQ-${Date.now().toString().slice(-7)}`,
                  type: String(f.get("type")),
                  text: String(f.get("text")),
                  status: "Submitted",
                },
              ],
            }),
            "Student service request created",
          );
          toast(t("portal.requests.toastSaved"));
          e.currentTarget.reset();
        }}
      >
        <h3>{t("portal.requests.heading")}</h3>
        <label>
          {t("portal.requests.typeLabel")}
          <select name="type">
            {reqTypesEn.map((s, i) => (
              <option key={s} value={s}>
                {reqTypes[i] || s}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("portal.requests.detailsLabel")}
          <textarea name="text" required minLength={10} />
        </label>
        <button className="btn">
          {t("portal.requests.submitBtn")} <ArrowRight size={17} />
        </button>
      </form>
      <div className="panel">
        <h3>{t("portal.requests.yourRequests")}</h3>
        {data.requests.length ? (
          data.requests.map((r) => {
            const idx = reqTypesEn.indexOf(r.type);
            const displayType =
              r.type === "Enquiry"
                ? t("portal.requests.enquiryType")
                : idx >= 0 && reqTypes[idx]
                  ? reqTypes[idx]
                  : r.type;
            return (
              <div className="list-link" key={r.id}>
                <div>
                  <strong>{displayType}</strong>
                  <p>{r.text}</p>
                  <small>{r.id}</small>
                </div>
                <span className="badge">
                  {getLocalizedStatus(r.status, lang)}
                </span>
              </div>
            );
          })
        ) : (
          <p className="muted">{t("portal.requests.empty")}</p>
        )}
      </div>
    </>
  );
}

function Hostel() {
  const [day, setDay] = useState("Monday");
  const { lang, t } = useI18n();
  const daysEn = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const days = (lookupRaw(lang, "portal.hostel.days") as string[]) || daysEn;

  return (
    <>
      <div className="two-col">
        <div className="panel">
          <Building2 size={27} />
          <h2>{t("portal.hostel.homeHeading")}</h2>
          <span className="badge">{t("portal.hostel.sampleBadge")}</span>
          <p>{t("portal.hostel.roomMeta")}</p>
          <Link className="btn secondary" href="/dashboard/student/requests">
            {t("portal.hostel.reportIssueBtn")}
          </Link>
        </div>
        <div className="panel">
          <h3>{t("portal.hostel.menuHeading")}</h3>
          <label>
            {t("portal.hostel.dayLabel")}
            <select value={day} onChange={(e) => setDay(e.target.value)}>
              {daysEn.map((d, idx) => (
                <option key={d} value={d}>
                  {days[idx] || d}
                </option>
              ))}
            </select>
          </label>
          {[
            [
              t("portal.hostel.breakfast"),
              day === "Monday"
                ? t("portal.hostel.breakfastMon")
                : t("portal.hostel.breakfastOther"),
            ],
            [
              t("portal.hostel.lunch"),
              day === "Friday"
                ? t("portal.hostel.lunchFri")
                : t("portal.hostel.lunchOther"),
            ],
            [
              t("portal.hostel.dinner"),
              day === "Sunday"
                ? t("portal.hostel.dinnerSun")
                : t("portal.hostel.dinnerOther"),
            ],
          ].map(([n, v]) => (
            <div className="list-link" key={n}>
              <strong>{n}</strong>
              <span>{v}</span>
            </div>
          ))}
          <p className="muted small">{t("portal.hostel.menuNote")}</p>
        </div>
      </div>
      <Link className="text-link" href="/campus-life/hostels">
        {t("portal.hostel.rulesLink")}
      </Link>
    </>
  );
}

function Content() {
  const { data, update, toast } = useDemo();
  const { lang, t } = useI18n();
  const [hero, setHero] = useState(data.hero);
  const [stats, setStats] = useState(data.stats);
  useEffect(() => {
    setHero(data.hero);
    setStats(data.stats);
  }, [data.hero, data.stats]);
  const statLabels =
    (lookupRaw(lang, "portal.content.statLabels") as string[]) || [];

  return (
    <>
      <form
        className="panel"
        onSubmit={(e) => {
          e.preventDefault();
          update((d) => ({ ...d, hero, stats }), "Homepage content updated");
          toast(t("portal.content.toastUpdated"));
        }}
      >
        <h2>{t("portal.content.heading")}</h2>
        <label>
          {t("portal.content.headlineLabel")}
          <input
            required
            maxLength={85}
            value={hero}
            onChange={(e) => setHero(e.target.value)}
          />
        </label>
        <div className="filter-bar">
          {statLabels.map((n, i) => (
            <label key={i}>
              {n}
              <input
                required
                value={stats[i]}
                onChange={(e) =>
                  setStats((s) =>
                    s.map((v, j) => (i === j ? e.target.value : v)),
                  )
                }
              />
            </label>
          ))}
        </div>
        <div className="button-row">
          <button className="btn">
            {t("portal.content.saveBtn")} <Check size={17} />
          </button>
          <Link className="btn secondary" href="/">
            {t("portal.content.previewBtn")} <ArrowUpRight size={17} />
          </Link>
        </div>
      </form>
      <form
        className="panel"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          update(
            (d) => ({
              ...d,
              notices: [
                { title: String(f.get("title")), body: String(f.get("body")) },
                ...d.notices,
              ],
            }),
            "Notice published locally",
          );
          toast(t("portal.content.toastNoticeAdded"));
          e.currentTarget.reset();
        }}
      >
        <h3>{t("portal.content.publishHeading")}</h3>
        <label>
          {t("portal.content.titleLabel")}
          <input required name="title" />
        </label>
        <label>
          {t("portal.content.announcementLabel")}
          <textarea required name="body" />
        </label>
        <button className="btn">
          {t("portal.content.publishBtn")} <ArrowUpRight size={17} />
        </button>
      </form>
    </>
  );
}

function TenderManager() {
  const { data, update, toast } = useDemo();
  const { lang, t } = useI18n();
  const [selected, setSelected] = useState(data.tenders[0].id);
  const item = data.tenders.find((x) => x.id === selected) || data.tenders[0];

  return (
    <>
      <div className="panel">
        <h3>{t("portal.tenderManager.heading")}</h3>
        <label>
          {t("portal.tenderManager.tenderLabel")}
          <select value={item.id} onChange={(e) => setSelected(e.target.value)}>
            {data.tenders.map((raw) => {
              const lt = getLocalizedTender(raw, lang);
              return (
                <option key={raw.id} value={raw.id}>
                  {lt.title}
                </option>
              );
            })}
          </select>
        </label>
        <label>
          {t("portal.tenderManager.statusLabel")}
          <select
            value={item.status}
            onChange={(e) =>
              update(
                (d) => ({
                  ...d,
                  tenders: d.tenders.map((x) =>
                    x.id === item.id ? { ...x, status: e.target.value } : x,
                  ),
                }),
                "Tender status changed",
              )
            }
          >
            {[
              "Active",
              "Extended",
              "Under evaluation",
              "Awarded",
              "Archived",
            ].map((s) => (
              <option key={s} value={s}>
                {getLocalizedStatus(s, lang)}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("portal.tenderManager.closingDateLabel")}
          <input
            type="date"
            value={item.closing}
            onChange={(e) =>
              update((d) => ({
                ...d,
                tenders: d.tenders.map((x) =>
                  x.id === item.id ? { ...x, closing: e.target.value } : x,
                ),
              }))
            }
          />
        </label>
        <label>
          {t("portal.tenderManager.corrigendumLabel")}
          <textarea
            value={item.corrigenda}
            onChange={(e) =>
              update((d) => ({
                ...d,
                tenders: d.tenders.map((x) =>
                  x.id === item.id ? { ...x, corrigenda: e.target.value } : x,
                ),
              }))
            }
          />
        </label>
        <p className="muted">{t("portal.tenderManager.autoSaveNote")}</p>
        <Link className="btn secondary" href="/tenders">
          {t("portal.tenderManager.previewBtn")} <ArrowUpRight size={17} />
        </Link>
      </div>
      <form
        className="panel"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          update(
            (d) => ({
              ...d,
              tenders: [
                {
                  id: String(f.get("id")),
                  title: String(f.get("title")),
                  description: String(f.get("description")),
                  closing: String(f.get("date")),
                  status: "Active",
                  corrigenda: "",
                },
                ...d.tenders,
              ],
            }),
            "Demo tender created",
          );
          toast(t("portal.tenderManager.toastAdded"));
          e.currentTarget.reset();
        }}
      >
        <h3>{t("portal.tenderManager.newHeading")}</h3>
        <label>
          {t("portal.tenderManager.refLabel")}
          <input name="id" required />
        </label>
        <label>
          {t("portal.tenderManager.titleLabel")}
          <input name="title" required />
        </label>
        <label>
          {t("portal.tenderManager.descLabel")}
          <textarea name="description" required />
        </label>
        <label>
          {t("portal.tenderManager.closingDateLabel")}
          <input type="date" name="date" required />
        </label>
        <button className="btn">
          {t("portal.tenderManager.createBtn")} <Plus size={17} />
        </button>
      </form>
    </>
  );
}

function Access({ mode }: { mode: string }) {
  const { data, update, toast } = useDemo();
  const { lang, t } = useI18n();
  return (
    <div className="panel">
      <h2>
        {mode === "roles"
          ? t("portal.access.rolesHeading")
          : t("portal.access.usersHeading")}
      </h2>
      <p className="muted">{t("portal.access.disclaimer")}</p>
      {mode === "roles" ? (
        <>
          <h3>{t("portal.access.permHeading")}</h3>
          {[
            "users:manage",
            "rbac:assign",
            "cms:homepage",
            "tenders:manage",
            "grades:upload",
            "grades:publish",
            "fees:manage",
            "nodues:clear",
          ].map((p) => (
            <label className="toggle" key={p}>
              <input
                type="checkbox"
                checked={data.permissions.includes(p)}
                onChange={(e) =>
                  update(
                    (d) => ({
                      ...d,
                      permissions: e.target.checked
                        ? [...d.permissions, p]
                        : d.permissions.filter((x) => x !== p),
                    }),
                    "Permission preview changed",
                  )
                }
              />
              {p}
            </label>
          ))}
          <p>{t("portal.access.permNote")}</p>
        </>
      ) : (
        <>
          {data.users.map((u, i) => (
            <div className="list-link" key={i}>
              <strong>{u.name}</strong>
              <label>
                {t("portal.access.roleLabel")}
                <select
                  value={u.role}
                  onChange={(e) =>
                    update(
                      (d) => ({
                        ...d,
                        users: d.users.map((x, j) =>
                          j === i ? { ...x, role: e.target.value } : x,
                        ),
                      }),
                      "Demo user role changed",
                    )
                  }
                >
                  {roles.map((r) => (
                    <option key={r} value={r}>
                      {getLocalizedRole(r, lang)}
                    </option>
                  ))}
                </select>
              </label>
              <button
                className="btn secondary"
                onClick={() =>
                  update(
                    (d) => ({
                      ...d,
                      users: d.users.map((x, j) =>
                        j === i ? { ...x, active: !x.active } : x,
                      ),
                    }),
                    "Demo user status changed",
                  )
                }
              >
                {u.active
                  ? t("portal.access.suspend")
                  : t("portal.access.reactivate")}
              </button>
            </div>
          ))}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              update(
                (d) => ({
                  ...d,
                  users: [
                    ...d.users,
                    {
                      name: String(f.get("name")),
                      role: "Student",
                      active: true,
                    },
                  ],
                }),
                "Demo user created",
              );
              toast(t("portal.access.toastAdded"));
              e.currentTarget.reset();
            }}
          >
            <label>
              {t("portal.access.newUserName")}
              <input required name="name" />
            </label>
            <button className="btn">
              {t("portal.access.addUserBtn")} <Plus size={16} />
            </button>
          </form>
        </>
      )}
    </div>
  );
}

function CurriculumEditor() {
  const { data, update, toast } = useDemo();
  const { t } = useI18n();
  return (
    <form
      className="panel"
      onSubmit={(e) => {
        e.preventDefault();
        toast(t("portal.curriculumEditor.toastSaved"));
      }}
    >
      <h2>{t("portal.curriculumEditor.heading")}</h2>
      <p>{t("portal.curriculumEditor.meta")}</p>
      <label>
        {t("portal.curriculumEditor.label")}
        <textarea
          rows={6}
          value={data.syllabus}
          onChange={(e) =>
            update(
              (d) => ({ ...d, syllabus: e.target.value }),
              "Syllabus edited",
            )
          }
        />
      </label>
      <button className="btn">
        {t("portal.curriculumEditor.saveBtn")} <Check size={16} />
      </button>
      <p className="muted">{t("portal.curriculumEditor.note")}</p>
    </form>
  );
}

function MediaManager() {
  const { data, update, toast } = useDemo();
  const { t } = useI18n();
  const [alt, setAlt] = useState("");
  return (
    <>
      <div className="panel">
        <h2>{t("portal.media.heading")}</h2>
        <label>
          {t("portal.media.imageDescLabel")}
          <input
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            placeholder={t("portal.media.imageDescPlaceholder")}
          />
        </label>
        <label className="btn secondary">
          <Upload size={17} /> {t("portal.media.addImageBtn")}
          <input
            className="sr-only"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={!alt.trim()}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              if (f.size > 700000) {
                toast(t("portal.media.toastSize"));
                return;
              }
              const reader = new FileReader();
              reader.onload = () => {
                update(
                  (d) => ({
                    ...d,
                    gallery: [
                      ...d.gallery,
                      { src: String(reader.result), alt },
                    ],
                  }),
                  "Media image added",
                );
                toast(t("portal.media.toastAdded"));
                setAlt("");
              };
              reader.readAsDataURL(f);
            }}
          />
        </label>
        <div className="gallery-grid">
          {data.gallery.map((m, i) => (
            <div key={i}>
              <img src={m.src} alt={m.alt} />
              <p>{m.alt}</p>
              <button
                className="text-link"
                disabled={i === 0}
                onClick={() =>
                  update((d) => {
                    const g = [...d.gallery];
                    [g[i - 1], g[i]] = [g[i], g[i - 1]];
                    return { ...d, gallery: g };
                  })
                }
              >
                {t("portal.media.moveEarlier")}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="panel">
        <h3>{t("portal.media.brochureHeading")}</h3>
        <label className="btn secondary">
          <Upload size={17} /> {t("portal.media.choosePdf")}
          <input
            type="file"
            className="sr-only"
            accept="application/pdf"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                update(
                  (d) => ({ ...d, brochureName: f.name }),
                  "Brochure replacement selected",
                );
                toast(t("portal.media.toastPdf"));
              }
            }}
          />
        </label>
        <p>{data.brochureName || t("portal.media.noFile")}</p>
        <p className="muted">{t("portal.media.note")}</p>
      </div>
    </>
  );
}
