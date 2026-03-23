import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
} from '@mui/material'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import PeopleIcon from '@mui/icons-material/People'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'

const stats = [
  { label: 'Total Users', value: '1,284', icon: <PeopleIcon fontSize="large" />, color: '#1976d2' },
  { label: 'Revenue', value: '$24,500', icon: <AttachMoneyIcon fontSize="large" />, color: '#2e7d32' },
  { label: 'Orders', value: '342', icon: <ShoppingCartIcon fontSize="large" />, color: '#ed6c02' },
  { label: 'Growth', value: '+12%', icon: <TrendingUpIcon fontSize="large" />, color: '#9c27b0' },
]

export default function Dashboard() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Welcome back! Here's an overview of your metrics.
      </Typography>

      <Grid container spacing={3}>
        {stats.map(({ label, value, icon, color }) => (
          <Grid item xs={12} sm={6} md={3} key={label}>
            <Card elevation={2}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: `${color}20`,
                    color,
                    display: 'flex',
                  }}
                >
                  {icon}
                </Box>
                <Box>
                  <Typography variant="h5" fontWeight="bold">
                    {value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {label}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} mt={1}>
        <Grid item xs={12} md={8}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              {['User Alice signed up', 'Order #1042 completed', 'New comment on post', 'Server restarted'].map(
                (item, i) => (
                  <Box key={i} sx={{ py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                    <Typography variant="body2">{item}</Typography>
                  </Box>
                ),
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Stats
              </Typography>
              {[
                { label: 'Active sessions', value: '42' },
                { label: 'Pending tasks', value: '7' },
                { label: 'Open tickets', value: '3' },
                { label: 'Uptime', value: '99.9%' },
              ].map(({ label, value }) => (
                <Box key={label} sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    {label}
                  </Typography>
                  <Typography variant="body2" fontWeight="bold">
                    {value}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
