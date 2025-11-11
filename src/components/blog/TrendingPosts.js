import Link from "next/link";
import { TrendingUp, Eye } from "lucide-react";
import { formatNumber } from "@/lib/utils";

export default function TrendingPosts({ posts }) {
  if (!posts || posts.length === 0) return null;

  return (
    <div className="card p-6">
      <div className="flex items-center space-x-2 mb-6">
        <TrendingUp className="text-primary-600" size={24} />
        <h3 className="text-xl font-bold text-gray-900">Trending Now</h3>
      </div>

      <div className="space-y-4">
        {posts.map((post, index) => (
          <Link
            key={post._id || post.id}
            href={`/blog/${post.slug}`}
            className="flex items-start space-x-4 group"
          >
            {/* Rank */}
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 text-primary-600 font-bold flex items-center justify-center">
              {index + 1}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h4 className="text-gray-900 font-semibold group-hover:text-primary-600 transition-colors line-clamp-2 mb-1">
                {post.title}
              </h4>
              <div className="flex items-center space-x-3 text-sm text-gray-500">
                <span
                  className="px-2 py-0.5 rounded text-xs font-medium"
                  style={{
                    backgroundColor: `${post.category?.color || "#3B82F6"}20`,
                    color: post.category?.color || "#3B82F6",
                  }}
                >
                  {post.category?.name || "Uncategorized"}
                </span>
                {post.viewCount > 0 && (
                  <div className="flex items-center space-x-1">
                    <Eye size={14} />
                    <span>{formatNumber(post.viewCount)}</span>
                  </div>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
