import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";

export default function AdminReports() {
  const [reports, setReports] = useState([]);

  const loadReports = async () => {
    try {
      const token = localStorage.getItem("thatway_admin_token");

      const res = await axiosClient.get("/api/admin/reports", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setReports(res.data);
    } catch (err) {
      console.error("Failed to fetch reports:", err);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold mb-8">Reports & Activity Logs</h1>

      {/* Report Table Wrapper */}
      <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-xl p-6">

        <h2 className="text-xl font-semibold mb-4 text-gray-200">
          Monthly Booking Activity
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/20 text-gray-300 text-sm">
                <th className="p-3">Day of Month</th>
                <th className="p-3">Bookings</th>
              </tr>
            </thead>

            <tbody>
              {reports.length === 0 ? (
                <tr>
                  <td colSpan="2" className="p-6 text-center text-gray-400">
                    No report data available.
                  </td>
                </tr>
              ) : (
                reports.map((item, i) => (
                  <tr
                    key={i}
                    className="border-b border-white/10 hover:bg-white/5 transition"
                  >
                    <td className="p-3">{item._id}</td>
                    <td className="p-3 font-semibold text-purple-300">
                      {item.count}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
