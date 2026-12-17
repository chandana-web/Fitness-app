import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import SearchIcon from '@mui/icons-material/Search'

export default function SearchBar({ value, onChange, bodyParts = [], bodyPart, onBodyPartChange }) {
  return (
    <Paper sx={{ p: 2, mb: 4 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <TextField
          fullWidth
          placeholder="Search exercises (e.g. squat, curl, plank)..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />
        {bodyParts.length > 0 && (
          <FormControl sx={{ minWidth: { xs: '100%', sm: 200 } }}>
            <InputLabel id="body-part-label">Body part</InputLabel>
            <Select
              labelId="body-part-label"
              label="Body part"
              value={bodyPart}
              onChange={(e) => onBodyPartChange(e.target.value)}
              sx={{ textTransform: 'capitalize' }}
            >
              <MenuItem value="">All body parts</MenuItem>
              {bodyParts.map((bp) => (
                <MenuItem key={bp} value={bp} sx={{ textTransform: 'capitalize' }}>{bp}</MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      </Stack>
    </Paper>
  )
}
