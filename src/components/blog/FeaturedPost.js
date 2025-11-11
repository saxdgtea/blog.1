import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import LazyImage from "../common/LazyImage";
import { formatDate, getReadingTimeText } from "@/lib/utils";

export default function FeaturedPost({ post }) {
  if (!post) return null;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-600 to-primary-800 text-white mb-12">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Content */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="inline-flex items-center space-x-2 mb-4">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
              Featured Post
            </span>
            <span
              className="px-3 py-1 rounded-full text-sm font-semibold"
              style={{ backgroundColor: post.category?.color || "#ffffff20" }}
            >
              {post.category?.name || "Uncategorized"}
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            {post.title}
          </h2>

          <p className="text-white/90 text-lg mb-6 line-clamp-3">
            {post.excerpt}
          </p>

          <div className="flex items-center space-x-6 text-sm text-white/80 mb-6">
            <div className="flex items-center space-x-2">
              <Calendar size={16} />
              <span>{formatDate(post.publishedAt || post.createdAt)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock size={16} />
              <span>{getReadingTimeText(post.readingTime)}</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center space-x-2 bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-all"
            >
              <span>Read Article</span>
              <ArrowRight size={18} />
            </Link>

            {post.author && (
              <div className="flex items-center space-x-2">
                {post.author.avatar ? (
                  <img
                    src={post.author.avatar}
                    alt={post.author.username}
                    className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-semibold border-2 border-white/20">
                    {post.author.username?.[0]?.toUpperCase() || "U"}
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium">{post.author.username}</p>
                  <p className="text-xs text-white/60">Author</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Image */}
        <div className="relative h-64 md:h-auto">
          <LazyImage
            src={post.coverImage}
            alt={post.title}
            width={800}
            height={600}
            priority
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600/50 to-transparent md:hidden"></div>
        </div>
      </div>
    </div>
  );
}
