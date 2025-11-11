"use client";

import { useState, useEffect } from "react";
import AnalyticsChart from "../../../components/admin/AnalyticsChart";
import { analyticsAPI } from "../../../lib/api";
import toast from "react-hot-toast";
import { FaEye, FaChartLine, FaFire } from "react-icons/fa";

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState(null);
  const [viewsData, setViewsData] = useState([]);
  const [categoryPerformance, setCategoryPerformance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState(30);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const [statsRes, viewsRes, categoryRes] = await Promise.all([
        analyticsAPI.getDashboard(),
        analyticsAPI.getViewsAnalytics({ days: timeRange }),
        analyticsAPI.getCategoryPerformance(),
      ]);

      if (statsRes.success) {
        setStats(statsRes.data);
      }

      if (viewsRes.success) {
        setViewsData(viewsRes.data || []);
      }

      if (categoryRes.success) {
        setCategoryPerformance(categoryRes.data || []);
      }
    } catch (error) {
      console.error("Error fetching analytics:", error);
      toast.error("Failed to load analytics");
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
        <div>
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-gray-600 mt-2">Track your blog performance</p>
        </div>

        <select
          value={timeRange}
          onChange={(e) => setTimeRange(Number(e.target.value))}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
        >
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={90}>Last 90 days</option>
        </select>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-2">Total Views</p>
              <p className="text-3xl font-bold">
                {stats?.overview?.totalViews?.toLocaleString() || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FaEye className="text-blue-600 text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-2">Views This Month</p>
              <p className="text-3xl font-bold">
                {stats?.overview?.viewsThisMonth?.toLocaleString() || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FaChartLine className="text-green-600 text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-2">Published Posts</p>
              <p className="text-3xl font-bold">
                {stats?.overview?.publishedPosts || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FaFire className="text-purple-600 text-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Views Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <h2 className="text-xl font-bold mb-6">Views Over Time</h2>
        <AnalyticsChart data={viewsData} type="views" />
      </div>

      {/* Most Viewed Posts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold mb-6">Most Viewed Posts</h2>
          <div className="space-y-4">
            {stats?.mostViewedPosts?.map((post, index) => (
              <div key={post._id} className="flex items-center gap-4">
                <div className="text-2xl font-bold text-gray-300 w-8">
                  #{index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{post.title}</h3>
                  <p className="text-sm text-gray-600">
                    {post.viewCount.toLocaleString()} views
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Performance */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold mb-6">Category Performance</h2>
          <div className="space-y-4">
            {categoryPerformance.slice(0, 5).map((category) => (
              <div
                key={category._id}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="font-medium">{category.name}</span>
                </div>
                <div className="text-right">
                  <p className="font-bold">
                    {category.totalViews.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600">
                    {category.postCount} posts
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
