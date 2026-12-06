"use client";

import React, { useEffect, useState } from "react";
import { ListTree, ChevronDown, ChevronUp } from "lucide-react";

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface InsightTableOfContentsProps {
  items: TocItem[];
}

const InsightTableOfContents: React.FC<InsightTableOfContentsProps> = ({ items }) => {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-110px 0px -65% 0px",
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [items]);

  const handleSelect = (id: string) => {
    setActiveId(id);
    setIsMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (items.length === 0) return null;

  return (
    <aside className="lg:sticky lg:top-28">
      <div className="rounded-2xl border border-primary/20 bg-white dark:bg-[var(--brand-dark)] shadow-lg overflow-hidden">
        {/* Header / Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          className="w-full flex items-center justify-between p-4 lg:cursor-default border-b border-primary/15 bg-primary/5"
        >
          <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--brand-dark)] dark:text-white">
            <ListTree className="w-4 h-4 text-primary" />
            Table of Contents
          </span>
          <span className="lg:hidden text-primary">
            {isMobileOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {/* TOC Links */}
        <nav
          aria-label="Table of Contents"
          className={`${isMobileOpen ? "block" : "hidden"} lg:block p-3 max-h-[calc(100vh-11rem)] overflow-y-auto`}
        >
          <ul className="space-y-1">
            {items.map((item) => {
              const isActive = activeId === item.id;
              const isSubheading = item.level >= 3;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`w-full text-left text-xs md:text-sm py-2 rounded-lg transition-all duration-200 cursor-pointer border-l-2 ${
                      isSubheading ? "pl-6 pr-3" : "pl-3 pr-3"
                    } ${
                      isActive
                        ? "border-primary bg-primary/10 text-primary font-semibold"
                        : "border-transparent text-[var(--brand-dark)]/75 dark:text-white/75 hover:text-primary hover:bg-primary/5"
                    }`}
                  >
                    <span className="line-clamp-2 leading-snug">{item.text}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default InsightTableOfContents;
