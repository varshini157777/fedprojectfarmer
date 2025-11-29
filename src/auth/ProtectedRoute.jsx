import { Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useAppStore } from '../context/useAppStore'

export const ProtectedRoute = ({ allowedRoles, children }) => {
  const location = useLocation()
  const { currentUser, initFromStorage } = useAppStore()

  useEffect(() => {
    if (!currentUser) {
      initFromStorage()
    }
  }, [currentUser, initFromStorage])

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/" replace />
  }

  return children
}
