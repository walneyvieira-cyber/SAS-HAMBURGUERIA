import { createContext, useContext } from 'react'

export const StoreContext = createContext(null)

export function useStore () {
  const ctx = useContext(StoreContext)
  if (!ctx) {
    throw new Error('useStore deve ser usado dentro de StoreProvider')
  }
  return ctx
}
