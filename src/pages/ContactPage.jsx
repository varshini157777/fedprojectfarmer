export const ContactPage = () => {
  return (
    <div className="max-w-xl space-y-5">
      <h1 className="text-2xl sm:text-3xl font-bold text-brand-dark">Contact & Support</h1>
      <p className="text-sm sm:text-base text-slate-600">
        Have a question about onboarding farmers, connecting processors, or tracking products? Share
        a few details and a program coordinator will reach out.
      </p>
      <form className="space-y-4 bg-white rounded-2xl shadow-card border border-emerald-50 px-5 py-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1 text-xs text-slate-700">
            <span className="font-medium">Name</span>
            <input
              className="mt-0.5 rounded-xl border border-emerald-100 px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand-light/70"
              placeholder="Your name"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-slate-700">
            <span className="font-medium">Email</span>
            <input
              className="mt-0.5 rounded-xl border border-emerald-100 px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand-light/70"
              placeholder="you@example.com"
            />
          </label>
        </div>
        <label className="flex flex-col gap-1 text-xs text-slate-700">
          <span className="font-medium">Message</span>
          <textarea
            rows={4}
            className="mt-0.5 rounded-xl border border-emerald-100 px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand-light/70 resize-none"
            placeholder="Tell us a bit about your work with farmers or processors."
          />
        </label>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full bg-brand text-white text-sm font-semibold px-4 py-2 shadow-sm hover:bg-brand-dark transition-colors"
        >
          Send message
        </button>
      </form>
    </div>
  )
}
