import { BrowserRouter, Routes, Route, Navigate } from 'react-router'

import { StoreProvider } from './context/StoreContext'
import { StoreTemplate } from './templates/store'
import { AdminTemplate } from './templates/admin'
import { StorePage } from './pages/store'
import { AdminProductsPage } from './pages/admin-products'
import { AdminCategoriesPage } from './pages/admin-categories'
import { AdminSettingsPage } from './pages/admin-settings'

export function App () {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          {/* Área do Cliente */}
          <Route element={<StoreTemplate />}>
            <Route path='/' element={<StorePage />} />
          </Route>

          {/* Área Administrativa */}
          <Route path='/admin' element={<AdminTemplate />}>
            <Route index element={<AdminProductsPage />} />
            <Route path='categorias' element={<AdminCategoriesPage />} />
            <Route path='configuracoes' element={<AdminSettingsPage />} />
          </Route>

          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  )
}
