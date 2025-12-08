export default function AdminNavbar() {
  return (
    <header className="p-5 border-b border-white/10 flex justify-between items-center">
      <h2 className="text-xl font-bold">Welcome, Admin</h2>

      <button
        onClick={() => {
          localStorage.removeItem("admin_token");
          window.location.href = "/admin/login";
        }}
        className="px-4 py-2 bg-red-600 rounded-xl hover:bg-red-700"
      >
        Logout
      </button>
    </header>
  );
}
