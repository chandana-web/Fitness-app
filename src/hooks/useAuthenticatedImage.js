import { useEffect, useState } from 'react'
import axios from 'axios'

const EXERCISEDB_HOST = import.meta.env.VITE_EXERCISEDB_HOST || 'exercisedb.p.rapidapi.com'
const EXERCISEDB_KEY = import.meta.env.VITE_EXERCISEDB_KEY

/**
 * ExerciseDB's gifUrl points at a CDN that requires the same RapidAPI
 * key/host headers to serve the file. A plain `<img src>` can't attach
 * custom headers, so the browser's request gets rejected and the image
 * never renders — with no visible error.
 *
 * This fetches the image as a blob (with the right headers) and hands back
 * a local object URL that a normal <img>/<CardMedia> can use directly.
 */
export function useAuthenticatedImage(url) {
  const [src, setSrc] = useState(null)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(!!url)

  useEffect(() => {
    if (!url) {
      setSrc(null)
      setError(false)
      setLoading(false)
      return
    }

    let cancelled = false
    let objectUrl = null
    setLoading(true)
    setError(false)

    axios
      .get(url, {
        responseType: 'blob',
        headers: {
          'X-RapidAPI-Key': EXERCISEDB_KEY,
          'X-RapidAPI-Host': EXERCISEDB_HOST,
        },
      })
      .then((res) => {
        if (cancelled) return
        objectUrl = URL.createObjectURL(res.data)
        setSrc(objectUrl)
      })
      .catch((err) => {
        console.warn('Failed to load exercise image:', url, err)
        if (!cancelled) setError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [url])

  return { src, error, loading }
}