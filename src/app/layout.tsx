import '@/styles/globals.css'

export const metadata = {
  title: 'Spurvance Labs | Open Source Engineering & Enterprise Solutions',
  description: 'Open-source infrastructure, enterprise solutions, and world-class engineering talent — all built in Pakistan, for the world.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}