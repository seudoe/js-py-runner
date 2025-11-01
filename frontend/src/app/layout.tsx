import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CodeRun - Online Code Compiler',
  description: 'Write, run, and test your Python and JavaScript code online',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}