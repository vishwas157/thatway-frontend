import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);

  const loadRequests = async () => {
    try {
      const token = localStorage.getItem("thatway_admin_token");

      const res = await axiosClient.get("/api/admin/mentor-requests", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setRequests(res.data);
    } catch (err) {
      console.error("Failed to load mentor requests:", err);
    }
  };

  const approve = async (id) => {
    try {
      const token = localStorage.getItem("thatway_admin_token");

      await axiosClient.put(
        `/api/admin/mentor/approve/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      loadRequests(); // refresh list
    } catch (err) {
      console.error(err);
    }
  };

  const reject = async (id) => {
    try {
      const token = localStorage.getItem("thatway_admin_token");

      await axiosClient.put(
        `/api/admin/mentor/reject/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      loadRequests(); // refresh list
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold mb-8">Pending Mentor Requests</h1>

      <div className="bg-white/10 p-6 rounded-xl border border-white/20 backdrop-blur-xl">

        {requests.length === 0 ? (
          <p className="text-gray-400 text-center py-10">
            No pending mentor requests.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {requests.map((req) => (
              <div
                key={req._id}
                className="bg-white/5 p-5 rounded-xl border border-white/10 shadow-md"
              >
                {/* Mentor Basic Info */}
                <h2 className="text-xl font-semibold">
                  {req.userId?.name || "Unknown User"}
                </h2>
                <p className="text-gray-300 text-sm">
                  {req.userId?.email}
                </p>

                {/* Details */}
                <div className="mt-3 text-gray-300 text-sm">
                  <p><strong>Bio:</strong> {req.bio}</p>
                  <p><strong>Skills:</strong> {req.skills?.join(", ")}</p>
                  <p><strong>Categories:</strong> {req.categories?.join(", ")}</p>
                  <p><strong>Experience:</strong> {req.experience} years</p>
                  <p><strong>Price:</strong> ₹{req.pricePerSession}</p>
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 mt-5">
                  <button
                    onClick={() => approve(req._id)}
                    className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-xl font-semibold transition"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => reject(req._id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 py-2 rounded-xl font-semibold transition"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}
