import React from "react";
import Link from "next/link";
import profileData from "@/lib/data";
import { ArrowRight, MessageSquare } from "lucide-react";
import ProfessionalJourney from "./ProfessionalJourney";
// import ExtraXurricular from "./ExtraXurricular";
import Socials from "./Socials";
import Highlight from "@/components/Highlight";

const About = () => {
  // Shared components to avoid duplication
  const SkillsCard = () => (
    <div className="card-bg rounded-xl p-3.5 sm:p-4 md:p-8">
      <div>
        <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold leading-tight mb-3 md:mb-6">
          I build things that keep working{" "}
          <span className="gradient-text">long after launch.</span>
        </h2>

        <div className="space-y-3 sm:space-y-4 text-gray-300 text-[13px] sm:text-base leading-relaxed">
          {profileData.about.map((paragraph, i) => (
            <p key={i}><Highlight text={paragraph} /></p>
          ))}
        </div>
      </div>
      <h3 className="text-base sm:text-xl font-bold my-3 sm:my-4 md:my-6">My Skills</h3>

      {/* Creative skills display with fixed z-index issues */}
      <div className="mb-4 md:mb-8">
        <div className="flex flex-wrap justify-start gap-2 sm:gap-3 md:gap-4">
          {profileData.skills.flatMap((category) =>
            category.skills.map((skill, index) => (
              <div
                key={`${category.category}-${index}`}
                className="group relative"
              >
                {/* Skill icon container */}
                <div className="bg-gray-100 rounded-lg sm:rounded-xl hover:bg-white p-1.5 sm:p-2 md:p-3 transition-all duration-300 transform hover:scale-110 z-10 hover:shadow-lg hover:shadow-black/40">
                  <img
                    src={skill.img}
                    alt={skill.skill}
                    className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 object-contain"
                  />
                </div>

                {/* Tooltip - moved outside and positioned absolutely relative to the group */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 md:px-3 md:py-1.5 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                  {skill.skill}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="flex justify-end">
        <Link
          href="/skills"
          className="px-3.5 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-[13px] sm:text-sm md:text-base font-medium hover:opacity-90 transition flex items-center gap-1 md:gap-2"
        >
          Explore all skills <ArrowRight size={14} className="md:w-4 md:h-4" />
        </Link>
      </div>
    </div>
  );

  const ConnectCard = () => (
    <div className="card-bg rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-10 relative overflow-hidden shadow-xl bg-gray-900/70 backdrop-blur-md">
      <h3 className="text-base sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4 md:mb-8 flex items-center gap-2 md:gap-3 text-white">
        <MessageSquare className="text-gray-200" size={20} />
        Let's Connect
      </h3>
      <Socials />

      {/* Contact me button */}
      <div className="flex justify-end mt-4 md:mt-6">
        <Link
          href="/contact"
          className="px-3.5 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-[13px] sm:text-sm md:text-base font-medium hover:opacity-90 transition flex items-center gap-1 md:gap-2"
        >
          Send me a message <ArrowRight size={14} className="md:w-4 md:h-4" />
        </Link>
      </div>
    </div>
  );

  return (
    <section id="about" className="mt-10 md:mt-20 scroll-mt-6">
      <h1 className="text-lg sm:text-2xl font-bold mb-3 sm:mb-4 md:mb-6">
        About <span className="gradient-text">Me</span>
      </h1>

      {/* One DOM tree (so section ids stay unique); CSS order handles layout.
          Desktop: story + skills beside contact, then the full-width journey.
          Mobile: story + skills, journey, then contact. */}
      <div className="flex flex-col gap-3 sm:gap-4 lg:grid lg:grid-cols-3 lg:gap-8 lg:items-start">
        <div className="order-1 lg:col-span-2">
          <SkillsCard />
        </div>
        <div className="order-3 lg:order-2">
          <ConnectCard />
        </div>
        {/* DigiplusIT already has its own "Currently at" section higher up the home page */}
        <div id="experience" className="order-2 lg:order-3 lg:col-span-3 scroll-mt-6">
          <ProfessionalJourney
            heading="Previous Experience"
            exclude={["DigiplusIT"]}
            link={{ href: "/experience", label: "Full experience" }}
          />
          {/* <ExtraXurricular /> */}
        </div>
      </div>
    </section>
  );
};

export default About;
