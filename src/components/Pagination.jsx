import Box from '@mui/material/Box'
import MuiPagination from '@mui/material/Pagination'

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}>
      <MuiPagination
        count={totalPages}
        page={page}
        onChange={(_, p) => onChange(p)}
        color="primary"
        shape="rounded"
        size="large"
      />
    </Box>
  )
}
