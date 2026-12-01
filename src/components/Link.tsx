import { NavLinkProps } from 'react-router-dom'
import { NavLink } from 'react-router-dom'

export function AppLink({
  className,
  activeClassName,
  ...props
}: NavLinkProps) {
  return (
    <NavLink
      className={({ isActive }) =>
        [
          'text-softblack transition-colors hover:text-brown',
          isActive ? activeClassName ?? 'text-brown' : '',
          className ?? '',
        ]
          .filter(Boolean)
          .join(' ')
          .trim()
      }
      {...props}
    />
  )
}
