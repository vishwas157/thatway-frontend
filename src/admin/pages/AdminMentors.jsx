import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";

export default function AdminMentors() {
  const [mentors, setMentors] = useState([]);

  // ------------------- LOAD ALL MENTORS -------------------
  const loadMentors = async () => {
    try {
      const token = localStorage.getItem("thatway_admin_token");

      const res = await axiosClient.get("/api/admin/mentors", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMentors(res.data);
    } catch (err) {
      console.error("Failed to fetch mentors:", err);
    }
  };

  // ------------------- DELETE MENTOR -------------------
  const deleteMentor = async (id) => {
    if (!confirm("Are you sure you want to delete this mentor?")) return;

    try {
      const token = localStorage.getItem("thatway_admin_token");

      await axiosClient.delete(`/api/admin/mentor/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Mentor deleted successfully!");
      loadMentors();
    } catch (err) {
      console.error("Delete mentor error:", err);
      alert("Failed to delete mentor");
    }
  };

  useEffect(() => {
    loadMentors();
  }, []);

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold mb-8">All Mentors</h1>

      <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-xl p-6 overflow-x-auto">
        <table className="min-w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/20 text-gray-300 text-sm">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Experience</th>
              <th className="p-3">Skills</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {mentors.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-400">
                  No mentors found.
                </td>
              </tr>
            ) : (
              mentors.map((m) => (
                <tr
                  key={m._id}
                  className="border-b border-white/10 hover:bg-white/5 transition"
                >
                  <td className="p-3">{m.userId?.name}</td>
                  <td className="p-3">{m.userId?.email}</td>
                  <td className="p-3">{m.experience} yrs</td>

                  <td className="p-3 text-gray-300">
                    {m.skills?.join(", ")}
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-xl text-sm ${
                        m.status === "approved"
                          ? "bg-green-600/30 text-green-400"
                          : m.status === "pending"
                          ? "bg-yellow-600/30 text-yellow-300"
                          : "bg-red-600/30 text-red-400"
                      }`}
                    >
                      {m.status}
                    </span>
                  </td>

                  <td className="p-3 flex gap-3">
                    <button
                      onClick={() => deleteMentor(m._id)}
                      className="text-red-400 hover:text-red-600 font-semibold"
                    >
                      Delete
                    </button>

                    {/* OPTIONAL: View button */}
                    <button
                      className="text-blue-400 hover:text-blue-600 font-semibold"
                      onClick={() => alert(JSON.stringify(m, null, 2))}
                    >
                      View
                    </button>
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
