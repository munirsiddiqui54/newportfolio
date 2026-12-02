import { Fragment } from "react";

/**
 * Bolds the words that matter inside a plain-text description so the eye lands on them:
 * technologies, products, and numbers/metrics. Add terms to KEYWORDS to highlight more.
 */
const KEYWORDS = [
  // Cloud & infra
  "AWS", "ECS Fargate", "ECS", "Fargate", "ALB", "RDS PostgreSQL", "RDS", "ECR", "EC2", "Lambda",
  "EventBridge", "CloudFront", "Route 53", "S3", "Amplify", "VPC", "Terraform", "Docker Compose", "Docker",
  "Nginx", "GCP", "multi-AZ", "Availability Zones", "serverless", "DynamoDB", "API Gateway",
  // Backend & data
  "Node.js", "Express.js", "Express", "Prisma", "PostgreSQL", "MongoDB", "Redis", "Socket.io", "WebSockets",
  "Firebase Realtime Database", "Firebase", "REST API", "REST APIs",
  // Frontend & mobile
  "Next.js", "React Native", "React.js", "React", "TypeScript", "Tailwind CSS", "Expo", "Flutter", "Kotlin",
  "Turborepo",
  // CI/CD, testing, AI
  "GitHub Actions", "CI/CD", "Playwright", "E2E", "Autocannon", "Locust", "Lighthouse", "EAS",
  "Claude Code", "MCP", "subagents", "Gemini", "ML model", "Figma", "Jira", "Notion",
  // Concepts worth catching
  "immutable deployments", "role-based access control", "real-time", "live attendee wall", "Play Store",
  "QR code", "SEO", "OTA updates", "push notifications",
  // Products
  "Postcard 2.0", "Social Intro", "StepUp Pro", "GDG PCE", "Alegria",
  // Metrics phrased in words
  "under 1 second", "four isolated environments", "four environments", "4 isolated environments",
  "2 Availability Zones", "three-tier", "single server",
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

// Longest terms first so "ECS Fargate" wins over "ECS". A term must not touch other letters/digits.
const keywordPattern = [...KEYWORDS]
  .sort((a, b) => b.length - a.length)
  .map(escape)
  .join("|");

// Percentages and counts like 80%, 50%+, 10+, 150+.
const metricPattern = String.raw`\d+(?:\.\d+)?(?:%\+?|\+)`;

const PATTERN = new RegExp(
  String.raw`(?<![\w.])(?:${metricPattern}|${keywordPattern})(?![\w])`,
  "gi",
);

export default function Highlight({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(PATTERN)) {
    const start = m.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <strong key={start} className="font-semibold text-white">
        {m[0]}
      </strong>,
    );
    last = start + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>{p}</Fragment>
      ))}
    </>
  );
}
