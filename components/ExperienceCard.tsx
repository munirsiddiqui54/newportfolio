import profileData, { Experience } from "@/lib/data";
import { formatDate, getAllBlogs } from "@/lib/blogs";
import SideCard from "@/components/SideCard";
import Highlight from "@/components/Highlight";

const hostOf = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** One role: header, summary, highlights, skills, then side cards for its products and write-ups. */
export default function ExperienceCard({ exp }: { exp: Experience }) {
  const isCurrent = /present/i.test(exp.duration);
  const projects = (exp.projects ?? [])
    .map((id) => profileData.projects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const blogs = exp.blogs?.length
    ? getAllBlogs().filter((b) => exp.blogs!.includes(b.slug))
    : [];

  return (
    <div className="bg-[#232323] rounded-xl sm:rounded-2xl border border-white/5 p-3.5 sm:p-4 md:p-6 transition-colors duration-300 hover:border-white/15">
      {/* Header */}
      <div className="flex items-start gap-3 md:gap-4">
        {exp.icon && (
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl bg-white p-1.5 shrink-0 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={exp.icon} alt={exp.company} className="w-full h-full object-contain" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-[10px] sm:text-[11px] tracking-wider uppercase text-gray-400 mb-0.5 flex items-center gap-2">
            {isCurrent && (
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400" aria-hidden />
            )}
            {exp.duration}
          </p>
          <h4 className="font-semibold text-[15px] sm:text-base md:text-lg text-white leading-snug">{exp.position}</h4>
          <p className="text-[13px] sm:text-sm text-gray-300">
            {exp.company}
            {exp.type && <span className="text-gray-500"> · {exp.type}</span>}
          </p>
        </div>
      </div>

      {/* Body */}
      <p className="text-gray-400 text-[13px] sm:text-sm mt-3 sm:mt-4"><Highlight text={exp.description} /></p>

      {exp.highlights && exp.highlights.length > 0 && (
        <ul className="mt-2.5 sm:mt-3 grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-1.5 sm:gap-y-2">
          {exp.highlights.map((h, i) => (
            <li key={i} className="flex gap-2 sm:gap-2.5 text-[13px] sm:text-sm text-gray-300">
              <span className="mt-2 w-1 h-1 rounded-full bg-gray-400 shrink-0" aria-hidden />
              <span><Highlight text={h} /></span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 sm:mt-4 flex flex-wrap gap-1 sm:gap-1.5">
        {exp.skills.map((skill) => (
          <span key={skill} className="px-1.5 sm:px-2 py-0.5 rounded-md bg-white/5 text-[11px] sm:text-xs text-gray-300">
            {skill}
          </span>
        ))}
      </div>

      {/* Products */}
      {projects.length > 0 && (
        <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-white/5">
          <p className="text-[10px] sm:text-[11px] tracking-wider uppercase text-gray-400 mb-2 sm:mb-3">
            Products I&apos;ve worked on
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {projects.map((p) => {
              const ext = p.visit
                ? { href: p.visit, label: hostOf(p.visit) }
                : p.playstore
                  ? { href: p.playstore, label: "Play Store" }
                  : undefined;
              return (
                <SideCard
                  key={p.id}
                  href={`/projects/${p.id}`}
                  image={p.photo}
                  title={p.name}
                  meta={p.date}
                  cta="Learn more"
                  external={ext}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Write-ups */}
      {blogs.length > 0 && (
        <div className="mt-4">
          <p className="text-[10px] sm:text-[11px] tracking-wider uppercase text-gray-400 mb-2 sm:mb-3">
            I wrote about it
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {blogs.map((b) => (
              <SideCard
                key={b.slug}
                href={`/blogs/${b.slug}`}
                image={b.cover ?? ""}
                title={b.title}
                meta={`${formatDate(b.date)} · ${b.readTime}`}
                cta="Read article"
                contain
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
