import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

export default function MentorDashboard() {
  const mentorId = localStorage.getItem("thatway_userId");

  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({ total: 0, upcoming: 0, earnings: 0 });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      // ❌ WRONG → /api/dashboard/mentor/:id
      // ✅ CORRECT →
      const res = await axiosClient.get(`/dashboard/mentor/${mentorId}`);

      const allBookings = res.data.upcomingSessions
        .concat(res.data.pastSessions || []);

      setBookings(allBookings);

      const total = allBookings.length;
      const upcoming = res.data.upcomingSessions.length;
      const earnings = res.data.earnings;

      setStats({ total, upcoming, earnings });
    } catch (err) {
      console.error("Mentor Dashboard Error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white px-6 py-20">

      {/* HERO */}
      <div className="max-w-5xl mx-auto bg-white/5 p-10 rounded-3xl border border-white/10 backdrop-blur-xl shadow-xl">
        <h1 className="text-4xl font-extrabold">Mentor Dashboard</h1>
        <p className="text-gray-400 mt-2">Manage your sessions & earnings.</p>
      </div>

      {/* STATS */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 mt-10">

        <div className="p-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl shadow-xl text-center">
          <h2 className="text-2xl font-bold">₹{stats.earnings}</h2>
          <p className="text-white/90">Total Earnings</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-center shadow">
          <h2 className="text-2xl font-bold">{stats.upcoming}</h2>
          <p className="text-gray-400">Upcoming Sessions</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-center shadow">
          <h2 className="text-2xl font-bold">{stats.total}</h2>
          <p className="text-gray-400">Total Sessions</p>
        </div>

      </div>

    </div>
  );
}
