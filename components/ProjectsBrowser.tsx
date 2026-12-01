"use client";

import { useRouter, useSearchParams } from "next/navigation";
import ProjectCard from "@/components/project-card";
import { Project, projectCategory, PROJECT_CATEGORIES } from "@/lib/projects";

export default function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const params = useSearchParams();

  const categories = PROJECT_CATEGORIES.filter((c) =>
    projects.some((p) => projectCategory(p) === c)
  );
  const requested = params.get("category");
  const active = requested && categories.includes(requested) ? requested : "All";

  const select = (category: string) => {
    const url = category === "All" ? "/projects" : `/projects?category=${encodeURIComponent(category)}`;
    router.replace(url, { scroll: false });
  };

  const groups = (active === "All" ? categories : [active]).map((category) => ({
    category,
    items: projects.filter((p) => projectCategory(p) === category),
  }));

  return (
    <>
      {/* Category capsules */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 md:mb-10">
        {["All", ...categories].map((category) => {
          const isActive = active === category;
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => projectCategory(p) === category).length;
          return (
            <button
              key={category}
              onClick={() => select(category)}
              className={`inline-flex items-center gap-2 rounded-full py-1 sm:py-1.5 px-2.5 sm:px-3.5 text-[11px] sm:text-xs md:text-sm font-medium transition ${
                isActive
                  ? "bg-white text-[#1a1a1a]"
                  : "bg-white/5 text-gray-300 border border-white/5 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
              <span className={`text-[11px] ${isActive ? "text-gray-500" : "text-gray-500"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grouped grid */}
      <div className="space-y-8 md:space-y-12">
        {groups.map(({ category, items }) => (
          <section key={category}>
            <h2 className="text-[11px] tracking-wider uppercase text-gray-400 mb-3">{category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {items.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
