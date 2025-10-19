import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { styled } from '@mui/material/styles'
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Container,
  CircularProgress,
  Alert,
  IconButton,
  InputAdornment,
} from '@mui/material'
import MaterialSymbol from '../components/MaterialSymbol'
import { useAuth } from '../context/AuthContext'

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '90vw',
  maxWidth: 400,
  [theme.breakpoints.up('sm')]: {
    maxWidth: 560,
    width: '95vw',
  },
  [theme.breakpoints.up('md')]: {
    maxWidth: 720,
    width: '75vw',
  },
  [theme.breakpoints.up('lg')]: {
    width: '30vw',
    maxWidth: 900,
  },
}))

const StyledForm = styled('form')(({ theme }) => ({
  width: '100%',
  marginTop: theme.spacing(0),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
}))

export const SubmitButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(3),
  width: '100%',
  maxWidth: '300px',
}));

export const RegisterRedirectButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(3),
  maxWidth: '300px',
  width: '100%',
  borderColor: theme.palette.divider,
  color: theme.palette.text.primary,
  '&:hover': {
    borderColor: theme.palette.primary.main,
    backgroundColor: 'rgba(255, 140, 50, 0.08)',
  },
}));

const Login = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login(username, password)

      if (result.success) {
        // Redirect to home page on successful login
        navigate({ to: '/' })
      } else {
        setError(result.error)
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        px: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 64px)', // Subtract header height
      }}
    >
      <StyledPaper elevation={3}>
        <Typography component="h1" variant="h4" gutterBottom>
          Login
        </Typography>
        <StyledForm onSubmit={handleSubmit}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            id="username"
            label="Username"
            name="username"
            autoComplete="username"
            autoFocus
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
          />
          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type={showPassword ? 'text' : 'password'}
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    <MaterialSymbol>
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </MaterialSymbol>
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <SubmitButton
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
          </SubmitButton>
          <RegisterRedirectButton
            type="button"
            variant="outlined"
          >
            Register
          </RegisterRedirectButton>
        </StyledForm>
      </StyledPaper>
    </Box>
  )
}

export default Login
