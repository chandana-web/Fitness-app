import { Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import SearchIcon from '@mui/icons-material/Search'
import BarChartIcon from '@mui/icons-material/BarChart'
import RestaurantIcon from '@mui/icons-material/Restaurant'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import PulseDivider from '../components/PulseDivider.jsx'
import { brand } from '../theme.js'

const features = [
  { icon: <SearchIcon />, title: 'Dynamic search', text: 'Debounced, instant search across a huge exercise library.' },
  { icon: <BarChartIcon />, title: 'Progress charts', text: 'Bar, line and pie visualizations of your training and calories.' },
  { icon: <RestaurantIcon />, title: 'Nutrition lookup', text: 'Type what you ate — calories and macros, powered by Nutritionix.' },
  { icon: <Brightness4Icon />, title: 'Dark & light mode', text: 'A theme that matches the room, and your eyes, at 6am or midnight.' },
]

export default function Home() {
  return (
    <Box>
      <Box sx={{ background: (t) => `linear-gradient(135deg, ${t.palette.background.paper} 0%, ${t.palette.background.default} 60%)`, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }} className="rise-in">
              <Typography variant="overline" sx={{ color: brand.cyan, letterSpacing: 2, fontFamily: 'JetBrains Mono, monospace' }}>
                Fitness discovery, reimagined
              </Typography>
              <Typography variant="h1" sx={{ fontSize: { xs: '2.4rem', md: '3.6rem' }, lineHeight: 1.05, my: 2 }}>
                Find your next set.<br />
                <Box component="span" sx={{
                  background: `linear-gradient(90deg, ${brand.lime}, ${brand.cyan})`,
                  WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                }}>
                  Feel every rep.
                </Box>
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 480, mb: 4 }}>
                SB Fitzz pairs a searchable exercise library with real nutrition data,
                so planning a workout and tracking what fuels it live in one place.
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                <Button component={Link} to="/exercises" variant="contained" color="primary" size="large">
                  Browse exercises
                </Button>
                <Button component={Link} to="/nutrition" variant="outlined" size="large">
                  Check a meal
                </Button>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }} className="rise-in">
              <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: 1 }}>
                  RESTING HR
                </Typography>
                <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '3rem', fontWeight: 600, color: brand.lime, my: 1 }}>
                  62 <Box component="span" sx={{ fontSize: '1rem', color: 'text.secondary' }}>bpm</Box>
                </Typography>
                <PulseDivider />
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                  Every tap gets you closer to the next PR.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <PulseDivider />

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Typography variant="h4" textAlign="center" sx={{ mb: 5 }}>
          Built for the whole journey
        </Typography>
        <Grid container spacing={2.5}>
          {features.map((f) => (
            <Grid key={f.title} size={{ xs: 12, sm: 6, md: 3 }}>
              <Paper sx={{ p: 3.25, height: '100%' }}>
                <Box sx={{ color: brand.lime, mb: 1.5 }}>{f.icon}</Box>
                <Typography variant="h6" sx={{ mb: 1 }}>{f.title}</Typography>
                <Typography variant="body2" color="text.secondary">{f.text}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container maxWidth="lg" sx={{ pb: 9 }}>
        <Paper
          className="rise-in"
          sx={{
            p: 5, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: 3, flexWrap: 'wrap',
          }}
        >
          <Box>
            <Typography variant="h4" sx={{ mb: 0.5 }}>Ready to move?</Typography>
            <Typography color="text.secondary">
              Create a free account to save favorites and track your progress over time.
            </Typography>
          </Box>
          <Button component={Link} to="/register" variant="contained" color="secondary" size="large">
            Get started
          </Button>
        </Paper>
      </Container>
    </Box>
  )
}
