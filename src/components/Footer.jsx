import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import PulseDivider from './PulseDivider.jsx'
import { brand } from '../theme.js'

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 8, pb: 4, bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider' }}>
      <PulseDivider color={brand.coral} />
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" pt={3}>
          <Box>
            <Typography variant="h6" sx={{ mb: 0.5 }}>⚡ SB Fitzz</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 320 }}>
              Every tap propels you closer to a healthier you.
            </Typography>
          </Box>
          <Stack spacing={0.5} sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
            <Typography variant="caption" color="text.secondary">Exercise data via ExerciseDB &amp; API Ninjas</Typography>
            <Typography variant="caption" color="text.secondary">Nutrition data via Nutritionix</Typography>
            <Typography variant="caption" color="text.secondary">© {new Date().getFullYear()} SB Fitzz</Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
