import { useState, useMemo } from 'react'
import { useStore } from '../../context/useStore'
import { Button } from '../../atoms/button'
import { Input } from '../../atoms/input'
import { Badge } from '../../atoms/badge'

export function AdminCategoriesPage () {
  const {
    categories,
    products,
    addCategory,
    updateCategory,
    deleteCategory
  } = useStore()

  const [editingId, setEditingId] = useState(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [alert, setAlert] = useState(null)

  const productCountByCategory = useMemo(() => {
    const counts = {}
    products.forEach((p) => {
      counts[p.categoryId] = (counts[p.categoryId] || 0) + 1
    })
    return counts
  }, [products])

  const resetForm = () => {
    setEditingId(null)
    setName('')
    setDescription('')
  }

  const handleEdit = (category) => {
    setEditingId(category.id)
    setName(category.name)
    setDescription(category.description || '')
    setAlert(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return

    if (editingId) {
      updateCategory(editingId, { name, description })
      setAlert({ type: 'success', text: 'Categoria atualizada com sucesso!' })
    } else {
      addCategory({ name, description })
      setAlert({ type: 'success', text: 'Categoria criada com sucesso!' })
    }
    resetForm()
  }

  const handleDelete = (category) => {
    const result = deleteCategory(category.id)
    if (!result.ok) {
      setAlert({ type: 'danger', text: result.message })
      return
    }
    if (editingId === category.id) resetForm()
    setAlert({ type: 'success', text: 'Categoria excluída.' })
  }

  return (
    <div className='row g-4'>
      <div className='col-lg-4'>
        <div className='card border-0 shadow-sm'>
          <div className='card-body'>
            <h2 className='h5 fw-bold mb-3'>
              {editingId ? 'Editar Categoria' : 'Nova Categoria'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className='mb-3'>
                <label className='form-label small fw-semibold' htmlFor='cat-name'>
                  Nome da categoria *
                </label>
                <Input
                  id='cat-name'
                  required
                  placeholder='Ex: Bebidas Geladas'
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className='mb-3'>
                <label className='form-label small fw-semibold' htmlFor='cat-desc'>
                  Descrição (opcional)
                </label>
                <textarea
                  id='cat-desc'
                  className='form-control'
                  rows={2}
                  placeholder='Breve descrição exibida na loja'
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className='d-flex gap-2'>
                <Button type='submit' variant='brand' className='flex-grow-1'>
                  {editingId ? 'Salvar alterações' : 'Criar categoria'}
                </Button>
                {editingId && (
                  <Button variant='outline-secondary' onClick={resetForm}>
                    Cancelar
                  </Button>
                )}
              </div>
            </form>

            {alert && (
              <div className={`alert alert-${alert.type} small mt-3 mb-0 py-2`}>
                {alert.text}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className='col-lg-8'>
        <div className='card border-0 shadow-sm'>
          <div className='card-body'>
            <h2 className='h5 fw-bold mb-3'>
              Categorias ({categories.length})
            </h2>

            {categories.length === 0
              ? (
                <p className='text-muted text-center py-4 mb-0'>
                  Nenhuma categoria cadastrada.
                </p>
                )
              : (
                <div className='list-group list-group-flush'>
                  {categories.map((cat) => {
                    const count = productCountByCategory[cat.id] || 0
                    return (
                      <div
                        key={cat.id}
                        className='list-group-item px-0 py-3 d-flex flex-wrap justify-content-between align-items-center gap-2'
                      >
                        <div>
                          <div className='d-flex align-items-center gap-2'>
                            <span className='fw-semibold'>{cat.name}</span>
                            <Badge variant='light' className='text-dark border'>
                              {count} {count === 1 ? 'produto' : 'produtos'}
                            </Badge>
                          </div>
                          {cat.description && (
                            <small className='text-muted d-block mt-1'>
                              {cat.description}
                            </small>
                          )}
                        </div>

                        <div className='btn-group btn-group-sm'>
                          <Button
                            variant='outline-primary'
                            size='sm'
                            onClick={() => handleEdit(cat)}
                          >
                            Editar
                          </Button>
                          <Button
                            variant='outline-danger'
                            size='sm'
                            onClick={() => handleDelete(cat)}
                          >
                            Excluir
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
                )}
          </div>
        </div>
      </div>
    </div>
  )
}
