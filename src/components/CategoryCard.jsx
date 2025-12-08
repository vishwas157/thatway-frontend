export default function CategoryCard({ title }) {
  return (
    <div className="
      bg-white/5 backdrop-blur-xl border border-white/10 
      rounded-xl p-5 text-center transition 
      hover:border-indigo-500/50 hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]
      cursor-pointer
    ">
      <p className="text-gray-200 font-medium">{title}</p>
    </div>
  );
}
