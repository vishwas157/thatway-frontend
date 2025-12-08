import { useState } from "react";
import axios from "axios";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    setError("");

    if (!form.email || !form.password) {
      setError("Both fields are required");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", form);

      // FIXED TOKEN KEY
      localStorage.setItem("thatway_admin_token", res.data.token);

      // Redirect
      window.location.href = "/admin";

    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-white">
      <div className="bg-white/10 p-10 rounded-2xl w-96 border border-white/20">

        <h1 className="text-3xl font-bold mb-4 text-center">Admin Login</h1>

        {error && (
          <p className="text-red-400 text-sm mb-2 text-center">{error}</p>
        )}

        <input
          type="email"
          name="email"
          placeholder="Admin Email"
          className="w-full p-3 rounded-xl bg-white/10 border border-white/20 mt-4"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full p-3 rounded-xl bg-white/10 border border-white/20 mt-4"
          onChange={handleChange}
        />

        <button
          onClick={handleLogin}
          className="w-full p-3 mt-6 bg-purple-600 rounded-xl font-bold hover:bg-purple-700 transition"
        >
          Login
        </button>

      </div>
    </div>
  );
}
