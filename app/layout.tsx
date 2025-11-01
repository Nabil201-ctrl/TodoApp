import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ConvexClientProvider } from './ConvexClientProvider'
import { ThemeProvider } from './context/ThemeContext'
import './globals.css'

// Initialize the Inter font
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Todo App',
  description: 'A modern todo application with Convex backend',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ConvexClientProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </ConvexClientProvider>
      </body>
    </html>
  )
}