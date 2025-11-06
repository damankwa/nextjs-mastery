import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'NextJS Mastery',
  description: 'Learning Next.js, Supabase, and n8n',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {/* Global Navigation */}
        <nav className="bg-gray-100 p-4 border-b">
          <div className="max-w-6xl mx-auto flex gap-6">
            <Link href="/" className="text-blue-600 hover:underline font-medium">
              Home
            </Link>
            <Link href="/about" className="text-blue-600 hover:underline font-medium">
              About
            </Link>
          </div>
        </nav>

        {/* Page Content Goes Here */}
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </body>
    </html>
  )
}