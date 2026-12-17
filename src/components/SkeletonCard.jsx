import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Skeleton from '@mui/material/Skeleton'

export default function SkeletonCard() {
  return (
    <Card>
      <Skeleton variant="rectangular" height={160} animation="wave" />
      <CardContent>
        <Skeleton variant="text" width="70%" height={28} animation="wave" />
        <Skeleton variant="text" width="45%" height={20} animation="wave" />
      </CardContent>
    </Card>
  )
}
