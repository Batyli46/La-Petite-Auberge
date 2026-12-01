import { NavLink } from 'react-router-dom'

export function AppLink({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavLink>) {
  return (
    <NavLink
      className={({ isActive }) =>
        [
          'text-softblack transition-colors hover:text-brown',
          isActive ? 'text-brown font-medium' : '',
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
