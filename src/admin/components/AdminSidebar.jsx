import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  const menu = [
    { label: "Dashboard", path: "/admin" },
    { label: "Users", path: "/admin/users" },
    { label: "Mentors", path: "/admin/mentors" },
    { label: "Requests", path: "/admin/mentor-requests" },
    { label: "Bookings", path: "/admin/bookings" },
    { label: "Reports", path: "/admin/reports" },
    { label: "Analytics", path: "/admin/analytics" },
    { label: "Settings", path: "/admin/settings" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#11111a] border-r border-white/10 p-5">

      <h1 className="text-2xl font-bold mb-10 text-purple-400">Admin Panel</h1>

      <nav className="flex flex-col gap-3">
        {menu.map((item, i) => (
          <NavLink
            key={i}
            to={item.path}
            className={({ isActive }) =>
              `p-3 rounded-lg transition 
              ${isActive ? "bg-purple-600" : "hover:bg-white/10"}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
