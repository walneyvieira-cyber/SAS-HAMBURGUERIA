import { NavLink } from 'react-router'

const links = [
  { to: '/neemu', label: 'Neemu' },
  { to: '/linx', label: 'Linx' },
  { to: '/comAtomic', label: 'comAtomic' },
  { to: '/semAtomic', label: 'semAtomic' }
]

export function NavbarMenu () {
  return (
    <ul className='navbar-nav me-auto'>
      {links.map(({ to, label }) => (
        <li className='nav-item' key={to}>
          <NavLink className='nav-link' to={to}>{label}</NavLink>
        </li>
      ))}
    </ul>
  )
}
