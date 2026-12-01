import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export interface SideCardProps {
  href: string;
  image: string;
  title: string;
  meta: string;
  cta: string;
  external?: { href: string; label: string };
  /** Contain the image (logos, diagrams) instead of cropping it. */
  contain?: boolean;
}

/** Compact horizontal card that sizes to its content: thumbnail left, details right. */
export default function SideCard({ href, image, title, meta, cta, external, contain }: SideCardProps) {
  return (
    <div className="group flex items-stretch w-full sm:w-auto sm:max-w-[360px] rounded-xl overflow-hidden bg-white/[0.03] border border-white/5 transition-all duration-300 hover:border-white/15 hover:bg-white/[0.05]">
      <Link
        href={href}
        className={`relative w-[4.5rem] sm:w-24 shrink-0 overflow-hidden ${contain ? "bg-white" : ""}`}
      >
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          sizes="96px"
          className={`transition-transform duration-500 group-hover:scale-105 ${
            contain ? "object-contain p-1" : "object-cover"
          }`}
        />
      </Link>

      <div className="min-w-0 px-3 py-2 sm:px-3.5 sm:py-2.5 flex flex-col justify-center">
        <p className="text-[10px] tracking-wider uppercase text-gray-400 truncate">{meta}</p>
        <Link href={href} className="min-w-0">
          <h4 className="text-[13px] sm:text-sm font-medium text-white truncate">{title}</h4>
        </Link>
        <div className="mt-1 flex items-center gap-3 text-[11px] sm:text-xs whitespace-nowrap">
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-gray-200 hover:text-white transition"
          >
            {cta} <ArrowRight size={12} />
          </Link>
          {external && (
            <Link
              href={external.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-gray-400 hover:text-white transition"
            >
              {external.label} <ArrowUpRight size={12} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
