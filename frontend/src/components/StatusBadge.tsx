'use client'

import { Chip } from '@mui/material'

interface StatusBadgeProps {
  status: string
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const getColor = (): 'success' | 'warning' | 'error' | 'info' | 'default' => {
    switch (status.toLowerCase()) {
      case 'connected':
      case 'healthy':
      case 'completed':
        return 'success'
      case 'running':
      case 'pending':
        return 'info'
      case 'disconnected':
      case 'warning':
        return 'warning'
      case 'failed':
      case 'error':
        return 'error'
      default:
        return 'default'
    }
  }

  return <Chip label={status} color={getColor()} size="small" />
}
