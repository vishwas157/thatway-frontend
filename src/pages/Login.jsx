import { useState, useContext } from "react";
import axiosClient from "../utils/axiosClient";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      const res = await axiosClient.post("/auth/login", form);

      const token = res.data.token;
      const user = res.data.user;

      // SAVE TOKEN
      localStorage.setItem("thatway_token", token);

      // ⭐⭐ IMPORTANT — FIX ⭐⭐
      localStorage.setItem("thatway_userId", user.id || user._id);

      // UPDATE GLOBAL CONTEXT
      login({
        token: token,
        id: user.id,
        name: user.name,
        role: user.role,
      });

      // REDIRECT BASED ON ROLE
      if (user.role === "mentor") navigate("/mentor-dashboard");
      else navigate("/dashboard");

    } catch (err) {
      alert("Invalid Login");
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white flex items-center justify-center">
      <div className="p-10 bg-white/10 rounded-2xl w-96">

        <h1 className="text-3xl font-bold">Login</h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 mt-4 rounded bg-white/10 border border-white/20"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-3 mt-4 rounded bg-white/10 border border-white/20"
        />

        <button
          onClick={handleLogin}
          className="w-full p-3 mt-6 bg-blue-600 rounded-xl font-bold"
        >
          Login
        </button>
      </div>
    </div>
  );
}
