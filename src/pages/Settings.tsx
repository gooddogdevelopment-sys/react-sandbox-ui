import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControlLabel,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'

export default function Settings() {
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [emailUpdates, setEmailUpdates] = useState(true)

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Settings
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={3}>
        Manage your preferences and account settings.
      </Typography>

      <Stack spacing={3} maxWidth={600}>
        <Card elevation={2}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Profile
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Stack spacing={2}>
              <TextField label="Display Name" defaultValue="John Doe" fullWidth size="small" />
              <TextField label="Email" defaultValue="john@example.com" fullWidth size="small" />
              <Button variant="contained" sx={{ alignSelf: 'flex-start' }}>
                Save Changes
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Card elevation={2}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Preferences
            </Typography>
            <Divider sx={{ mb: 1 }} />
            <FormControlLabel
              control={
                <Switch
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                />
              }
              label="Enable notifications"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={emailUpdates}
                  onChange={(e) => setEmailUpdates(e.target.checked)}
                />
              }
              label="Email updates"
            />
            <FormControlLabel
              control={
                <Switch checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />
              }
              label="Dark mode (demo only)"
            />
          </CardContent>
        </Card>

        <Card elevation={2}>
          <CardContent>
            <Typography variant="h6" gutterBottom color="error">
              Danger Zone
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Typography variant="body2" color="text.secondary" mb={2}>
              Permanently delete your account and all associated data.
            </Typography>
            <Button variant="outlined" color="error">
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  )
}
