import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import MentorCard from "../components/MentorCard";

export default function FindMentor() {
  const [mentors, setMentors] = useState([]);
  const [filteredMentors, setFilteredMentors] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("");

  const categories = [
    "Startup",
    "Career Switch",
    "UI/UX",
    "Tech",
    "Marketing",
    "Fundraising",
    "D2C Brand",
    "Finance",
  ];

  useEffect(() => {
    loadMentors();
  }, []);

  const loadMentors = async () => {
    try {
      const res = await axiosClient.get("/mentors");

      setMentors(res.data.mentors || []);
      setFilteredMentors(res.data.mentors || []);
    } catch (err) {
      console.error("Error fetching mentors:", err);
    }
  };

  // FILTERING SYSTEM
  useEffect(() => {
    const query = search.toLowerCase();

    let filtered = mentors.filter((m) => {
      const name = m.userId?.name?.toLowerCase() || "";
      const skills = (m.skills || []).join(" ").toLowerCase();
      const cats = (m.categories || []).join(" ").toLowerCase();

      return (
        name.includes(query) ||
        skills.includes(query) ||
        cats.includes(query)
      );
    });

    // CATEGORY FILTER
    if (activeCategory) {
      filtered = filtered.filter((m) =>
        m.categories?.includes(activeCategory)
      );
    }

    setFilteredMentors(filtered);
  }, [search, mentors, activeCategory]);

  return (
    <div className="w-full min-h-screen bg-[#0a0a0f] text-white px-6 py-20">

      <h1 className="text-4xl font-bold text-center">
        Find Your Perfect Mentor
      </h1>
      <p className="text-gray-400 text-center mt-3">
        Browse experts across startup, tech, design, career & more.
      </p>

      {/* SEARCH BAR */}
      <div className="max-w-3xl mx-auto mt-10">
        <input
          type="text"
          placeholder="Search mentor name, skill, category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-4 rounded-xl bg-white/10 text-gray-300 border border-white/20 outline-none"
        />
      </div>

      {/* CATEGORY FILTERS */}
      <div className="max-w-4xl mx-auto flex flex-wrap gap-3 mt-8 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              setActiveCategory(activeCategory === cat ? "" : cat)
            }
            className={`px-5 py-2 rounded-xl border text-sm transition-all ${
              activeCategory === cat
                ? "bg-purple-600 border-purple-500"
                : "bg-white/5 border-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* MENTOR LIST */}
      <div className="max-w-6xl mx-auto mt-16 grid md:grid-cols-3 gap-10">
        {filteredMentors.length > 0 ? (
          filteredMentors.map((m) => (
            <MentorCard key={m._id} mentor={m} />
          ))
        ) : (
          <p className="text-gray-400 col-span-3 text-center">
            No mentors found.
          </p>
        )}
      </div>
    </div>
  );
}
