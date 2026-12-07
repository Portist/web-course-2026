'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/', label: 'Операции' },
  { href: '/add', label: 'Добавить' },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <nav className="nav" aria-label="Основная навигация">
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="nav__link"
          aria-current={pathname === link.href ? 'page' : undefined}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
