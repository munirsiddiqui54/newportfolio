import fs from "fs";
import path from "path";

export interface BlogMeta {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  cover?: string;
  canonical?: string;
  tags: string[];
}

export interface Blog extends BlogMeta {
  content: string;
}

const BLOGS_DIR = path.join(process.cwd(), "blogs");

// Frontmatter values are written as JSON literals ("string" or ["a", "b"]),
// so each line can be parsed with JSON.parse without a YAML dependency.
function parseFrontmatter(raw: string): { data: Record<string, unknown>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, body: raw };

  const data: Record<string, unknown> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    try {
      data[key] = JSON.parse(value);
    } catch {
      data[key] = value;
    }
  }

  // The page renders the title itself, so drop the leading "# Title" line.
  const body = raw.slice(match[0].length).replace(/^\s*#\s+.*\r?\n/, "");
  return { data, body };
}

function readBlog(file: string): Blog {
  const raw = fs.readFileSync(path.join(BLOGS_DIR, file), "utf8");
  const { data, body } = parseFrontmatter(raw);
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title ?? ""),
    date: String(data.date ?? ""),
    readTime: String(data.readTime ?? ""),
    excerpt: String(data.excerpt ?? ""),
    cover: data.cover ? String(data.cover) : undefined,
    canonical: data.canonical ? String(data.canonical) : undefined,
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
    content: body,
  };
}

export function getAllBlogs(): BlogMeta[] {
  return fs
    .readdirSync(BLOGS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { content: _content, ...meta } = readBlog(f);
      return meta;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlog(slug: string): Blog | null {
  const file = `${slug}.md`;
  if (!fs.existsSync(path.join(BLOGS_DIR, file))) return null;
  return readBlog(file);
}

export function formatDate(date: string): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export const MEDIUM_PROFILE = "https://medium.com/@munirsiddiqui004";
