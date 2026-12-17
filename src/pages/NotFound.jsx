import { Link } from 'react-router-dom'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import PulseDivider from '../components/PulseDivider.jsx'
import { brand } from '../theme.js'

export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 14, textAlign: 'center' }}>
      <Typography variant="h3" sx={{ mb: 1.5 }}>404 — Flatline</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        This page doesn't exist. Let's get your pulse back on track.
      </Typography>
      <PulseDivider color={brand.coral} />
      <Button component={Link} to="/" variant="contained" color="primary" sx={{ mt: 3 }}>
        Back to home
      </Button>
    </Container>
  )
}
