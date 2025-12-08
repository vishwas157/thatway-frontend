import { useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {
    try {
      if (!form.name || !form.email || !form.password) {
        alert("Please fill all fields");
        return;
      }

      // FIXED: removed /api
      const res = await axiosClient.post("/auth/register", form);

      alert("Signup successful!");
      navigate("/login");

    } catch (err) {
      console.error("Signup Error:", err);

      if (err.response) {
        alert(err.response.data.message || "Signup failed");
      } else {
        alert("Server error — backend not responding");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white flex items-center justify-center">
      <div className="p-10 bg-white/10 rounded-2xl w-96">

        <h1 className="text-3xl font-bold">Create Account</h1>

        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          className="w-full p-3 mt-4 rounded bg-white/10 border border-white/20"
        />

        <input
          name="email"
          type="email"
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

        <select
          name="role"
          onChange={handleChange}
          className="w-full p-3 mt-4 rounded bg-white/10 border border-white/20"
        >
          <option value="user">User</option>
          <option value="mentor">Mentor</option>
        </select>

        <button
          onClick={handleSignup}
          className="w-full p-3 mt-6 bg-purple-600 rounded-xl font-bold hover:bg-purple-700 transition"
        >
          Signup
        </button>

      </div>
    </div>
  );
}
