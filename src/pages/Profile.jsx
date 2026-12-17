import { useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Avatar from '@mui/material/Avatar'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import { useAuth } from '../context/AuthContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { brand } from '../theme.js'

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [form, setForm] = useState(user.profile)

  const handleSave = (e) => {
    e.preventDefault()
    updateProfile({
      goal: form.goal,
      dailyCalorieTarget: Number(form.dailyCalorieTarget),
      weightKg: Number(form.weightKg),
      heightCm: Number(form.heightCm),
    })
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ mb: 1 }}>Profile &amp; settings</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Manage your goals, units, and appearance preferences.
      </Typography>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper component="form" onSubmit={handleSave} sx={{ p: 4 }}>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
              <Avatar sx={{ width: 60, height: 60, bgcolor: brand.lime, color: '#0b0e11', fontWeight: 700, fontSize: '1.4rem' }}>
                {user.name.charAt(0).toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="h6">{user.name}</Typography>
                <Typography variant="body2" color="text.secondary">{user.email}</Typography>
              </Box>
            </Stack>

            <Stack spacing={2.5}>
              <FormControl fullWidth>
                <InputLabel id="goal-label">Fitness goal</InputLabel>
                <Select
                  labelId="goal-label" label="Fitness goal" value={form.goal}
                  onChange={(e) => setForm({ ...form, goal: e.target.value })}
                >
                  <MenuItem value="Build muscle">Build muscle</MenuItem>
                  <MenuItem value="Lose weight">Lose weight</MenuItem>
                  <MenuItem value="Improve endurance">Improve endurance</MenuItem>
                  <MenuItem value="General health">General health</MenuItem>
                </Select>
              </FormControl>

              <Grid container spacing={2}>
                <Grid size={4}>
                  <TextField
                    label="Calorie target" type="number" fullWidth
                    value={form.dailyCalorieTarget}
                    onChange={(e) => setForm({ ...form, dailyCalorieTarget: e.target.value })}
                  />
                </Grid>
                <Grid size={4}>
                  <TextField
                    label="Weight (kg)" type="number" fullWidth
                    value={form.weightKg}
                    onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
                  />
                </Grid>
                <Grid size={4}>
                  <TextField
                    label="Height (cm)" type="number" fullWidth
                    value={form.heightCm}
                    onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
                  />
                </Grid>
              </Grid>

              <FormControlLabel
                control={<Switch checked={theme === 'dark'} onChange={toggleTheme} />}
                label={
                  <Stack direction="row" spacing={0.75} alignItems="center">
                    {theme === 'dark' ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
                    <span>{theme === 'dark' ? 'Dark mode' : 'Light mode'}</span>
                  </Stack>
                }
              />

              <Button type="submit" variant="contained" color="primary" size="large">
                Save changes
              </Button>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Paper sx={{ p: 3.5 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Saved exercises</Typography>
            {user.profile.favoriteExercises?.length ? (
              <List disablePadding>
                {user.profile.favoriteExercises.map((id) => (
                  <ListItemButton
                    key={id} component={Link} to={`/exercises/${id}`}
                    sx={{ borderRadius: 1.5, mb: 1, bgcolor: 'action.hover' }}
                  >
                    <ListItemText primary={id} slotProps={{ primary: { sx: { textTransform: 'capitalize', fontSize: '0.85rem' } } }} />
                  </ListItemButton>
                ))}
              </List>
            ) : (
              <Typography color="text.secondary">
                No favorites yet — heart an exercise in the library to save it here.
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
