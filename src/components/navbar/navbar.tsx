import logo from '../../assets/images/cosmo-log-nav.webp'
import { LanguagePicker } from './language-picker'
import { MobileMenu } from './mobile-menu'
import { NavbarItem } from './navbar-item'
import { navbarRouteElements } from './navbar-routes'

export function Navbar() {
  return (
    <>
      <nav className="navbar relative z-10 flex items-center justify-between bg-black/25 px-5 backdrop-blur-xs py-3 shadow-lg shadow-black/50">
        <img src={logo} alt="COSMO PK" className="h-8 w-auto" />

        <div className="hidden items-center gap-12 md:flex">
          <ul className="flex items-center gap-4">
            {navbarRouteElements.map(({ label, link }) => (
              <NavbarItem key={link} label={label} link={link} />
            ))}
          </ul>

          <LanguagePicker />
        </div>

        <MobileMenu />
      </nav>
    </>
  )
}
