"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { INTRO_EXIT_MS, INTRO_KEY, INTRO_MS, SiteIntro } from "./SiteIntro";

const REVEAL_SELECTOR = "main > section, main > article";

function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function bindSectionReveals() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nodes = Array.from(
    document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
  );

  nodes.forEach((node, index) => {
    node.classList.remove("is-inview", "reveal-pending");
    node.style.removeProperty("transition-delay");

    if (index === 0) {
      node.classList.add("is-inview");
      return;
    }

    node.classList.add("reveal-pending");
  });

  const targets = nodes.filter((_, index) => index > 0);

  if (reduce) {
    targets.forEach((node) => {
      node.classList.remove("reveal-pending");
      node.classList.add("is-inview");
    });
    return () => {};
  }

  let batch = 0;
  let batchTimer: ReturnType<typeof setTimeout> | null = null;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
        );

      for (const entry of visible) {
        const el = entry.target as HTMLElement;
        if (el.classList.contains("is-inview")) {
          observer.unobserve(el);
          continue;
        }

        const delay = Math.min(batch, 4) * 160;
        el.style.transitionDelay = `${delay}ms`;
        batch += 1;

        if (batchTimer) clearTimeout(batchTimer);
        batchTimer = setTimeout(() => {
          batch = 0;
        }, 500);

        requestAnimationFrame(() => {
          el.classList.add("is-inview");
        });
        observer.unobserve(el);

        const clearDelay = (event: TransitionEvent) => {
          if (event.propertyName !== "opacity") return;
          el.style.removeProperty("transition-delay");
          el.removeEventListener("transitionend", clearDelay);
        };
        el.addEventListener("transitionend", clearDelay);
      }
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -8% 0px",
    },
  );

  targets.forEach((node) => observer.observe(node));

  const failSafe = window.setTimeout(() => {
    targets.forEach((node) => {
      if (!node.classList.contains("is-inview")) {
        node.style.removeProperty("transition-delay");
        node.classList.add("is-inview");
      }
    });
  }, 30000);

  return () => {
    window.clearTimeout(failSafe);
    if (batchTimer) clearTimeout(batchTimer);
    observer.disconnect();
  };
}

export function SmoothMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [exit, setExit] = useState(false);
  const leavingRef = useRef(false);

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  // Chaque changement d’onglet / route → haut de page
  useEffect(() => {
    scrollToTop();
  }, [pathname]);

  const leave = useCallback(() => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* stockage indisponible */
    }
    setExit(true);
    window.setTimeout(() => setReady(true), INTRO_EXIT_MS);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {
      /* stockage indisponible : on joue l'intro */
    }

    if (reduce || seen) {
      // Déjà masquée en CSS (data-intro="skip" / reduced-motion) : on démonte.
      leavingRef.current = true;
      const frame = requestAnimationFrame(() => {
        setExit(true);
        setReady(true);
      });
      return () => cancelAnimationFrame(frame);
    }

    // Les animations CSS démarrent au premier rendu (avant hydratation) :
    // on se cale sur le début de navigation, pas sur le montage React.
    let timer: number | undefined;
    const finish = () => {
      const remaining = Math.max(0, INTRO_MS - performance.now());
      timer = window.setTimeout(leave, remaining);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") leave();
    };
    window.addEventListener("keydown", onKey);

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", finish);
      window.removeEventListener("keydown", onKey);
    };
  }, [leave]);

  useLayoutEffect(() => {
    if (!ready) return;

    const cleanup = bindSectionReveals();
    return () => cleanup();
  }, [ready, pathname]);

  return (
    <>
      {!ready ? <SiteIntro leaving={exit} onSkip={leave} /> : null}
      <div
        className={`site-frame w-full max-w-full overflow-x-clip ${ready ? "is-ready" : "is-pending"}`}
      >
        {children}
      </div>
    </>
  );
}
