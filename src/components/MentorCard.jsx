import { Link } from "react-router-dom";

export default function MentorCard({ mentor }) {
  if (!mentor) return null;

  const avatarUrl = mentor.userId?.profileImg?.trim()
    ? mentor.userId.profileImg
    : `https://api.dicebear.com/7.x/initials/svg?seed=${mentor.userId?.name}`;

  return (
    <div className="bg-[#0f0f17] shadow-lg shadow-purple-900/30 rounded-xl p-6 w-80 border border-gray-800 hover:scale-[1.03] hover:shadow-xl transition">

      {/* AVATAR */}
      <div className="flex justify-center">
        <img
          src={avatarUrl}
          alt={mentor.userId?.name}
          className="w-24 h-24 rounded-2xl mb-4 object-cover shadow-lg"
        />
      </div>

      {/* NAME */}
      <h2 className="text-xl font-semibold text-white text-center">
        {mentor.userId?.name || "Unknown Mentor"}
      </h2>

      {/* CATEGORIES */}
      <p className="text-gray-400 text-sm text-center mt-1">
        {(mentor.categories || []).join(", ") || "No categories"}
      </p>

      {/* PRICE */}
      <p className="text-white font-bold text-center mt-2">
        ₹{mentor.pricePerSession}
      </p>

      {/* ACTION BUTTONS */}
      <div className="mt-4 flex flex-col gap-3">

        {/* VIEW PROFILE */}
        <Link to={`/mentor/${mentor._id}`}>
          <button className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-white font-semibold">
            View Profile
          </button>
        </Link>

        {/* BOOK SESSION */}
        <Link to={`/booking/${mentor._id}`}>
          <button className="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded-lg text-white font-semibold">
            Book Session
          </button>
        </Link>
      </div>

    </div>
  );
}
