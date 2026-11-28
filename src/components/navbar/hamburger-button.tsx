import type { ComponentProps } from 'react'

import closeIcon from '../../assets/icons/close.svg'
import menuIcon from '../../assets/icons/menu.svg'

type HamburgerButtonProps = Omit<ComponentProps<'button'>, 'children'> & {
  open: boolean
}

export function HamburgerButton({
  open,
  className = '',
  ...props
}: HamburgerButtonProps) {
  return (
    <button
      type="button"
      data-open={open}
      className={`hamburger size-8 cursor-pointer ${className}`}
      {...props}
    >
      <img
        src={menuIcon}
        alt=""
        className="hamburger__icon hamburger__icon--menu"
      />
      <img
        src={closeIcon}
        alt=""
        className="hamburger__icon hamburger__icon--close"
      />
    </button>
  )
}
