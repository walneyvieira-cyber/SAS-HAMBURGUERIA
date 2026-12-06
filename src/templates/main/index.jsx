import { Outlet } from 'react-router'

import { Header } from '../../organisms/header'

export function MainTemplate ({ children }) {
  return (
    <div>
      <Header />
      <main className='container mt-5'>
        {children ?? <Outlet />}
      </main>
    </div>
  )
}
