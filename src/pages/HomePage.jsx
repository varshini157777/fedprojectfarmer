import { Link } from 'react-router-dom'
import { GreenButton } from '../components/ui/GreenButton'
import { Card } from '../components/ui/Card'

export const HomePage = () => {
  return (
    <div className="grid lg:grid-cols-[1.1fr_minmax(0,0.9fr)] gap-10 items-center">
      <section className="space-y-6">
        <p className="inline-flex items-center gap-2 rounded-full bg-brand-light/80 text-brand-dark text-xs font-semibold px-3 py-1">
          <span className="text-sm">🌾</span>
          Empowering farmers with value-added products
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
          Supporting farmers to turn raw harvests into
          <span className="text-brand-dark"> market-ready products.</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl">
          Connect farmers, processors, and administrators on one simple platform. Track raw produce,
          manage processing requests, and unlock higher incomes through value-added agriculture.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <GreenButton as={Link} to="/signup">
            Get Started
          </GreenButton>
          <Link to="/about" className="text-sm font-medium text-slate-700 underline-offset-4 hover:underline">
            Learn more about the mission
          </Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-3 pt-3">
          <div className="rounded-2xl bg-white border border-emerald-100 px-4 py-3">
            <p className="text-xs text-slate-500">Active Farmers</p>
            <p className="text-xl font-semibold text-brand-dark">120+</p>
          </div>
          <div className="rounded-2xl bg-white border border-emerald-100 px-4 py-3">
            <p className="text-xs text-slate-500">Partner Processors</p>
            <p className="text-xl font-semibold text-brand-dark">45</p>
          </div>
          <div className="rounded-2xl bg-white border border-emerald-100 px-4 py-3">
            <p className="text-xs text-slate-500">Value-added Products</p>
            <p className="text-xl font-semibold text-brand-dark">320+</p>
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="absolute -inset-6 bg-gradient-to-br from-brand-light/60 via-white to-emerald-50 rounded-[2.5rem]" />
        <div className="relative rounded-[2.25rem] bg-white shadow-card border border-emerald-50 px-6 py-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-brand-dark uppercase tracking-wide mb-1">Live production</p>
              <p className="text-sm text-slate-500">Today&apos;s processing overview</p>
            </div>
            <span className="h-9 w-9 rounded-2xl bg-brand-light flex items-center justify-center text-xl">📊</span>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="bg-brand-light/70 rounded-2xl px-3 py-2">
              <p className="text-slate-600">Raw batches</p>
              <p className="text-lg font-semibold text-brand-dark">18</p>
            </div>
            <div className="bg-emerald-50 rounded-2xl px-3 py-2">
              <p className="text-slate-600">In processing</p>
              <p className="text-lg font-semibold text-emerald-700">7</p>
            </div>
            <div className="bg-emerald-50 rounded-2xl px-3 py-2">
              <p className="text-slate-600">Completed</p>
              <p className="text-lg font-semibold text-emerald-700">11</p>
            </div>
          </div>

          <Card
            title="Farmer → Processor → Market"
            subtitle="A clear journey for every product batch."
            icon="➡️"
          >
            <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
              <li>Farmers register raw products and quantities.</li>
              <li>Processors accept requests and update each stage.</li>
              <li>Admins monitor impact and ensure quality.</li>
            </ul>
          </Card>
        </div>
      </section>
    </div>
  )
}
