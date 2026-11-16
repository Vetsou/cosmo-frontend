import { LanguagePicker } from './language-picker'
import { NavbarItem } from './navbar-item'

type NavbarRouteElement = {
  label: string
  link: string
}

const navbarRouteElements: NavbarRouteElement[] = [
  { label: 'Strona Główna', link: '/' },
  { label: 'Projekty', link: '/projects' },
  { label: 'Zespoły', link: '/teams' },
  { label: 'Aktualności', link: '/news' },
]

export function Navbar() {
  return (
    <>
      <nav className="navbar-fade relative z-10 flex items-center justify-between bg-black/25 px-5 py-3 shadow-lg shadow-black/50">
        <div className="text-xl font-bold tracking-wide text-white">
          COSMO PK
        </div>

        <div className="flex items-center gap-12">
          <ul className="flex items-center gap-4">
            {navbarRouteElements.map(({ label, link }) => (
              <NavbarItem key={link} label={label} link={link} />
            ))}
          </ul>

          <LanguagePicker />
        </div>
      </nav>
    </>
  )
}
