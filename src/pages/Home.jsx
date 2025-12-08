import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#050507] text-white min-h-screen overflow-x-hidden">

      {/* -------------------------------------------------------------- */}
      {/* HERO SECTION */}
      {/* -------------------------------------------------------------- */}

      <section className="relative pt-32 pb-40 text-center overflow-hidden">

        {/* ⭐ VISIBLE GRADIENT BACKGROUND (FIXED Z-INDEX) */}
        <div className="absolute inset-0 bg-gradient-to-b
                        from-purple-700/40 via-purple-900/30 to-transparent
                        blur-3xl z-0" />

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-5xl md:text-7xl font-extrabold leading-tight tracking-tight"
        >
          Learn from those who’ve <br />
          <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            walked that way
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative z-10 mt-6 text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto"
        >
          Your shortcut to experts, idols and real opportunities.  
          Book 1-on-1 sessions with people who inspire you.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="relative z-10 mt-10 flex justify-center gap-6"
        >
          <button
            onClick={() => navigate("/find-mentor")}
            className="px-10 py-4 rounded-2xl font-semibold text-lg
                       bg-gradient-to-r from-purple-600 to-blue-600
                       shadow-[0_0_25px_rgba(147,51,234,0.5)]
                       hover:opacity-90 transition"
          >
            Find a Mentor
          </button>

          <button
            onClick={() => navigate("/become-mentor")}
            className="px-10 py-4 rounded-2xl font-semibold text-lg
                       bg-white/10 border border-white/20
                       hover:bg-white/20 transition"
          >
            Become a Mentor
          </button>
        </motion.div>

        {/* Floating Cards */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-32 left-[18%] w-40 h-24 bg-white/10 
                          rounded-2xl blur-sm shadow-xl animate-[float_4s_ease-in-out_infinite]" />
          <div className="absolute top-60 right-[22%] w-32 h-20 bg-white/10 
                          rounded-xl blur-sm shadow-xl animate-[float_5s_ease-in-out_infinite]" />
        </div>
      </section>




      {/* -------------------------------------------------------------- */}
      {/* TRENDING CATEGORIES */}
      {/* -------------------------------------------------------------- */}

      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-extrabold text-center mb-12">
          Trending Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            "Startup Mentor", "Career Switch", "UI/UX Design", "Tech Guidance",
            "Marketing", "Finance", "D2C Mentor", "Fundraising"
          ].map((cat, i) => (
            <motion.div
              whileHover={{ scale: 1.06 }}
              key={i}
              className="p-6 bg-white/5 border border-white/10 rounded-2xl 
                         shadow hover:bg-white/10 transition cursor-pointer"
            >
              {cat}
            </motion.div>
          ))}
        </div>
      </section>




      {/* -------------------------------------------------------------- */}
      {/* AI MATCH */}
      {/* -------------------------------------------------------------- */}

      <section className="px-6 py-20 border-t border-white/10 bg-white/5 backdrop-blur-xl">
        <h2 className="text-4xl font-extrabold text-center">AI Mentor Match</h2>

        <p className="text-center text-gray-300 mt-3">
          Not sure who is right for you? Let AI guide you.
        </p>

        <div className="max-w-2xl mx-auto mt-10 flex gap-4">
          <input
            type="text"
            placeholder="Tell us your goal (ex: start a D2C brand)"
            className="flex-1 p-4 rounded-xl bg-[#0a0a0f] border border-white/10 
                       text-gray-300 outline-none"
          />
          <button
            className="px-6 py-3 rounded-xl text-lg
                       bg-gradient-to-r from-purple-600 to-blue-600 
                       hover:opacity-90"
          >
            Match
          </button>
        </div>
      </section>




      {/* -------------------------------------------------------------- */}
      {/* HOW IT WORKS */}
      {/* -------------------------------------------------------------- */}

      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-extrabold text-center mb-14">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-10 text-center">
          {[
            { step: "1", title: "Choose a mentor" },
            { step: "2", title: "Book a session" },
            { step: "3", title: "Connect instantly" }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-10 bg-white/5 rounded-3xl border border-white/10 shadow"
            >
              <div className="text-6xl font-extrabold 
                              bg-gradient-to-r from-purple-400 to-blue-400 
                              bg-clip-text text-transparent">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold mt-4">{item.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>




      {/* -------------------------------------------------------------- */}
      {/* TRUSTED BY */}
      {/* -------------------------------------------------------------- */}

      <section className="max-w-6xl mx-auto px-6 py-24 border-t border-white/10">
        <h2 className="text-4xl font-extrabold text-center mb-12">
          Trusted By Thousands
        </h2>

        <div className="grid md:grid-cols-4 gap-6 text-center">
          {[
            "✔ Verified Mentors",
            "🔐 Secure Payments",
            "🤖 AI Matching",
            "🕓 24/7 Availability"
          ].map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-white/5 border border-white/10 rounded-2xl shadow"
            >
              {t}
            </motion.div>
          ))}
        </div>
      </section>




      {/* -------------------------------------------------------------- */}
      {/* FOOTER */}
      {/* -------------------------------------------------------------- */}

      <footer className="py-12 text-center text-gray-400 border-t border-white/10">
        <div className="flex justify-center gap-6 mb-4 text-sm">
          <a href="#" className="hover:text-white">About</a>
          <a href="#" className="hover:text-white">FAQ</a>
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Contact</a>
        </div>
        <p className="text-xs opacity-70">
          © {new Date().getFullYear()} ThatWay — All rights reserved.
        </p>
      </footer>

    </div>
  );
}
