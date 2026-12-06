import { useState } from 'react'
import { Link } from 'react-router'
import { Button } from '../../atoms/button'
import { Input } from '../../atoms/input'

const ADMIN_USER = 'admin'
const ADMIN_PASS = '1234'

export function AdminLoginPage ({ storeName, onLoginSuccess }) {
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (user.trim() === ADMIN_USER && password === ADMIN_PASS) {
      window.sessionStorage.setItem('cardapio_admin_auth', 'true')
      onLoginSuccess()
      return
    }

    setError('Usuário ou senha inválidos.')
  }

  return (
    <div className='min-vh-100 d-flex align-items-center justify-content-center bg-light p-3'>
      <div className='card border-0 shadow-sm w-100' style={{ maxWidth: 400 }}>
        <div className='card-body p-4'>
          <div className='text-center mb-4'>
            <span className='badge text-bg-warning fw-bold mb-2'>ADMIN</span>
            <h1 className='h5 fw-bold mb-1'>{storeName}</h1>
            <p className='text-muted small mb-0'>
              Faça login para acessar o painel administrativo
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className='mb-3'>
              <label className='form-label small fw-semibold' htmlFor='admin-user'>
                Usuário
              </label>
              <Input
                id='admin-user'
                required
                placeholder='admin'
                value={user}
                onChange={(e) => {
                  setUser(e.target.value)
                  if (error) setError('')
                }}
              />
            </div>

            <div className='mb-3'>
              <label className='form-label small fw-semibold' htmlFor='admin-pass'>
                Senha
              </label>
              <Input
                id='admin-pass'
                type='password'
                required
                placeholder='••••'
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (error) setError('')
                }}
              />
            </div>

            {error && (
              <div className='alert alert-danger small py-2 mb-3'>
                {error}
              </div>
            )}

            <Button type='submit' variant='brand' className='w-100 fw-semibold mb-2'>
              Entrar
            </Button>

            <Link
              to='/'
              className='btn btn-outline-secondary btn-sm w-100'
            >
              Voltar para a loja
            </Link>
          </form>
        </div>
      </div>
    </div>
  )
}
