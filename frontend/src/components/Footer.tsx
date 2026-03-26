'use client'

import { Box, Typography, Link } from '@mui/material'

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) => theme.palette.grey[100],
        textAlign: 'center',
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {'© '}
        {new Date().getFullYear()}{' '}
        <Link color="inherit" href="https://github.com/minhhoit/codeorchestra">
          CodeOrchestra
        </Link>
        {' — Cloud Native Orchestration Platform'}
      </Typography>
    </Box>
  )
}
