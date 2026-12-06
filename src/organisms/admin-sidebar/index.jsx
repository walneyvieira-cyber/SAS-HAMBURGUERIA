import { NavLink, Link } from 'react-router'

const ADMIN_LINKS = [
  { to: '/admin', label: 'Produtos', end: true },
  { to: '/admin/categorias', label: 'Categorias', end: false },
  { to: '/admin/configuracoes', label: 'Estabelecimento', end: false }
]
export function AdminSidebar ({ storeName, onLogout }) {
  return (

    <header className='bg-dark text-white border-bottom border-secondary'>
      <div className='container py-3'>
        <div className='d-flex flex-wrap align-items-center justify-content-between gap-3'>
          <div className='d-flex align-items-center gap-3'>
            <span className='badge text-bg-warning fw-bold'>ADMIN</span>
            <div>
              <h1 className='h6 fw-bold mb-0'>{storeName}</h1>
              <small className='text-secondary'>Painel Administrativo</small>
            </div>
          </div>

          <nav className='d-flex flex-wrap align-items-center gap-2' aria-label='Navegação administrativa'>
            {ADMIN_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `btn btn-sm rounded-pill px-3 ${
                    isActive ? 'btn-light text-dark fw-semibold' : 'btn-outline-light'
                  }`}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to='/'
              className='btn btn-sm btn-brand rounded-pill px-3 ms-md-2 fw-semibold'
            >
              Ver Loja
            </Link>
            <button
              type='button'
              className='btn btn-sm btn-outline-danger rounded-pill px-3'
              onClick={onLogout}
            >
              Sair
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
