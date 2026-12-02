import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Github,
  Play,
  Youtube,
} from "lucide-react";
import profileData from "@/lib/data";
import Highlight from "@/components/Highlight";

type Params = Promise<{ id: string }>;

export function generateStaticParams() {
  return profileData.projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { id } = await params;
  const project = profileData.projects.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: `${project.name} | Munir Siddiqui`,
    description: project.description,
  };
}

const getYouTubeEmbedUrl = (url: string) => {
  const match = url.match(/(?:\?v=|\/embed\/|\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
};

export default async function ProjectDetail({ params }: { params: Params }) {
  const { id } = await params;
  const project = profileData.projects.find((p) => p.id === id);
  if (!project) notFound();

  const youtubeEmbedUrl = project.youtube ? getYouTubeEmbedUrl(project.youtube) : null;
  const chip = project.company ?? (project.isFreelance ? "Freelance" : project.status);

  const secondaryLinks = [
    { url: project.github, label: "GitHub", Icon: Github },
    { url: project.youtube, label: "YouTube", Icon: Youtube },
    { url: project.playstore, label: "Play Store", Icon: Play },
  ].filter((l) => l.url);

  return (
    <div className="container mx-auto pt-4 sm:pt-8 max-w-6xl">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors text-sm"
      >
        <ArrowLeft size={16} /> Back to Projects
      </Link>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-[11px] tracking-wider uppercase text-gray-400 mb-1.5">
            {project.date} · {chip}
          </p>
          <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-white">{project.name}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {secondaryLinks.map(({ url, label, Icon }) => (
            <Link
              key={label}
              href={url as string}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg bg-white/5 border border-white/5 text-xs sm:text-sm text-gray-200 hover:bg-white/10 hover:text-white transition"
            >
              <Icon size={16} /> {label}
            </Link>
          ))}
          {project.blog && (
            <Link
              href={project.blog}
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg bg-white/5 border border-white/5 text-xs sm:text-sm text-gray-200 hover:bg-white/10 hover:text-white transition"
            >
              <BookOpen size={16} /> Read the case study
            </Link>
          )}
          {project.visit && (
            <Link
              href={project.visit}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-white text-[#1a1a1a] text-xs sm:text-sm font-medium hover:bg-gray-200 transition"
            >
              Visit Site <ArrowUpRight size={16} />
            </Link>
          )}
        </div>
      </div>

      {/* Media */}
      <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden border border-white/5 bg-[#232323] mb-6 md:mb-10">
        {youtubeEmbedUrl ? (
          <iframe
            src={youtubeEmbedUrl}
            title={`${project.name} video`}
            className="w-full aspect-video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="relative w-full aspect-[16/9] md:aspect-[21/9]">
            <Image
              src={project.photo || "/placeholder.svg"}
              alt={project.name}
              fill
              priority
              className="object-cover object-top"
            />
            <span className="absolute top-4 left-4 px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md text-white text-xs font-medium">
              {chip}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6 sm:space-y-8">
          <section>
            <h2 className="text-[11px] tracking-wider uppercase text-gray-400 mb-3">Overview</h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed"><Highlight text={project.description} /></p>
          </section>

          {project.keyPoints.length > 0 && (
            <section>
              <h2 className="text-[11px] tracking-wider uppercase text-gray-400 mb-3">
                Key Features
              </h2>
              <ul className="space-y-3">
                {project.keyPoints.map((point, index) => (
                  <li key={index} className="flex gap-2.5 sm:gap-3 text-sm sm:text-base text-gray-300">
                    <span className="mt-2.5 w-1 h-1 rounded-full bg-gray-400 shrink-0" aria-hidden />
                    <span className="leading-relaxed"><Highlight text={point} /></span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="bg-[#232323] rounded-xl sm:rounded-2xl border border-white/5 p-4 sm:p-5 h-fit">
          {project.stack.length > 0 && (
          <>
          <h2 className="text-[11px] tracking-wider uppercase text-gray-400 mb-3">Tech Stack</h2>
          <div className="flex flex-wrap gap-2 mb-5">
            {project.stack.map((tech) => (
              <span
                key={tech.skill}
                className="inline-flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-lg bg-white/[0.04] text-sm text-gray-200"
              >
                <span className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center">
                  <Image
                    src={tech.img || "/placeholder.svg"}
                    alt={tech.skill}
                    width={14}
                    height={14}
                    style={{ width: 14, height: 14 }}
                    className="object-contain"
                  />
                </span>
                {tech.skill}
              </span>
            ))}
          </div>
          </>
          )}

          <div
            className={`space-y-2 text-sm ${
              project.stack.length > 0 ? "pt-4 border-t border-white/5" : ""
            }`}
          >
            {project.company && (
              <div className="flex justify-between gap-4">
                <span className="text-gray-400">Delivered at</span>
                <span className="text-gray-200">{project.company}</span>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <span className="text-gray-400">Timeline</span>
              <span className="text-gray-200 text-right">{project.date}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-gray-400">Status</span>
              <span className="text-gray-200">{project.status}</span>
            </div>
            {project.isFreelance && (
              <div className="flex justify-between gap-4">
                <span className="text-gray-400">Type</span>
                <span className="text-gray-200">Freelance</span>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
