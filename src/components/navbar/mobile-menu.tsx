import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'

import { HamburgerButton } from './hamburger-button'
import { LanguagePicker } from './language-picker'
import { navbarRouteElements } from './navbar-routes'

const DESKTOP_MEDIA_QUERY = '(min-width: 48rem)'

export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()

  const open = () => {
    dialogRef.current?.showModal()
    setIsOpen(true)
  }
  const close = () => dialogRef.current?.close()

  useEffect(() => {
    dialogRef.current?.close()
  }, [pathname])

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY)
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) dialogRef.current?.close()
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return (
    <>
      <HamburgerButton
        open={isOpen}
        onClick={open}
        className="relative md:hidden"
      />

      <dialog
        ref={dialogRef}
        onClose={() => setIsOpen(false)}
        className="mobile-menu m-0 size-full max-h-none max-w-none overflow-hidden bg-black/30 text-white backdrop-blur-xs"
      >
        <HamburgerButton
          open
          onClick={close}
          className="absolute top-3 right-5"
        />

        <div className="flex size-full flex-col items-center justify-center gap-10">
          <ul className="flex w-64 flex-col">
            {navbarRouteElements.map(({ label, link }) => (
              <li key={link} className="mobile-menu__item">
                <Link
                  to={link}
                  onClick={close}
                  className="mobile-menu__link block py-5 text-center text-xl font-medium tracking-[0.15em] uppercase"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <LanguagePicker />
        </div>
      </dialog>
    </>
  )
}
