export default function AdminHeader() {
  const logout = () => {
    localStorage.removeItem("admin_token");
    window.location.href = "/admin/login";
  };

  return (
    <div className="flex justify-between items-center bg-white/5 border border-white/10 p-4 rounded-xl">
      <h2 className="text-xl font-semibold">Admin Dashboard</h2>

      <button
        onClick={logout}
        className="px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
}
