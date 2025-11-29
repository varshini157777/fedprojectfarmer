export const AboutPage = () => {
  return (
    <div className="max-w-3xl space-y-5">
      <h1 className="text-2xl sm:text-3xl font-bold text-brand-dark">About the Initiative</h1>
      <p className="text-sm sm:text-base text-slate-600">
        ValueGrow is a simple digital front-door for value-added agriculture. We bring farmers, local
        processors, and program administrators onto one shared platform so that every bag of grain,
        crate of fruit, or litre of milk can become a higher-value product.
      </p>
      <p className="text-sm sm:text-base text-slate-600">
        The goal is not to replace the work farmers already do, but to support them with better
        visibility, organized processing, and clear feedback loops. From sun-dried tomatoes to
        fortified flours and fruit pulps, value-added products help communities keep more value
        locally.
      </p>
      <div className="grid sm:grid-cols-3 gap-4 mt-4">
        <div className="rounded-2xl bg-white border border-emerald-100 px-4 py-3">
          <p className="text-xs text-slate-500">For Farmers</p>
          <p className="text-sm text-slate-700 mt-1">
            Record harvests, request processing, and track outcomes in one place.
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-emerald-100 px-4 py-3">
          <p className="text-xs text-slate-500">For Processors</p>
          <p className="text-sm text-slate-700 mt-1">
            See incoming batches, update status, and capture quality notes.
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-emerald-100 px-4 py-3">
          <p className="text-xs text-slate-500">For Admins</p>
          <p className="text-sm text-slate-700 mt-1">
            Monitor scale, performance, and program impact at a glance.
          </p>
        </div>
      </div>
    </div>
  )
}
