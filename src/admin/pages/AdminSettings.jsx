import { useState, useEffect } from "react";
import axiosClient from "../../utils/axiosClient";

export default function AdminSettings() {
  const [admin, setAdmin] = useState(null);
  const [name, setName] = useState("");
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const [message, setMessage] = useState("");

  const token = localStorage.getItem("thatway_admin_token");

  // Load admin profile
  const loadAdmin = async () => {
    try {
      const res = await axiosClient.get("/api/admin/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setAdmin(res.data);
      setName(res.data.name);
    } catch (err) {
      console.error(err);
    }
  };

  // Update profile name
  const updateProfile = async () => {
    try {
      const res = await axiosClient.put(
        "/api/admin/update-profile",
        { name },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("Profile updated successfully!");
      loadAdmin();
    } catch (err) {
      setMessage("Failed to update profile");
    }
  };

  // Update password
  const updatePassword = async () => {
    try {
      const res = await axiosClient.put(
        "/api/admin/update-password",
        passwordData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("Password updated successfully!");
      setPasswordData({ oldPassword: "", newPassword: "" });
    } catch (err) {
      setMessage("Incorrect old password");
    }
  };

  useEffect(() => {
    loadAdmin();
  }, []);

  if (!admin) return <p className="text-gray-400">Loading...</p>;

  return (
    <div className="text-white max-w-3xl">
      <h1 className="text-3xl font-bold mb-8">Admin Settings</h1>

      {message && (
        <p className="mb-6 py-2 px-4 bg-green-600/20 border border-green-500 rounded-xl text-green-300">
          {message}
        </p>
      )}

      {/* ------------------- UPDATE PROFILE ------------------- */}
      <div className="bg-white/10 p-6 rounded-xl border border-white/20 mb-10">
        <h2 className="text-xl font-semibold mb-4">Update Profile</h2>

        <label className="text-gray-300 text-sm">Admin Name</label>
        <input
          type="text"
          className="w-full mt-2 p-3 rounded-xl bg-white/5 border border-white/20 text-white"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={updateProfile}
          className="mt-4 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl"
        >
          Save Changes
        </button>
      </div>

      {/* ------------------- UPDATE PASSWORD ------------------- */}
      <div className="bg-white/10 p-6 rounded-xl border border-white/20">
        <h2 className="text-xl font-semibold mb-4">Change Password</h2>

        <label className="text-gray-300 text-sm">Old Password</label>
        <input
          type="password"
          className="w-full mt-2 p-3 rounded-xl bg-white/5 border border-white/20 text-white"
          value={passwordData.oldPassword}
          onChange={(e) =>
            setPasswordData({ ...passwordData, oldPassword: e.target.value })
          }
        />

        <label className="text-gray-300 text-sm mt-4 block">New Password</label>
        <input
          type="password"
          className="w-full mt-2 p-3 rounded-xl bg-white/5 border border-white/20 text-white"
          value={passwordData.newPassword}
          onChange={(e) =>
            setPasswordData({ ...passwordData, newPassword: e.target.value })
          }
        />

        <button
          onClick={updatePassword}
          className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl"
        >
          Update Password
        </button>
      </div>
    </div>
  );
}
