import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Alert from '@mui/material/Alert'
import SearchBar from '../components/SearchBar.jsx'
import ExerciseCard from '../components/ExerciseCard.jsx'
import SkeletonCard from '../components/SkeletonCard.jsx'
import Pagination from '../components/Pagination.jsx'
import { fetchBodyParts, fetchExercises } from '../services/exerciseApi.js'
import { useDebounce } from '../hooks/useDebounce.js'
import { useSearchParams } from 'react-router-dom'

const PAGE_SIZE = 12

export default function ExerciseLibrary() {
  const [searchParams] = useSearchParams()
  const [allExercises, setAllExercises] = useState([])
  const [bodyParts, setBodyParts] = useState([])
  // const [bodyPart, setBodyPart] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [bodyPart, setBodyPart] = useState(searchParams.get('bodyPart') || '')

  const debouncedSearch = useDebounce(search, 400)

  useEffect(() => {
    fetchBodyParts().then(setBodyParts)
  }, [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    fetchExercises({ bodyPart })
      .then((data) => {
        if (cancelled) return
        setAllExercises(data)
        if (data.length === 0) {
          toast.warn('No live exercise data — check your API keys in .env')
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => !cancelled && setLoading(false))
    return () => { cancelled = true }
  }, [bodyPart])

  useEffect(() => setPage(1), [debouncedSearch, bodyPart])

  const filtered = useMemo(() => {
    if (!debouncedSearch) return allExercises
    const q = debouncedSearch.toLowerCase()
    return allExercises.filter((e) => e.name.toLowerCase().includes(q))
  }, [allExercises, debouncedSearch])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ mb: 1 }}>Exercise library</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Search, filter, and browse exercises sourced live from ExerciseDB and API Ninjas.
      </Typography>

      <SearchBar
        value={search}
        onChange={setSearch}
        bodyParts={bodyParts}
        bodyPart={bodyPart}
        onBodyPartChange={setBodyPart}
      />

      {error && <Alert severity="error" sx={{ mb: 3 }}>Couldn't load exercises: {error}</Alert>}

      <Grid container spacing={2.5}>
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <Grid key={i} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}><SkeletonCard /></Grid>
            ))
          : pageItems.map((ex) => (
              <Grid key={ex.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}><ExerciseCard exercise={ex} /></Grid>
            ))}
      </Grid>

      {!loading && filtered.length === 0 && !error && (
        <Typography textAlign="center" color="text.secondary" sx={{ py: 6 }}>
          No exercises match "{debouncedSearch}". Try a different term.
        </Typography>
      )}

      {!loading && <Pagination page={page} totalPages={totalPages} onChange={setPage} />}
    </Container>
  )
}
