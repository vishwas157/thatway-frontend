import { useEffect, useState } from "react";
import axios from "../../utils/axiosClient";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);

  const loadBookings = async () => {
    try {
      const token = localStorage.getItem("thatway_admin_token");

      const res = await axios.get("/api/admin/bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBookings(res.data);
    } catch (err) {
      console.error("Booking fetch error:", err);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div className="text-white">

      <h1 className="text-3xl font-bold mb-8">All Bookings</h1>

      {/* TABLE CONTAINER */}
      <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-xl p-6 overflow-x-auto">

        <table className="min-w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/20 text-gray-300 text-sm">
              <th className="p-3">User</th>
              <th className="p-3">Mentor</th>
              <th className="p-3">Date</th>
              <th className="p-3">Time</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3">Created At</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center p-6 text-gray-400">
                  No bookings found
                </td>
              </tr>
            ) : (
              bookings.map((b) => (
                <tr
                  key={b._id}
                  className="border-b border-white/10 hover:bg-white/5 transition"
                >
                  <td className="p-3">{b.userId?.name}</td>
                  <td className="p-3">{b.mentorId?.name}</td>

                  <td className="p-3">
                    {new Date(b.date).toLocaleDateString()}
                  </td>

                  <td className="p-3">{b.time}</td>

                  <td className="p-3 font-semibold">₹{b.amount}</td>

                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-xl text-sm ${
                        b.status === "confirmed"
                          ? "bg-green-600/30 text-green-400"
                          : b.status === "pending"
                          ? "bg-yellow-600/30 text-yellow-300"
                          : "bg-red-600/30 text-red-400"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>

                  <td className="p-3 text-gray-400">
                    {new Date(b.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}
