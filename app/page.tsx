import Link from "next/link";
import Image from "next/image";
import profileData from "@/lib/data";
import { getAllBlogs } from "@/lib/blogs";
import { ArrowRight, FileText, Github, Linkedin, PenLine } from "lucide-react";
import About from "@/components/About";
import BlogCard from "@/components/BlogCard";
import ProjectCard from "@/components/project-card";
import CompanyWork from "@/components/CompanyWork";
import SideCard from "@/components/SideCard";
import { FEATURED_SIDE_PROJECTS } from "@/lib/projects";
import Highlight from "@/components/Highlight";

const CORE_STACK = ["AWS", "Node.js", "Next.js", "Docker", "PostgreSQL"];

export default function Home() {
  const blogs = getAllBlogs();
  const featured = FEATURED_SIDE_PROJECTS.map((id) =>
    profileData.projects.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const freelance = profileData.projects.filter((p) => p.isFreelance);

  return (
    <div className="container mx-auto sm:px-6 pt-6 md:pt-24">
      {/* ---------- Hero ---------- */}
      <section id="top" className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-10 scroll-mt-24">
        <div className="w-24 h-24 sm:w-40 sm:h-40 md:w-60 md:h-60 relative rounded-full overflow-hidden border-4 border-white/10 shrink-0">
          <Image
            src={profileData.avatar || "/placeholder.svg"}
            alt={profileData.name}
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="flex-1 text-center md:text-left">
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold mb-1.5 md:mb-4">
            Hi, I&apos;m <span className="gradient-text">{profileData.name}</span>
          </h1>
          <h2 className="text-base sm:text-xl md:text-2xl text-gray-300 mb-2.5 md:mb-3">
            {profileData.title}
          </h2>
          <div className="flex flex-wrap justify-center md:justify-start gap-1.5 sm:gap-2 mb-3 md:mb-6">
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="px-2 sm:px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 text-[11px] sm:text-xs text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto md:mx-0 mb-4 md:mb-8 text-[13px] sm:text-base leading-relaxed">
            <Highlight text={profileData.bio} />
          </p>

          <div className="flex flex-wrap justify-center md:justify-start items-center gap-2 sm:gap-3 md:gap-4">
            <Link
              href={profileData.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-[10px] bg-gradient-to-r from-primary to-secondary text-white text-[13px] sm:text-base font-medium transition hover:opacity-90 flex items-center gap-2"
            >
              <FileText size={16} /> View Resume
            </Link>
            <Link
              href="/contact"
              className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-[10px] border border-white/20 text-white text-[13px] sm:text-base font-medium hover:bg-white/10 transition"
            >
              Contact Me
            </Link>
            <div className="flex items-center gap-2">
              {[
                { href: profileData.contact.github, label: "GitHub", Icon: Github },
                { href: profileData.contact.linkedin, label: "LinkedIn", Icon: Linkedin },
                { href: profileData.contact.medium, label: "Medium", Icon: PenLine },
              ].map(({ href, label, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-gray-300 hover:text-white transition"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Current company ---------- */}
      <CompanyWork company="DigiplusIT" />

      {/* ---------- Featured side projects ---------- */}
      <section id="side-projects" className="mt-10 md:mt-20 scroll-mt-6">
        <div className="flex justify-between items-center mb-4 md:mb-8">
          <h2 className="text-lg sm:text-2xl font-bold">
            Featured <span className="gradient-text">Side Projects</span>
          </h2>
          <Link
            href="/projects?category=Side%20Projects"
            className="flex items-center gap-1 sm:gap-2 text-gray-300 hover:text-white transition-colors text-xs sm:text-base"
          >
            View All
            <ArrowRight size={14} className="sm:w-4 sm:h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} compact />
          ))}
        </div>
      </section>

      {/* ---------- Freelance ---------- */}
      {freelance.length > 0 && (
        <section id="freelance" className="mt-10 md:mt-20 scroll-mt-6">
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <h2 className="text-lg sm:text-2xl font-bold">
              Freelance <span className="gradient-text">Work</span>
            </h2>
            <Link
              href="/projects?category=Freelance"
              className="flex items-center gap-1 sm:gap-2 text-gray-300 hover:text-white transition-colors text-xs sm:text-base"
            >
              View All
              <ArrowRight size={14} className="sm:w-4 sm:h-4" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {freelance.map((p) => (
              <SideCard
                key={p.id}
                href={`/projects/${p.id}`}
                image={p.photo}
                title={p.name}
                meta={p.date}
                cta="Learn more"
                external={
                  p.visit
                    ? { href: p.visit, label: p.visit.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") }
                    : undefined
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* ---------- Writing ---------- */}
      {blogs.length > 0 && (
        <section id="writing" className="mt-10 md:mt-20 scroll-mt-6">
          <div className="flex justify-between items-center mb-4 md:mb-8">
            <h2 className="text-lg sm:text-2xl font-bold">
              Latest <span className="gradient-text">Writing</span>
            </h2>
            <Link
              href="/blogs"
              className="flex items-center gap-1 sm:gap-2 text-gray-300 hover:text-white transition-colors text-xs sm:text-base"
            >
              All posts
              <ArrowRight size={14} className="sm:w-4 sm:h-4" />
            </Link>
          </div>
          {/* Same card width as the /blogs grid (a third of the row on desktop), centred so
              two posts don't stretch; a third post fills the row. */}
          <div className="flex flex-wrap justify-start gap-4 md:gap-6">
            {blogs.slice(0, 3).map((blog) => (
              <div
                key={blog.slug}
                className="flex w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <BlogCard blog={blog} />
              </div>
            ))}
          </div>
        </section>
      )}

      <About />
    </div>
  );
}
