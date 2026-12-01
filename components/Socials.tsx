import React from "react";
import { Mail, Linkedin, Github, Phone, PenLine } from "lucide-react";
import profileData from "@/lib/data";

const Socials = () => {
  return (
    <div className="space-y-1.5 sm:space-y-3">
      <ContactLink
        icon={<Phone size={18} />}
        title="Phone"
        href={`tel:${profileData.contact.phone.replace(/\s+/g, "")}`} // removes spaces
        subtitle={profileData.contact.phone}
      />

      <ContactLink
        icon={<Mail size={18} />}
        title="Email"
        href={`mailto:${profileData.contact.email}`}
        subtitle={profileData.contact.email}
      />
      <ContactLink
        icon={<Linkedin size={18} />}
        title="LinkedIn"
        href={profileData.contact.linkedin}
        subtitle="Connect with me"
      />
      <ContactLink
        icon={<Github size={18} />}
        title="GitHub"
        href={profileData.contact.github}
        subtitle="Check out my repositories"
      />
      <ContactLink
        icon={<PenLine size={18} />}
        title="Medium"
        href={profileData.contact.medium}
        subtitle="Read my engineering write-ups"
      />
    </div>
  );
};

const ContactLink = ({
  icon,
  title,
  href,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  href: string;
  subtitle: string;
}) => (
  <a
    href={href}
    target={title != "Phone" && title != "Email" ? "_blank" : ""}
    rel="noopener noreferrer"
    className="flex items-center gap-3 sm:gap-4 -mx-2 px-2 py-1.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
  >
    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-white/5 border border-white/5 flex items-center justify-center shrink-0">
      {icon}
    </div>
    <div>
      <p className="text-sm sm:text-base font-medium">{title}</p>
      <p className="text-xs sm:text-sm text-gray-400">{subtitle}</p>
    </div>
  </a>
);

export default Socials;
