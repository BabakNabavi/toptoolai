import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ToolFlow — Find the Best AI Tools for Any Task',
  description: 'Type what you want to do, and ToolFlow recommends the best AI tools for you. The AI-powered tool recommendation engine.',
  keywords: 'AI tools, artificial intelligence, productivity, writing tools, design tools, coding AI, video AI',
  openGraph: {
    title: 'ToolFlow — Find the Best AI Tools for Any Task',
    description: 'AI-powered tool recommendation engine. Type your goal, get the best tools.',
    type: 'website',
    url: 'https://toolflow.io',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ToolFlow — Find the Best AI Tools for Any Task',
    description: 'AI-powered tool recommendation engine.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  )
}
