"use client";

import Link from "next/link";
import Image from "next/image";
import LazyImage from "../common/LazyImage";
import {
  formatDate,
  getReadingTimeText,
  getImageUrl,
  truncate,
} from "../../lib/utils";
import { FaClock, FaEye } from "react-icons/fa";

export default function PostCard({ post }) {
  return (
    <article className="card hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      {/* Cover Image */}
      <Link href={`/blog/${post.slug}`}>
        <div className="relative h-48 w-full overflow-hidden">
          <LazyImage
            src={getImageUrl(post.coverImage)}
            alt={post.title}
            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      </Link>

      <div className="p-6">
        {/* Category */}
        <Link
          href={`/category/${post.category?.slug}`}
          className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
          style={{
            backgroundColor: post.category?.color + "20",
            color: post.category?.color,
          }}
        >
          {post.category?.name}
        </Link>

        {/* Title */}
        <Link href={`/blog/${post.slug}`}>
          <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
            {post.title}
          </h3>
        </Link>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-gray-600 mb-4 line-clamp-3">
            {truncate(post.excerpt, 120)}
          </p>
        )}

        {/* Meta Info */}
        <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <FaClock className="text-primary" />
              <span>{getReadingTimeText(post.readingTime)}</span>
            </div>
            <div className="flex items-center gap-1">
              <FaEye className="text-primary" />
              <span>{post.viewCount}</span>
            </div>
          </div>
          <span>{formatDate(post.publishedAt, "MMM dd")}</span>
        </div>
      </div>
    </article>
  );
}
