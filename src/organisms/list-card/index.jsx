import { CardSomos } from '../../molecules/card-somos'

export function ListCard ({ items = [] }) {
  return (
    <section>
      {items.map((item) => (
        <CardSomos key={item.id} {...item} />
      ))}
    </section>
  )
}
