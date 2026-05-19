import { LockOutlined, MailOutlined as MailOutline, WidgetsOutlined } from '@mui/icons-material'
import {
  Alert,
  Box,
  Button,
  Container,
  Divider,
  InputAdornment,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/authContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { setToken, setUser } = useAuth()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const response = await api.post('/api/login', { email, password })
      setToken(response.data.token)
      setUser(response.data.user)
      const role = response.data.user?.role
      navigate(role === 'admin' ? '/admin' : '/employee')
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container maxWidth="xs" sx={{ py: { xs: 8, md: 12 }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 56,
            height: 56,
            borderRadius: 3,
            background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
            boxShadow: '0 8px 24px rgba(167, 139, 250, 0.4)',
            mb: 2,
          }}
        >
          <WidgetsOutlined sx={{ color: '#fff', fontSize: 32 }} />
        </Box>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          Welcome Back
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Sign in to access your workspace.
        </Typography>
      </Box>

      <Paper
        sx={{
          p: { xs: 4, md: 5 },
          width: '100%',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 4,
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(400px circle at top left, rgba(167, 139, 250, 0.15), transparent 40%),' +
              'radial-gradient(400px circle at bottom right, rgba(56, 189, 248, 0.15), transparent 35%)',
            pointerEvents: 'none',
          }}
        />
        <Stack spacing={3} sx={{ position: 'relative', zIndex: 1 }}>
          {error ? <Alert severity="error">{error}</Alert> : null}
          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <TextField
                label="Email Address"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MailOutline color="action" />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                label="Password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined color="action" />
                    </InputAdornment>
                  ),
                }}
              />
              <Button type="submit" variant="contained" size="large" fullWidth disabled={loading} sx={{ py: 1.5 }}>
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </Stack>
          </form>
          
          <Divider sx={{ opacity: 0.3 }}>
            <Typography variant="caption" color="text.secondary" sx={{ px: 1 }}>OR</Typography>
          </Divider>
          
          <Typography variant="body2" textAlign="center">
            Don't have an account?{' '}
            <Link component={RouterLink} to="/register" sx={{ fontWeight: 600 }}>
              Create an account
            </Link>
          </Typography>
        </Stack>
      </Paper>
    </Container>
  )
}
