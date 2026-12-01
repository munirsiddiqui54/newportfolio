import React from "react";
import profileData from "@/lib/data";
import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";
import ExperienceCard from "@/components/ExperienceCard";

const ProfessionalJourney = ({
  showHeading = true,
  heading = "Professional Journey",
  exclude = [],
  link,
}: {
  showHeading?: boolean;
  heading?: string;
  /** Optional link shown at the right of the heading. */
  link?: { href: string; label: string };
  /** Companies to leave out, e.g. one already shown elsewhere on the page. */
  exclude?: string[];
}) => {
  const roles = profileData.experience.filter((exp) => !exclude.includes(exp.company));

  return (
    <div>
      {showHeading && (
        <div className="flex justify-between items-center my-3 sm:my-4 md:my-6">
          <h3 className="text-base sm:text-lg md:text-xl font-bold flex items-center gap-2">
            <Briefcase className="text-gray-300" size={18} />
            {heading}
          </h3>
          {link && (
            <Link
              href={link.href}
              className="flex items-center gap-1 sm:gap-2 text-gray-300 hover:text-white transition-colors text-xs sm:text-base"
            >
              {link.label}
              <ArrowRight size={14} className="sm:w-4 sm:h-4" />
            </Link>
          )}
        </div>
      )}

      <div className="space-y-3 sm:space-y-4">
        {roles.map((exp) => (
          <ExperienceCard key={exp.company} exp={exp} />
        ))}
      </div>
    </div>
  );
};

export default ProfessionalJourney;
