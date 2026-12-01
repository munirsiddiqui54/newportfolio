import Link from "next/link";
import { ExternalLink } from "lucide-react";
import BlogCard from "@/components/BlogCard";
import { getAllBlogs, MEDIUM_PROFILE } from "@/lib/blogs";

export const metadata = {
  title: "Blog | Munir Siddiqui",
  description:
    "Engineering write-ups on cloud architecture, AWS, DevOps and AI-assisted development from real production work.",
};

export default function Blogs() {
  const blogs = getAllBlogs();

  return (
    <div className="container mx-auto pt-4 sm:pt-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 md:mb-10">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-4xl font-bold mb-1.5 sm:mb-2">
            Engineering <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl">
            Write-ups from real production work: how the systems were designed, what
            we changed, and why.
          </p>
        </div>
        <Link
          href={MEDIUM_PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
        >
          Follow on Medium <ExternalLink size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <BlogCard key={blog.slug} blog={blog} />
        ))}
      </div>
    </div>
  );
}
