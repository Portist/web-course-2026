import Link from 'next/link'
import Nav from '@/components/Nav'
import ThemeToggle from '@/components/ThemeToggle'
import './globals.css'

export const metadata = {
  title: { default: 'Zen-Money', template: '%s — Zen-Money' },
  description: 'Учёт доходов и расходов в белорусских рублях',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <header className="topbar">
          <Link href="/" className="brand">
            Zen-Money
          </Link>
          <Nav />
          <ThemeToggle />
        </header>
        <main className="layout">{children}</main>
      </body>
    </html>
  )
}
