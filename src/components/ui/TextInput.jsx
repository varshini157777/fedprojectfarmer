export const TextInput = ({ label, helper, ...props }) => {
  return (
    <label className="flex flex-col gap-1 text-xs text-slate-700">
      <span className="font-medium">{label}</span>
      <input
        className="mt-0.5 w-full rounded-xl border border-emerald-100 bg-white px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand-light/70 transition-all"
        {...props}
      />
      {helper && <span className="text-[11px] text-slate-400">{helper}</span>}
    </label>
  )
}
