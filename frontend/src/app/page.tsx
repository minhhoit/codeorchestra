'use client'

import { Container, Typography, Box, Grid, Card, CardContent, Button } from '@mui/material'
import { CloudQueue, Psychology, Speed, Security } from '@mui/icons-material'
import { useEffect, useState } from 'react'
import { WebSocketService } from '../services/websocket'

export default function Home() {
  const [connectionStatus, setConnectionStatus] = useState('disconnected')

  useEffect(() => {
    const ws = WebSocketService.getInstance()
    
    ws.on('connect', () => {
      setConnectionStatus('connected')
    })

    ws.on('disconnect', () => {
      setConnectionStatus('disconnected')
    })

    return () => {
      ws.disconnect()
    }
  }, [])

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom align="center">
          CodeOrchestra
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom align="center" color="text.secondary">
          Cloud Native Orchestration Platform
        </Typography>
        
        <Box sx={{ my: 4, p: 2, bgcolor: connectionStatus === 'connected' ? 'success.light' : 'warning.light', borderRadius: 1 }}>
          <Typography align="center">
            WebSocket Status: {connectionStatus}
          </Typography>
        </Box>

        <Grid container spacing={4} sx={{ mt: 4 }}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <CloudQueue color="primary" sx={{ fontSize: 40, mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  Cloud Native
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Built on GCP with Kubernetes (GKE) and Cloud Run for scalable, serverless architecture.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Psychology color="secondary" sx={{ fontSize: 40, mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  AI Powered
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Integrated with Claude AI via Python FastAPI agents for intelligent automation.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Speed color="success" sx={{ fontSize: 40, mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  Workflow Orchestration
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Temporal.io for reliable, scalable workflow management and execution.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Security color="error" sx={{ fontSize: 40, mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  Enterprise Ready
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  PostgreSQL, MongoDB, real-time WebSockets, and comprehensive testing with Jest, Pytest, and SonarQube.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
          <Button variant="contained" size="large" sx={{ mr: 2 }}>
            Get Started
          </Button>
          <Button variant="outlined" size="large">
            Learn More
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
