"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function AnalyticsChart({ data, type = "views" }) {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        No data available
      </div>
    );
  }

  // Transform data for recharts
  const chartData = data.map((item) => ({
    date: item._id,
    views: item.views || 0,
    uniqueViews: item.uniqueViews || 0,
  }));

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="views"
            stroke="#3B82F6"
            strokeWidth={2}
            name="Total Views"
          />
          <Line
            type="monotone"
            dataKey="uniqueViews"
            stroke="#10B981"
            strokeWidth={2}
            name="Unique Views"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
