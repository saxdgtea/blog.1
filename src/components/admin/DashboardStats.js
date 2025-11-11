"use client";

import { FaFileAlt, FaEye, FaClock, FaCalendar } from "react-icons/fa";

export default function DashboardStats({ stats }) {
  if (!stats) return null;

  const statCards = [
    {
      title: "Total Posts",
      value: stats.overview?.totalPosts || 0,
      icon: FaFileAlt,
      color: "blue",
    },
    {
      title: "Published",
      value: stats.overview?.publishedPosts || 0,
      icon: FaCalendar,
      color: "green",
    },
    {
      title: "Drafts",
      value: stats.overview?.draftPosts || 0,
      icon: FaClock,
      color: "yellow",
    },
    {
      title: "Total Views",
      value: stats.overview?.totalViews || 0,
      icon: FaEye,
      color: "purple",
    },
  ];

  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    yellow: "bg-yellow-100 text-yellow-600",
    purple: "bg-purple-100 text-purple-600",
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((stat) => (
        <div key={stat.title} className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div
              className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                colorClasses[stat.color]
              }`}
            >
              <stat.icon className="text-xl" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">{stat.title}</h3>
          <p className="text-3xl font-bold">{stat.value.toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}
