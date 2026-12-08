import { render, screen } from '@testing-library/react'
import { PressContact } from './PressContact'

describe('PressContact Component', () => {
  const mockProps = {
    title: 'Press Enquiries',
    description:
      'For media requests, interview opportunities, or additional information, please contact:',
    email: 'kontakt@autocapgroup.se',
  }

  describe('Content Rendering', () => {
    it('renders title', () => {
      render(<PressContact {...mockProps} />)
      expect(screen.getByText(mockProps.title)).toBeInTheDocument()
    })

    it('renders description', () => {
      render(<PressContact {...mockProps} />)
      expect(screen.getByText(mockProps.description)).toBeInTheDocument()
    })

    it('renders email', () => {
      render(<PressContact {...mockProps} />)
      expect(screen.getByText(mockProps.email)).toBeInTheDocument()
    })

    it('title is h2 heading', () => {
      render(<PressContact {...mockProps} />)
      const title = screen.getByRole('heading', { level: 2 })
      expect(title).toHaveTextContent(mockProps.title)
    })
  })

  describe('Email Link', () => {
    it('email is a clickable link', () => {
      render(<PressContact {...mockProps} />)
      const emailLink = screen.getByText(mockProps.email)
      expect(emailLink.tagName).toBe('A')
    })

    it('email link has correct mailto href', () => {
      render(<PressContact {...mockProps} />)
      const emailLink = screen.getByText(mockProps.email)
      expect(emailLink).toHaveAttribute('href', `mailto:${mockProps.email}`)
    })

    it('email link is emphasized', () => {
      render(<PressContact {...mockProps} />)
      const emailLink = screen.getByText(mockProps.email)
      expect(emailLink).toHaveClass('font-semibold')
    })
  })

  describe('Icon', () => {
    it('displays Mail icon', () => {
      const { container } = render(<PressContact {...mockProps} />)
      const icon = container.querySelector('svg.lucide-mail')
      expect(icon).toBeInTheDocument()
    })

  })

  describe('Styling', () => {

  })

  describe('Layout', () => {
    it('uses flexbox layout', () => {
      const { container } = render(<PressContact {...mockProps} />)
      const layout = container.querySelector('.flex.items-start.gap-4')
      expect(layout).toBeInTheDocument()
    })

    it('icon is not shrinkable', () => {
      const { container } = render(<PressContact {...mockProps} />)
      const iconWrapper = container.querySelector('.flex-shrink-0')
      expect(iconWrapper).toBeInTheDocument()
    })

    it('content area is flexible', () => {
      const { container } = render(<PressContact {...mockProps} />)
      const contentArea = container.querySelector('.flex-1')
      expect(contentArea).toBeInTheDocument()
    })
  })

  describe('Edge Cases', () => {
    it('handles short title', () => {
      const shortTitle = { ...mockProps, title: 'Press' }
      render(<PressContact {...shortTitle} />)
      expect(screen.getByText('Press')).toBeInTheDocument()
    })

    it('handles long title', () => {
      const longTitle = {
        ...mockProps,
        title: 'Press Enquiries and Media Relations Contact Information',
      }
      render(<PressContact {...longTitle} />)
      expect(screen.getByText(longTitle.title)).toBeInTheDocument()
    })

    it('handles long description', () => {
      const longDesc = {
        ...mockProps,
        description:
          'For media requests, interview opportunities, partnership enquiries, press releases, additional information, or any other media-related questions, please feel free to contact us at the email address below.',
      }
      render(<PressContact {...longDesc} />)
      expect(screen.getByText(longDesc.description)).toBeInTheDocument()
    })

    it('handles different email format', () => {
      const differentEmail = { ...mockProps, email: 'press@example.com' }
      render(<PressContact {...differentEmail} />)
      const emailLink = screen.getByText('press@example.com')
      expect(emailLink).toHaveAttribute('href', 'mailto:press@example.com')
    })
  })

  describe('Accessibility', () => {
    it('email link is keyboard accessible', () => {
      render(<PressContact {...mockProps} />)
      const emailLink = screen.getByText(mockProps.email)
      expect(emailLink.tagName).toBe('A')
    })

    it('has semantic HTML structure', () => {
      const { container } = render(<PressContact {...mockProps} />)
      expect(container.querySelector('h2')).toBeInTheDocument()
      expect(container.querySelector('a[href^="mailto:"]')).toBeInTheDocument()
    })

    it('heading has accessible text', () => {
      render(<PressContact {...mockProps} />)
      const heading = screen.getByRole('heading', { name: mockProps.title })
      expect(heading).toBeInTheDocument()
    })
  })
})
