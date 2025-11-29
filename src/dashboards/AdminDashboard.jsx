import { useAppStore } from '../context/useAppStore'
import { Sidebar } from '../components/ui/Sidebar'
import { Card } from '../components/ui/Card'

export const AdminDashboard = () => {
  const { users, products, requests } = useAppStore()

  const farmers = users.filter((u) => u.role === 'Farmer').length
  const processors = users.filter((u) => u.role === 'Processor').length
  const admins = users.filter((u) => u.role === 'Admin').length

  const completed = requests.filter((r) => r.status === 'Completed').length

  return (
    <div className="flex gap-6">
      <Sidebar
        title="Program overview"
        items={[
          { label: 'Farmers', value: farmers, icon: '🌾' },
          { label: 'Processors', value: processors, icon: '🏭' },
          { label: 'Products', value: products.length, icon: '📦' },
        ]}
      />

      <div className="flex-1 space-y-5">
        <header className="space-y-1">
          <h1 className="text-2xl font-bold text-brand-dark">Admin analytics</h1>
          <p className="text-sm text-slate-600">
            Monitor scale, engagement, and value-added production across the program.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-4">
          <Card title="Registered users" icon="👥">
            <p className="text-xs text-slate-500 mb-1">Breakdown by role</p>
            <p className="text-sm text-slate-700">
              {farmers} farmers • {processors} processors • {admins} admins
            </p>
          </Card>
          <Card title="Products tracked" icon="🌱">
            <p className="text-3xl font-semibold text-brand-dark">{products.length}</p>
            <p className="text-xs text-slate-500 mt-1">Unique raw products registered by farmers.</p>
          </Card>
          <Card title="Completed batches" icon="✅">
            <p className="text-3xl font-semibold text-emerald-700">{completed}</p>
            <p className="text-xs text-slate-500 mt-1">Processing requests that reached completion.</p>
          </Card>
        </div>

        <Card title="Approvals & monitoring" icon="📝">
          <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside mt-1">
            <li>Review new processor registrations before granting full access.</li>
            <li>Monitor which regions or farmer groups are most active.</li>
            <li>Track trends in the types of value-added products requested.</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
