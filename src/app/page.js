"use client";

import { useState, useEffect } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import FeaturedPost from "../components/blog/FeaturedPost";
import PostGrid from "../components/blog/PostGrid";
import TrendingPosts from "../components/blog/TrendingPosts";
import CategoryChips from "../components/blog/CategoryChips";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { postsAPI, categoriesAPI } from "../lib/api";
import toast from "react-hot-toast";

export default function HomePage() {
  const [featuredPost, setFeaturedPost] = useState(null);
  const [posts, setPosts] = useState([]);
  const [trending, setTrending] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [featuredRes, postsRes, trendingRes, categoriesRes] =
        await Promise.all([
          postsAPI.getFeatured(1),
          postsAPI.getAll({ page: 1, limit: 9 }),
          postsAPI.getTrending({ limit: 5 }),
          categoriesAPI.getAll(),
        ]);

      if (featuredRes.data?.length > 0) {
        setFeaturedPost(featuredRes.data[0]);
      }

      setPosts(postsRes.data || []);
      setTrending(trendingRes.data || []);
      setCategories(categoriesRes.data || []);
      setHasMore(postsRes.pagination?.page < postsRes.pagination?.pages);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to load content");
    } finally {
      setLoading(false);
    }
  };

  const loadMore = async () => {
    try {
      const nextPage = page + 1;
      const postsRes = await postsAPI.getAll({ page: nextPage, limit: 9 });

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

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Hero Section with Featured Post */}
        {featuredPost && (
          <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
            <div className="container mx-auto px-4">
              <FeaturedPost post={featuredPost} />
            </div>
          </section>
        )}

        {/* Categories */}
        <section className="py-8 bg-white border-b">
          <div className="container mx-auto px-4">
            <CategoryChips categories={categories} />
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-8">Latest Posts</h2>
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
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-8">
                <TrendingPosts posts={trending} />

                {/* About Section */}
                <div className="card mt-8">
                  <h3 className="text-xl font-bold mb-4">About This Blog</h3>
                  <p className="text-gray-600 mb-4">
                    Welcome to our blog platform where we share insights,
                    stories, and knowledge about technology, development, and
                    innovation.
                  </p>
                  <a href="/about" className="text-primary hover:underline">
                    Learn more →
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
