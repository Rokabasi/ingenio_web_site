"use client";

import { useEffect, useRef, useState } from "react";

type SectionTab = { id: string; label: string };

/**
 * Barre d’onglets collante sous le header, synchronisée avec le scroll
 * (scrollspy). Sur mobile, elle défile horizontalement et garde l’onglet
 * actif visible.
 */
export function SectionTabs({
  items,
  label,
}: {
  items: SectionTab[];
  label: string;
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const listRef = useRef<HTMLUListElement>(null);

  // Scrollspy : la section qui traverse le haut de l’écran devient active.
  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  // Garde l’onglet actif visible dans la barre horizontale (sans scroller la page).
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (!list || !tab) return;
    const left = tab.offsetLeft - (list.clientWidth - tab.clientWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label={label}
      className="sticky top-[var(--header-h,4.5rem)] z-30 border-b border-(--line) bg-white/90 shadow-[0_6px_20px_rgba(13,23,48,0.06)] backdrop-blur-md"
    >
      <ul
        ref={listRef}
        className="section-shell flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => {
          const isActive = item.id === active;
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                data-tab={item.id}
                aria-current={isActive ? "true" : undefined}
                onClick={() => setActive(item.id)}
                className={`relative flex min-h-13 items-center gap-2 px-3 text-sm font-semibold whitespace-nowrap transition-colors sm:px-4 ${
                  isActive ? "text-navy" : "text-stone hover:text-navy"
                }`}
              >
                <span
                  className={`font-display text-xs tabular-nums ${
                    isActive ? "text-crimson" : "text-navy/30"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
                <span
                  className={`absolute inset-x-3 bottom-0 h-0.5 origin-left bg-crimson transition-transform duration-300 sm:inset-x-4 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                  aria-hidden
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
