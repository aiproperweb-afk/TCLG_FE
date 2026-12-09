"use client";

import { useEffect, useState } from "react";

const KEY = "tglg-splash-seen";

/** Branded intro loader. Server-rendered visible, so there is no flash of the raw page. */
export function SplashLoader({ logo }: { logo: string }) {
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
      sessionStorage.setItem(KEY, "1");
    } catch {}
    const hide = setTimeout(() => setOut(true), seen ? 0 : 1400);
    const remove = setTimeout(() => setGone(true), seen ? 700 : 2300);
    return () => {
      clearTimeout(hide);
      clearTimeout(remove);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = gone || out ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [out, gone]);

  if (gone) return null;
  return (
    <div className={`splash${out ? " splash-out" : ""}`} role="status" aria-label="Loading" aria-busy={!out}>
      <div className="splash-inner">
        <div className="splash-logo">
          <span className="splash-ring" />
          <span className="splash-ring r2" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="" />
        </div>
        <div className="splash-bar" />
      </div>
      <noscript>
        <style>{`.splash{display:none}`}</style>
      </noscript>
    </div>
  );
}
