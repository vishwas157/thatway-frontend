import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalMentors: 0,
    pendingMentorRequests: 0,
    totalBookings: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await axiosClient.get("/admin/analytics");

      setStats(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Analytics fetch error:", err);
      setLoading(false);
    }
  };

  if (loading) return <p className="text-xl">Loading analytics...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded-xl shadow border">
          <h2 className="text-lg font-semibold">Total Users</h2>
          <p className="text-3xl font-bold text-blue-600">{stats.totalUsers}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border">
          <h2 className="text-lg font-semibold">Total Mentors</h2>
          <p className="text-3xl font-bold text-purple-600">{stats.totalMentors}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border">
          <h2 className="text-lg font-semibold">Pending Requests</h2>
          <p className="text-3xl font-bold text-yellow-600">
            {stats.pendingMentorRequests}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border">
          <h2 className="text-lg font-semibold">Total Bookings</h2>
          <p className="text-3xl font-bold text-green-600">{stats.totalBookings}</p>
        </div>

      </div>

      <button
        onClick={loadStats}
        className="mt-8 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Refresh Data
      </button>
    </div>
  );
}
