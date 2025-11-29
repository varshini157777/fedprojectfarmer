import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '../context/useAppStore'
import { GreenButton } from '../components/ui/GreenButton'
import { TextInput } from '../components/ui/TextInput'

export const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAppStore()

  const handleSubmit = (e) => {
    e.preventDefault()
    const user = login({ email, password })
    if (!user) {
      setError('Invalid email or password')
      return
    }
    const redirectTo = location.state?.from?.pathname
    if (user.role === 'Farmer') navigate(redirectTo || '/farmer')
    else if (user.role === 'Processor') navigate(redirectTo || '/processor')
    else navigate(redirectTo || '/admin')
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-bold text-brand-dark">Welcome back</h1>
        <p className="text-sm text-slate-600">Sign in to access your dashboard.</p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-card border border-emerald-50 px-5 py-5 space-y-4"
      >
        {error && <p className="text-xs text-red-600 bg-red-50 rounded-xl px-3 py-2">{error}</p>}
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
        <GreenButton type="submit" className="w-full">
          Login
        </GreenButton>
        <p className="text-[11px] text-slate-500 text-center">
          New here?{' '}
          <Link to="/signup" className="text-brand font-medium">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  )
}
