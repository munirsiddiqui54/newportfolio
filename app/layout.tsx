import type React from "react";
import { Poppins } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout"; // We'll create this

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata = {
  metadataBase: new URL("https://munir.is-a.dev"),
  title: "Munir Siddiqui | Cloud-Native Software Engineer",
  description:
    "Cloud-native software engineer building scalable backend systems on AWS with Node.js, Next.js, Docker and CI/CD. Projects, experience and engineering write-ups.",
  keywords: [
    "Munir Siddiqui",
    "Software Engineer",
    "Cloud-Native",
    "AWS",
    "ECS Fargate",
    "Node.js",
    "Next.js",
    "DevOps",
    "Portfolio",
  ],
  openGraph: {
    title: "Munir Siddiqui | Cloud-Native Software Engineer",
    description:
      "Scalable backend systems, AWS infrastructure and production deployments. Projects, experience and engineering write-ups.",
    url: "https://munir.is-a.dev",
    siteName: "Munir Siddiqui",
    images: ["/munir.jpg"],
    type: "website",
  },
  icons: {
    icon: "/icon.png", // Path from /public
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-poppins bg-dark-gray relative`}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
