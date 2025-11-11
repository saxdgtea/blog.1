"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import PostGrid from "../../../components/blog/PostGrid";
import LoadingSpinner from "../../../components/common/LoadingSpinner";
import { categoriesAPI } from "../../../lib/api";
import toast from "react-hot-toast";

export default function CategoryPage() {
  const params = useParams();
  const [category, setCategory] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    if (params.slug) {
      fetchCategoryData();
    }
  }, [params.slug]);

  const fetchCategoryData = async () => {
    try {
      setLoading(true);
      const [categoryRes, postsRes] = await Promise.all([
        categoriesAPI.getBySlug(params.slug),
        categoriesAPI.getPostsByCategory(params.slug, { page: 1, limit: 12 }),
      ]);

      if (categoryRes.success) {
        setCategory(categoryRes.data);
      }

      if (postsRes.success) {
        setPosts(postsRes.data || []);
        setHasMore(postsRes.pagination?.page < postsRes.pagination?.pages);
      }
    } catch (error) {
      console.error("Error fetching category:", error);
      toast.error("Category not found");
    } finally {
      setLoading(false);
    }
  };

  const loadMore = async () => {
    try {
      const nextPage = page + 1;
      const postsRes = await categoriesAPI.getPostsByCategory(params.slug, {
        page: nextPage,
        limit: 12,
      });

      setPosts((prev) => [...prev, ...(postsRes.data || [])]);
      setPage(nextPage);
      setHasMore(postsRes.pagination?.page < postsRes.pagination?.pages);
    } catch (error) {
      console.error("Error loading more posts:", error);
      toast.error("Failed to load more posts");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-12 text-center">
          <h1 className="text-4xl font-bold mb-4">Category Not Found</h1>
          <p className="text-gray-600 mb-8">
            The category you're looking for doesn't exist.
          </p>
          <a href="/" className="btn btn-primary">
            Back to Home
          </a>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Category Header */}
        <section
          className="py-16 text-white"
          style={{
            background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}dd 100%)`,
          }}
        >
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-lg opacity-90 max-w-2xl mx-auto">
                {category.description}
              </p>
            )}
            <div className="mt-6">
              <span className="text-sm opacity-80">
                {category.postCount}{" "}
                {category.postCount === 1 ? "post" : "posts"}
              </span>
            </div>
          </div>
        </section>

        {/* Posts */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            {posts.length > 0 ? (
              <>
                <PostGrid posts={posts} />

                {hasMore && (
                  <div className="text-center mt-8">
                    <button
                      onClick={loadMore}
                      className="btn btn-outline px-8 py-3"
                    >
                      Load More Posts
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  No posts found in this category yet.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
