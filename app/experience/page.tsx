// import ExtraXurricular from "@/components/ExtraXurricular";
import ProfessionalJourney from "@/components/ProfessionalJourney";

export default function Experience() {
  return (
    <div className="container mx-auto pt-8">
      <h1 className="text-2xl md:text-4xl font-bold mb-2">
        Work <span className="gradient-text">Experience</span>
      </h1>
      <p className="text-gray-400 mb-8 md:mb-10">Where I&apos;ve worked and what I&apos;ve built there</p>

      <div>
        <ProfessionalJourney showHeading={false} />
        {/* <ExtraXurricular /> */}
      </div>
    </div>
  );
}
