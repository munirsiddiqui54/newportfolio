"use client";
import { useState } from "react";
import Image from "next/image";
import profileData from "@/lib/data";
import { Skill, SkillCategory } from "@/lib/skills";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All" },
    ...profileData.skills.map((cat) => ({ id: cat.category, label: cat.domain })),
  ];

  const visible: SkillCategory[] =
    activeCategory === "all"
      ? profileData.skills
      : profileData.skills.filter((c) => c.category === activeCategory);

  return (
    <div className="container mx-auto pt-4 sm:pt-8">
      <h1 className="text-xl sm:text-2xl md:text-4xl font-bold mb-1.5 sm:mb-2">
        My <span className="gradient-text">Skills</span>
      </h1>
      <p className="text-gray-400 text-sm sm:text-base mb-6 md:mb-10">Technologies and tools I work with</p>

      {/* Category filter */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 md:mb-10">
        {categories.map((category) => {
          const active = activeCategory === category.id;
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-lg py-1 sm:py-1.5 px-2.5 sm:px-3 md:px-4 text-[11px] sm:text-xs md:text-sm font-medium transition ${
                active
                  ? "bg-white text-[#1a1a1a]"
                  : "bg-white/5 text-gray-300 border border-white/5 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Grouped skills */}
      <div className="space-y-6 md:space-y-10">
        {visible.map((category) => (
          <section key={category.category}>
            <h2 className="text-[11px] tracking-wider uppercase text-gray-400 mb-3">
              {category.domain}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
              {category.skills.map((skill) => (
                <SkillCard key={`${category.category}-${skill.skill}`} skill={skill} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div className="bg-[#232323] rounded-lg sm:rounded-xl border border-white/5 p-2 sm:p-3 md:p-4 flex items-center gap-2 sm:gap-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:shadow-xl hover:shadow-black/40">
      <div className="w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-md sm:rounded-lg bg-gray-100 shrink-0 flex items-center justify-center">
        <Image
          src={skill.img || "/placeholder.svg"}
          alt={skill.skill}
          width={22}
          height={22}
          style={{ width: 22, height: 22 }}
          className="object-contain"
        />
      </div>
      <h3 className="text-[13px] sm:text-sm md:text-base font-medium text-white truncate">{skill.skill}</h3>
    </div>
  );
}
