import { useState, useMemo } from 'react'
import { useStore } from '../../context/useStore'
import { Input } from '../../atoms/input'
import { CategoryTabs } from '../../molecules/category-tabs'
import { ProductCard } from '../../molecules/product-card'

export function StorePage () {
  const {
    storeConfig,
    categories,
    products,
    cartItems,
    addToCart,
    updateCartQuantity
  } = useStore()

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [search, setSearch] = useState('')

  const cartQtyMap = useMemo(() => {
    const map = {}
    cartItems.forEach((item) => {
      map[item.id] = item.quantity
    })
    return map
  }, [cartItems])

  const availableProducts = useMemo(() => {
    const term = search.trim().toLowerCase()
    return products.filter((p) => {
      if (!p.available) return false
      if (!term) return true
      return (
        p.name.toLowerCase().includes(term) ||
        (p.description && p.description.toLowerCase().includes(term))
      )
    })
  }, [products, search])

  const visibleCategories = useMemo(() => {
    const base =
      selectedCategory === 'all'
        ? categories
        : categories.filter((c) => c.id === selectedCategory)

    return base
      .map((cat) => ({
        ...cat,
        items: availableProducts.filter((p) => p.categoryId === cat.id)
      }))
      .filter((cat) => cat.items.length > 0)
  }, [categories, selectedCategory, availableProducts])

  return (
    <div>
      <section className='store-hero text-white py-4 mb-4'>
        <div className='container'>
          <div className='row align-items-center g-3'>
            <div className='col-lg-8'>
              <h2 className='h4 fw-bold mb-1'>{storeConfig.name}</h2>
              <p className='mb-0 opacity-90 small'>{storeConfig.tagline}</p>
            </div>
            <div className='col-lg-4'>
              <Input
                type='search'
                placeholder='Buscar no cardápio...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className='bg-white border-0 shadow-sm rounded-pill px-3'
                aria-label='Buscar produtos'
              />
            </div>
          </div>
        </div>
      </section>

      <div className='container'>
        <div className='mb-4'>
          <CategoryTabs
            categories={categories}
            activeCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {visibleCategories.length === 0
          ? (
            <div className='bg-white rounded-3 p-5 text-center shadow-sm'>
              <p className='fw-semibold mb-1'>Nenhum produto encontrado</p>
              <p className='text-muted small mb-0'>
                Tente buscar por outro termo ou selecione outra categoria.
              </p>
            </div>
            )
          : (
            <div className='d-flex flex-column gap-5'>
              {visibleCategories.map((category) => (
                <section key={category.id}>
                  <div className='mb-3'>
                    <h2 className='h5 fw-bold mb-1 text-dark'>
                      {category.name}
                    </h2>
                    {category.description && (
                      <p className='text-muted small mb-0'>
                        {category.description}
                      </p>
                    )}
                  </div>

                  <div className='row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-3'>
                    {category.items.map((product) => (
                      <div key={product.id} className='col'>
                        <ProductCard
                          product={product}
                          categoryName={category.name}
                          quantityInCart={cartQtyMap[product.id] || 0}
                          onAdd={addToCart}
                          onUpdateQuantity={updateCartQuantity}
                        />
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
            )}
      </div>
    </div>
  )
}
