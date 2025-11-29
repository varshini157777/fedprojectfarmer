export const Footer = () => {
  return (
    <footer className="mt-10 border-t border-emerald-100 bg-white/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <p>
          © {new Date().getFullYear()} ValueGrow. Supporting farmers to create value-added products.
        </p>
        <p className="flex gap-4">
          <span>Privacy</span>
          <span>Terms</span>
        </p>
      </div>
    </footer>
  )}
