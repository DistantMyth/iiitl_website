"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { DemoState, initialState } from "@/lib/demo";
import {
  DEFAULT_LOCALE,
  LANG_STORAGE_KEY,
  Locale,
  translate,
} from "@/lib/i18n";

/**
 * Keeps `document.title` synchronized with the active route's localized title,
 * re-applying it if Next.js head reconciliation overwrites it on navigation or history back.
 */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    if (!title) return;
    const sync = () => {
      if (document.title !== title) {
        document.title = title;
      }
    };
    sync();
    const head = document.head;
    if (!head || typeof MutationObserver === "undefined") return;
    const observer = new MutationObserver(sync);
    observer.observe(head, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    return () => observer.disconnect();
  }, [title]);
}

const Context = createContext<{
  data: DemoState;
  update: (fn: (d: DemoState) => DemoState, action?: string) => void;
  toast: (s: string) => void;
  reset: () => void;
  lang: Locale;
  setLang: (l: Locale) => void;
  toggleLang: () => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}>({
  data: initialState,
  update: () => {},
  toast: () => {},
  reset: () => {},
  lang: DEFAULT_LOCALE,
  setLang: () => {},
  toggleLang: () => {},
  t: (key) => key,
});

export const useDemo = () => useContext(Context);
export const useI18n = () => {
  const { lang, setLang, toggleLang, t } = useContext(Context);
  return { lang, setLang, toggleLang, t };
};

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState(initialState);
  const [lang, setLangState] = useState<Locale>(DEFAULT_LOCALE);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const s = localStorage.getItem("iiitl-demo-v1");
      if (s) setData({ ...initialState, ...JSON.parse(s) });
      const storedLang = localStorage.getItem(LANG_STORAGE_KEY);
      if (storedLang === "en" || storedLang === "hi") {
        setLangState(storedLang);
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {}
  }, [lang, ready]);

  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("iiitl-demo-v1", JSON.stringify(data));
      } catch {
        setMessage(translate(lang, "common.storageFull"));
      }
  }, [data, ready, lang]);

  useEffect(() => {
    if (message) {
      const tId = setTimeout(() => setMessage(""), 4500);
      return () => clearTimeout(tId);
    }
  }, [message]);

  const setLang = useCallback((next: Locale) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "en" ? "hi" : "en"));
  }, []);

  const t = useMemo(
    () => (key: string, vars?: Record<string, string | number>) =>
      translate(lang, key, vars),
    [lang],
  );

  const update = useCallback(
    (fn: (d: DemoState) => DemoState, action?: string) =>
      setData((d) => {
        const next = fn(d);
        return action
          ? {
              ...next,
              audit: [
                `${new Date().toLocaleString()} · ${action}`,
                ...next.audit,
              ].slice(0, 100),
            }
          : next;
      }),
    [],
  );

  return (
    <Context.Provider
      value={{
        data,
        update,
        toast: setMessage,
        reset: () => {
          setData(structuredClone(initialState));
          setMessage(translate(lang, "common.demoResetToast"));
        },
        lang,
        setLang,
        toggleLang,
        t,
      }}
    >
      {children}
      <div className={`toast ${message ? "visible" : ""}`} role="status">
        {message}
      </div>
    </Context.Provider>
  );
}
