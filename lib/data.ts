import projectArray, { Project } from "./projects";
import skillsArray, { SkillCategory } from "./skills";

export interface Experience {
  company: string;
  position: string;
  duration: string;
  icon: string;
  type: string;
  description: string;
  highlights?: string[];
  /** Project ids (lib/projects.ts) delivered in this role, shown as side cards. */
  projects?: string[];
  /** Blog slugs (blogs/*.md) written about this role. */
  blogs?: string[];
  skills: string[];
}

export interface ProfileData {
  name: string;
  title: string;
  bio: string;
  avatar: string;
  resume: string;
  about: string[];
  skills: SkillCategory[];
  projects: Project[];
  experience: Experience[];
  contact: {
    phone: string;
    email: string;
    linkedin: string;
    github: string;
    twitter: string;
    medium: string;
  };
}

export interface Extracurricular {
  organization: string;
  icon: string;
  position: string;
  type: string;
  duration: string;
  description: string;
  skills: string[];
  links?: {
    text: string;
    url: string;
  }[];
}

const profileData: ProfileData & { extracurriculars: Extracurricular[] } = {
  name: "Munir Siddiqui",
  title: "Cloud-Native Software Engineer",
  bio: "Cloud-native software engineer who designs scalable backend systems, cloud infrastructure and cross-platform apps with Node.js, Next.js, React Native and AWS. I work with Docker, CI/CD and automated testing, and take features from development to production across multiple environments.",
  avatar: "/munir.jpg",
  about: [
    "I started writing code in 2022 as an IT student in Mumbai, mostly to find out whether I could build something real. That question never really went away. It pulled me from college projects to leading the technical team at GDG PCE, to watching my first app go live on the Play Store, and now to running production infrastructure on AWS.",
    "Somewhere along the way, I fell in love with the part most people never see. Not just the screen, but everything behind it: the API that stays fast when traffic spikes, the deploy that goes out without anyone holding their breath, the cloud bill that comes in lower than last month. Owning that whole path, from the first line of an API to the server it runs on, is where I learn the most and feel most at home.",
    "I still approach every problem the way I did on day one: curious, a little stubborn, and unwilling to leave it half-solved. Every system I build teaches me something, and I write those lessons down so the next engineer doesn't have to learn them the hard way.",
    "If you're building something that needs to grow, I'd love to help build it with you.",
  ],
  // Resume v23 (resume/resume_v23.tex)
  resume:
    "https://drive.google.com/file/d/1Z4QEd_BMIhNTLKWgd2Nm3J1zmBySkpvd/view?usp=sharing",
  // Previous resumes:
  // resume:
  //   "https://drive.google.com/file/d/1CtekIWU4eZhcUHv6rMoDLWk2QvnjFNVG/view?usp=sharing",
  // resume:
  //   "https://drive.google.com/file/d/1Qit7mygOQnVf8qejqP9F0RxKZFosaqiY/view?usp=sharing",
  skills: skillsArray,
  projects: projectArray,
  extracurriculars: [
    {
      organization: "GDG PCE",
      icon: "/Photos/Company/gdg.png",
      position: "Technical Lead",
      type: "Campus Club",
      duration: "2024 - 25",
      // description:"Led a team of 10+ technical members, planned and executed 12+ technical events including 1 national level hackathon with over 150+ participants, launched 1 magazine. Delivered 3 workshops as a speaker and guided 5 group projects under the club initiative.",
      description:
        "Led a team of 10+ technical members, planned and executed 12+ technical events including 1 national level hackathon with over 150+ participants. Delivered 3 workshops as a speaker and guided 5 group projects under the club initiative.",
      skills: [
        "Leadership",
        "Event Management",
        "Public Speaking",
        "Technical Mentorship",
      ],
    },
    {
      organization: "Alegria 2025",
      icon: "/Photos/Company/alegria.png",
      position: "Technical Team Member",
      type: "College Festival",
      duration: "Jan 2025 ",
      description:
        "Developed Flutter mobile app for Alegria 2025 and successfully deployed it on Play Store. Contributed to the creation of the festival website. Worked as part of the organizing committee that conducted 10+ technical workshops during the event.",
      skills: [
        "Flutter",
        "Mobile App Development",
        "Web Development",
        "Event Management",
      ],
      links: [
        {
          text: "Play Store",
          url: "https://play.google.com/store/apps/details?id=com.threads.alegria&hl=en_IN",
        },
        {
          text: "Website",
          url: "https://alegria.co.in/",
        },
      ],
    },
  ],
  experience: [
    {
      company: "DigiplusIT",
      icon: "/Photos/Company/digiplusit.png",
      position: "Software Development Engineer",
      type: "Full-time",
      duration: "Jan 2026 - Present",
      description:
        "Building scalable backend systems and cloud infrastructure across architecture, deployment and delivery, from a single server to a multi-AZ AWS platform running across four environments.",
      highlights: [
        "Re-architected a single-server application into a decoupled three-tier platform on AWS ECS Fargate, ALB and RDS PostgreSQL across 2 Availability Zones",
        "Managed 4 isolated environments (development, testing, staging, production) and cut dev and test infrastructure costs by over 50% with scheduled shutdowns via EventBridge and Lambda",
        "Built immutable deployments with Docker, ECR and GitHub Actions, with Playwright E2E tests blocking any failing release",
        "Cut API response times by 80% with Redis caching after load testing with Autocannon and Locust, keeping every endpoint under 1 second",
        "Built an AI development workflow in Claude Code with specialist subagents and MCP integrations (Figma, Jira, Playwright, Notion)",
      ],
      projects: ["postcard-2", "social-intro", "mali-milan"],
      blogs: ["scaling-postcard-2-0-ecs-fargate", "claude-code-full-development-team"],
      skills: ["AWS ECS", "Terraform", "Docker", "GitHub Actions", "PostgreSQL", "Redis", "Playwright", "Claude Code"],
    },
    {
      company: "Heizen (Gamma Opengig Work Pvt. Ltd.)",
      icon: "/Photos/Company/heizen.png", // add logo if available
      position: "SDE Intern",
      type: "Remote Internship",
      duration: "Jul 2025 - Oct 2025",
      description:
        "Built and shipped cross-platform web and mobile products, from admin tooling to Play Store releases.",
      highlights: [
        "Shipped StepUp Pro Trainee and Trainer apps across Android, iOS and Web with Expo React Native, Next.js and Express.js, automating releases and OTA updates with EAS",
        "Built admin and super-admin dashboards with role-based access control for internal teams",
        "Brought every page to a 95+ Lighthouse performance score by fixing rendering and loading bottlenecks",
        "Containerized backend services with Docker and deployed them on GCP VMs",
      ],
      projects: ["stepup-trainee", "stepup-trainer"],
      skills: ["Next.js", "Express.js", "React Native", "Expo EAS", "Docker", "GCP", "Lighthouse"],
    },
    {
      company: "TCiA Global",
      icon: "/Photos/Company/tciaglobal.png",
      position: "Cloud Computing Intern",
      type: "Remote Internship",
      duration: "Apr 2025 - Jun 2025",
      description:
        "Gained hands-on experience with major cloud platforms (AWS, GCP, Azure), implementing over 15 core services including compute, storage, and networking components to build scalable and resilient cloud-native applications.",
      skills: ["AWS", "Cloud Computing", "DevOps"],
    },
    {
      company: "ZapEat",
      icon: "/Photos/Company/zapeat.png",
      position: "React Native Developer",
      type: "Remote Internship",
      duration: "Jan 2025 - Mar 2025",
      description:
        "Contributing to the development of a seamless cross-platform mobile app by developing and optimizing UI/UX and integrating state management with React Native.",
      skills: ["React Native", "Expo", "Tailwind CSS", "Jotai"],
    },
    // {
    //   company: "Dev N Brand",
    //   icon: "/Photos/Company/devnbrand.png",
    //   position: "Web Developer",
    //   type: "Remote Internship",
    //   duration: "Nov 2024 - Dec 2024",
    //   description:
    //     "Collaborated in building a dynamic, responsive Next.js-based portfolio platform, optimizing UI and user experience for professionals across various industries.",
    //   skills: ["ReactJs", "NodeJs", "NextJs", "TypeScript", "Bootstrap"],
    // },
  ],
  contact: {
    phone: "+91 969 947 3589",
    email: "munirsiddiqui004@gmail.com",
    linkedin: "https://linkedin.com/in/munirsiddiqui54",
    github: "https://github.com/munirsiddiqui54",
    twitter: "https://x.com/M1077412",
    medium: "https://medium.com/@munirsiddiqui004",
  },
};

export default profileData;
