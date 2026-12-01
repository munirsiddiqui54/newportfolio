"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Building2,
  Code,
  FolderKanban,
  History,
  Home,
  Mail,
  PenLine,
  User,
  type LucideIcon,
} from "lucide-react";

type Item = { label: string; icon: LucideIcon; target: string };

/** On the home page the rail scrolls to sections; elsewhere it links to pages. */
const HOME_SECTIONS: Item[] = [
  { label: "Intro", icon: Home, target: "top" },
  { label: "Current Role", icon: Building2, target: "work" },
  { label: "Projects", icon: FolderKanban, target: "side-projects" },
  { label: "Writing", icon: PenLine, target: "writing" },
  { label: "About Me", icon: User, target: "about" },
  { label: "Experience", icon: History, target: "experience" },
];

const PAGES: Item[] = [
  { label: "Home", icon: Home, target: "/" },
  { label: "Projects", icon: FolderKanban, target: "/projects" },
  { label: "Experience", icon: Briefcase, target: "/experience" },
  { label: "Skills", icon: Code, target: "/skills" },
  { label: "Blog", icon: PenLine, target: "/blogs" },
  { label: "Contact", icon: Mail, target: "/contact" },
];

const railClass =
  // Subdued at rest; full strength when the pointer is over it.
  "fixed z-40 flex items-center gap-0.5 sm:gap-1 p-1 sm:p-1.5 rounded-full bg-[#262626]/50 backdrop-blur-md border border-white/5 shadow-lg shadow-black/30 " +
  "opacity-60 hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300 " +
  // mobile: horizontal pill at the bottom; desktop: vertical rail on the right
  "bottom-4 left-1/2 -translate-x-1/2 flex-row " +
  "md:bottom-auto md:left-auto md:translate-x-0 md:right-5 md:top-1/2 md:-translate-y-1/2 md:flex-col";

function ItemButton({
  item,
  active,
  onClick,
  href,
}: {
  item: Item;
  active: boolean;
  onClick?: () => void;
  href?: string;
}) {
  const cls = `group relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition ${
    active ? "bg-white/80 text-[#1a1a1a]" : "text-gray-400 hover:text-white hover:bg-white/10"
  }`;
  const content = (
    <>
      <item.icon size={17} />
      {/* Tooltip (desktop) */}
      <span className="hidden md:block absolute right-full mr-3 px-2 py-1 rounded-md bg-[#1a1a1a] border border-white/10 text-xs text-white whitespace-nowrap opacity-0 pointer-events-none transition-opacity group-hover:opacity-100">
        {item.label}
      </span>
    </>
  );

  return href ? (
    <Link href={href} aria-label={item.label} className={cls}>
      {content}
    </Link>
  ) : (
    <button type="button" aria-label={item.label} onClick={onClick} className={cls}>
      {content}
    </button>
  );
}

export default function SectionNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState("top");

  // Highlight the last section whose top has scrolled past the upper third of the viewport.
  useEffect(() => {
    if (!isHome) return;
    const sections = HOME_SECTIONS.map((s) => document.getElementById(s.target)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const atBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom && sections.length) {
          setActiveId(sections[sections.length - 1].id);
          return;
        }
        let current = sections[0]?.id ?? "top";
        for (const el of sections) {
          if (el.getBoundingClientRect().top <= window.innerHeight * 0.3) current = el.id;
        }
        setActiveId(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  if (isHome) {
    return (
      <nav aria-label="Page sections" className={railClass}>
        {HOME_SECTIONS.map((item) => (
          <ItemButton
            key={item.target}
            item={item}
            active={activeId === item.target}
            onClick={() =>
              document.getElementById(item.target)?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          />
        ))}
      </nav>
    );
  }

  return (
    <nav aria-label="Site pages" className={railClass}>
      {PAGES.map((item) => (
        <ItemButton
          key={item.target}
          item={item}
          href={item.target}
          active={item.target === "/" ? false : pathname.startsWith(item.target)}
        />
      ))}
    </nav>
  );
}
