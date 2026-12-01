export interface Project {
  id: string;
  name: string;
  description: string;
  photo: string;
  date: string;

  status: "Completed" | "In Progress" | "Planned";
  stack: {
    skill: string;
    img: string;
  }[];
  keyPoints: string[];
  github: string;
  youtube?: string;
  visit: string;
  playstore?: string;
  isFreelance?: boolean;
  /** Company the project was delivered at, shown as a tag (e.g. "DigiplusIT"). */
  company?: string;
  blog?: string;
}

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const allProjects: Project[] = [
  // Postcard 2.0
  {
    id: "postcard-2",
    name: "Postcard 2.0",
    description:
      "A production travel platform for curated mini-vacations, rebuilt from a single server into a multi-AZ AWS architecture. The product spans a public website, an editorial admin dashboard, a REST API and an end-to-end test suite in one Turborepo monorepo, shipped through test-gated CI/CD.",
    photo: "/Photos/postcard.png",
    date: "Jan 2026 - Present",
    status: "In Progress",
    stack: [
      { skill: "Next.js", img: `${DEVICON}/nextjs/nextjs-original.svg` },
      { skill: "Express.js", img: `${DEVICON}/express/express-original.svg` },
      { skill: "Prisma", img: `${DEVICON}/prisma/prisma-original.svg` },
      { skill: "PostgreSQL", img: `${DEVICON}/postgresql/postgresql-original.svg` },
      { skill: "Redis", img: `${DEVICON}/redis/redis-original.svg` },
      { skill: "Docker", img: `${DEVICON}/docker/docker-original.svg` },
      {
        skill: "AWS ECS Fargate",
        img: "https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      },
      { skill: "Terraform", img: `${DEVICON}/terraform/terraform-original.svg` },
      { skill: "GitHub Actions", img: `${DEVICON}/githubactions/githubactions-original.svg` },
      { skill: "Playwright", img: `${DEVICON}/playwright/playwright-original.svg` },
    ],
    keyPoints: [
      "Re-architected a single server running APIs and a headless CMS into a decoupled three-tier platform on AWS ECS Fargate, ALB and RDS PostgreSQL across 2 Availability Zones.",
      "Locked down the network with public/private subnets and chained security groups: only the ALB is internet-facing, and the database accepts traffic only from ECS.",
      "Migrated CMS data into a new general-purpose PostgreSQL schema and replaced the headless CMS with custom admin apps.",
      "Made deployments immutable with versioned Docker images in ECR and GitHub Actions rollouts, blocked by Playwright E2E tests on any failure.",
      "Managed 4 isolated environments (development, testing, staging, production) and cut dev and test infrastructure costs by over 50% with scheduled shutdowns.",
      "Cut API response times by 80% with Redis caching, keeping every endpoint under 1 second under concurrent load.",
    ],
    github: "",
    visit: "https://postcard.travel",
    company: "DigiplusIT",
    blog: "/blogs/scaling-postcard-2-0-ecs-fargate",
  },
  // Social Intro
  {
    id: "social-intro",
    name: "Social Intro",
    description:
      "An event networking platform that turns offline events into meaningful connections. Organizers create an event and share a QR code; attendees check in, introduce themselves with a selfie and four lines, and appear on a live attendee wall.",
    photo: "/Photos/socialintro.png",
    date: "2026",
    status: "Completed",
    stack: [],
    keyPoints: [
      "Event creation with a unique event code and QR code for instant attendee registration.",
      "Check-in by QR scan, event ID or invite link, with no app download required.",
      "Quick social intros (selfie plus four lines) so attendees can break the ice with context.",
      "Live attendee wall for on-venue screens and check-in tracking for organizers.",
    ],
    github: "",
    visit: "https://socialintro.com/",
    company: "DigiplusIT",
  },
  // Mali Milan
  {
    id: "mali-milan",
    name: "Rajasthani Mali Milan",
    description:
      "A bilingual (English and Hindi) community platform for the Rajasthani Mali samaj, with an interactive world map of community groups, a devotional Bhakti section and a business directory.",
    photo: "/Photos/malimilan.png",
    date: "2026",
    status: "Completed",
    stack: [],
    keyPoints: [
      "Interactive globe map where members zoom in and tap a pin to open a local Samaj.",
      "Business directory connecting community members and their businesses.",
      "Bhakti section for devotional content.",
      "English and Hindi language support with member sign-in.",
    ],
    github: "",
    visit: "https://mali-milan.in/",
    company: "DigiplusIT",
  },
  // StepUp Pro - Trainee
  {
    id: "stepup-trainee",
    name: "StepUp Pro – Trainee",
    description:
      "A mobile app for sports trainees to follow their training batch: upcoming and past sessions, automatic attendance tracking, a monthly calendar and instant updates from their trainer.",
    photo: "/Photos/stepup-trainee.png",
    date: "Jul 2025 - Oct 2025",
    status: "Completed",
    stack: [
      { skill: "React Native", img: `${DEVICON}/react/react-original.svg` },
      { skill: "Expo", img: "https://cdn.simpleicons.org/expo" },
      { skill: "Express.js", img: `${DEVICON}/express/express-original.svg` },
    ],
    keyPoints: [
      "Session feed showing upcoming and past sessions with time, location and details.",
      "Attendance tracked automatically, with a personal attendance record.",
      "Calendar view of the month, with tap-through to each session.",
      "Push notifications for session changes, batch assignments and trainer updates.",
      "Shipped to the Play Store with EAS builds and OTA updates.",
    ],
    github: "",
    visit: "",
    playstore: "https://play.google.com/store/apps/details?id=in.stepuppro.trainee",
    company: "Heizen",
  },
  // StepUp Pro - Trainer
  {
    id: "stepup-trainer",
    name: "StepUp Pro – Trainer",
    description:
      "A trainer-only mobile app for coaches to complete onboarding and document verification, manage their assigned batches and keep track of daily sessions.",
    photo: "/Photos/stepup-trainer.png",
    date: "Jul 2025 - Oct 2025",
    status: "Completed",
    stack: [
      { skill: "React Native", img: `${DEVICON}/react/react-original.svg` },
      { skill: "Expo", img: "https://cdn.simpleicons.org/expo" },
      { skill: "Express.js", img: `${DEVICON}/express/express-original.svg` },
    ],
    keyPoints: [
      "Mobile-number sign-up with onboarding for sports, areas and verification documents, reviewed by admins.",
      "Home screen of ongoing, upcoming and completed batches with session details.",
      "Calendar for any date, plus an Activity feed of batch, document and assignment notifications.",
      "Shipped to the Play Store with EAS builds and OTA updates.",
    ],
    github: "",
    visit: "",
    playstore: "https://play.google.com/store/apps/details?id=in.stepuppro.trainer",
    company: "Heizen",
  },
  // Exmedco
  {
    id: "exmedco",
    name: "Exmedco",
    description:
      "A corporate website for a Mumbai-based pharmaceutical distribution company that gives manufacturers compliant market access across Asia, Africa and the Middle East.",
    photo: "/Photos/exmedco.png",
    date: "2026",
    status: "Completed",
    isFreelance: true,
    stack: [
      { skill: "Next.js", img: `${DEVICON}/nextjs/nextjs-original.svg` },
      { skill: "TypeScript", img: `${DEVICON}/typescript/typescript-original.svg` },
      { skill: "Tailwind CSS", img: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" },
    ],
    keyPoints: [
      "Built a responsive B2B site presenting distribution services, global reach and partnership enquiries.",
      "Designed service and market sections for retail, pharmacy and logistics channels.",
      "Optimized for performance and SEO with Next.js rendering and image optimization.",
    ],
    github: "",
    visit: "https://www.exmedco.com/",
  },
  //Live Polling System
  {
    id: "live-polling-system",
    name: "Live Polling & Chat System",
    description:
      "An event-driven real-time polling and chat application featuring teacher and student dashboards with instant vote updates and messaging using WebSockets.",
    photo: "/Photos/livePolling.png", // replace with actual image if available
    date: "Dec 2024",
    status: "Completed",
    stack: [
      {
        skill: "React.js",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        skill: "Vite",
        img: "https://vitejs.dev/logo.svg",
      },
      {
        skill: "Node.js",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        skill: "Express.js",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
      {
        skill: "Socket.io",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg",
      },
      {
        skill: "Docker",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        skill: "AWS",
        img: "https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      },
      {
        skill: "Nginx",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
      },
    ],
    keyPoints: [
      "Implemented real-time polling and chat using Socket.io with an event-driven architecture.",
      "Built separate teacher and student dashboards with live vote synchronization.",
      "Organized backend into socket handlers, service layers, and utility modules for maintainability.",
      "Containerized frontend and backend using Docker and Docker Compose.",
      "Deployed on AWS EC2 with Nginx serving the frontend on port 80 and backend on port 3001.",
    ],
    github: "https://github.com/munirsiddiqui54/live-polling-system", // update if different
    visit: "http://54.91.83.214/",
    youtube: "",
  },
  //IOT agriculture
  {
    id: "iot-agriculture",
    name: "IOT Agriculture",
    description:
      "An Android app fetches data from a real-time database where information is posted using an ESP32 with sensors reading soil properties. It includes an ML model to recommend suitable crops for the field. Additionally, a Gemini chatbot is integrated to assist farmers with their queries.",
    photo: "/Photos/IotAgriculture.png", // Replace with iotAgricultureImage variable when available
    date: "Mar 2024",
    status: "Completed",
    stack: [
      {
        skill: "Kotlin",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
      },
      {
        skill: "Android Studio",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg",
      },
      {
        skill: "C++",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
      },
      {
        skill: "Firebase",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
      },
      {
        skill: "Python",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        skill: "Jupyter",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
      },
      {
        skill: "Flask",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
      },
      {
        skill: "Gemini",
        img: "/placeholder.svg?height=32&width=32", // Replace with gemicon variable when available
      },
    ],
    keyPoints: [
      "Used DHT11 (Temperature & Humidity), Soil Moisture Sensor, and LDR (Light Sensor) for real-time field monitoring.",
      "Relay module controls motor (water pump) automatically based on soil moisture levels.",
      "Sensor data is sent from ESP8266 (using C++) to Firebase Realtime Database for cloud storage and retrieval.",
      "Android app (built in Kotlin) allows farmers to view live data from anywhere, anytime.",
      "An ML model analyzes sensor data and recommends the most suitable crop for the current soil and weather conditions.",
      "Integrated Gemini-powered chatbot helps farmers with crop selection, irrigation advice, and weather-based suggestions.",
    ],
    github: "https://github.com/munirsiddiqui54/AgricultureIOT",
    visit: "",
    youtube: "",
  },
  // Aromas Haven
  {
    id: "aromas-haven",
    name: "Aromas Haven",
    description:
      "A Full-Stack e-commerce web application using the MERN stack. Users can browse, purchase perfumes, and place orders. The platform includes an integrated admin dashboard for shop owners to manage products, orders, and user interactions.",
    photo: "/Photos/aromasHaven.png", // Replace with aromasHavenImage variable when available
    date: "Nov 2023-Dec 2023",
    status: "Completed",
    stack: [
      {
        skill: "React JS",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        skill: "Node JS",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        skill: "Express JS",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
      {
        skill: "MongoDB",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        skill: "Bootstrap",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      },
    ],
    keyPoints: [
      "Responsive user interface built with React and Bootstrap for seamless browsing across devices.",

      "Secure user authentication system for account creation and login.",
      "Admin login dashboard for shop owners to manage the store.",
      "CRUD operations on products: add, update, or delete product listings.",
      "Order management system: view incoming orders and track order history.",
      "User management: view and manage registered users.",
      "MongoDB used as database to persist products, orders, and user data.",
      "Node.js and Express.js for backend RESTful APIs and server-side logic.",
    ],
    github: "https://github.com/munirsiddiqui54/AromasHaven",
    visit: "https://aromas-haven.vercel.app/",
    youtube: "",
  },
  //Pet Compass
  {
    id: "pet-compass",
    name: "Pet Compass",
    description:
      "A community-driven android app tailored for pet adoption, enabling pet owners seeking to rehome their pets to post listings while prospective adopters can browse and connect with them directly, fostering meaningful pet-owner matches.",
    photo: "/Photos/petCompass.png", // Replace with petComassImage variable when available
    date: "Jan 2024-Feb 2024",
    status: "Completed",
    stack: [
      {
        skill: "Kotlin",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
      },
      {
        skill: "Android Studio",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg",
      },
      {
        skill: "Firebase",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
      },
    ],
    keyPoints: [
      "Built as an Android Application using Kotlin",
      "Used Material UI components for a clean and modern interface",
      "Implemented real-time Chat System between users",
      "Community support feature to post pets and chat based on interests",
      "Users can send adoption requests directly to pet owners",
    ],
    github: "https://github.com/munirsiddiqui54/PetCompass",
    visit: "https://youtu.be/MQbftC2EqmU?si=we_TeKxHJet_N--o",
    youtube: "https://youtu.be/MQbftC2EqmU?si=we_TeKxHJet_N--o",
  },
  //Aura- AI powered Mat
  {
    id: "aura-ai-powered-mat",
    name: "Aura- AI powered Mat",
    description:
      "The project significantly enhances traditional yoga practices by providing personalized, real-time feedback and guidance through the integration of AI and smartwatches. This innovative approach enriches the user experience and improves health monitoring during yoga sessions, making yoga more interactive, effective, and tailored to individual needs.",
    photo: "/Photos/aura.png", // Replace with aura variable when available
    date: "Aug 2024-Sept 2024",
    status: "Completed",
    stack: [
      {
        skill: "React Native",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        skill: "Gemini",
        img: "/placeholder.svg?height=32&width=32", // Replace with gemicon variable when available
      },
      {
        skill: "Firebase",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
      },
    ],
    keyPoints: ["Admin Dashboard", "Payment Gateway"],
    github: "https://github.com/munirsiddiqui54/Ai-YogaMat",
    visit: "https://youtu.be/-8zDv2EXZKo?feature=shared",
    youtube: "https://youtu.be/-8zDv2EXZKo?feature=shared", // Added YouTube link to visit field
  },
  //Serverless Todo app
  {
    id: "serverless-todo-app",
    name: "Serverless To-Do App",
    description:
      "This project demonstrates a fully serverless architecture using Flutter for the frontend and AWS services for the backend. The app allows users to manage tasks in real-time with data stored in DynamoDB, business logic handled by AWS Lambda, and secure RESTful APIs managed through API Gateway. The serverless design ensures scalability, low maintenance, and cost-efficiency.",
    photo: "/Photos/todo.png", // Replace with actual image variable when available
    date: "Feb 2025",
    status: "Completed",
    stack: [
      {
        skill: "Flutter",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
      },
      {
        skill: "AWS",
        img: "https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      },
    ],
    keyPoints: [
      "Task CRUD Operations",
      "Serverless Architecture",
      "Realtime Sync",
    ],
    github: "https://github.com/munirsiddiqui54/serverless-todo",
    visit: "",
    youtube: "",
  },

  //Alegria Mobile App
  {
    id: "alegria-app",
    name: "Alegria Mobile App",
    description:
      "I developed and deployed the official Alegria College Fest app using Flutter, available on the Play Store for Android and as a PWA for iOS and web. The app featured pass booking, social posts, event participation tracking, and an admin panel for real-time updates—showcasing my full-stack mobile development and cross-platform deployment skills.",
    photo: "/Photos/alegriaapp.png", // Replace with actual image path or variable when available
    date: "Jan 2025",
    status: "Completed",
    stack: [
      {
        skill: "Flutter",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
      },
      {
        skill: "Firebase",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
      },
    ],
    keyPoints: [
      "Cross-Platform Development",
      "Mood Tracking",
      "Mindfulness Exercises",
    ],
    github: "https://github.com/munirsiddiqui54/Alegria-app", // Replace with actual GitHub repository link
    visit: "https://app.alegria.co.in/", // Replace with actual Play Store link
    youtube: "", // Replace with actual YouTube demo link
    playstore:
      "https://play.google.com/store/apps/details?id=com.threads.alegria&hl=en_IN",
  },

  //Marks Prediction
  {
    id: "marks-prediction",
    name: "Marks Prediction",
    description:
      "This project is an end-to-end data science application aimed at predicting students' scores based on various demographic and educational features. The project leverages machine learning techniques and follows industry best practices, including structured folder organization, custom loggers, and custom exception handling.",
    photo: "/Photos/marks.jpeg", // Replace with marksPhoto variable when available
    date: "May 2024",
    status: "Completed",
    stack: [
      {
        skill: "Python",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        skill: "scikit-learn",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
      },
      {
        skill: "Pandas",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
      },
      {
        skill: "NumPy",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
      },
      {
        skill: "Jupyter Notebook",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
      },
      {
        skill: "Flask",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
      },
    ],
    keyPoints: [
      "Data Ingestion: Loading and preprocessing raw data.",
      "Data Transformation: Feature engineering and data transformation.",
      "Model Training: Training machine learning models to predict student scores.",
      "Logging: Custom logging to track the pipeline execution.",
      "Exception Handling: Custom exceptions to handle errors gracefully.",
    ],
    github: "https://github.com/munirsiddiqui54/MLProject",
    visit: "https://mlproject-cevz.onrender.com/",
    youtube: "",
  },

  //Flipkart price dashboard
  {
    id: "flipkart-mobile-price-dashboard",
    name: "Flipkart Mobile Price Dashboard",
    description:
      "Developed an interactive dashboard to analyze phone data from Flipkart, featuring price comparison, brand popularity, and price distribution insights. Integrated visualizations like scatter plots, pie charts, and density plots, along with correlation and clustering analyses, to explore relationships and group similar products. This tool provides a clear view of price trends, market share, and brand influence, helping users make data-driven decisions.",
    photo: "/Photos/dashboard.png", // Replace with dashboardImage variable when available
    date: "Oct 2024",
    status: "Completed",
    stack: [
      {
        skill: "R programming",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-plain.svg",
      },
    ],
    keyPoints: ["Admin Dashboard", "Payment Gateway"],
    github: "https://github.com/munirsiddiqui54/dashboard",
    visit: "https://munirsiddiqui.shinyapps.io/mobile/",
    youtube: "",
  },
  //Laksh AI
  {
    id: "laksh-ai",
    name: "Laksh-AI",
    description:
      "A career guidance app designed to help users make informed career decisions and achieve their professional goals. 🚀 It offers personalized career recommendations, tailored learning roadmaps, and virtual internships to build relevant skills. Through mentorship, progress tracking, and an AI chatbot 🤖, LakshAI supports users at every step of their career journey.",
    photo: "/Photos/laksh.png", // Replace with laksh variable when available
    date: "Nov 2024",
    status: "In Progress", // Changed from "Near Completion" to match the allowed status values
    stack: [
      {
        skill: "NextJS",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-plain.svg",
      },
      {
        skill: "AntDesign",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/antdesign/antdesign-plain.svg",
      },
      {
        skill: "Firebase",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
      },
      {
        skill: "Gemini",
        img: "/placeholder.svg?height=32&width=32", // Replace with gemicon variable when available
      },
    ],
    keyPoints: ["Admin Dashboard", "Payment Gateway"],
    github: "https://github.com/munirsiddiqui54/laksh-ai",
    visit: "https://laksh-ai.vercel.app/",
    youtube: "",
  },
  //Plate palette
  {
    id: "plate-palette",
    name: "Plate Palette",
    description:
      "A user-friendly website for discovering recipes, crafted with HTML, CSS, and JavaScript, enriched with a pre-prepared API for seamless integration",
    photo: "/Photos/platePalette.png", // Replace with platePaletteImage variable when available
    date: "Dec 2022",
    status: "Completed",
    stack: [
      {
        skill: "HTML",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        skill: "CSS",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        skill: "JavaScript",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
    ],
    keyPoints: ["Admin Dashboard", "Payment Gateway"],
    github: "https://github.com/munirsiddiqui54/recipe-S",
    visit: "https://munirsiddiqui54.github.io/recipe-S/",
    youtube: "",
  },
    // Pharmakwik
  {
    id: "pharmakwik",
    name: "Pharmakwik",
    description:
      "A production-grade B2B pharmaceutical and healthcare solutions platform focused on global pharmaceutical trading, medical devices, diagnostics, and hospital consumables. The platform streamlines healthcare procurement, regulatory compliance, and supply chain operations for hospitals, laboratories, pharmacies, and government agencies.",
    photo: "/Photos/pharmakwik.png", // replace with actual image
    date: "Oct 2025",
    status: "Completed",
    isFreelance: true,
    stack: [
      {
        skill: "Next.js",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        skill: "TypeScript",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        skill: "MongoDB",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        skill: "Tailwind CSS",
        img: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
      },
    ],
    keyPoints: [
      "Built a responsive B2B pharmaceutical platform for healthcare procurement and distribution.",
      "Showcased product portfolio including ethical pharmaceuticals, specialty medicines, diagnostics, and medical devices.",
      "Designed sections for regulatory expertise, global procurement, and integrated supply chain management.",
      "Optimized website performance and SEO using Next.js server-side rendering and image optimization.",
      "Developed scalable frontend architecture with reusable UI components and responsive layouts.",
      "Integrated modern contact and inquiry workflows for hospitals, pharmacies, laboratories, and procurement agencies.",
    ],
    github: "",
    visit: "https://pharmakwik.com",
    youtube: "",
  },

  // FHY Global
  {
    id: "fhy-global",
    name: "FHY Global",
    description:
      "A modern pharmaceutical business platform focused on APAC-region healthcare distribution, global sourcing, and pharmaceutical supply chain operations. The platform highlights the company’s expertise in pharmaceutical exports, strategic procurement, and healthcare partnerships across international markets.",
    photo: "/Photos/fhyglobal.png", // replace with actual image
    date: "Feb 2026",
    status: "Completed",
    isFreelance: true,
    stack: [
      {
        skill: "Next.js",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        skill: "TypeScript",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        skill: "Tailwind CSS",
        img: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
      },
      {
        skill: "MongoDB",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
    ],
    keyPoints: [
      "Developed a pharmaceutical business website focused on APAC healthcare markets and global trade operations.",
      "Implemented modern responsive UI with smooth animations and optimized user experience.",
      "Showcased pharmaceutical sourcing, exports, logistics, and healthcare partnership services.",
      "Built scalable reusable frontend components with Next.js and TypeScript.",
      "Optimized SEO, performance, and accessibility for international business visibility.",
      "Integrated inquiry and lead-generation workflows for global healthcare clients and distributors.",
    ],
    github: "",
    visit: "https://fhyglobal.com",
    youtube: "",
  },

  // Be The Local Tours & Travels
  {
    id: "be-the-local",
    name: "Be The Local Tours & Travels",
    description:
      "A tourism and travel platform focused on authentic Mumbai experiences, local sightseeing, and curated city tours. Operating since 2009, the platform helps travelers explore Mumbai through personalized tours, cultural experiences, and guided travel services.",
    photo: "/Photos/bethelocal.png", // replace with actual image
    date: "Oct 2025",
    status: "Completed",
    isFreelance: true,
    stack: [
      {
        skill: "Next.js",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        skill: "TypeScript",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        skill: "Tailwind CSS",
        img: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
      },
      {
        skill: "MongoDB",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
    ],
    keyPoints: [
      "Built a modern tourism platform showcasing Mumbai sightseeing tours and curated local experiences.",
      "Designed responsive destination pages with optimized media and smooth navigation.",
      "Developed reusable UI components and scalable frontend architecture using Next.js.",
      "Implemented inquiry and booking workflows for travelers and tour management.",
      "Optimized website SEO and performance to improve discoverability for tourism-related searches.",
      "Focused on storytelling-driven design to highlight Mumbai culture, history, and local experiences.",
    ],
    github: "",
    visit: "https://bethelocaltours.vercel.app",
    youtube: "",
  },
];

// Strongest, most relevant work first; anything not listed keeps its original order.
const FEATURED_ORDER = [
  "postcard-2",
  "social-intro",
  "mali-milan",
  "live-polling-system",
  "be-the-local",
  "pharmakwik",
  "iot-agriculture",
  "fhy-global",
  "exmedco",
  "serverless-todo-app",
];

const rank = (id: string) => {
  const i = FEATURED_ORDER.indexOf(id);
  return i === -1 ? FEATURED_ORDER.length : i;
};

const projectArray: Project[] = allProjects
  .map((p, i) => ({ p, i }))
  .sort((a, b) => rank(a.p.id) - rank(b.p.id) || a.i - b.i)
  .map(({ p }) => p);

/** Which group a project belongs to: the company it was delivered at, Freelance, or Side Projects. */
export const projectCategory = (p: Project): string =>
  p.company ?? (p.isFreelance ? "Freelance" : "Side Projects");

/** Group order used for the /projects filter capsules and sections. */
export const PROJECT_CATEGORIES = ["DigiplusIT", "Heizen", "Freelance", "Side Projects"];

/** Side projects highlighted on the home page, in display order. */
export const FEATURED_SIDE_PROJECTS = [
  "live-polling-system",
  "iot-agriculture",
  "aromas-haven",
  "pet-compass",
];

export default projectArray;
