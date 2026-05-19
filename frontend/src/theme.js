import { alpha, createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#a78bfa',
      light: '#c4b5fd',
      dark: '#7c3aed',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#38bdf8',
      light: '#7dd3fc',
      dark: '#0284c7',
      contrastText: '#ffffff',
    },
    info: {
      main: '#38bdf8',
    },
    success: {
      main: '#10b981',
      light: '#34d399',
      dark: '#059669',
    },
    warning: {
      main: '#f59e0b',
    },
    background: {
      default: '#0f172a',
      paper: alpha('#1e293b', 0.65),
    },
    text: {
      primary: '#f8fafc',
      secondary: '#94a3b8',
    },
  },
  typography: {
    fontFamily: '"Outfit", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h3: {
      fontWeight: 800,
      letterSpacing: '-0.02em',
      background: 'linear-gradient(135deg, #e2e8f0 0%, #94a3b8 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h5: {
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    h6: {
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    button: {
      fontWeight: 600,
      letterSpacing: '0.02em',
    },
  },
  shape: {
    borderRadius: 20,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          boxSizing: 'border-box',
        },
        '@import': 'url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600&display=swap")',
        body: {
          minHeight: '100vh',
          backgroundColor: '#0f172a',
          backgroundImage:
            'radial-gradient(circle at 15% 50%, rgba(124, 58, 237, 0.15), transparent 25%),' +
            'radial-gradient(circle at 85% 30%, rgba(56, 189, 248, 0.15), transparent 25%)',
          color: '#f8fafc',
          backgroundAttachment: 'fixed',
        },
        '#root': {
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        },
        a: {
          color: '#38bdf8',
          textDecoration: 'none',
          transition: 'color 0.2s',
          '&:hover': {
            color: '#7dd3fc',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: alpha('#0f172a', 0.8),
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${alpha('#ffffff', 0.05)}`,
          boxShadow: 'none',
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: 72,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: alpha('#1e293b', 0.4),
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${alpha('#ffffff', 0.08)}`,
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: alpha('#1e293b', 0.5),
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: `1px solid ${alpha('#ffffff', 0.05)}`,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-6px)',
            boxShadow: '0 20px 40px -12px rgba(124, 58, 237, 0.25)',
            border: `1px solid ${alpha('#a78bfa', 0.3)}`,
            backgroundColor: alpha('#1e293b', 0.7),
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 999,
          padding: '10px 24px',
          transition: 'all 0.2s ease-in-out',
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #8b5cf6 0%, #38bdf8 100%)',
          boxShadow: '0 8px 20px -6px rgba(139, 92, 246, 0.5)',
          '&:hover': {
            background: 'linear-gradient(135deg, #7c3aed 0%, #0284c7 100%)',
            boxShadow: '0 12px 24px -8px rgba(139, 92, 246, 0.7)',
            transform: 'scale(1.02)',
          },
        },
        containedSuccess: {
          background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
          boxShadow: '0 8px 20px -6px rgba(16, 185, 129, 0.5)',
          '&:hover': {
            background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
            boxShadow: '0 12px 24px -8px rgba(16, 185, 129, 0.7)',
            transform: 'scale(1.02)',
          },
        },
        outlined: {
          borderWidth: 2,
          borderColor: alpha('#a78bfa', 0.5),
          color: '#a78bfa',
          '&:hover': {
            borderWidth: 2,
            borderColor: '#a78bfa',
            backgroundColor: alpha('#a78bfa', 0.08),
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: alpha('#0f172a', 0.4),
          backdropFilter: 'blur(8px)',
          transition: 'all 0.2s',
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: alpha('#a78bfa', 0.4),
          },
          '&.Mui-focused': {
            backgroundColor: alpha('#0f172a', 0.6),
            boxShadow: `0 8px 24px -8px ${alpha('#8b5cf6', 0.3)}`,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#a78bfa',
            borderWidth: 2,
          },
        },
        notchedOutline: {
          borderColor: alpha('#ffffff', 0.1),
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: '#94a3b8',
          '&.Mui-focused': {
            color: '#a78bfa',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          border: `1px solid ${alpha('#ffffff', 0.1)}`,
          backgroundColor: alpha('#1e293b', 0.8),
        },
        colorPrimary: {
          backgroundColor: alpha('#8b5cf6', 0.15),
          borderColor: alpha('#8b5cf6', 0.3),
          color: '#c4b5fd',
        },
        colorSuccess: {
          backgroundColor: alpha('#10b981', 0.15),
          borderColor: alpha('#10b981', 0.3),
          color: '#6ee7b7',
        },
        colorWarning: {
          backgroundColor: alpha('#f59e0b', 0.15),
          borderColor: alpha('#f59e0b', 0.3),
          color: '#fcd34d',
        },
        colorInfo: {
          backgroundColor: alpha('#38bdf8', 0.15),
          borderColor: alpha('#38bdf8', 0.3),
          color: '#7dd3fc',
        },
      },
    },
  },
})

export default theme

