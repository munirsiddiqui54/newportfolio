import Link from "next/link";
import { ArrowRight } from "lucide-react";
import profileData from "@/lib/data";
import ExperienceCard from "@/components/ExperienceCard";

/** Home-page section: the current company, the role, its products and write-ups. */
export default function CompanyWork({ company }: { company: string }) {
  const role = profileData.experience.find((e) => e.company === company);
  if (!role) return null;

  return (
    <section id="work" className="mt-12 md:mt-20 scroll-mt-6">
      <div className="flex justify-between items-center mb-5 md:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold">
          Currently at <span className="gradient-text">{company}</span>
        </h2>
        <Link
          href="/experience"
          className="flex items-center gap-1 sm:gap-2 text-gray-300 hover:text-white transition-colors text-sm sm:text-base"
        >
          Full experience
          <ArrowRight size={14} className="sm:w-4 sm:h-4" />
        </Link>
      </div>

      <ExperienceCard exp={role} />
    </section>
  );
}
