import { useState, useMemo } from 'react'
import { useStore } from '../../context/useStore'
import { Button } from '../../atoms/button'
import { Input } from '../../atoms/input'
import { Badge } from '../../atoms/badge'
import { Price } from '../../atoms/price'

const EMPTY_FORM = {
  name: '',
  categoryId: '',
  price: '',
  description: '',
  image: '',
  available: true
}

export function AdminProductsPage () {
  const {
    categories,
    products,
    addProduct,
    updateProduct,
    deleteProduct
  } = useStore()

  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(() => ({
    ...EMPTY_FORM,
    categoryId: categories[0]?.id || ''
  }))
  const [filterCategory, setFilterCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [feedback, setFeedback] = useState('')

  const categoryMap = useMemo(() => {
    const map = {}
    categories.forEach((c) => {
      map[c.id] = c.name
    })
    return map
  }, [categories])

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase()
    return products.filter((p) => {
      if (filterCategory !== 'all' && p.categoryId !== filterCategory) {
        return false
      }
      if (!term) return true
      return p.name.toLowerCase().includes(term)
    })
  }, [products, filterCategory, search])

  const resetForm = () => {
    setEditingId(null)
    setForm({
      ...EMPTY_FORM,
      categoryId: categories[0]?.id || ''
    })
  }

  const handleEdit = (product) => {
    setEditingId(product.id)
    setForm({
      name: product.name,
      categoryId: product.categoryId,
      price: String(product.price),
      description: product.description || '',
      image: product.image || '',
      available: product.available !== false
    })
    setFeedback('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.categoryId) return

    const payload = {
      name: form.name,
      categoryId: form.categoryId,
      price: Number(String(form.price).replace(',', '.')) || 0,
      description: form.description,
      image: form.image,
      available: form.available
    }

    if (editingId) {
      updateProduct(editingId, payload)
      setFeedback('Produto atualizado com sucesso!')
    } else {
      addProduct(payload)
      setFeedback('Produto cadastrado com sucesso!')
    }
    resetForm()
  }

  const handleDelete = (product) => {
    if (window.confirm(`Deseja excluir o produto "${product.name}"?`)) {
      deleteProduct(product.id)
      if (editingId === product.id) resetForm()
      setFeedback('Produto removido.')
    }
  }

  return (
    <div className='row g-4'>
      <div className='col-lg-4'>
        <div className='card border-0 shadow-sm'>
          <div className='card-body'>
            <h2 className='h5 fw-bold mb-3'>
              {editingId ? 'Editar Produto' : 'Novo Produto'}
            </h2>

            {categories.length === 0
              ? (
                <div className='alert alert-warning small mb-0'>
                  Cadastre ao menos uma categoria antes de adicionar produtos.
                </div>
                )
              : (
                <form onSubmit={handleSubmit}>
                  <div className='mb-3'>
                    <label className='form-label small fw-semibold' htmlFor='prod-name'>
                      Nome do produto *
                    </label>
                    <Input
                      id='prod-name'
                      required
                      placeholder='Ex: X-Bacon Artesanal'
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    />
                  </div>

                  <div className='mb-3'>
                    <label className='form-label small fw-semibold' htmlFor='prod-category'>
                      Categoria *
                    </label>
                    <select
                      id='prod-category'
                      className='form-select'
                      required
                      value={form.categoryId}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, categoryId: e.target.value }))}
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className='mb-3'>
                    <label className='form-label small fw-semibold' htmlFor='prod-price'>
                      Preço (R$) *
                    </label>
                    <Input
                      id='prod-price'
                      type='number'
                      step='0.01'
                      min='0'
                      required
                      placeholder='29.90'
                      value={form.price}
                      onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                    />
                  </div>

                  <div className='mb-3'>
                    <label className='form-label small fw-semibold' htmlFor='prod-desc'>
                      Descrição
                    </label>
                    <textarea
                      id='prod-desc'
                      className='form-control'
                      rows={2}
                      placeholder='Ingredientes ou detalhes do item'
                      value={form.description}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, description: e.target.value }))}
                    />
                  </div>

                  <div className='mb-3'>
                    <label className='form-label small fw-semibold' htmlFor='prod-image'>
                      URL da imagem (opcional)
                    </label>
                    <Input
                      id='prod-image'
                      type='url'
                      placeholder='https://...'
                      value={form.image}
                      onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                    />
                  </div>

                  <div className='form-check form-switch mb-3'>
                    <input
                      id='prod-available'
                      type='checkbox'
                      className='form-check-input'
                      checked={form.available}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, available: e.target.checked }))}
                    />
                    <label className='form-check-label small' htmlFor='prod-available'>
                      Disponível para venda
                    </label>
                  </div>

                  <div className='d-flex gap-2'>
                    <Button type='submit' variant='brand' className='flex-grow-1'>
                      {editingId ? 'Salvar alterações' : 'Adicionar produto'}
                    </Button>
                    {editingId && (
                      <Button variant='outline-secondary' onClick={resetForm}>
                        Cancelar
                      </Button>
                    )}
                  </div>
                </form>
                )}

            {feedback && (
              <div className='alert alert-success small mt-3 mb-0 py-2'>
                {feedback}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className='col-lg-8'>
        <div className='card border-0 shadow-sm'>
          <div className='card-body'>
            <div className='d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3'>
              <h2 className='h5 fw-bold mb-0'>
                Produtos ({filteredProducts.length})
              </h2>
              <div className='d-flex flex-wrap gap-2'>
                <Input
                  type='search'
                  placeholder='Buscar produto...'
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className='form-control-sm w-auto'
                />
                <select
                  className='form-select form-select-sm w-auto'
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  aria-label='Filtrar por categoria'
                >
                  <option value='all'>Todas categorias</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredProducts.length === 0
              ? (
                <p className='text-muted text-center py-4 mb-0'>
                  Nenhum produto cadastrado para este filtro.
                </p>
                )
              : (
                <div className='table-responsive'>
                  <table className='table table-hover align-middle mb-0'>
                    <thead className='table-light'>
                      <tr>
                        <th>Produto</th>
                        <th className='d-none d-md-table-cell'>Categoria</th>
                        <th>Preço</th>
                        <th>Status</th>
                        <th className='text-end'>Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id}>
                          <td>
                            <div className='fw-semibold'>{product.name}</div>
                            <small className='text-muted d-md-none'>
                              {categoryMap[product.categoryId] || 'Sem categoria'}
                            </small>
                          </td>
                          <td className='d-none d-md-table-cell'>
                            <Badge variant='light' className='text-dark border'>
                              {categoryMap[product.categoryId] || 'Sem categoria'}
                            </Badge>
                          </td>
                          <td className='fw-semibold'>
                            <Price value={product.price} />
                          </td>
                          <td>
                            <Badge variant={product.available ? 'success' : 'secondary'}>
                              {product.available ? 'Ativo' : 'Pausado'}
                            </Badge>
                          </td>
                          <td className='text-end'>
                            <div className='btn-group btn-group-sm'>
                              <Button
                                variant='outline-primary'
                                size='sm'
                                onClick={() => handleEdit(product)}
                              >
                                Editar
                              </Button>
                              <Button
                                variant='outline-danger'
                                size='sm'
                                onClick={() => handleDelete(product)}
                              >
                                Excluir
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                )}
          </div>
        </div>
      </div>
    </div>
  )
}
