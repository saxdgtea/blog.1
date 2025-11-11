"use client";

import Link from "next/link";
import { categoriesAPI, tagsAPI } from "../../lib/api";
import { useState, useEffect } from "react";

export default function Sidebar() {
  const [categories, setCategories] = useState([]);
  const [popularTags, setPopularTags] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [categoriesRes, tagsRes] = await Promise.all([
        categoriesAPI.getAll(),
        tagsAPI.getPopular(10),
      ]);

      setCategories(categoriesRes.data || []);
      setPopularTags(tagsRes.data || []);
    } catch (error) {
      console.error("Error fetching sidebar data:", error);
    }
  };

  return (
    <aside className="space-y-8">
      {/* Categories */}
      <div className="card">
        <h3 className="text-xl font-bold mb-4">Categories</h3>
        <div className="space-y-2">
          {categories.slice(0, 6).map((category) => (
            <Link
              key={category._id}
              href={`/category/${category.slug}`}
              className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <span>{category.name}</span>
              </div>
              <span className="text-sm text-gray-500">
                {category.postCount}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Popular Tags */}
      <div className="card">
        <h3 className="text-xl font-bold mb-4">Popular Tags</h3>
        <div className="flex flex-wrap gap-2">
          {popularTags.map((tag) => (
            <Link
              key={tag._id}
              href={`/tag/${tag.slug}`}
              className="px-3 py-1 bg-gray-100 hover:bg-primary hover:text-white rounded-full text-sm transition"
            >
              #{tag.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="card bg-gradient-to-br from-primary to-purple-600 text-white">
        <h3 className="text-xl font-bold mb-2">Stay Updated</h3>
        <p className="text-sm opacity-90 mb-4">
          Subscribe to our newsletter for the latest posts and updates.
        </p>
        <form className="space-y-2">
          <input
            type="email"
            placeholder="Your email"
            className="w-full px-4 py-2 rounded-lg text-gray-900"
          />
          <button
            type="submit"
            className="w-full px-4 py-2 bg-white text-primary rounded-lg font-medium hover:bg-gray-100 transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </aside>
  );
}
