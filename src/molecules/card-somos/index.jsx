import { Card } from '../../atoms/card'
import { CardBody } from '../../atoms/card-body'
import { CardTitle } from '../../atoms/card-title'
import { Text } from '../../atoms/text'
import { Button } from '../../atoms/button'

export function CardSomos ({
  title = 'Card da Somos',
  text = 'Some quick example text to build on the card title and make up the bulk of the card\'s content.',
  buttonLabel = 'Pesquisar'
}) {
  return (
    <Card>
      <CardBody>
        <CardTitle>{title}</CardTitle>
        <Text>{text}</Text>
        <Button>{buttonLabel}</Button>
      </CardBody>
    </Card>
  )
}
