import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function AdminLayout() {
  const navigate = useNavigate();

  // Prevent admin pages from loading without token
  useEffect(() => {
    const token = localStorage.getItem("thatway_admin_token");
    if (!token) navigate("/admin/login");
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* ---------------- SIDEBAR ---------------- */}
      <aside className="w-60 bg-[#0a0a0f] text-white flex flex-col py-8 px-4">
        <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>

        <nav className="flex flex-col gap-4">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-purple-600" : "hover:bg-white/10"}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/users"
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-purple-600" : "hover:bg-white/10"}`
            }
          >
            Users
          </NavLink>

          <NavLink
            to="/admin/mentors"
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-purple-600" : "hover:bg-white/10"}`
            }
          >
            Mentors
          </NavLink>

          <NavLink
            to="/admin/mentor-requests"
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-purple-600" : "hover:bg-white/10"}`
            }
          >
            Mentor Requests
          </NavLink>

          <NavLink
            to="/admin/bookings"
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-purple-600" : "hover:bg-white/10"}`
            }
          >
            Bookings
          </NavLink>

          <NavLink
            to="/admin/analytics"
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-purple-600" : "hover:bg-white/10"}`
            }
          >
            Analytics
          </NavLink>

          <NavLink
            to="/admin/reports"
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-purple-600" : "hover:bg-white/10"}`
            }
          >
            Reports
          </NavLink>

          <NavLink
            to="/admin/settings"
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-purple-600" : "hover:bg-white/10"}`
            }
          >
            Settings
          </NavLink>
        </nav>

        {/* Logout Button */}
        <button
          onClick={() => {
            localStorage.removeItem("thatway_admin_token");
            navigate("/admin/login");
          }}
          className="mt-auto bg-red-600 py-2 rounded text-center hover:bg-red-700"
        >
          Logout
        </button>
      </aside>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <main className="flex-grow p-10">
        <Outlet />
      </main>

    </div>
  );
}
