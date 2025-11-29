import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAppStore } from '../context/useAppStore'
import { GreenButton } from './ui/GreenButton'

const navLinkBase = 'text-sm font-medium px-3 py-2 rounded-full transition-colors'

const linkClasses = ({ isActive }) =>
  `${navLinkBase} ${isActive ? 'bg-brand text-white' : 'text-slate-700 hover:bg-brand-light'}`

export const Navbar = () => {
  const navigate = useNavigate()
  const { currentUser, initFromStorage, logout } = useAppStore()

  useEffect(() => {
    if (!currentUser) initFromStorage()
  }, [currentUser, initFromStorage])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const goToDashboard = () => {
    if (!currentUser) return
    if (currentUser.role === 'Farmer') navigate('/farmer')
    else if (currentUser.role === 'Processor') navigate('/processor')
    else navigate('/admin')
  }

  return (
    <header className="border-b border-emerald-100 bg-white/80 backdrop-blur sticky top-0 z-20">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-brand-light flex items-center justify-center">
            <span className="text-brand-dark text-xl font-bold">🌿</span>
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-brand-dark uppercase tracking-wide">ValueGrow</p>
            <p className="text-xs text-slate-500">Supporting Farmers</p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/" className={linkClasses} end>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClasses}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClasses}>
            Contact
          </NavLink>
        </div>

        <div className="flex items-center gap-3">
          {currentUser ? (
            <>
              <button
                type="button"
                onClick={goToDashboard}
                className="hidden sm:inline-flex text-xs px-3 py-1.5 rounded-full bg-brand-light text-brand-dark font-medium"
              >
                {currentUser.role} Dashboard
              </button>
              <GreenButton variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </GreenButton>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClasses}>
                Login
              </NavLink>
              <GreenButton as={Link} to="/signup" size="sm">
                Get Started
              </GreenButton>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
