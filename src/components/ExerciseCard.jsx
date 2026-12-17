import { Link } from 'react-router-dom'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Box from '@mui/material/Box'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import { useAuth } from '../context/AuthContext.jsx'
import { brand } from '../theme.js'

export default function ExerciseCard({ exercise }) {
  const { user, toggleFavorite } = useAuth()
  const isFav = user?.profile.favoriteExercises?.includes(exercise.id)

  return (
    <Card
      className="rise-in"
      sx={{
        position: 'relative',
        '&:hover': { transform: 'translateY(-4px)', boxShadow: `0 0 24px ${brand.lime}40` },
      }}
    >
      <IconButton
        onClick={() => toggleFavorite(exercise.id)}
        aria-label="Toggle favorite"
        size="small"
        sx={{
          position: 'absolute', top: 8, right: 8, zIndex: 2,
          bgcolor: 'rgba(0,0,0,0.5)', color: isFav ? brand.coral : '#fff',
          '&:hover': { bgcolor: 'rgba(0,0,0,0.65)' },
        }}
      >
        {isFav ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
      </IconButton>

      <CardActionArea component={Link} to={`/exercises/${exercise.id}`}>
        {exercise.gifUrl ? (
          <CardMedia
            component="img"
            height={160}
            image={exercise.gifUrl}
            alt={exercise.name}
            loading="lazy"
            sx={{ objectFit: 'cover', bgcolor: 'action.hover' }}
          />
        ) : (
          <Box sx={{ height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'action.hover' }}>
            <FitnessCenterIcon sx={{ fontSize: 40, opacity: 0.4 }} />
          </Box>
        )}
        <CardContent>
          <Chip
            label={exercise.bodyPart}
            size="small"
            sx={{ mb: 1, bgcolor: `${brand.lime}20`, color: brand.limeDim, fontWeight: 700 }}
          />
          <Typography variant="subtitle1" sx={{ textTransform: 'capitalize', fontWeight: 600 }}>
            {exercise.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
            Targets: {exercise.target}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}