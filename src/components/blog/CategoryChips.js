"use client";

import Link from "next/link";
import { FaFolder } from "react-icons/fa";

export default function CategoryChips({ categories }) {
  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <FaFolder className="text-primary" />
        <h3 className="font-semibold">Browse by Category</h3>
      </div>

      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <Link
            key={category._id}
            href={`/category/${category.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium hover:opacity-80 transition"
            style={{
              backgroundColor: category.color + "20",
              color: category.color,
            }}
          >
            <span>{category.name}</span>
            <span className="text-sm opacity-75">({category.postCount})</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
