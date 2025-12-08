import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

export default function UserDashboard() {
  const [bookings, setBookings] = useState([]);
  const userId = localStorage.getItem("thatway_userId");

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      // ✅ FIXED API ROUTE
      const res = await axiosClient.get(`/dashboard/${userId}`);
      setBookings(res.data.bookings || []);
    } catch (err) {
      console.error("Dashboard error:", err);
    }
  };

  const upcoming = bookings.filter((b) => b.status === "pending");
  const past = bookings.filter((b) => b.status === "completed");

  return (
    <div className="min-h-screen bg-[#050507] text-white px-6 py-20">

      {/* ====== HEADER CARD ====== */}
      <div className="max-w-5xl mx-auto bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-lg shadow-xl">
        <h1 className="text-4xl font-extrabold">
          Welcome back,
          <span className="bg-gradient-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">
            {" "}
            Vishwas 👋
          </span>
        </h1>
        <p className="text-gray-400 mt-2">
          Here are your upcoming sessions and past mentorship history.
        </p>
      </div>

      {/* ====== QUICK STATS ====== */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 mt-10">
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-center shadow">
          <h2 className="text-3xl font-bold">{bookings.length}</h2>
          <p className="text-gray-400">Total Sessions</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-center shadow">
          <h2 className="text-3xl font-bold">{upcoming.length}</h2>
          <p className="text-gray-400">Upcoming</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-center shadow">
          <h2 className="text-3xl font-bold">{past.length}</h2>
          <p className="text-gray-400">Completed</p>
        </div>
      </div>

      {/* ====== UPCOMING SESSIONS ====== */}
      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-2xl font-bold mb-6">Upcoming Sessions</h2>

        {upcoming.length === 0 && (
          <p className="text-gray-500 text-center py-10">
            You have no upcoming sessions booked.
          </p>
        )}

        {upcoming.map((b, i) => (
          <div
            key={i}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-5 shadow hover:bg-white/10 transition"
          >
            <div className="flex justify-between items-center">
              {/* Mentor Info */}
              <div>
                <h3 className="text-xl font-bold">
                  {b.mentorId?.userId?.name || "Mentor"}
                </h3>
                <p className="text-gray-400">
                  {b.mentorId?.categories?.join(", ") || ""}
                </p>

                <p className="mt-2 text-sm text-gray-300">
                  Date: <span className="text-white">{b.date}</span>
                </p>
                <p className="text-sm text-gray-300">
                  Time: <span className="text-white">{b.time}</span>
                </p>
                <p className="text-sm text-gray-300">
                  Duration:{" "}
                  <span className="text-white">{b.sessionType} min</span>
                </p>
              </div>

              {/* Status Badge */}
              <div>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    b.status === "pending"
                      ? "bg-yellow-500/20 text-yellow-300"
                      : "bg-green-500/20 text-green-300"
                  }`}
                >
                  {b.status.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 flex gap-4">
              <button className="px-5 py-2 bg-purple-600 rounded-xl text-white hover:opacity-90">
                View Mentor
              </button>

              <button className="px-5 py-2 bg-blue-600 rounded-xl text-white hover:opacity-90">
                Join Session
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ====== PAST SESSIONS ====== */}
      <div className="max-w-5xl mx-auto mt-20">
        <h2 className="text-2xl font-bold mb-6">Past Sessions</h2>

        {past.length === 0 && (
          <p className="text-gray-500 text-center py-10">
            No past sessions available.
          </p>
        )}

        {past.map((b, i) => (
          <div
            key={i}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-5 shadow hover:bg-white/10 transition"
          >
            <h3 className="text-xl font-bold">
              {b.mentorId?.userId?.name || "Mentor"}
            </h3>
            <p className="text-gray-400">
              {b.mentorId?.categories?.join(", ") || ""}
            </p>

            <p className="mt-2 text-sm text-gray-300">
              Completed on {b.date} at {b.time}
            </p>

            <button className="mt-3 px-5 py-2 bg-white/10 border border-white/20 rounded-xl text-gray-300 hover:bg-white/20">
              Rate Session ⭐
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
