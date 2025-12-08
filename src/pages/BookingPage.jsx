import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient";

export default function BookingPage() {
  const { mentorId } = useParams();
  const navigate = useNavigate();

  const [mentor, setMentor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [sessionType, setSessionType] = useState("30");

  const userId = localStorage.getItem("thatway_userId");

  const sessionMultiplier = {
    "30": 0.6,
    "60": 1.0,
  };

  useEffect(() => {
    loadMentor();
  }, []);

  const loadMentor = async () => {
    try {
      // ✅ FIXED URL — USE CORRECT BACKEND ROUTE
      const res = await axiosClient.get(`/profile/${mentorId}`);
      setMentor(res.data.mentor);
    } catch (err) {
      console.error("Error loading mentor:", err);
    }
  };

  const handleBooking = async () => {
    try {
      const price = Math.floor(
        mentor.pricePerSession * sessionMultiplier[sessionType]
      );

      const payload = {
        mentorId,
        userId,
        sessionType,
        date: selectedDate,
        time: selectedSlot,
        price,
      };

      // ✅ CORRECT ROUTE
      await axiosClient.post("/bookings/create", payload);

      alert("Booking created successfully!");
      navigate("/dashboard");

    } catch (err) {
      console.error("Booking failed:", err);
      alert("Error creating booking!");
    }
  };

  if (!mentor)
    return <p className="text-white text-center mt-20">Loading...</p>;

  return (
    <div className="min-h-screen bg-[#050507] text-white px-6 py-10 flex justify-center">
      <div className="w-full max-w-4xl">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 shadow-2xl hover:bg-white/10">

          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            Book a Session
          </h1>

          <div className="flex items-center gap-6 mt-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500" />

            <div>
              <h2 className="text-2xl font-bold">{mentor.userId?.name}</h2>
              <p className="text-gray-400">
                {mentor.categories?.join(", ")}
              </p>
            </div>
          </div>

          {/* SESSION TYPE */}
          <div className="mt-10">
            <h3 className="text-xl font-semibold">Choose Session Type</h3>

            <div className="flex gap-4 mt-4">
              {["30", "60"].map((t) => (
                <button
                  key={t}
                  onClick={() => setSessionType(t)}
                  className={`px-5 py-3 rounded-xl border transition-all ${
                    sessionType === t
                      ? "bg-purple-600 border-purple-500"
                      : "bg-white/5 border-white/10"
                  }`}
                >
                  {t} Minutes
                </button>
              ))}
            </div>
          </div>

          {/* DATE INPUT */}
          <div className="mt-10">
            <h3 className="text-xl font-semibold">Choose Date</h3>

            <input
              type="date"
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-white/10 border border-white/20 p-3 mt-3 rounded-xl"
            />
          </div>

          {/* TIME SLOTS */}
          <div className="mt-10">
            <h3 className="text-xl font-semibold">Available Slots</h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              {["10:00 AM", "11:30 AM", "2:00 PM", "4:00 PM", "6:00 PM"].map(
                (slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-3 rounded-xl border transition-all ${
                      selectedSlot === slot
                        ? "bg-purple-600 border-purple-500"
                        : "bg-white/5 border-white/10"
                    }`}
                  >
                    {slot}
                  </button>
                )
              )}
            </div>
          </div>

          {/* SUMMARY */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold">Summary</h3>

            <div className="mt-3 text-gray-300 space-y-2">
              <p>Mentor: {mentor.userId?.name}</p>
              <p>Session: {sessionType} minutes</p>
              <p>Date: {selectedDate || "Not selected"}</p>
              <p>Time: {selectedSlot || "Not selected"}</p>

              <p className="text-xl font-semibold mt-3">
                Total Price:{" "}
                <span className="text-purple-400">
                  ₹{Math.floor(mentor.pricePerSession * sessionMultiplier[sessionType])}
                </span>
              </p>
            </div>
          </div>

          {/* CONFIRM BUTTON */}
          <button
            onClick={handleBooking}
            disabled={!selectedSlot || !selectedDate}
            className={`w-full p-5 mt-10 rounded-2xl text-xl font-bold 
              bg-gradient-to-r from-purple-600 to-blue-600 
              hover:opacity-90 transition-all shadow-xl shadow-purple-700/40
              ${
                !selectedSlot || !selectedDate
                  ? "opacity-40 cursor-not-allowed"
                  : ""
              }
            `}
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
}
