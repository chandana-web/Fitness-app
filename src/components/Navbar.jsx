import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Avatar from '@mui/material/Avatar'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import LightModeIcon from '@mui/icons-material/LightMode'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import BoltIcon from '@mui/icons-material/Bolt'
import { useAuth } from '../context/AuthContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { brand } from '../theme.js'


const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/exercises', label: 'Library' },
  { to: '/nutrition', label: 'Nutrition' },
  { to: '/plan', label: 'Plan' },
  { to: '/dashboard', label: 'Dashboard' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)

  const navLinkSx = ({ isActive }) => ({
    color: isActive ? '#0b0e11' : 'text.secondary',
    backgroundColor: isActive ? brand.lime : 'transparent',
    borderRadius: 999,
    px: 2,
    '&:hover': { backgroundColor: isActive ? brand.lime : 'action.hover' },
  })

  return (
    <AppBar position="sticky" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ height: 72, gap: 2 }}>
          <Typography
            component={NavLink}
            to="/"
            variant="h6"
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0, color: 'text.primary' }}
          >
            <BoltIcon sx={{ color: brand.lime }} /> SB Fitzz
          </Typography>

          <Box sx={{ flex: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: 0.5 }}>
            {links.map((l) => (
              <Button key={l.to} component={NavLink} to={l.to} end={l.end?.toString()} sx={navLinkSx}>
                {l.label}
              </Button>
            ))}
          </Box>

          <Box sx={{ flex: { xs: 1, md: 0 }, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 1 }}>
            <IconButton onClick={toggleTheme} aria-label="Toggle theme" size="small">
              {theme === 'dark' ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
            </IconButton>

            {user ? (
              <>
                <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} size="small">
                  <Avatar sx={{ width: 34, height: 34, bgcolor: brand.lime, color: '#0b0e11', fontWeight: 700 }}>
                    {user.name.charAt(0).toUpperCase()}
                  </Avatar>
                </IconButton>
                <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={() => setAnchorEl(null)}>
                  <MenuItem onClick={() => { setAnchorEl(null); navigate('/profile') }}>Profile</MenuItem>
                  <MenuItem onClick={() => { setAnchorEl(null); navigate('/dashboard') }}>Dashboard</MenuItem>
                  <MenuItem
                    onClick={() => { setAnchorEl(null); logout(); navigate('/') }}
                    sx={{ color: 'secondary.main' }}
                  >
                    Log out
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Button variant="contained" color="primary" size="small" onClick={() => navigate('/login')}>
                Log in
              </Button>
            )}

            <IconButton
              sx={{ display: { xs: 'inline-flex', md: 'none' } }}
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 240, pt: 1 }} role="presentation">
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
            <IconButton onClick={() => setDrawerOpen(false)}><CloseIcon /></IconButton>
          </Box>
          <List>
            {links.map((l) => (
              <ListItemButton
                key={l.to}
                component={NavLink}
                to={l.to}
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemText primary={l.label} />
              </ListItemButton>
            ))}
            {user && (
              <ListItemButton component={NavLink} to="/profile" onClick={() => setDrawerOpen(false)}>
                <ListItemText primary="Profile" />
              </ListItemButton>
            )}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}
