import axios from 'axios'

const JSON_URL = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json'
const IMAGE_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises'

// In-memory cache so we only fetch the ~800-exercise dataset once per session,
// not on every page navigation.
let cachedRaw = null
let cachedPromise = null

async function fetchAllRaw() {
  if (cachedRaw) return cachedRaw
  if (!cachedPromise) {
    cachedPromise = axios.get(JSON_URL).then((res) => {
      cachedRaw = res.data
      return cachedRaw
    })
  }
  return cachedPromise
}

/** Normalizes a free-exercise-db record to the app's shared exercise shape. */
function normalize(e) {
  const primaryMuscle = e.primaryMuscles?.[0] || e.category
  return {
    id: e.id,
    name: e.name,
    bodyPart: primaryMuscle,
    target: (e.primaryMuscles && e.primaryMuscles.length > 0) ? e.primaryMuscles.join(', ') : e.category,
    equipment: e.equipment || 'none',
    gifUrl: e.images?.[0] ? `${IMAGE_BASE}/${e.images[0]}` : null,
    images: (e.images || []).map((img) => `${IMAGE_BASE}/${img}`),
    instructions: e.instructions || [],
    secondaryMuscles: e.secondaryMuscles || [],
    level: e.level,
    category: e.category,
    source: 'free-exercise-db',
  }
}

/** Returns the distinct primary-muscle groups present in the dataset, for the filter dropdown. */
export async function fetchBodyParts() {
  const all = await fetchAllRaw()
  const muscles = new Set()
  all.forEach((e) => {
    if (e.primaryMuscles?.length) e.primaryMuscles.forEach((m) => muscles.add(m))
    else if (e.category) muscles.add(e.category)
  })
  return Array.from(muscles).sort()
}

/**
 * Fetches exercises, optionally filtered by body part / muscle and a search term.
 * Everything is filtered client-side against the cached full dataset.
 */
export async function fetchExercises({ bodyPart = '', search = '' } = {}) {
  const all = await fetchAllRaw()
  let results = all.map(normalize)

  if (bodyPart) {
    results = results.filter((e) => e.bodyPart === bodyPart)
  }
  if (search) {
    const q = search.toLowerCase()
    results = results.filter((e) => e.name.toLowerCase().includes(q))
  }
  return results
}

export async function fetchExerciseById(id) {
  const all = await fetchAllRaw()
  const match = all.find((e) => e.id === id)
  return match ? normalize(match) : null
}