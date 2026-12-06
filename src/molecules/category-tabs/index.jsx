export function CategoryTabs ({
  categories,
  activeCategory,
  onSelectCategory
}) {
  return (
    <div className='category-tabs d-flex gap-2 overflow-auto pb-2'>
      <button
        type='button'
        className={`btn btn-sm rounded-pill px-3 flex-shrink-0 ${
          activeCategory === 'all' ? 'btn-brand' : 'btn-outline-secondary'
        }`}
        onClick={() => onSelectCategory('all')}
      >
        Todos
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          type='button'
          className={`btn btn-sm rounded-pill px-3 flex-shrink-0 ${
            activeCategory === cat.id ? 'btn-brand' : 'btn-outline-secondary'
          }`}
          onClick={() => onSelectCategory(cat.id)}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}
