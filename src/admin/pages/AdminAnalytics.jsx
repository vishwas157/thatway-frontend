import { useEffect, useState } from "react";
import axios from "../../utils/axiosClient";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function AdminAnalytics() {
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState([]);

  // -----------------------------
  // FETCH ANALYTICS DATA
  // -----------------------------
  const loadAnalytics = async () => {
    try {
      const token = localStorage.getItem("thatway_admin_token");

      const res = await axios.get("/admin/analytics", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setStats(res.data);

      // Convert stats to chart format
      setChartData([
        { name: "Users", value: res.data.totalUsers },
        { name: "Mentors", value: res.data.totalMentors },
        { name: "Pending", value: res.data.pendingMentors },
        { name: "Bookings", value: res.data.totalBookings },
      ]);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  if (!stats) {
    return <p className="text-gray-400 text-lg">Loading analytics...</p>;
  }

  return (
    <div className="text-white">

      <h1 className="text-3xl font-bold mb-6">Analytics Overview</h1>

      {/* ----------------------------- */}
      {/* STATS CARDS */}
      {/* ----------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-14">

        {/* Users */}
        <div className="p-6 bg-white/10 border border-white/20 rounded-xl backdrop-blur-lg">
          <h2 className="text-xl font-semibold">Total Users</h2>
          <p className="text-4xl mt-2 font-bold">{stats.totalUsers}</p>
        </div>

        {/* Mentors */}
        <div className="p-6 bg-white/10 border border-white/20 rounded-xl backdrop-blur-lg">
          <h2 className="text-xl font-semibold">Total Mentors</h2>
          <p className="text-4xl mt-2 font-bold">{stats.totalMentors}</p>
        </div>

        {/* Pending Mentor Requests */}
        <div className="p-6 bg-white/10 border border-white/20 rounded-xl backdrop-blur-lg">
          <h2 className="text-xl font-semibold">Pending Requests</h2>
          <p className="text-4xl mt-2 font-bold">{stats.pendingMentors}</p>
        </div>

        {/* Bookings */}
        <div className="p-6 bg-white/10 border border-white/20 rounded-xl backdrop-blur-lg">
          <h2 className="text-xl font-semibold">Total Bookings</h2>
          <p className="text-4xl mt-2 font-bold">{stats.totalBookings}</p>
        </div>
      </div>

      {/* ----------------------------- */}
      {/* CHART */}
      {/* ----------------------------- */}
      <div className="bg-white/10 border border-white/20 p-8 rounded-xl backdrop-blur-lg">
        <h2 className="text-2xl font-semibold mb-6">Analytics Chart</h2>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#555" />
            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#9b5cff"
              strokeWidth={3}
              dot={{ stroke: "#fff", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
