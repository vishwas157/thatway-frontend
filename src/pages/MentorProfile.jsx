import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient";
import { motion } from "framer-motion";

export default function MentorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [mentor, setMentor] = useState(null);
  const [availability, setAvailability] = useState({});
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    loadMentor();
  }, []);

  const loadMentor = async () => {
    try {
      // ✅ FIXED ROUTE — backend uses /profile/:id
      const res = await axiosClient.get(`/profile/${id}`);

      setMentor(res.data.mentor);
      setAvailability(res.data.availability || {});
      setReviews(res.data.reviews || []);
    } catch (err) {
      console.error("Error loading mentor profile:", err);
    }
  };

  if (!mentor)
    return <p className="text-white text-center mt-20">Loading profile...</p>;

  const avatarUrl = mentor.userId?.profileImg?.trim()
    ? mentor.userId.profileImg
    : `https://api.dicebear.com/7.x/initials/svg?seed=${mentor.userId?.name}`;

  return (
    <div className="min-h-screen bg-[#050507] text-white pb-32">

      {/* TOP GRADIENT HERO */}
      <div className="w-full h-[320px] bg-gradient-to-br from-purple-800/70 via-purple-600/40 to-blue-500/40 shadow-inner"></div>

      <div className="max-w-5xl mx-auto px-6 -mt-40">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="backdrop-blur-2xl bg-white/10 border border-white/10 rounded-3xl p-12 shadow-2xl"
        >

          {/* TOP PROFILE SECTION */}
          <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">

            {/* AVATAR */}
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              src={avatarUrl}
              alt="mentor"
              className="w-40 h-40 rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.4)] bg-white object-cover"
            />

            {/* TEXT SECTION */}
            <div className="flex-1">
              <h1 className="text-4xl font-extrabold tracking-tight drop-shadow-lg">
                {mentor.userId?.name}
              </h1>

              <p className="mt-2 text-gray-300 text-lg tracking-wide">
                {mentor.categories?.join(" • ")}
              </p>

              <div className="mt-4 flex items-center gap-4">
                <span className="bg-yellow-500/20 text-yellow-300 px-4 py-1 rounded-full text-sm font-medium shadow">
                  ★ {mentor.rating}
                </span>

                {mentor.verified && (
                  <span className="bg-blue-500/20 text-blue-300 px-4 py-1 rounded-full text-sm font-medium shadow">
                    ✔ Verified Mentor
                  </span>
                )}
              </div>

              {/* CTA BUTTON */}
              <button
                onClick={() => navigate(`/booking/${mentor._id}`)}
                className="mt-6 px-8 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 
                text-white font-bold text-lg shadow-xl hover:opacity-90 active:scale-95 transition-all"
              >
                Book a Session
              </button>
            </div>
          </div>

          {/* ABOUT SECTION */}
          <section className="mt-14">
            <h2 className="text-2xl font-bold mb-3">About</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              {mentor.bio}
            </p>
          </section>

          {/* SKILLS */}
          <section className="mt-14">
            <h2 className="text-2xl font-bold mb-3">Skills</h2>

            <div className="flex flex-wrap gap-3">
              {(mentor.skills || []).map((s, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-white/10 border border-white/20 
                  rounded-2xl text-gray-200 text-sm shadow hover:bg-white/20 transition"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>

          {/* PRICING */}
          <section className="mt-14">
            <h2 className="text-2xl font-bold mb-3">Pricing</h2>

            <div className="mt-6 grid md:grid-cols-2 gap-6">

              {/* 30 MIN CARD */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="bg-white/10 p-6 rounded-2xl border border-white/20 shadow-xl transition-all"
              >
                <h3 className="text-xl font-semibold">30-minute session</h3>
                <p className="text-3xl text-purple-300 font-bold mt-2">
                  ₹{Math.floor(mentor.pricePerSession * 0.6)}
                </p>

                <button
                  onClick={() => navigate(`/booking/${mentor._id}`)}
                  className="mt-5 w-full py-3 bg-purple-600 rounded-xl hover:opacity-90 transition shadow-lg"
                >
                  Book 30 min
                </button>
              </motion.div>

              {/* 60 MIN CARD */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="bg-white/10 p-6 rounded-2xl border border-white/20 shadow-xl transition-all"
              >
                <h3 className="text-xl font-semibold">60-minute session</h3>
                <p className="text-3xl text-blue-300 font-bold mt-2">
                  ₹{mentor.pricePerSession}
                </p>

                <button
                  onClick={() => navigate(`/booking/${mentor._id}`)}
                  className="mt-5 w-full py-3 bg-blue-600 rounded-xl hover:opacity-90 transition shadow-lg"
                >
                  Book 1 hour
                </button>
              </motion.div>

            </div>
          </section>

          {/* AVAILABILITY */}
          <section className="mt-14">
            <h2 className="text-2xl font-bold mb-3">Weekly Availability</h2>

            <div className="grid md:grid-cols-3 gap-4">
              {Object.entries(availability).map(([day, slots], i) => (
                <div key={i} className="p-4 bg-white/10 rounded-2xl border border-white/20 shadow">
                  <h3 className="font-semibold mb-2 capitalize">{day}</h3>

                  {slots.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {slots.map((slot, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white/10 rounded-xl text-sm">
                          {slot}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">Not Available</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* REVIEWS */}
          <section className="mt-14 pb-10">
            <h2 className="text-2xl font-bold mb-3">Reviews</h2>

            {reviews.length > 0 ? (
              reviews.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 bg-white/10 rounded-2xl border border-white/20 mt-4 shadow-lg"
                >
                  <h3 className="font-semibold">{r.user}</h3>
                  <p className="text-yellow-300">★ {r.rating}</p>
                  <p className="text-gray-300 mt-2">{r.comment}</p>
                </motion.div>
              ))
            ) : (
              <p className="text-gray-500">No reviews yet.</p>
            )}
          </section>

        </motion.div>
      </div>

      {/* MOBILE STICKY CTA */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 bg-gradient-to-r from-purple-600 to-blue-600 
        text-center py-4 text-xl font-bold shadow-2xl"
        onClick={() => navigate(`/booking/${mentor._id}`)}
      >
        Book a Session
      </div>

    </div>
  );
}
