import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github, Play, Youtube } from "lucide-react";
import type { Project } from "@/lib/projects";
import Highlight from "@/components/Highlight";

export default function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
  isFeature?: boolean;
}) {
  const href = `/projects/${project.id}`;
  const chip = project.company ?? (project.isFreelance ? "Freelance" : project.status);
  const maxStack = compact ? 3 : 4;
  const shownStack = project.stack.slice(0, maxStack);
  const extraStack = project.stack.length - shownStack.length;

  const quickLinks = [
    { url: project.github, label: "GitHub", Icon: Github },
    { url: project.visit, label: "Visit site", Icon: ExternalLink },
    { url: project.youtube, label: "YouTube", Icon: Youtube },
    { url: project.playstore, label: "Play Store", Icon: Play },
  ].filter((l) => l.url);

  return (
    <div className="group bg-[#232323] rounded-2xl overflow-hidden flex flex-col border border-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-xl hover:shadow-black/40">
      {/* Cover: roughly half the card */}
      <Link href={href} className="relative block w-full aspect-[4/3] overflow-hidden">
        <Image
          src={project.photo || "/placeholder.svg"}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg bg-black/50 backdrop-blur-md text-white text-[10px] sm:text-xs font-medium">
          {chip}
        </span>
      </Link>

      {/* Body */}
      <div className="px-3 pt-3 pb-2 sm:px-4 sm:pt-4 sm:pb-3 flex flex-col flex-1">
        <p className="text-[10px] sm:text-[11px] tracking-wider uppercase text-gray-400 mb-1 sm:mb-1.5">
          {project.date}
        </p>
        <Link href={href}>
          <h3 className="text-sm sm:text-base md:text-lg font-semibold text-white leading-snug mb-1 sm:mb-1.5">
            {project.name}
          </h3>
        </Link>
        <p className={`text-gray-400 text-[13px] sm:text-sm ${compact ? "hidden sm:line-clamp-2" : "line-clamp-3"}`}>
          <Highlight text={project.description} />
        </p>
      </div>

      {/* Stack strip */}
      {shownStack.length > 0 && (
        <div className={`mx-3 sm:mx-4 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-white/[0.04] items-center gap-2 text-xs text-gray-400 ${compact ? "hidden sm:flex" : "flex"}`}>
          <div className="flex -space-x-1.5 shrink-0">
            {shownStack.map((tech) => (
              <span
                key={tech.skill}
                className="w-6 h-6 rounded-full bg-gray-100 border-2 border-[#232323] flex items-center justify-center"
              >
                <Image
                  src={tech.img || "/placeholder.svg"}
                  alt={tech.skill}
                  width={13}
                  height={13}
                  style={{ width: 13, height: 13 }}
                  className="object-contain"
                />
              </span>
            ))}
          </div>
          <span className="truncate">
            {shownStack.map((t) => t.skill).join(", ")}
            {extraStack > 0 && ` +${extraStack}`}
          </span>
        </div>
      )}

      {/* Footer */}
      <div className="mt-2 sm:mt-3 mx-3 sm:mx-4 border-t border-white/5 py-2.5 sm:py-3 flex items-center justify-between gap-2">
        <div className={`items-center gap-0.5 min-w-0 ${compact ? "hidden sm:flex" : "flex"}`}>
          {quickLinks.map(({ url, label, Icon }) => (
            <Link
              key={label}
              href={url as string}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition"
            >
              <Icon size={16} />
            </Link>
          ))}
        </div>
        <Link
          href={href}
          className={`inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap rounded-lg bg-white text-[#1a1a1a] font-medium hover:bg-gray-200 transition ${
            compact ? "w-full sm:w-auto justify-center px-3 py-1.5 text-xs" : "px-3.5 py-2 text-xs sm:text-sm"
          }`}
        >
          View Project <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  );
}
