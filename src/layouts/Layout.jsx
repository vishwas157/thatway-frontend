import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#050507] text-white relative overflow-hidden">

      {/* GLOBAL GRADIENT FOR ALL PAGES */}
      <div className="absolute inset-0 bg-gradient-to-b
                      from-purple-900/40 via-purple-800/10 to-transparent
                      blur-3xl pointer-events-none -z-10">
      </div>

      <Navbar />

      <main className="flex-grow relative z-10">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
