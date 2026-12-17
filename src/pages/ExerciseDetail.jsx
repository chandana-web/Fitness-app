import { useEffect, useState } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import { useAuth } from '../context/AuthContext.jsx'
import { fetchExerciseById, fetchExercises } from '../services/exerciseApi.js'
import { brand } from '../theme.js'

export default function ExerciseDetail() {
  const { id } = useParams()
  const location = useLocation()
  const { user, toggleFavorite } = useAuth()
  const [exercise, setExercise] = useState(location.state?.exercise || null)
  const [loading, setLoading] = useState(!location.state?.exercise)

  useEffect(() => {
    if (exercise) return
    let cancelled = false
    setLoading(true)
    fetchExerciseById(id).then(async (data) => {
      if (cancelled) return
      if (data) {
        setExercise(data)
      } else {
        const all = await fetchExercises({})
        const match = all.find((e) => String(e.id) === String(id))
        if (!cancelled) setExercise(match || null)
      }
      if (!cancelled) setLoading(false)
    })
    return () => { cancelled = true }
  }, [id])

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Skeleton variant="rectangular" height={320} sx={{ mb: 3, borderRadius: 2 }} />
        <Skeleton variant="text" width="40%" height={40} />
        <Skeleton variant="text" width="60%" />
      </Container>
    )
  }

  if (!exercise) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography>
          Exercise not found. <Link to="/exercises">Back to library</Link>
        </Typography>
      </Container>
    )
  }

  const isFav = user?.profile.favoriteExercises?.includes(exercise.id)
  const gallery = exercise.images?.length ? exercise.images : (exercise.gifUrl ? [exercise.gifUrl] : [])

  return (
    <Container maxWidth="lg" className="rise-in" sx={{ py: 6 }}>
      <Button component={Link} to="/exercises" startIcon={<ArrowBackIcon />} sx={{ mb: 3 }} color="inherit">
        Back to library
      </Button>

      <Grid container spacing={5}>
        <Grid size={{ xs: 12, md: 6 }}>
          {gallery.length > 0 ? (
            <Stack spacing={1.5}>
              <Paper sx={{ overflow: 'hidden' }}>
                <Box component="img" src={gallery[0]} alt={exercise.name} sx={{ width: '100%', display: 'block' }} />
              </Paper>
              {gallery.length > 1 && (
                <Stack direction="row" spacing={1.5}>
                  {gallery.slice(1).map((img, i) => (
                    <Paper key={i} sx={{ overflow: 'hidden', flex: 1 }}>
                      <Box component="img" src={img} alt={`${exercise.name} step ${i + 2}`} sx={{ width: '100%', display: 'block' }} />
                    </Paper>
                  ))}
                </Stack>
              )}
            </Stack>
          ) : (
            <Paper sx={{ height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'action.hover' }}>
              <FitnessCenterIcon sx={{ fontSize: 64, opacity: 0.4 }} />
            </Paper>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="h3" sx={{ mb: 2, textTransform: 'capitalize' }}>{exercise.name}</Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 3 }}>
            <Chip label={exercise.bodyPart} sx={{ bgcolor: `${brand.lime}20`, color: brand.limeDim, textTransform: 'capitalize' }} />
            <Chip label={exercise.equipment} sx={{ bgcolor: `${brand.cyan}20`, color: brand.cyan, textTransform: 'capitalize' }} />
            {exercise.level && (
              <Chip label={exercise.level} sx={{ bgcolor: `${brand.coral}20`, color: brand.coral, textTransform: 'capitalize' }} />
            )}
          </Stack>

          <Button
            variant={isFav ? 'contained' : 'outlined'}
            color={isFav ? 'secondary' : 'inherit'}
            startIcon={isFav ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            onClick={() => toggleFavorite(exercise.id)}
            sx={{ mb: 4 }}
          >
            {isFav ? 'Saved to favorites' : 'Save to favorites'}
          </Button>

          {exercise.secondaryMuscles?.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" sx={{ color: brand.lime, mb: 1 }}>Secondary muscles</Typography>
              <Typography color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                {exercise.secondaryMuscles.join(', ')}
              </Typography>
            </Box>
          )}

          {exercise.instructions?.length > 0 && (
            <Box>
              <Typography variant="subtitle1" sx={{ color: brand.lime, mb: 1 }}>Instructions</Typography>
              <Box component="ol" sx={{ pl: 2.5, m: 0, color: 'text.secondary' }}>
                {exercise.instructions.map((step, i) => (
                  <Box component="li" key={i} sx={{ mb: 0.75, lineHeight: 1.6 }}>
                    {step}
                  </Box>
                ))}
              </Box>
            </Box>
          )}
        </Grid>
      </Grid>
    </Container>
  )
}