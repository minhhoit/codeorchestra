import { render, screen } from '@testing-library/react'
import Home from '../src/app/page'

// Mock WebSocket
jest.mock('../src/services/websocket', () => ({
  WebSocketService: {
    getInstance: jest.fn(() => ({
      on: jest.fn(),
      disconnect: jest.fn(),
    })),
  },
}))

describe('Home Page', () => {
  it('renders the main heading', () => {
    render(<Home />)
    const heading = screen.getByText('CodeOrchestra')
    expect(heading).toBeInTheDocument()
  })

  it('renders all feature cards', () => {
    render(<Home />)
    expect(screen.getByText('Cloud Native')).toBeInTheDocument()
    expect(screen.getByText('AI Powered')).toBeInTheDocument()
    expect(screen.getByText('Workflow Orchestration')).toBeInTheDocument()
    expect(screen.getByText('Enterprise Ready')).toBeInTheDocument()
  })

  it('renders action buttons', () => {
    render(<Home />)
    expect(screen.getByText('Get Started')).toBeInTheDocument()
    expect(screen.getByText('Learn More')).toBeInTheDocument()
  })
})
