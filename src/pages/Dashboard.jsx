import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import { useAuth } from '../context/AuthContext.jsx'
import { brand } from '../theme.js'

const COLORS = [brand.lime, brand.cyan, brand.coral, '#ff9a5b', brand.limeDim, '#a78bfa']
const BODY_PARTS = ['back', 'chest', 'legs', 'shoulders', 'arms', 'core', 'cardio']

function logsKey(userId) { return `fitzz-logs-${userId}` }
function loadLogs(userId) {
  try { return JSON.parse(localStorage.getItem(logsKey(userId))) || [] } catch { return [] }
}
function saveLogs(userId, logs) { localStorage.setItem(logsKey(userId), JSON.stringify(logs)) }

export default function Dashboard() {
  const { user } = useAuth()
  const [logs, setLogs] = useState([])
  const [form, setForm] = useState({ bodyPart: 'chest', durationMin: 30, calories: 220 })

  useEffect(() => {
    if (user) setLogs(loadLogs(user.id))
  }, [user])

  const addLog = (e) => {
    e.preventDefault()
    const entry = {
      date: new Date().toISOString().slice(0, 10),
      bodyPart: form.bodyPart,
      durationMin: Number(form.durationMin),
      calories: Number(form.calories),
    }
    const next = [...logs, entry]
    setLogs(next)
    saveLogs(user.id, next)
    toast.success('Workout logged!')
  }

  const weeklyCalories = useMemo(() => {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = d.toISOString().slice(0, 10)
      const dayLogs = logs.filter((l) => l.date === key)
      days.push({ day: d.toLocaleDateString(undefined, { weekday: 'short' }), calories: dayLogs.reduce((s, l) => s + l.calories, 0) })
    }
    return days
  }, [logs])

  const cumulative = useMemo(() => {
    let running = 0
    return weeklyCalories.map((d) => { running += d.calories; return { day: d.day, total: running } })
  }, [weeklyCalories])

  const byBodyPart = useMemo(() => {
    const counts = {}
    logs.forEach((l) => { counts[l.bodyPart] = (counts[l.bodyPart] || 0) + 1 })
    return Object.entries(counts).map(([name, value]) => ({ name, value }))
  }, [logs])

  const totalWeekCalories = weeklyCalories.reduce((s, d) => s + d.calories, 0)
  const target = user?.profile.dailyCalorieTarget || 2200

  const gridStroke = 'currentColor'

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ mb: 1 }}>Your dashboard</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Log sessions and watch your weekly trends across duration, calories, and focus areas.
      </Typography>

      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Paper component="form" onSubmit={addLog} sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Log a workout</Typography>
            <Stack spacing={2}>
              <FormControl fullWidth>
                <InputLabel id="bodypart-label">Body part</InputLabel>
                <Select
                  labelId="bodypart-label" label="Body part" value={form.bodyPart}
                  onChange={(e) => setForm({ ...form, bodyPart: e.target.value })}
                  sx={{ textTransform: 'capitalize' }}
                >
                  {BODY_PARTS.map((bp) => <MenuItem key={bp} value={bp} sx={{ textTransform: 'capitalize' }}>{bp}</MenuItem>)}
                </Select>
              </FormControl>
              <TextField
                label="Duration (min)" type="number" fullWidth slotProps={{ htmlInput: { min: 1 } }}
                value={form.durationMin} onChange={(e) => setForm({ ...form, durationMin: e.target.value })}
              />
              <TextField
                label="Calories burned" type="number" fullWidth slotProps={{ htmlInput: { min: 1 } }}
                value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })}
              />
              <Button type="submit" variant="contained" color="primary">Add to log</Button>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
          <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Typography variant="caption" color="text.secondary">This week</Typography>
            <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '2rem', color: brand.lime }}>
              {totalWeekCalories}
            </Typography>
            <Typography variant="caption" color="text.secondary">kcal burned · target {target} kcal/day</Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
          <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Typography variant="caption" color="text.secondary">Sessions logged</Typography>
            <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '2rem', color: brand.lime }}>
              {logs.length}
            </Typography>
            <Typography variant="caption" color="text.secondary">All-time, on this device</Typography>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Calories burned — last 7 days</Typography>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={weeklyCalories}>
                <CartesianGrid strokeDasharray="3 3" stroke="#8884" />
                <XAxis dataKey="day" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="calories" fill={brand.lime} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Cumulative calories this week</Typography>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={cumulative}>
                <CartesianGrid strokeDasharray="3 3" stroke="#8884" />
                <XAxis dataKey="day" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="total" stroke={brand.cyan} strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid size={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Focus area distribution</Typography>
            {byBodyPart.length === 0 ? (
              <Typography color="text.secondary" textAlign="center" sx={{ py: 4 }}>
                Log a few workouts to see your split.
              </Typography>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={byBodyPart} dataKey="value" nameKey="name" outerRadius={100} label>
                    {byBodyPart.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
