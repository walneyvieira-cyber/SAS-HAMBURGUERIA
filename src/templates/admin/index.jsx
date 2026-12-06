import { useState } from 'react'
import { Outlet } from 'react-router'
import { useStore } from '../../context/useStore'
import { AdminSidebar } from '../../organisms/admin-sidebar'
import { AdminLoginPage } from '../../pages/admin-login'

export function AdminTemplate () {
  const { storeConfig } = useStore()
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => window.sessionStorage.getItem('cardapio_admin_auth') === 'true'
  )

  const handleLogout = () => {
    window.sessionStorage.removeItem('cardapio_admin_auth')
    setIsAuthenticated(false)
  }

  if (!isAuthenticated) {
    return (
      <AdminLoginPage
        storeName={storeConfig.name}
        onLoginSuccess={() => setIsAuthenticated(true)}
      />
    )
  }

  return (
    <div className='min-vh-100 d-flex flex-column bg-light'>
      <AdminSidebar storeName={storeConfig.name} onLogout={handleLogout} />
      <main className='flex-grow-1 container py-4'>
        <Outlet />
      </main>
    </div>
  )
}
