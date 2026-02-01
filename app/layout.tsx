import './globals.css'
import { Inter } from 'next/font/google'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import { AuthProvider } from '../contexts/AuthContext'
import ScrollToTopButton from './components/ScrollToTopButton'

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata = {
  title: 'Smart-Buy AI - Your Intelligent Product Advisor for India',
  description: 'AI-powered product recommendations and comparisons with Indian pricing to help you make confident purchasing decisions',
  keywords: 'AI, product recommendations, India, shopping, price comparison, smart buy',
  authors: [{ name: 'Smart-Buy AI Team' }],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-monitor-bg text-monitor-text`}>
        <ErrorBoundary>
          <AuthProvider>
            <div className="min-h-screen bg-gradient-to-br from-monitor-bg via-monitor-surface to-monitor-card">
              {children}
              <Footer />
              <ScrollToTopButton />
            </div>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}