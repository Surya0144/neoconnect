import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'NeoConnect',
  description: 'Staff feedback and complaint management platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <header className="border-b sticky top-0 bg-background z-10">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
              <Link href="/" className="font-bold text-xl tracking-tight text-blue-600">
                NeoConnect
              </Link>
              <nav className="flex items-center space-x-6 text-sm font-medium text-muted-foreground">
                <Link href="/submit" className="hover:text-foreground transition-colors">Submit Case</Link>
                <Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
                <Link href="/hub" className="hover:text-foreground transition-colors">Hub</Link>
              </nav>
            </div>
          </header>
          <main className="flex-1 bg-muted/20">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
