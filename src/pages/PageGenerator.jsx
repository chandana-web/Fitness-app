import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import { useAuth } from '../context/AuthContext.jsx'
import { brand } from '../theme.js'
import { generatePlan, getWorkoutSplit, ACTIVITY_LABELS } from '../utils/pageGenerator.js'

const DURATIONS = [
  { value: 1, label: '1 month' },
  { value: 3, label: '3 months' },
  { value: 6, label: '6 months' },
  { value: 12, label: '1 year' },
]

export default function PlanGenerator() {
  const { user } = useAuth()

  const [form, setForm] = useState({
    direction: 'lose',
    amountKg: 5,
    durationMonths: 3,
    weightKg: user?.profile?.weightKg || 70,
    heightCm: user?.profile?.heightCm || 175,
    age: 25,
    gender: 'male',
    activityLevel: 'moderate',
  })

  const [plan, setPlan] = useState(null)
  const [view, setView] = useState('weekly')

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleGenerate = (e) => {
    e.preventDefault()
    const result = generatePlan({
      ...form,
      amountKg: Number(form.amountKg),
      durationMonths: Number(form.durationMonths),
      weightKg: Number(form.weightKg),
      heightCm: Number(form.heightCm),
      age: Number(form.age),
    })
    setPlan(result)
  }

  const workoutSplit = useMemo(() => (plan ? getWorkoutSplit(plan.direction) : []), [plan])

  const weeklyCalorieTotal = plan ? plan.dailyCalories * 7 : 0
  const weeklyProteinTotal = plan ? plan.proteinG * 7 : 0
  const weeklyCarbTotal = plan ? plan.carbG * 7 : 0
  const weeklyFatTotal = plan ? plan.fatG * 7 : 0

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ mb: 1 }}>Diet &amp; workout plan</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Set your goal and timeline — we'll build a calorie target, macro split, and weekly training
        split around it, with weekly and monthly views.
      </Typography>

      <Paper component="form" onSubmit={handleGenerate} sx={{ p: 3.5, mb: 4 }}>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FormControl fullWidth>
              <InputLabel id="direction-label">Goal</InputLabel>
              <Select labelId="direction-label" label="Goal" value={form.direction} onChange={handleChange('direction')}>
                <MenuItem value="lose">Lose weight</MenuItem>
                <MenuItem value="gain">Gain weight</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <TextField
              label="Amount (kg)" type="number" fullWidth required
              slotProps={{ htmlInput: { min: 0.5, step: 0.5 } }}
              value={form.amountKg} onChange={handleChange('amountKg')}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FormControl fullWidth>
              <InputLabel id="duration-label">Duration</InputLabel>
              <Select labelId="duration-label" label="Duration" value={form.durationMonths} onChange={handleChange('durationMonths')}>
                {DURATIONS.map((d) => <MenuItem key={d.value} value={d.value}>{d.label}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FormControl fullWidth>
              <InputLabel id="gender-label">Gender</InputLabel>
              <Select labelId="gender-label" label="Gender" value={form.gender} onChange={handleChange('gender')}>
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
            <TextField label="Current weight (kg)" type="number" fullWidth required value={form.weightKg} onChange={handleChange('weightKg')} />
          </Grid>
          <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
            <TextField label="Height (cm)" type="number" fullWidth required value={form.heightCm} onChange={handleChange('heightCm')} />
          </Grid>
          <Grid size={{ xs: 6, sm: 4, md: 2.4 }}>
            <TextField label="Age" type="number" fullWidth required value={form.age} onChange={handleChange('age')} />
          </Grid>
          <Grid size={{ xs: 12, md: 4.8 }}>
            <FormControl fullWidth>
              <InputLabel id="activity-label">Activity level</InputLabel>
              <Select labelId="activity-label" label="Activity level" value={form.activityLevel} onChange={handleChange('activityLevel')}>
                {Object.entries(ACTIVITY_LABELS).map(([key, label]) => (
                  <MenuItem key={key} value={key}>{label}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid size={12}>
            <Button type="submit" variant="contained" color="primary" size="large">
              Generate plan
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {plan && (
        <>
          {plan.warning && <Alert severity="warning" sx={{ mb: 3 }}>{plan.warning}</Alert>}

          <Grid container spacing={2} sx={{ mb: 3 }}>
            {[
              ['BMR', `${plan.bmr} kcal`],
              ['TDEE (maintenance)', `${plan.tdee} kcal`],
              ['Daily target', `${plan.dailyCalories} kcal`],
              ['Realistic timeline', `${plan.achievableMonths} mo`],
            ].map(([label, value]) => (
              <Grid key={label} size={{ xs: 6, md: 3 }}>
                <Paper sx={{ p: 2.5, textAlign: 'center' }}>
                  <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.4rem', color: brand.lime }}>
                    {value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">{label}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <ToggleButtonGroup value={view} exclusive onChange={(_, v) => v && setView(v)} color="primary">
              <ToggleButton value="weekly">Weekly</ToggleButton>
              <ToggleButton value="monthly">Monthly</ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {view === 'weekly' && (
            <>
              <Paper sx={{ p: 3, mb: 3.5 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>Daily nutrition target</Typography>
                <Grid container spacing={2} textAlign="center">
                  {[
                    ['kcal / day', plan.dailyCalories],
                    ['protein / day', `${plan.proteinG}g`],
                    ['carbs / day', `${plan.carbG}g`],
                    ['fat / day', `${plan.fatG}g`],
                  ].map(([label, value]) => (
                    <Grid key={label} size={{ xs: 6, sm: 3 }}>
                      <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.3rem', color: brand.cyan }}>{value}</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase' }}>{label}</Typography>
                    </Grid>
                  ))}
                </Grid>
                <Divider sx={{ my: 2 }} />
                <Typography variant="body2" color="text.secondary">
                  Weekly totals: <b>{weeklyCalorieTotal} kcal</b> · {weeklyProteinTotal}g protein ·{' '}
                  {weeklyCarbTotal}g carbs · {weeklyFatTotal}g fat
                </Typography>
              </Paper>

              <Typography variant="subtitle1" sx={{ mb: 2 }}>This week's training split</Typography>
              <Grid container spacing={2}>
                {workoutSplit.map((d) => (
                  <Grid key={d.day} size={{ xs: 12, sm: 6, md: 4 }}>
                    <Paper sx={{ p: 2.5 }}>
                      <Chip
                        label={d.day} size="small"
                        sx={{ mb: 1.5, bgcolor: `${brand.lime}20`, color: brand.limeDim, fontWeight: 700 }}
                      />
                      <Typography variant="subtitle2" sx={{ mb: 1.5 }}>{d.focus}</Typography>
                      {d.bodyPart ? (
                        <Button
                          component={Link} to={`/exercises?bodyPart=${encodeURIComponent(d.bodyPart)}`}
                          size="small" variant="outlined"
                        >
                          Browse exercises
                        </Button>
                      ) : (
                        <Typography variant="caption" color="text.secondary">Recovery day — light movement optional</Typography>
                      )}
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </>
          )}

          {view === 'monthly' && (
            <>
              <Paper sx={{ p: 3, mb: 3.5 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>Projected weight over time</Typography>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={plan.weeksProjection}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#8884" />
                    <XAxis dataKey="week" label={{ value: 'Week', position: 'insideBottom', offset: -4 }} fontSize={12} />
                    <YAxis domain={['auto', 'auto']} fontSize={12} />
                    <Tooltip formatter={(v) => [`${v} kg`, 'Weight']} labelFormatter={(w) => `Week ${w}`} />
                    <Line type="monotone" dataKey="weight" stroke={brand.cyan} strokeWidth={3} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </Paper>

              <Typography variant="subtitle1" sx={{ mb: 2 }}>Monthly milestones</Typography>
              <Grid container spacing={2} sx={{ mb: 3.5 }}>
                {plan.monthlyMilestones.map((m) => (
                  <Grid key={m.month} size={{ xs: 6, sm: 4, md: 3 }}>
                    <Paper sx={{ p: 2.5, textAlign: 'center' }}>
                      <Typography variant="caption" color="text.secondary">Month {m.month}</Typography>
                      <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.3rem', color: brand.lime }}>
                        {m.weight} kg
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>

              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>Monthly nutrition average</Typography>
                <Stack direction="row" spacing={4} flexWrap="wrap" useFlexGap>
                  <Box>
                    <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.3rem', color: brand.coral }}>
                      {plan.dailyCalories * 30}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">kcal / month</Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.3rem' }}>{plan.proteinG}g</Typography>
                    <Typography variant="caption" color="text.secondary">protein / day</Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.3rem' }}>{plan.carbG}g</Typography>
                    <Typography variant="caption" color="text.secondary">carbs / day</Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.3rem' }}>{plan.fatG}g</Typography>
                    <Typography variant="caption" color="text.secondary">fat / day</Typography>
                  </Box>
                </Stack>
              </Paper>
            </>
          )}

          <Alert severity="info" sx={{ mt: 4 }}>
            This plan is an estimate based on standard formulas (Mifflin-St Jeor), not medical advice.
            Check with a doctor or dietitian before starting a new diet or training program, especially
            if you have an existing health condition.
          </Alert>
        </>
      )}
    </Container>
  )
}