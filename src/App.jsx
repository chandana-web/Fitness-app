import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import PulseDivider from './components/PulseDivider.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Login = lazy(() => import('./pages/Login.jsx'))
const Register = lazy(() => import('./pages/Register.jsx'))
const ExerciseLibrary = lazy(() => import('./pages/ExerciseLibrary.jsx'))
const ExerciseDetail = lazy(() => import('./pages/ExerciseDetail.jsx'))
const Nutrition = lazy(() => import('./pages/Nutrition.jsx'))
const PlanGenerator = lazy(() => import('./pages/PageGenerator.jsx'))
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const Profile = lazy(() => import('./pages/Profile.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function RouteFallback() {
  return (
    <Container maxWidth="sm" sx={{ py: 12, display: 'flex', justifyContent: 'center' }}>
      <PulseDivider />
    </Container>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <Box component="main" sx={{ flex: 1 }}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/exercises" element={<ExerciseLibrary />} />
            <Route path="/exercises/:id" element={<ExerciseDetail />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route
              path="/plan"
              element={
                <ProtectedRoute>
                  <PlanGenerator />
              </ProtectedRoute>
             }
           />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Box>
      <Footer />
    </>
  )
}
