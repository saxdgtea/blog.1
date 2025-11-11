"use client";

import PostCard from "../blog/PostCard";
import Link from "next/link";

export default function SearchResults({ results, query }) {
  const { posts = [], categories = [], tags = [] } = results;

  const highlightText = (text) => {
    if (!query) return text;

    const regex = new RegExp(`(${query})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="bg-yellow-200 px-1">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="space-y-8">
      {/* Posts */}
      {posts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6">Posts ({posts.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6">
            Categories ({categories.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((category) => (
              <Link
                key={category._id}
                href={`/category/${category.slug}`}
                className="card hover:shadow-lg transition"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-lg flex-shrink-0"
                    style={{ backgroundColor: category.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg mb-1">
                      {highlightText(category.name)}
                    </h3>
                    {category.description && (
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {highlightText(category.description)}
                      </p>
                    )}
                    <p className="text-sm text-gray-500 mt-2">
                      {category.postCount} posts
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Tags */}
      {tags.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6">Tags ({tags.length})</h2>
          <div className="flex flex-wrap gap-3">
            {tags.map((tag) => (
              <Link
                key={tag._id}
                href={`/tag/${tag.slug}`}
                className="px-4 py-2 bg-gray-100 hover:bg-primary hover:text-white rounded-full transition"
              >
                #{highlightText(tag.name)}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* No Results */}
      {posts.length === 0 && categories.length === 0 && tags.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">
            No results found for "{query}"
          </p>
          <p className="text-gray-400">
            Try different keywords or browse our categories
          </p>
        </div>
      )}
    </div>
  );
}
