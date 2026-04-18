export default function StatCard({ label, value, accent = 'emerald' }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-lg shadow-black/20">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={`mt-2 text-3xl font-semibold text-${accent}-400`}>{value}</p>
    </div>
  )
}
