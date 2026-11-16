import { Link } from 'react-router'

type NavbarItemProps = {
  label: string
  link: string
}

export function NavbarItem({ label, link }: NavbarItemProps) {
  return (
    <li className="group relative py-1 text-sm">
      <Link to={link} className="cursor-pointer">
        <span className="nav-link-text">{label}</span>
        <span aria-hidden className="nav-link-underline" />
      </Link>
    </li>
  )
}
