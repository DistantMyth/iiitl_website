"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowUpRight,
  Search,
  X,
  Menu,
  Accessibility,
  ArrowRight,
  GraduationCap,
  Minus,
  Plus,
} from "lucide-react";
import { SiteMotion } from "./site-motion";
import { groups, roles, programs, programPath } from "@/lib/catalog";
import { useI18n } from "./provider";
import {
  getLocalizedGroups,
  getLocalizedProgram,
  getLocalizedRole,
} from "@/lib/i18n";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      className={`lang-switch ${className}`.trim()}
      role="group"
      aria-label={t("header.languageSelector")}
    >
      <button
        type="button"
        lang="en"
        aria-pressed={lang === "en"}
        className={lang === "en" ? "is-active" : ""}
        onClick={() => setLang("en")}
      >
        English
      </button>
      <button
        type="button"
        lang="hi"
        aria-pressed={lang === "hi"}
        className={lang === "hi" ? "is-active" : ""}
        onClick={() => setLang("hi")}
      >
        हिन्दी
      </button>
    </div>
  );
}

export function Modal({
  title,
  trigger,
  children,
  open,
  onOpenChange,
}: {
  title: string;
  trigger?: React.ReactNode;
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (v: boolean) => void;
}) {
  const { t } = useI18n();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className="modal">
          <div className="modal-heading">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Close
              className="icon-button"
              aria-label={t("header.closeDialog")}
            >
              <X size={21} />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">
            {t("header.dialogDescription", { title })}
          </Dialog.Description>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Login({ trigger }: { trigger?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { lang, t } = useI18n();
  return (
    <Modal
      title={t("login.modalTitle")}
      open={open}
      onOpenChange={setOpen}
      trigger={
        trigger || (
          <button className="login-button">
            {t("login.portalLogin")} <ArrowUpRight size={15} />
          </button>
        )
      }
    >
      <p className="muted">{t("login.subtitle")}</p>
      <div className="demo-note">{t("login.demoNote")}</div>
      <div className="role-grid">
        {roles.map((r) => (
          <Link
            key={r}
            onClick={() => setOpen(false)}
            href={`/dashboard/${r.toLowerCase().replaceAll(" ", "-")}`}
          >
            <span className="role-icon">
              <GraduationCap size={22} />
            </span>
            <strong>
              {t("login.loginAs", { role: getLocalizedRole(r, lang) })}
            </strong>
            <span>{t(`login.roleSummaries.${r}`)}</span>
            <ArrowUpRight size={18} />
          </Link>
        ))}
      </div>
    </Modal>
  );
}

export function Header() {
  const path = usePathname();
  const { lang, t } = useI18n();
  const [menu, setMenu] = useState("");
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [contrast, setContrast] = useState(false);
  const [size, setSize] = useState(100);
  const [hidden, setHidden] = useState(false);

  const localizedGroups = getLocalizedGroups(lang);

  useEffect(() => {
    setMenu("");
    setMobile(false);
  }, [path]);

  // Hide the header on scroll down, bring it back on scroll up.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = Math.max(0, window.scrollY);
      const delta = y - last;
      if (Math.abs(delta) < 6) return;
      if (y < 90) setHidden(false);
      else setHidden(delta > 0);
      last = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("high-contrast", contrast);
    document.documentElement.style.fontSize = `${size}%`;
  }, [contrast, size]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu("");
        setMobile(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  const searchItems = [
    ...localizedGroups.flatMap((g, gi) =>
      g.links.map(([label, href], li) => ({
        label,
        href,
        searchBlob: `${label} ${groups[gi].links[li]?.[0] || ""}`.toLowerCase(),
      })),
    ),
    ...programs.map((p) => {
      const lp = getLocalizedProgram(p, lang);
      const displayLabel = `${lp.degree} ${lp.name}`;
      return {
        label: displayLabel,
        href: programPath(p),
        searchBlob:
          `${displayLabel} ${p.degree} ${p.name} ${p.code}`.toLowerCase(),
      };
    }),
  ];
  const qLower = query.toLowerCase();
  const filteredResults = searchItems.filter((item) =>
    item.searchBlob.includes(qLower),
  );

  return (
    <>
      <a className="skip" href="#main">
        {t("header.skipToContent")}
      </a>
      <div className={hidden ? "utility utility-hidden" : "utility"}>
        <span>{t("common.nationalImportance")}</span>
        <div>
          <Link href="/statutory/rti">{t("header.rti")}</Link>
          <Link href="/tenders">{t("header.tenders")}</Link>
          <LanguageSwitcher />
          <Modal
            title={t("header.accessibilityTitle")}
            trigger={
              <button aria-label={t("header.accessibilitySettings")}>
                <Accessibility size={16} />
              </button>
            }
          >
            <p>{t("header.accessibilitySubtitle")}</p>
            <label className="toggle">
              <input
                type="checkbox"
                checked={contrast}
                onChange={(e) => setContrast(e.target.checked)}
              />{" "}
              {t("header.highContrast")}
            </label>
            <div className="button-row">
              <button
                className="btn secondary"
                onClick={() => setSize(Math.max(90, size - 10))}
              >
                <Minus size={16} /> {t("header.textLabel")}
              </button>
              <span>{size}%</span>
              <button
                className="btn secondary"
                onClick={() => setSize(Math.min(130, size + 10))}
              >
                <Plus size={16} /> {t("header.textLabel")}
              </button>
            </div>
            <p className="muted">{t("header.motionNote")}</p>
          </Modal>
          <Login />
        </div>
      </div>
      <header className={hidden ? "site-header header-hidden" : "site-header"}>
        <div className="brand-row">
          <Link className="brand" href="/" aria-label={t("header.homeAria")}>
            <span className="brand-mark">
              <img
                src="/assets/logos/iiitl_main_logo.png"
                alt={t("common.instituteName")}
                width="2269"
                height="2039"
              />
            </span>
            <span className="brand-name">
              <strong>{t("common.instituteName")}</strong>
              <span>
                {t("common.devanagariName")}
                <i> · </i>
                <small>{t("common.nationalImportance")}</small>
              </span>
            </span>
          </Link>
          <div className="brand-actions">
            <button className="search-button" onClick={() => setSearch(true)}>
              <Search size={19} />
              <span>{t("header.findYourWay")}</span>
              <kbd>⌘ K</kbd>
            </button>
            <button
              className="mobile-toggle icon-button"
              onClick={() => setMobile(!mobile)}
              aria-label={t("header.toggleNav")}
              aria-expanded={mobile}
            >
              {mobile ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav
          className={mobile ? "nav open" : "nav"}
          aria-label={lang === "hi" ? "मुख्य नेविगेशन" : "Main navigation"}
        >
          {localizedGroups.map((g) => (
            <div className="nav-item" key={g.path}>
              <button
                onClick={() => setMenu(menu === g.path ? "" : g.path)}
                aria-expanded={menu === g.path}
                className={path.startsWith(g.path) ? "active" : ""}
              >
                {g.name}
                <span className="nav-plus">{menu === g.path ? "−" : "+"}</span>
              </button>
              {menu === g.path && (
                <div className="dropdown">
                  <Link className="dropdown-intro" href={g.path}>
                    <span>{t("header.exploreKicker")}</span>
                    <strong>{g.name}</strong>
                    <ArrowUpRight />
                  </Link>
                  <div>
                    {g.links.map(([n, p]) => (
                      <Link key={p} href={p}>
                        {n}
                        <ArrowRight size={16} />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
      </header>
      <Modal
        title={t("header.searchModalTitle")}
        open={search}
        onOpenChange={setSearch}
      >
        <div className="search-input">
          <Search size={20} />
          <input
            autoFocus
            placeholder={t("header.searchPlaceholder")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <p className="eyebrow">
          {query ? t("header.searchResults") : t("header.popularDestinations")}
        </p>
        <div className="search-results">
          {filteredResults.slice(0, 12).map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              onClick={() => setSearch(false)}
            >
              {item.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
          {filteredResults.length === 0 && <p>{t("header.noSearchMatches")}</p>}
        </div>
      </Modal>
    </>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer>
      <div className="footer-top">
        <div>
          <Link href="/" className="footer-brand">
            {t("common.instituteShort")}
            <span>{t("common.motto")}</span>
          </Link>
          <p>
            {t("footer.tagline1")}
            <br />
            {t("footer.tagline2")}
          </p>
        </div>
        <div>
          <h3>{t("footer.discover")}</h3>
          <Link href="/academics">{t("footer.academics")}</Link>
          <Link href="/research">{t("footer.research")}</Link>
          <Link href="/campus-life">{t("footer.campusLife")}</Link>
          <Link href="/placements">{t("footer.placements")}</Link>
        </div>
        <div>
          <h3>{t("footer.institute")}</h3>
          <Link href="/governance">{t("footer.governance")}</Link>
          <Link href="/statutory/rti">{t("footer.rtiDisclosures")}</Link>
          <Link href="/statutory/nirf">{t("footer.nirf")}</Link>
          <Link href="/careers">{t("footer.careers")}</Link>
          <Link href="/directory">{t("footer.allPages")}</Link>
        </div>
        <div>
          <h3>{t("footer.comeSayHello")}</h3>
          <p>
            {t("footer.addressLine1")}
            <br />
            {t("footer.addressLine2")}
          </p>
          <Link href="/contact">
            {t("footer.contactDirections")} <ArrowUpRight size={14} />
          </Link>
          <Link href="/governance/anti-ragging">
            {t("footer.studentSafety")}
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{t("footer.copyright", { year: new Date().getFullYear() })}</span>
        <span>
          {t("footer.demoPreview")}{" "}
          <Link href="/about/demo">{t("footer.aboutPreview")}</Link>
        </span>
        <a href="#top">{t("footer.backToTop")}</a>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div id="top">
      <SiteMotion />
      <Header />
      {children}
      <Footer />
    </div>
  );
}
