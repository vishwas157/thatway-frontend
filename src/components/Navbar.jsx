import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="w-full px-8 py-4 bg-[#0a0a0f] border-b border-white/10 flex items-center justify-between">
      <Link to="/" className="text-2xl font-bold text-white">
        ThatWay
      </Link>

      <div className="flex items-center gap-6 text-white">

        {/* SHOW IF LOGGED OUT */}
        {!user && (
          <>
            <Link to="/login" className="hover:text-purple-400">
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-purple-600 px-4 py-2 rounded-xl hover:bg-purple-700"
            >
              Sign Up
            </Link>
          </>
        )}

        {/* SHOW IF LOGGED IN */}
        {user && (
          <>
            {user.role === "mentor" ? (
              <Link to="/mentor-dashboard" className="hover:text-purple-400">
                Dashboard
              </Link>
            ) : (
              <Link to="/dashboard" className="hover:text-purple-400">
                Dashboard
              </Link>
            )}

            <button
              onClick={logout}
              className="text-red-400 hover:text-red-500"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
