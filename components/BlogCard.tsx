import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { BlogMeta, formatDate, MEDIUM_PROFILE } from "@/lib/blogs";

export default function BlogCard({ blog }: { blog: BlogMeta }) {
  const href = `/blogs/${blog.slug}`;

  return (
    <div className="group card-bg rounded-xl overflow-hidden flex flex-col border border-white/5 transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-black/40">
      {blog.cover && (
        <Link href={href} className="relative block w-full aspect-[16/9] bg-white">
          <Image
            src={blog.cover}
            alt={blog.title}
            fill
            className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
      )}
      <div className="p-3.5 sm:p-4 md:p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
          <span>{formatDate(blog.date)}</span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> {blog.readTime}
          </span>
        </div>
        <Link href={href}>
          <h3 className="text-[15px] sm:text-base md:text-lg font-bold leading-snug mb-1.5 sm:mb-2 hover:text-white">
            {blog.title}
          </h3>
        </Link>
        <p className="text-gray-400 text-[13px] sm:text-sm line-clamp-2 sm:line-clamp-3 flex-1">{blog.excerpt}</p>
        <div className="hidden sm:flex flex-wrap gap-1.5 mt-4">
          {blog.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-gray-700/50 rounded-full text-xs text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-3 sm:mt-4 flex items-center gap-4 text-[13px] sm:text-sm font-medium">
          <Link href={href} className="text-gray-200 hover:text-white flex items-center gap-1">
            Read article{" "}
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href={blog.canonical ?? MEDIUM_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white flex items-center gap-0.5"
          >
            Read on Medium <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
