import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '../context/useAppStore'
import { GreenButton } from '../components/ui/GreenButton'
import { TextInput } from '../components/ui/TextInput'

const roles = ['Farmer', 'Processor', 'Admin']

export const SignupPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('Farmer')
  const [error, setError] = useState('')
  const { signup, users } = useAppStore()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !email || !password) {
      setError('Please fill in all fields')
      return
    }
    const exists = users.some((u) => u.email === email)
    if (exists) {
      setError('An account with this email already exists')
      return
    }
    signup({ id: Date.now().toString(), name, email, password, role })
    navigate('/login')
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-bold text-brand-dark">Create an account</h1>
        <p className="text-sm text-slate-600">Join as a farmer, processor, or admin.</p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-card border border-emerald-50 px-5 py-5 space-y-4"
      >
        {error && <p className="text-xs text-red-600 bg-red-50 rounded-xl px-3 py-2">{error}</p>}
        <TextInput
          label="Full name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextInput
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextInput
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="flex flex-col gap-1 text-xs text-slate-700">
          <span className="font-medium">Role</span>
          <div className="flex flex-wrap gap-2">
            {roles.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-colors ${
                  role === r
                    ? 'bg-brand text-white border-brand'
                    : 'bg-white text-slate-700 border-emerald-100 hover:bg-brand-light/70'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-slate-400">
            Your role controls which dashboard you&apos;ll see after login.
          </span>
        </div>
        <GreenButton type="submit" className="w-full">
          Sign up
        </GreenButton>
        <p className="text-[11px] text-slate-500 text-center">
          Already registered?{' '}
          <Link to="/login" className="text-brand font-medium">
            Login instead
          </Link>
        </p>
      </form>
    </div>
  )
}
