export const Sidebar = ({ title, items }) => {
  return (
    <aside className="hidden lg:flex lg:flex-col w-60 shrink-0 gap-4 pr-6 border-r border-emerald-100">
      <div>
        <h2 className="text-sm font-semibold text-slate-900 mb-1">{title}</h2>
        <p className="text-xs text-slate-500">Quick overview</p>
      </div>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-2 bg-brand-light/60 rounded-xl px-3 py-2"
          >
            <div className="flex flex-col">
              <span className="text-xs text-slate-600">{item.label}</span>
              <span className="text-sm font-semibold text-brand-dark">{item.value}</span>
            </div>
            {item.icon && <span className="text-lg">{item.icon}</span>}
          </div>
        ))}
      </div>
    </aside>
  )
}
