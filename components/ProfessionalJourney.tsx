import React from "react";
import Link from "next/link";
import profileData from "@/lib/data";
import { Briefcase } from "lucide-react";

const ProfessionalJourney = () => {
  return (
    <div>
      <h3 className="text-lg md:text-xl font-bold my-4 md:my-6 flex items-center gap-2">
        <Briefcase className="text-gray-200" size={18} />
        Professional Journey
      </h3>
      <div className="space-y-4 md:space-y-6">
        {profileData.experience.map((exp, index) => (
          <div
            key={index}
            className="border-l-2 border-gray-700 pl-4 md:pl-6 relative"
          >
            {/* Timeline dot */}
            <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-gradient-to-r from-primary to-secondary"></div>

            {/* Experience card */}
            <div className="bg-white/5 rounded-lg p-3 md:p-5 border border-gray-500">
              <div className="flex flex-wrap items-start gap-2 md:gap-3 mb-2 md:mb-3">
                {/* Company logo/icon */}
                {exp.icon && (
                  <img
                    src={exp.icon}
                    alt={exp.company}
                    className="w-10 h-10 md:w-12 md:h-12 object-contain rounded-lg mt-1 md:mt-2 bg-white p-1"
                  />
                )}

                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-base md:text-lg text-white">
                    {exp.position}
                  </h4>
                  <div className="flex flex-wrap items-center gap-x-2 md:gap-x-3 gap-y-1 mt-0.5 md:mt-1">
                    <span className="text-gray-200 text-sm md:text-base">
                      {exp.company}
                    </span>
                    {exp.type && (
                      <span className="text-xs px-2 py-0.5 bg-gray-700 text-gray-300 rounded-full">
                        {exp.type}
                      </span>
                    )}
                  </div>
                </div>

                <span className="text-xs md:text-sm text-gray-400 whitespace-nowrap">
                  {exp.duration}
                </span>
              </div>

              <p className="text-gray-300 text-xs md:text-sm mb-2 md:mb-3">
                {exp.description}
              </p>

              {exp.highlights && exp.highlights.length > 0 && (
                <ul className="list-disc pl-4 space-y-1.5 text-gray-300 text-xs md:text-sm mb-3">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {exp.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-1.5 md:px-2 py-0.5 md:py-1 bg-gray-700/50 rounded-full text-xs text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfessionalJourney;
