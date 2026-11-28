import { Link } from 'react-router'

type NavbarItemProps = {
  label: string
  link: string
}

export function NavbarItem({ label, link }: NavbarItemProps) {
  return (
    <li className="group relative py-1 text-sm font-medium tracking-[0.15em] uppercase">
      <Link to={link} className="cursor-pointer">
        <span className="navbar__link-text">{label}</span>
        <span className="navbar__link-underline" />
      </Link>
    </li>
  )
}
