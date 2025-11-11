"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import DashboardStats from "../../components/admin/DashboardStats";
import PostTable from "../../components/admin/PostTable";
import { analyticsAPI, postsAPI } from "../../lib/api";
import toast from "react-hot-toast";
import { FaPlus } from "react-icons/fa";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, postsRes] = await Promise.all([
        analyticsAPI.getDashboard(),
        postsAPI.getAll({ page: 1, limit: 5, sort: "-createdAt" }),
      ]);

      if (statsRes.success) {
        setStats(statsRes.data);
      }

      if (postsRes.success) {
        setRecentPosts(postsRes.data || []);
      }
    } catch (error) {
      console.error("Error fetching dashboard:", error);
      toast.error("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Link
          href="/admin/posts/create"
          className="btn btn-primary flex items-center gap-2"
        >
          <FaPlus /> Create Post
        </Link>
      </div>

      {/* Statistics */}
      <DashboardStats stats={stats} />

      {/* Recent Posts */}
      <div className="mt-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Recent Posts</h2>
            <Link href="/admin/posts" className="text-primary hover:underline">
              View All
            </Link>
          </div>
          <PostTable posts={recentPosts} onUpdate={fetchDashboardData} />
        </div>
      </div>
    </div>
  );
}
