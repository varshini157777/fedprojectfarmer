import { useState } from 'react'
import { useAppStore } from '../context/useAppStore'
import { Sidebar } from '../components/ui/Sidebar'
import { Card } from '../components/ui/Card'
import { GreenButton } from '../components/ui/GreenButton'
import { TextInput } from '../components/ui/TextInput'

export const FarmerDashboard = () => {
  const { currentUser, products, addProduct, addRequest } = useAppStore()
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [unit, setUnit] = useState('kg')
  const [notes, setNotes] = useState('')

  const myProducts = products.filter((p) => p.farmerId === currentUser?.id)

  const handleAddProduct = (e) => {
    e.preventDefault()
    if (!name || !quantity) return
    addProduct({
      id: Date.now().toString(),
      farmerId: currentUser.id,
      name,
      quantity,
      unit,
      notes,
    })
    setName('')
    setQuantity('')
    setNotes('')
  }

  const handleRequestProcessing = (productId) => {
    addRequest({
      id: Date.now().toString(),
      productId,
      farmerId: currentUser.id,
      status: 'Received',
      qualityNotes: '',
    })
  }

  return (
    <div className="flex gap-6">
      <Sidebar
        title="Farmer overview"
        items={[
          { label: 'Registered products', value: myProducts.length, icon: '🌾' },
          { label: 'Requested processing', value: '-', icon: '⚙️' },
        ]}
      />
      <div className="flex-1 space-y-5">
        <header className="space-y-1">
          <h1 className="text-2xl font-bold text-brand-dark">Farmer workspace</h1>
          <p className="text-sm text-slate-600">
            Add raw products from your farm and request value-add processing.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-5">
          <Card
            title="Add raw product"
            subtitle="Record what you&apos;re harvesting."
            icon="➕"
          >
            <form onSubmit={handleAddProduct} className="space-y-3 mt-2">
              <TextInput
                label="Product name"
                placeholder="e.g. Fresh tomatoes"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <div className="grid grid-cols-[2fr,1fr] gap-3">
                <TextInput
                  label="Quantity"
                  type="number"
                  min="0"
                  placeholder="e.g. 150"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
                <label className="flex flex-col gap-1 text-xs text-slate-700">
                  <span className="font-medium">Unit</span>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="mt-0.5 rounded-xl border border-emerald-100 bg-white px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand-light/70"
                  >
                    <option value="kg">kg</option>
                    <option value="bags">bags</option>
                    <option value="litres">litres</option>
                  </select>
                </label>
              </div>
              <label className="flex flex-col gap-1 text-xs text-slate-700">
                <span className="font-medium">Notes (optional)</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-0.5 rounded-xl border border-emerald-100 px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand-light/70 resize-none"
                  placeholder="Any quality or timing information."
                />
              </label>
              <GreenButton type="submit" className="w-full">
                Save product
              </GreenButton>
            </form>
          </Card>

          <Card
            title="Your products"
            subtitle="View and request processing."
            icon="📦"
          >
            {myProducts.length === 0 ? (
              <p className="text-xs text-slate-500 mt-2">
                No products added yet. Use the form on the left to register your first harvest.
              </p>
            ) : (
              <ul className="mt-3 space-y-2 max-h-64 overflow-y-auto pr-1">
                {myProducts.map((p) => (
                  <li
                    key={p.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-emerald-100 px-3 py-2 bg-emerald-50/50"
                  >
                    <div className="text-xs">
                      <p className="font-semibold text-slate-800">{p.name}</p>
                      <p className="text-slate-600">
                        {p.quantity} {p.unit}
                      </p>
                      {p.notes && <p className="text-slate-500 mt-1">{p.notes}</p>}
                    </div>
                    <GreenButton
                      size="sm"
                      variant="outline"
                      onClick={() => handleRequestProcessing(p.id)}
                    >
                      Request
                    </GreenButton>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
