'use client'

import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import { CloudQueue } from '@mui/icons-material'

export default function Navbar() {
  return (
    <AppBar position="static" elevation={1}>
      <Toolbar>
        <CloudQueue sx={{ mr: 1 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          CodeOrchestra
        </Typography>
        <Box>
          <Button color="inherit" href="/workflows">
            Workflows
          </Button>
          <Button color="inherit" href="/ai">
            AI Assistant
          </Button>
          <Button color="inherit" href="/users">
            Users
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
