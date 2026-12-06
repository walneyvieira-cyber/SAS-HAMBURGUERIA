import { useState } from 'react'

import { Input } from '../../atoms/input'
import { Button } from '../../atoms/button'

export function SearchKeyword ({ onSearch }) {
  const [keyword, setKeyword] = useState('')

  function handleSubmit (event) {
    event.preventDefault()
    onSearch?.(keyword)
  }

  return (
    <form className='d-flex gap-2 my-2 my-lg-0' role='search' onSubmit={handleSubmit}>
      <Input
        placeholder='Buscar'
        aria-label='Buscar'
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
      />
      <Button type='submit'>Pesquisar</Button>
    </form>
  )
}
