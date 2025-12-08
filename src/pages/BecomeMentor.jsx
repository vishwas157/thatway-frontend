import { useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useNavigate } from "react-router-dom";

export default function BecomeMentor() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    bio: "",
    skills: "",
    categories: "",
    experience: "",
    pricePerSession: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // -----------------------------------------
    //  VALIDATION (FRONTEND)
    // -----------------------------------------
    if (
      !form.bio.trim() ||
      !form.skills.trim() ||
      !form.categories.trim() ||
      !form.experience ||
      !form.pricePerSession
    ) {
      alert("Please fill all fields correctly.");
      setLoading(false);
      return;
    }

    const userId = localStorage.getItem("thatway_userId");
    if (!userId) {
      alert("User not logged in!");
      navigate("/login");
      return;
    }

    // -----------------------------------------
    //  CLEAN PAYLOAD BEFORE SENDING
    // -----------------------------------------
    const payload = {
      bio: form.bio.trim(),

      skills: form.skills
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0), // 🚀 removes empty values

      categories: form.categories
        .split(",")
        .map((c) => c.trim())
        .filter((c) => c.length > 0),

      experience: Number(form.experience),
      pricePerSession: Number(form.pricePerSession),

      userId,
    };

    try {
      const res = await axiosClient.post("/mentor/apply", payload);

      alert(res.data.message || "Application submitted! Admin will review it.");

      navigate("/dashboard");
    } catch (err) {
      console.error("Mentor Apply Error:", err);

      if (err.response?.data?.message)
        alert(err.response.data.message);
      else
        alert("Error submitting mentor application.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white px-6 py-20">
      <div className="max-w-3xl mx-auto bg-white/5 p-10 rounded-3xl border border-white/10 backdrop-blur-lg">

        <h1 className="text-4xl font-bold text-center mb-8">
          Become a Mentor
        </h1>

        <p className="text-gray-400 text-center mb-10">
          Share your knowledge and help others grow in their career.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* BIO */}
          <div>
            <label className="block text-gray-300 mb-2">Your Bio</label>
            <textarea
              name="bio"
              value={form.bio}
              onChange={handleChange}
              required
              placeholder="Tell us about your background..."
              className="w-full p-4 bg-white/10 border border-white/20 rounded-xl"
            />
          </div>

          {/* SKILLS */}
          <div>
            <label className="block text-gray-300 mb-2">
              Skills (comma separated)
            </label>
            <input
              type="text"
              name="skills"
              value={form.skills}
              onChange={handleChange}
              required
              placeholder="React, Node.js, UI/UX..."
              className="w-full p-4 bg-white/10 border border-white/20 rounded-xl"
            />
          </div>

          {/* CATEGORIES */}
          <div>
            <label className="block text-gray-300 mb-2">
              Categories (comma separated)
            </label>
            <input
              type="text"
              name="categories"
              value={form.categories}
              onChange={handleChange}
              required
              placeholder="Web Development, AI, Career..."
              className="w-full p-4 bg-white/10 border border-white/20 rounded-xl"
            />
          </div>

          {/* EXPERIENCE */}
          <div>
            <label className="block text-gray-300 mb-2">
              Experience (years)
            </label>
            <input
              type="number"
              name="experience"
              value={form.experience}
              onChange={handleChange}
              required
              className="w-full p-4 bg-white/10 border border-white/20 rounded-xl"
            />
          </div>

          {/* PRICE */}
          <div>
            <label className="block text-gray-300 mb-2">
              Price per Session (₹)
            </label>
            <input
              type="number"
              name="pricePerSession"
              value={form.pricePerSession}
              onChange={handleChange}
              required
              className="w-full p-4 bg-white/10 border border-white/20 rounded-xl"
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white font-bold hover:opacity-90"
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>

        </form>
      </div>
    </div>
  );
}
