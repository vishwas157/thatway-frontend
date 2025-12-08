export default function Footer() {
  return (
    <footer className="w-full py-10 text-center text-gray-400 border-t border-white/10 bg-[#050507]">
      <p className="text-gray-500">
        © {new Date().getFullYear()} ThatWay — All rights reserved.
      </p>

      <div className="flex justify-center gap-4 mt-3 text-sm opacity-80">
        <a href="/privacy" className="hover:text-white">Privacy</a>
        <a href="/terms" className="hover:text-white">Terms</a>
        <a href="/contact" className="hover:text-white">Contact</a>
      </div>
    </footer>
  );
}
