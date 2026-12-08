'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Container from './Container'
import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '@/data/profile'
import { sitePages } from '@/data/site'
import { LanguageSwitch, useTranslation } from './LanguageProvider'

export default function Nav() {
  const t = useTranslation()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The phone menu closes when the page changes, on Escape, and on a tap outside it.
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); buttonRef.current?.focus() }
    }
    const onPointer = (event: PointerEvent) => {
      if (!barRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  // Open, the phone menu needs a solid backing so its links never sit on top of the page.
  const backing = open
    ? 'bg-background/95 backdrop-blur border-b border-border/60'
    : scrolled ? 'backdrop-blur border-b border-border/60 supports-[backdrop-filter]:bg-background/75' : ''
  return (
    <div ref={barRef} className={`fixed top-0 inset-x-0 z-40 transition-colors ${backing}`}>
      <Container>
        <div className="h-12 flex items-center gap-3 sm:gap-4">
          <Link href="/" aria-label={profile.name} className="font-display font-bold text-lg tracking-tight text-foreground hover:text-accent-300 transition-colors">MM</Link>
          <nav aria-label={t('Main menu')} className="hidden md:flex items-center h-full overflow-x-auto no-scrollbar text-xs sm:text-sm font-medium">
            {sitePages.map(({ href, label, blurb }) => {
              const active = pathname?.startsWith(href)
              return (
                <div key={href} className="flex items-center h-full">
                  <span aria-hidden className="h-4 w-px bg-border mr-3 sm:mr-4" />
                  <Link
                    href={href}
                    title={t(blurb)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative h-full flex items-center whitespace-nowrap mr-3 sm:mr-4 transition-colors ${active ? 'text-foreground' : 'text-muted hover:text-accent-300'}`}
                  >
                    {t(label)}
                    {active && <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-accent-400" />}
                  </Link>
                </div>
              )
            })}
          </nav>
          <LanguageSwitch />
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="phone-menu"
            aria-label={t(open ? 'Close menu' : 'Open menu')}
            onClick={() => setOpen(value => !value)}
            className="md:hidden -mr-2 shrink-0 h-11 w-11 flex items-center justify-center rounded-lg text-foreground hover:text-accent-300 hover:bg-white/5 transition-colors"
          >
            {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
          </button>
        </div>
      </Container>
      <div id="phone-menu" hidden={!open} className="md:hidden max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain border-t border-border/60">
        <Container>
          <nav aria-label={t('Phone menu')} className="py-2">
            <ul className="divide-y divide-border/40">
              {sitePages.map(({ href, label, blurb }) => {
                const active = pathname?.startsWith(href)
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex items-start gap-3 py-3 transition-colors ${active ? 'text-foreground' : 'text-muted hover:text-accent-300'}`}
                    >
                      <span aria-hidden className={`mt-1 h-4 w-0.5 shrink-0 rounded-full ${active ? 'bg-accent-400' : 'bg-border'}`} />
                      <span>
                        <span className="block text-[1rem] leading-6 font-medium">{t(label)}</span>
                        <span className="block text-xs text-muted/70 mt-0.5">{t(blurb)}</span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </Container>
      </div>
    </div>
  )
}
