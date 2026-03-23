import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from '@mui/material'
import CodeIcon from '@mui/icons-material/Code'
import PaletteIcon from '@mui/icons-material/Palette'
import SpeedIcon from '@mui/icons-material/Speed'
import StorageIcon from '@mui/icons-material/Storage'

const features = [
  { icon: <CodeIcon />, title: 'TypeScript', desc: 'Fully typed with TypeScript for a great DX.' },
  { icon: <PaletteIcon />, title: 'Material UI v6', desc: 'Beautiful components out of the box.' },
  { icon: <SpeedIcon />, title: 'Vite', desc: 'Lightning-fast dev server and build.' },
  { icon: <StorageIcon />, title: 'React Router v6', desc: 'Client-side routing with nested routes.' },
]

const stack = ['React 18', 'TypeScript', 'Material UI v6', 'MUI Icons', 'React Router v6', 'Vite 5']

export default function About() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        About
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        A minimal React template with Material UI and routing — ready to build on.
      </Typography>

      <Stack spacing={3} maxWidth={700}>
        <Card elevation={2}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Tech Stack
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {stack.map((item) => (
                <Chip key={item} label={item} color="primary" variant="outlined" />
              ))}
            </Box>
          </CardContent>
        </Card>

        <Card elevation={2}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Features
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Stack spacing={2}>
              {features.map(({ icon, title, desc }) => (
                <Box key={title} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                  <Box sx={{ color: 'primary.main', mt: 0.5 }}>{icon}</Box>
                  <Box>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {desc}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  )
}
