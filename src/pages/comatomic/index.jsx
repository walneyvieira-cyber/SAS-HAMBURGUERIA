import { ListCard } from '../../organisms/list-card'

const cards = [
  { id: 1 },
  { id: 2 }
]

export function ComAtomicPage () {
  return <ListCard items={cards} />
}
