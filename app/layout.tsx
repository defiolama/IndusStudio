import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/components/providers/auth-provider'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { ToastProvider } from '@/components/providers/toast-provider'
import { Analytics } from '@/components/analytics'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'IndusStudio — AI App Builder',
  description: 'Build full-stack applications with AI. No code required. Turn your ideas into working apps in minutes.',
  keywords: ['AI', 'no-code', 'app builder', 'web development', 'artificial intelligence'],
  authors: [{ name: 'IndusRouter' }],
  creator: 'IndusStudio',
  publisher: 'IndusStudio',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'IndusStudio — AI App Builder',
    description: 'Build full-stack applications with AI. No code required.',
    url: '/',
    siteName: 'IndusStudio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IndusStudio — AI App Builder',
    description: 'Build full-stack applications with AI. No code required.',
  },
  icons: { icon: "/river.svg" },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <ToastProvider />
            <main className="min-h-screen bg-background text-foreground">
              {children}
            </main>
            <Analytics />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
