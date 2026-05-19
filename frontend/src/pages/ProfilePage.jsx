import { ArrowBack, PhotoCamera, Save } from '@mui/icons-material'
import {
  Alert,
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/authContext'

export default function ProfilePage() {
  const { user, setUser } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [photo, setPhoto] = useState(null)
  const [photoPreview, setPhotoPreview] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef(null)

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await api.get(`/api/profile/${user.id}`)
        setName(response.data.name)
        setEmail(response.data.email)
        setUser(response.data)
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load profile.')
      }
    }
    if (user?.id) {
      loadProfile()
    }
  }, [user?.id, setUser])

  const handlePhotoChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      setPhoto(file)
      setPhotoPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('name', name)
      formData.append('email', email)
      if (password) {
        formData.append('password', password)
      }
      if (photo) {
        formData.append('profile_photo', photo)
      }

      // POST directly — backend now accepts POST for profile update
      const response = await api.post(`/api/profile/${user.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setUser(response.data)
      setPassword('')
      setPhoto(null)
      setPhotoPreview(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
      setSuccess('Profile updated successfully.')
    } catch (err) {
      const data = err?.response?.data
      if (data?.errors) {
        // Show first validation error
        const firstError = Object.values(data.errors)[0]?.[0]
        setError(firstError || 'Profile update failed.')
      } else {
        setError(data?.message || 'Profile update failed.')
      }
    } finally {
      setLoading(false)
    }
  }

  // Navigate back to the correct dashboard
  const handleBack = () => {
    navigate(user?.role === 'admin' ? '/admin' : '/employee')
  }

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 8 } }}>
      {/* Back to Tasks button */}
      <Button
        variant="text"
        startIcon={<ArrowBack />}
        onClick={handleBack}
        sx={{
          mb: 3,
          borderRadius: 999,
          px: 2,
          py: 0.75,
          fontSize: '0.85rem',
          fontWeight: 600,
          textTransform: 'none',
          color: 'text.secondary',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(8px)',
          transition: 'all 0.2s ease',
          '&:hover': {
            background: 'rgba(167, 139, 250, 0.08)',
            borderColor: 'rgba(167, 139, 250, 0.4)',
            color: 'primary.light',
          },
        }}
      >
        Back to Tasks
      </Button>

      <Paper
        sx={{
          p: { xs: 4, md: 6 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(400px circle at top right, rgba(56, 189, 248, 0.15), transparent 40%),' +
              'radial-gradient(400px circle at bottom left, rgba(167, 139, 250, 0.15), transparent 40%)',
            pointerEvents: 'none',
          }}
        />
        <Stack spacing={4} sx={{ position: 'relative', zIndex: 1 }}>
          {/* Avatar + name header */}
          <Stack direction="row" spacing={3} alignItems="center">
            <Box
              sx={{
                p: '3px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
                flexShrink: 0,
              }}
            >
              <Avatar
                src={photoPreview || user?.avatar_url || ''}
                sx={{
                  width: 80,
                  height: 80,
                  fontSize: '2rem',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #6d28d9, #0ea5e9)',
                  border: '3px solid #0f172a',
                }}
              >
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </Avatar>
            </Box>
            <Stack spacing={0.5}>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {user?.name}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  background: 'linear-gradient(90deg, #a78bfa, #38bdf8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: 1.5,
                  fontSize: '0.72rem',
                }}
              >
                {user?.role}
              </Typography>
            </Stack>
          </Stack>

          {error ? <Alert severity="error">{error}</Alert> : null}
          {success ? <Alert severity="success">{success}</Alert> : null}

          <Divider sx={{ opacity: 0.3 }} />

          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <TextField
                label="Full Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                fullWidth
              />
              <TextField
                label="Email Address"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                fullWidth
              />
              <TextField
                label="New Password (Optional)"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                fullWidth
              />

              {/* Photo upload */}
              <Stack spacing={0.75} alignItems="flex-start">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/gif,image/webp"
                  hidden
                  id="profile-photo-input"
                  onChange={handlePhotoChange}
                />
                <Button
                  variant="outlined"
                  component="label"
                  htmlFor="profile-photo-input"
                  startIcon={<PhotoCamera />}
                  sx={{
                    py: 1.5,
                    px: 3,
                    borderRadius: 2,
                    textTransform: 'none',
                    borderColor: photo ? 'primary.main' : 'rgba(255,255,255,0.15)',
                    color: photo ? 'primary.light' : 'text.secondary',
                    '&:hover': {
                      borderColor: 'primary.main',
                      background: 'rgba(167, 139, 250, 0.08)',
                    },
                  }}
                >
                  {photo ? photo.name : 'Choose Profile Photo'}
                </Button>
                {photo && (
                  <Typography variant="caption" color="text.secondary">
                    {(photo.size / 1024).toFixed(1)} KB · {photo.type}
                  </Typography>
                )}
              </Stack>

              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<Save />}
                disabled={loading}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: 700,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  background: 'linear-gradient(135deg, #7c3aed, #0ea5e9)',
                  boxShadow: '0 4px 15px rgba(124, 58, 237, 0.35)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #6d28d9, #0284c7)',
                    boxShadow: '0 6px 20px rgba(124, 58, 237, 0.5)',
                  },
                  '&:disabled': { opacity: 0.6 },
                }}
              >
                {loading ? 'Saving Changes...' : 'Save Profile'}
              </Button>
            </Stack>
          </form>
        </Stack>
      </Paper>
    </Container>
  )
}
