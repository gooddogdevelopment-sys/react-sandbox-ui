import {
  Box,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import PeopleIcon from '@mui/icons-material/People'
import SettingsIcon from '@mui/icons-material/Settings'
import InfoIcon from '@mui/icons-material/Info'
import { useLocation, useNavigate } from 'react-router-dom'

interface SidebarProps {
  drawerWidth: number
  mobileOpen: boolean
  onClose: () => void
}

const navItems = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { label: 'Users', icon: <PeopleIcon />, path: '/users' },
]

const secondaryItems = [
  { label: 'Settings', icon: <SettingsIcon />, path: '/settings' },
  { label: 'About', icon: <InfoIcon />, path: '/about' },
]

function DrawerContent() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const NavList = ({ items }: { items: typeof navItems }) => (
    <List>
      {items.map(({ label, icon, path }) => (
        <ListItem key={path} disablePadding>
          <ListItemButton
            selected={pathname === path}
            onClick={() => navigate(path)}
            sx={{
              '&.Mui-selected': {
                bgcolor: 'primary.light',
                color: 'primary.contrastText',
                '& .MuiListItemIcon-root': { color: 'primary.contrastText' },
                '&:hover': { bgcolor: 'primary.main' },
              },
            }}
          >
            <ListItemIcon>{icon}</ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  )

  return (
    <Box>
      <Toolbar>
        <Typography variant="h6" fontWeight="bold" color="primary">
          MyApp
        </Typography>
      </Toolbar>
      <Divider />
      <NavList items={navItems} />
      <Divider />
      <NavList items={secondaryItems} />
    </Box>
  )
}

export default function Sidebar({ drawerWidth, mobileOpen, onClose }: SidebarProps) {
  return (
    <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { width: drawerWidth },
        }}
      >
        <DrawerContent />
      </Drawer>

      {/* Desktop drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
        }}
        open
      >
        <DrawerContent />
      </Drawer>
    </Box>
  )
}
