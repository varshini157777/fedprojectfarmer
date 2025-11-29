export const Card = ({ title, subtitle, icon, children, actions }) => {
  return (
    <section className="bg-white rounded-2xl shadow-card p-5 sm:p-6 border border-emerald-50 flex flex-col gap-3">
      {(title || subtitle || icon) && (
        <header className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {icon && (
              <div className="h-9 w-9 rounded-2xl bg-brand-light flex items-center justify-center text-lg">{icon}</div>
            )}
            <div>
              {title && <h3 className="text-base sm:text-lg font-semibold text-slate-900">{title}</h3>}
              {subtitle && <p className="text-xs sm:text-sm text-slate-500">{subtitle}</p>}
            </div>
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </header>
      )}
      {children && <div className="text-sm text-slate-700">{children}</div>}
    </section>
  )
}
