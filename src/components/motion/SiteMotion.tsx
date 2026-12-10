"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";

const TEXT = "h1,h2,h3,h4,p,li,figure,form,blockquote,[data-reveal]";
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Adds scroll-reveal animation to everything rendered inside <main> and the footer. */
export function SiteMotion() {
  const pathname = usePathname();

  useIsoLayout(() => {
    const root = document.getElementById("main");
    if (!root) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const footer = document.querySelector("footer");
    const scopes = [root, footer].filter(Boolean) as Element[];
    const targets: HTMLElement[] = [];
    const taken = new Set<Element>();

    scopes.forEach((scope) => {
      scope.querySelectorAll<HTMLElement>(`${TEXT},img`).forEach((el) => {
        if (el.closest("[data-no-motion]")) return;
        // The reveal ends at full opacity, which would cancel a dimmed backdrop.
        if (el.tagName === "IMG" && /(^|\s)opacity-/.test(el.className)) return;
        // Nested targets ride along with their animated ancestor.
        let p = el.parentElement;
        while (p && p !== scope) {
          if (taken.has(p)) return;
          p = p.parentElement;
        }
        if (el.tagName === "IMG") {
          // The first image on the page is the hero: give it a slow zoom instead.
          if (el === root.querySelector("img")) {
            el.classList.add("kenburns");
            return;
          }
          el.classList.add("rv-img");
        } else {
          el.classList.add("rv");
          taken.add(el);
        }
        targets.push(el);
      });
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
          el.style.setProperty("--rv-delay", `${Math.min(sibs.indexOf(el), 6) * 90}ms`);
          el.classList.add("rv-in");
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((t) => io.observe(t));

    return () => {
      io.disconnect();
      targets.forEach((t) => t.classList.remove("rv", "rv-img", "rv-in"));
    };
  }, [pathname]);

  return null;
}
