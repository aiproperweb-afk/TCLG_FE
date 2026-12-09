"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Thin top bar: starts on internal link clicks, completes when the route changes. */
export function RouteProgress() {
  const pathname = usePathname();
  const [p, setP] = useState(0);
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (a.target && a.target !== "_self") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      setVisible(true);
      setP(8);
      if (timer.current) clearInterval(timer.current);
      timer.current = setInterval(() => setP((v) => v + (90 - v) * 0.12), 200);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  useEffect(() => {
    if (timer.current) clearInterval(timer.current);
    setP(100);
    const t = setTimeout(() => {
      setVisible(false);
      setP(0);
    }, 350);
    return () => clearTimeout(t);
  }, [pathname]);

  if (!visible) return null;
  return <div className="route-progress" style={{ transform: `scaleX(${p / 100})`, transition: "transform 0.25s ease-out" }} aria-hidden />;
}
