import { useState } from 'react'
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Link from '@mui/material/Link'
import { useAuth } from '../context/AuthContext.jsx'
import { brand } from '../theme.js'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    const result = login(form)
    setSubmitting(false)
    if (result.ok) {
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    }
  }

  return (
    <Box sx={{
      minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', py: 8, px: 3,
      background: (t) => `linear-gradient(135deg, ${t.palette.background.paper} 0%, ${t.palette.background.default} 60%)`,
    }}>
      <Paper component="form" onSubmit={handleSubmit} className="rise-in" sx={{ width: '100%', maxWidth: 420, p: 5 }}>
        <Typography variant="h4" sx={{ mb: 0.5 }}>Welcome back</Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Log in to track workouts and save favorites.
        </Typography>

        <Stack spacing={2.5}>
          <TextField
            label="Email" type="email" required fullWidth
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <TextField
            label="Password" type="password" required fullWidth
            slotProps={{ htmlInput: { minLength: 6 } }}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <Button type="submit" variant="contained" color="primary" size="large" fullWidth disabled={submitting}>
            {submitting ? 'Logging in…' : 'Log in'}
          </Button>
        </Stack>

        <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mt: 3 }}>
          New to SB Fitzz? <Link component={RouterLink} to="/register" sx={{ color: brand.limeDim, fontWeight: 600 }}>Create an account</Link>
        </Typography>
      </Paper>
    </Box>
  )
}
