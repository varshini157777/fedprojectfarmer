import { useAppStore } from '../context/useAppStore'
import { Sidebar } from '../components/ui/Sidebar'
import { Card } from '../components/ui/Card'

const nextStatus = (status) => {
  if (status === 'Received') return 'Processing'
  if (status === 'Processing') return 'Completed'
  return 'Completed'
}

export const ProcessorDashboard = () => {
  const { currentUser, products, requests, updateRequestStatus } = useAppStore()

  const myRequests = requests.filter((r) => true) // simple global queue

  const counts = {
    received: myRequests.filter((r) => r.status === 'Received').length,
    processing: myRequests.filter((r) => r.status === 'Processing').length,
    completed: myRequests.filter((r) => r.status === 'Completed').length,
  }

  return (
    <div className="flex gap-6">
      <Sidebar
        title="Processor overview"
        items={[
          { label: 'Total requests', value: myRequests.length, icon: '📦' },
          { label: 'In processing', value: counts.processing, icon: '⚙️' },
          { label: 'Completed', value: counts.completed, icon: '✅' },
        ]}
      />
      <div className="flex-1 space-y-5">
        <header className="space-y-1">
          <h1 className="text-2xl font-bold text-brand-dark">Processor workspace</h1>
          <p className="text-sm text-slate-600">
            Review farmer requests, update status, and capture simple quality notes.
          </p>
        </header>

        <Card
          title="Incoming requests"
          subtitle={`Assigned to: ${currentUser?.name || 'Processing team'}`}
          icon="📥"
        >
          {myRequests.length === 0 ? (
            <p className="text-xs text-slate-500 mt-2">No requests yet. Farmers will appear here once they submit processing requests.</p>
          ) : (
            <ul className="mt-3 space-y-2 max-h-80 overflow-y-auto pr-1">
              {myRequests.map((r) => {
                const product = products.find((p) => p.id === r.productId)
                return (
                  <li
                    key={r.id}
                    className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-3 py-2 text-xs flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="font-semibold text-slate-800">{product?.name || 'Product'}</p>
                      {product && (
                        <p className="text-slate-600">
                          {product.quantity} {product.unit}
                        </p>
                      )}
                      <p className="mt-1 text-[11px] text-slate-500">Status: {r.status}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        type="button"
                        onClick={() => updateRequestStatus(r.id, nextStatus(r.status))}
                        className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-brand text-white hover:bg-brand-dark transition-colors"
                      >
                        Mark as {nextStatus(r.status)}
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </Card>

        <Card title="Quality tracking" subtitle="Simple quality snapshots" icon="🧪">
          <p className="text-xs text-slate-600 mt-1">
            This demo frontend focuses on workflow. In a real deployment, processors could record
            moisture levels, contamination checks, and grading information for each batch.
          </p>
        </Card>
      </div>
    </div>
  )
}
