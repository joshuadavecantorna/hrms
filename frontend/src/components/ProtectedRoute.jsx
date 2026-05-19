import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'

export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (role && user.role !== role) {
    const fallback = user.role === 'admin' ? '/admin' : '/employee'
    return <Navigate to={fallback} replace />
  }

  return children
}
