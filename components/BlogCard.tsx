import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { BlogMeta, formatDate } from "@/lib/blogs";

export default function BlogCard({ blog }: { blog: BlogMeta }) {
  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className="group card-bg rounded-xl overflow-hidden flex flex-col border border-white/5 transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-black/40"
    >
      {blog.cover && (
        <div className="relative w-full aspect-[16/9] bg-white">
          <Image
            src={blog.cover}
            alt={blog.title}
            fill
            className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="p-4 md:p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
          <span>{formatDate(blog.date)}</span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> {blog.readTime}
          </span>
        </div>
        <h3 className="text-base md:text-lg font-bold leading-snug mb-2 group-hover:text-white">
          {blog.title}
        </h3>
        <p className="text-gray-400 text-sm line-clamp-3 flex-1">{blog.excerpt}</p>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {blog.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-gray-700/50 rounded-full text-xs text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="mt-4 text-gray-200 text-sm font-medium flex items-center gap-1">
          Read article <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
