import { LogoutOutlined, PersonOutlined as PersonOutline, WidgetsOutlined } from '@mui/icons-material'
import { AppBar, Avatar, Box, Button, IconButton, Stack, Toolbar, Tooltip, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'

export default function TopBar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <AppBar position="sticky" elevation={0} sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar sx={{ justifyContent: 'space-between', gap: 2, minHeight: { xs: 64, md: 72 } }}>
        {/* ── Logo / Brand ── */}
        <Stack direction="row" spacing={2} alignItems="center" sx={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 36,
              height: 36,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
              boxShadow: '0 4px 12px rgba(167, 139, 250, 0.4)',
            }}
          >
            <WidgetsOutlined sx={{ color: '#fff' }} />
          </Box>
          <Typography
            variant="h5"
            sx={{ display: { xs: 'none', sm: 'block' }, color: 'text.primary', fontWeight: 700, letterSpacing: '-0.02em' }}
          >
            Workload
            <Typography component="span" variant="h5" sx={{ color: 'primary.main', fontWeight: 700 }}>
              Manager
            </Typography>
          </Typography>
        </Stack>

        {/* ── Right-side actions ── */}
        <Stack direction="row" spacing={1.5} alignItems="center">

          {/* Profile button */}
          <Button
            variant="outlined"
            size="small"
            startIcon={<PersonOutline sx={{ fontSize: 16 }} />}
            onClick={() => navigate('/profile')}
            sx={{
              display: { xs: 'none', sm: 'flex' },
              borderRadius: 999,
              px: 2,
              py: 0.75,
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: 0.3,
              borderColor: 'rgba(167, 139, 250, 0.35)',
              color: 'text.primary',
              textTransform: 'none',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: 'primary.main',
                background: 'rgba(167, 139, 250, 0.1)',
                color: 'primary.light',
              },
            }}
          >
            Profile
          </Button>

          {/* User identity pill */}
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
            onClick={() => navigate('/profile')}
            sx={{
              px: 1.5,
              py: 0.75,
              borderRadius: 999,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(12px)',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              '&:hover': {
                background: 'rgba(167, 139, 250, 0.1)',
                borderColor: 'rgba(167, 139, 250, 0.4)',
                boxShadow: '0 0 16px rgba(167, 139, 250, 0.15)',
              },
            }}
          >
            {/* Gradient-ring avatar */}
            <Box
              sx={{
                p: '2px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
                flexShrink: 0,
              }}
            >
              <Avatar
                src={user?.avatar_url || ''}
                sx={{
                  width: 30,
                  height: 30,
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #6d28d9, #0ea5e9)',
                  border: '2px solid #0f172a',
                }}
              >
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </Avatar>
            </Box>

            {/* Name + role */}
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.2, fontSize: '0.82rem' }}>
                {user?.name}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  background: 'linear-gradient(90deg, #a78bfa, #38bdf8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  fontSize: '0.62rem',
                  letterSpacing: 1,
                }}
              >
                {user?.role}
              </Typography>
            </Box>
          </Stack>

          {/* Logout button */}
          <Tooltip title="Logout" arrow>
            <IconButton
              onClick={handleLogout}
              size="small"
              sx={{
                width: 36,
                height: 36,
                borderRadius: 999,
                mt: 0.5,
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'text.secondary',
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(8px)',
                transition: 'all 0.25s ease',
                '&:hover': {
                  background: 'rgba(239, 68, 68, 0.12)',
                  borderColor: 'rgba(239, 68, 68, 0.4)',
                  color: '#ef4444',
                  boxShadow: '0 0 12px rgba(239, 68, 68, 0.2)',
                  transform: 'scale(1.05)',
                },
              }}
            >
              <LogoutOutlined sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
        </Stack>
      </Toolbar>
    </AppBar>
  )
}
