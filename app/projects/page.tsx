import { Suspense } from "react";
import ProjectsBrowser from "@/components/ProjectsBrowser";
import profileData from "@/lib/data";

export default function Projects() {
  return (
    <div className="container mx-auto pt-4 sm:pt-8">
      <h1 className="text-xl sm:text-2xl md:text-4xl font-bold mb-1.5 sm:mb-2">
        My <span className="gradient-text">Projects</span>
      </h1>
      <p className="text-gray-400 text-sm sm:text-base mb-6 md:mb-8">
        Products I&apos;ve shipped at work, for clients, and on my own
      </p>

      <Suspense fallback={null}>
        <ProjectsBrowser projects={profileData.projects} />
      </Suspense>
    </div>
  );
}
