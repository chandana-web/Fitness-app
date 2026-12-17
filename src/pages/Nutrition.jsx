import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'
import CloseIcon from '@mui/icons-material/Close'
import AddIcon from '@mui/icons-material/Add'
import { fetchNutritionForItem } from '../services/nutritionApi.js'
import { brand } from '../theme.js'

const COLORS = [brand.lime, brand.cyan, brand.coral]

const UNITS = ['piece', 'gm', 'ml']

export default function Nutrition() {
  const [food, setFood] = useState('')
  const [unit, setUnit] = useState('gm')
  const [quantity, setQuantity] = useState(0)
  const [items, setItems] = useState([])
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState(null)

  const handleAdd = async (e) => {
    e.preventDefault()
    const foodName = food.trim().toLowerCase()
    if (!foodName || !quantity || Number(quantity) <= 0) return

    setAdding(true)
    setError(null)
    try {
      const result = await fetchNutritionForItem({ food: foodName, unit, quantity: Number(quantity) })
      if (!result) {
        toast.warn(`Couldn't find nutrition data for "${foodName}" — try a different name.`)
        return
      }
      setItems((prev) => [...prev, { id: crypto.randomUUID(), ...result }])
      setFood('')
      toast.success(`Added ${result.name}`)
    } catch (err) {
      setError(err.message)
      toast.error('Nutrition lookup failed. Check your USDA API key.')
    } finally {
      setAdding(false)
    }
  }

  const removeItem = (id) => setItems((prev) => prev.filter((it) => it.id !== id))

  const totals = useMemo(
    () =>
      items.reduce(
        (acc, f) => ({
          calories: acc.calories + f.calories,
          protein: acc.protein + f.protein,
          carbs: acc.carbs + f.carbs,
          fat: acc.fat + f.fat,
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 }
      ),
    [items]
  )

  const macroData = [
    { name: 'Protein', value: totals.protein },
    { name: 'Carbs', value: totals.carbs },
    { name: 'Fat', value: totals.fat },
  ]
  const hasMacros = totals.protein + totals.carbs + totals.fat > 0

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ mb: 1 }}>Nutrition lookup</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Add what you ate one item at a time — each gets its own breakdown, and the totals update as you go.
      </Typography>

      <Paper component="form" onSubmit={handleAdd} sx={{ p: 2.5, mb: 4 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, sm: 5 }}>
            <TextField
              label="Food item" placeholder="e.g. chicken breast" fullWidth required
              value={food}
              onChange={(e) => setFood(e.target.value)}
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 3 }}>
            <TextField
              label="Quantity" type="number" fullWidth required
              slotProps={{ htmlInput: { min: 0, step: 1 } }}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 2 }}>
            <FormControl fullWidth>
              <InputLabel id="unit-label">Unit</InputLabel>
              <Select labelId="unit-label" label="Unit" value={unit} onChange={(e) => setUnit(e.target.value)}>
                {UNITS.map((u) => <MenuItem key={u} value={u}>{u}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 2 }}>
            <Button
              type="submit" variant="contained" color="primary" fullWidth size="large"
              disabled={adding || !food.trim()}
              startIcon={adding ? <CircularProgress size={16} color="inherit" /> : <AddIcon />}
            >
              {adding ? 'Adding…' : 'Add'}
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      {items.length === 0 && !error && (
        <Typography color="text.secondary" textAlign="center" sx={{ py: 6 }}>
          No items added yet — search a food above and hit Add.
        </Typography>
      )}

      {items.length > 0 && (
        <>
          <Paper sx={{ p: 3, mb: 3.5 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Total nutrition</Typography>
            <Grid container spacing={3} alignItems="center">
              <Grid size={{ xs: 12, sm: 6 }}>
                {hasMacros ? (
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie data={macroData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                        {macroData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <Box sx={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography color="text.secondary" variant="body2">Add macros to see the split</Typography>
                  </Box>
                )}
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Grid container spacing={2} textAlign="center">
                  {[
                    ['kcal total', totals.calories],
                    ['protein', `${totals.protein}g`],
                    ['carbs', `${totals.carbs}g`],
                    ['fat', `${totals.fat}g`],
                  ].map(([label, value]) => (
                    <Grid key={label} size={6}>
                      <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.6rem', color: brand.lime }}>
                        {value}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        {label}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Paper>

          <Typography variant="subtitle1" sx={{ mb: 2 }}>Added items ({items.length})</Typography>
          <Grid container spacing={2}>
            {items.map((f) => (
              <Grid key={f.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Paper className="rise-in" sx={{ p: 2, position: 'relative' }}>
                  <IconButton
                    size="small" onClick={() => removeItem(f.id)} aria-label="Remove item"
                    sx={{ position: 'absolute', top: 6, right: 6 }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>

                  <Typography variant="subtitle1" sx={{ textTransform: 'capitalize', pr: 4 }}>{f.name}</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
                    {f.servingQty} {f.servingUnit}
                  </Typography>

                  <Grid container spacing={1} textAlign="center">
                    {[
                      ['kcal', f.calories, brand.coral],
                      ['protein', `${f.protein}g`, brand.lime],
                      ['carbs', `${f.carbs}g`, brand.cyan],
                      ['fat', `${f.fat}g`, '#ff9a5b'],
                    ].map(([label, value, color]) => (
                      <Grid key={label} size={3}>
                        <Typography sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.95rem', color }}>
                          {value}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem', textTransform: 'uppercase' }}>
                          {label}
                        </Typography>
                      </Grid>
                    ))}
                  </Grid>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </Container>
  )
}