import { useState, useMemo } from 'react'
import { Button } from '../../atoms/button'
import { Input } from '../../atoms/input'
import { Price } from '../../atoms/price'
import { CartItem } from '../../molecules/cart-item'
import { formatPhoneMask, sanitizePhone } from '../../utils/format'
import { buildOrderMessage, buildWhatsAppUrl } from '../../utils/whatsapp'

export function CartDrawer ({
  isOpen,
  onClose,
  storeConfig,
  cartItems,
  cartTotal,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) {
  const [customerName, setCustomerName] = useState('')
  const [customerWhatsapp, setCustomerWhatsapp] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState({})
  const [sentMessage, setSentMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const previewMessage = useMemo(() => {
    if (cartItems.length === 0) return ''
    return buildOrderMessage({
      store: storeConfig,
      cartItems,
      total: cartTotal,
      customer: {
        name: customerName || 'Seu nome',
        whatsapp: customerWhatsapp || '(00) 00000-0000',
        notes
      }
    })
  }, [storeConfig, cartItems, cartTotal, customerName, customerWhatsapp, notes])

  if (!isOpen) return null

  const validate = () => {
    const nextErrors = {}
    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.name = 'Informe seu nome para o pedido.'
    }
    const phoneDigits = sanitizePhone(customerWhatsapp)
    if (phoneDigits.length < 10) {
      nextErrors.whatsapp = 'Informe um WhatsApp válido com DDD.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleCheckout = (e) => {
    e.preventDefault()
    if (cartItems.length === 0) return
    if (!validate()) return

    const message = buildOrderMessage({
      store: storeConfig,
      cartItems,
      total: cartTotal,
      customer: {
        name: customerName,
        whatsapp: customerWhatsapp,
        notes
      }
    })

    const url = buildWhatsAppUrl(storeConfig.whatsapp, message)
    setSentMessage(message)
    setCopied(false)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleCopyMessage = async () => {
    if (!sentMessage) return
    try {
      await navigator.clipboard.writeText(sentMessage)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const handleResetAfterOrder = () => {
    onClearCart()
    setSentMessage('')
    setNotes('')
    onClose()
  }

  return (
    <div className='cart-backdrop' onClick={onClose}>
      <aside
        className='cart-drawer bg-white shadow-lg d-flex flex-column'
        onClick={(e) => e.stopPropagation()}
        aria-label='Carrinho de compras'
      >
        <div className='p-3 border-bottom d-flex align-items-center justify-content-between'>
          <div>
            <h2 className='h5 fw-bold mb-0'>Seu Carrinho</h2>
            <small className='text-muted'>
              Pedido rápido sem necessidade de cadastro
            </small>
          </div>
          <button
            type='button'
            className='btn-close'
            aria-label='Fechar carrinho'
            onClick={onClose}
          />
        </div>

        <div className='flex-grow-1 overflow-auto p-3'>
          {cartItems.length === 0
            ? (
              <div className='text-center py-5 text-muted'>
                <div className='fs-1 mb-2'>🛒</div>
                <p className='fw-semibold mb-1'>Seu carrinho está vazio</p>
                <p className='small mb-0'>
                  Adicione produtos do cardápio para montar seu pedido.
                </p>
              </div>
              )
            : (
              <>
                <div className='d-flex justify-content-end mb-2'>
                  <button
                    type='button'
                    className='btn btn-link btn-sm text-muted p-0 text-decoration-none'
                    onClick={onClearCart}
                  >
                    Limpar carrinho
                  </button>
                </div>

                <div>
                  {cartItems.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onUpdateQuantity={onUpdateQuantity}
                      onRemove={onRemoveItem}
                    />
                  ))}
                </div>

                <div className='d-flex justify-content-between align-items-center py-3 border-bottom'>
                  <span className='fw-semibold text-muted'>Total do pedido</span>
                  <Price value={cartTotal} className='fs-4 fw-bold text-brand' />
                </div>

                <form onSubmit={handleCheckout} className='mt-3' noValidate>
                  <h3 className='h6 fw-bold mb-3'>Finalizar pedido</h3>

                  <div className='mb-3'>
                    <label className='form-label small fw-semibold' htmlFor='checkout-name'>
                      Seu nome *
                    </label>
                    <Input
                      id='checkout-name'
                      placeholder='Ex: Maria Silva'
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value)
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }))
                      }}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && (
                      <div className='invalid-feedback'>{errors.name}</div>
                    )}
                  </div>

                  <div className='mb-3'>
                    <label className='form-label small fw-semibold' htmlFor='checkout-whatsapp'>
                      Seu WhatsApp *
                    </label>
                    <Input
                      id='checkout-whatsapp'
                      type='tel'
                      placeholder='(11) 99999-9999'
                      value={customerWhatsapp}
                      onChange={(e) => {
                        setCustomerWhatsapp(formatPhoneMask(e.target.value))
                        if (errors.whatsapp) {
                          setErrors((prev) => ({ ...prev, whatsapp: '' }))
                        }
                      }}
                      className={errors.whatsapp ? 'is-invalid' : ''}
                    />
                    {errors.whatsapp && (
                      <div className='invalid-feedback'>{errors.whatsapp}</div>
                    )}
                  </div>

                  <div className='mb-3'>
                    <label className='form-label small fw-semibold' htmlFor='checkout-notes'>
                      Observações / Endereço (opcional)
                    </label>
                    <textarea
                      id='checkout-notes'
                      className='form-control'
                      rows={2}
                      placeholder='Ex: Sem cebola, entregar na Rua X, nº 10'
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  <details className='mb-3'>
                    <summary className='small text-muted cursor-pointer'>
                      Pré-visualizar mensagem do WhatsApp
                    </summary>
                    <pre className='bg-light p-2 rounded small mt-2 mb-0 whatsapp-preview'>
                      {previewMessage}
                    </pre>
                  </details>

                  <Button
                    type='submit'
                    variant='success'
                    className='w-100 py-2 fw-bold rounded-pill'
                    disabled={!storeConfig.isOpen}
                  >
                    {storeConfig.isOpen
                      ? 'Enviar pedido no WhatsApp'
                      : 'Estabelecimento fechado no momento'}
                  </Button>
                </form>

                {sentMessage && (
                  <div className='alert alert-success mt-3 mb-0 small'>
                    <p className='fw-semibold mb-2'>
                      Pedido pronto! Se o WhatsApp não abriu automaticamente, copie a mensagem abaixo:
                    </p>
                    <div className='d-flex flex-wrap gap-2'>
                      <Button
                        size='sm'
                        variant='outline-success'
                        onClick={handleCopyMessage}
                      >
                        {copied ? 'Copiado!' : 'Copiar mensagem'}
                      </Button>
                      <Button
                        size='sm'
                        variant='success'
                        onClick={handleResetAfterOrder}
                      >
                        Concluir e limpar carrinho
                      </Button>
                    </div>
                  </div>
                )}
              </>
              )}
        </div>
      </aside>
    </div>
  )
}
