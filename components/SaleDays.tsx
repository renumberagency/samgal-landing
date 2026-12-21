"use client";

// ימי מכירות סוף שנה 27-31.12.2026. להסרה: למחוק את הקובץ ואת השימוש בו ב-page.tsx, layout.tsx, Hero.tsx ו-FinalCTA.tsx.
// רק תאריכים, בלי הטבות (בקשת הלקוח). אחרי 31.12 הכל נעלם לבד גם בלי פריסה.
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { track } from "./Tracker";

const OPENS = Date.parse("2026-12-27T09:00:00+02:00");
const CLOSES = Date.parse("2026-12-31T19:00:00+02:00");
const LTR = "inline-block [unicode-bidi:isolate]";

export function SaleDates() {
  return (
    <span dir="ltr" className={LTR}>
      27-31.12
    </span>
  );
}

export function useSaleActive() {
  const [active, setActive] = useState(true);
  useEffect(() => {
    const check = () => setActive(Date.now() < CLOSES);
    check();
    const t = window.setInterval(check, 30_000);
    return () => window.clearInterval(t);
  }, []);
  return active;
}

export function SaleBar() {
  const active = useSaleActive();
  // רק בדף הראשי, כדי לא להעביר גולשים מ-/organic ולשבש את מקור הליד
  const isHome = usePathname() === "/";
  if (!active || !isHome) return null;
  return (
    <a
      href="#sale"
      onClick={() => track("sale_bar_click")}
      className="block bg-samgal text-white text-center text-sm sm:text-base font-semibold
        py-2.5 px-4 hover:bg-samgal-dark transition-colors"
    >
      ימי מכירות סוף שנה <SaleDates />. המבצעים נחשפים באולם התצוגה
    </a>
  );
}

export function SaleCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  if (now !== null && now >= CLOSES) return null;
  const open = now !== null && now >= OPENS;
  const s = now === null ? null : Math.floor(((open ? CLOSES : OPENS) - now) / 1000);
  const parts = [
    { label: "ימים", value: s === null ? null : Math.floor(s / 86400) },
    { label: "שעות", value: s === null ? null : Math.floor(s / 3600) % 24 },
    { label: "דקות", value: s === null ? null : Math.floor(s / 60) % 60 },
    { label: "שניות", value: s === null ? null : s % 60 },
  ];

  return (
    <div className="mb-8" role="timer" aria-live="off">
      <p className="text-sm font-semibold text-ink-700 mb-3">
        {open ? "ימי המכירות מסתיימים בעוד" : "ימי המכירות נפתחים בעוד"}
      </p>
      <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-sm mx-auto">
        {parts.map((p) => (
          <div
            key={p.label}
            className="rounded-xl bg-canvas-pure border border-samgal/20 shadow-card py-3"
          >
            <div className="text-2xl sm:text-3xl font-black text-samgal tabular-nums">
              {p.value === null ? "--" : String(p.value).padStart(2, "0")}
            </div>
            <div className="text-xs text-ink-700 mt-0.5">{p.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const WAITING = [
  { title: "תכנון בתלת-מימד", text: "רואים את המטבח שלכם על המסך, לפני שמחליטים." },
  { title: "מטבחים אמיתיים", text: "פותחים מגירות, נוגעים בחומרים ומשווים צבעים." },
  { title: "שיחה עם מעצבת", text: "מביאים מידות או תוכנית, ויוצאים עם כיוון ברור." },
];

export function SaleSection() {
  if (!useSaleActive()) return null;
  return (
    <section
      id="sale"
      className="scroll-mt-4 py-16 sm:py-24 px-4 bg-samgal-tint border-y border-samgal/15"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-ink-950 text-balance mb-4">
          מה מחכה לכם <span className="text-samgal">באולם</span>
        </h2>
        <p className="text-lg sm:text-xl text-ink-700 max-w-2xl mx-auto text-balance mb-12">
          <SaleDates />, שדרות ההסתדרות 20, חיפה. את המבצעים מגלים באולם התצוגה.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {WAITING.map((w) => (
            <div
              key={w.title}
              className="rounded-2xl bg-canvas-pure border border-samgal/15 shadow-card p-6 sm:p-8"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-samgal mb-2">{w.title}</h3>
              <p className="text-ink-700 text-balance">{w.text}</p>
            </div>
          ))}
        </div>
        <a
          href="#final-cta"
          onClick={() => track("sale_cta_click")}
          className="inline-flex items-center justify-center rounded-full bg-samgal
            hover:bg-samgal-dark text-white font-bold text-lg px-8 py-4 shadow-card transition-colors"
        >
          קבעו פגישה באולם התצוגה
        </a>
      </div>
    </section>
  );
}
