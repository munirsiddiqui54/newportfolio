import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Clock, ExternalLink } from "lucide-react";
import { formatDate, getAllBlogs, getBlog, MEDIUM_PROFILE } from "@/lib/blogs";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getAllBlogs().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) return {};
  return {
    title: `${blog.title} | Munir Siddiqui`,
    description: blog.excerpt,
    alternates: blog.canonical ? { canonical: blog.canonical } : undefined,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: "article",
      images: blog.cover ? [blog.cover] : undefined,
    },
  };
}

export default async function BlogPost({ params }: { params: Params }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) notFound();

  return (
    <article className="container mx-auto pt-4 sm:pt-8 max-w-3xl">
      <Link
        href="/blogs"
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors text-sm"
      >
        <ArrowLeft size={16} /> Back to Blog
      </Link>

      <header className="mb-6 md:mb-10">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {blog.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-gray-700/50 rounded-full text-xs text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-xl sm:text-3xl md:text-4xl font-bold leading-tight mb-3 sm:mb-4">
          {blog.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-400">
          <span>Munir Siddiqui</span>
          <span>{formatDate(blog.date)}</span>
          <span className="flex items-center gap-1">
            <Clock size={14} /> {blog.readTime}
          </span>
          <Link
            href={blog.canonical ?? MEDIUM_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors"
          >
            Read on Medium <ExternalLink size={14} />
          </Link>
        </div>
      </header>

      <div className="text-gray-300 leading-relaxed text-sm sm:text-[15px] md:text-base">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h2: ({ children }) => (
              <h2 className="text-lg md:text-2xl font-bold text-white mt-8 sm:mt-10 mb-3 sm:mb-4">{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-lg md:text-xl font-semibold text-white mt-8 mb-3">{children}</h3>
            ),
            p: ({ children }) => <p className="mb-5">{children}</p>,
            ul: ({ children }) => <ul className="list-disc pl-6 mb-5 space-y-2">{children}</ul>,
            ol: ({ children }) => <ol className="list-decimal pl-6 mb-5 space-y-2">{children}</ol>,
            strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
            em: ({ children }) => (
              <em className="block text-center text-sm text-gray-500 -mt-3 mb-6">{children}</em>
            ),
            a: ({ href, children }) => (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-200 underline underline-offset-2 hover:text-white"
              >
                {children}
              </a>
            ),
            img: ({ src, alt }) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={typeof src === "string" ? src : ""}
                alt={alt ?? ""}
                loading="lazy"
                className="w-full rounded-xl bg-white my-6"
              />
            ),
            code: ({ children }) => (
              <code className="px-1.5 py-0.5 rounded bg-white/10 text-sm text-white">{children}</code>
            ),
          }}
        >
          {blog.content}
        </ReactMarkdown>
      </div>

      <footer className="mt-12 card-bg rounded-xl p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-white">Enjoyed this write-up?</p>
          <p className="text-sm text-gray-400">
            {blog.canonical ? "Originally published on Medium." : "Also published on Medium."}{" "}
            Follow along for more on cloud architecture and engineering workflows.
          </p>
        </div>
        <Link
          href={blog.canonical ?? MEDIUM_PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium hover:opacity-90 transition flex items-center gap-2"
        >
          Read on Medium <ExternalLink size={14} />
        </Link>
      </footer>
    </article>
  );
}
