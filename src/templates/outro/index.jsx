import { Outlet } from 'react-router'

export function OutroTemplate ({ children }) {
  return (
    <div>
      <main className='container mt-5'>
        {children ?? <Outlet />}
      </main>
    </div>
  )
}
