import { Link } from 'react-router'

import { NavbarMenu } from '../../molecules/navbar-menu'
import { SearchKeyword } from '../../molecules/search-keyword'

export function Header () {
  return (
    <nav className='navbar navbar-expand-lg navbar-light bg-light'>
      <div className='container-fluid'>
        <Link className='navbar-brand' to='/'>Atomic Design</Link>
        <NavbarMenu />
        <SearchKeyword />
      </div>
    </nav>
  )
}
