import { Link } from 'react-router-dom'
import { GreenButton } from '../components/ui/GreenButton'

export const NotFoundPage = () => {
  return (
    <div className="max-w-xl mx-auto text-center space-y-5">
      <p className="text-sm font-semibold text-brand-dark uppercase tracking-wide">404 • Page not found</p>
      <h1 className="text-3xl font-bold text-slate-900">The page you&apos;re looking for has moved.</h1>
      <p className="text-sm text-slate-600">
        The link may be outdated or the page might have been renamed. Use the navigation above or
        return to the home page.
      </p>
      <div className="flex justify-center gap-3">
        <GreenButton as={Link} to="/">
          Back to home
        </GreenButton>
        <Link
          to="/contact"
          className="text-sm font-medium text-slate-700 underline-offset-4 hover:underline"
        >
          Contact support
        </Link>
      </div>
    </div>
  )
}
