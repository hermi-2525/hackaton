import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles?: string[]
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuthStore()

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  // Check if user has ANY of the allowed roles (not just activeRole)
  // This allows dual-role users to access routes for all their roles
  if (allowedRoles) {
    const hasAccess = user.roles.some((role) => allowedRoles.includes(role))
    if (!hasAccess) {
      // Redirect to their first role's dashboard
      return <Navigate to={`/${user.roles[0]}`} replace />
    }
  }

  return <>{children}</>
}
