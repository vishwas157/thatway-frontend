export default function TestimonialCard({ name, role, comment }) {
  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl">
      <p className="text-gray-300 italic">“{comment}”</p>

      <div className="mt-4">
        <h3 className="text-white font-semibold">{name}</h3>
        <p className="text-gray-400 text-sm">{role}</p>
      </div>
    </div>
  );
}
