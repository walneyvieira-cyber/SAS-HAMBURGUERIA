import { useState } from 'react'
import { useStore } from '../../context/useStore'
import { Button } from '../../atoms/button'
import { Input } from '../../atoms/input'

const ACCENT_PRESETS = ['#e65100', '#c62828', '#2e7d32', '#1565c0', '#6a1b9a']

export function AdminSettingsPage () {
  const { storeConfig, updateStoreConfig, resetAllData } = useStore()
  const [form, setForm] = useState(storeConfig)
  const [saved, setSaved] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    updateStoreConfig(form)
    setSaved(true)
  }

  const handleReset = () => {
    if (
      window.confirm(
        'Deseja restaurar os produtos, categorias e configurações iniciais?'
      )
    ) {
      resetAllData()
      setSaved(false)
      window.location.reload()
    }
  }

  return (
    <div className='row justify-content-center'>
      <div className='col-lg-8'>
        <div className='card border-0 shadow-sm'>
          <div className='card-body p-4'>
            <h2 className='h5 fw-bold mb-1'>Configuração do Estabelecimento</h2>
            <p className='text-muted small mb-4'>
              Personalize os dados exibidos na loja e o número de WhatsApp que
              receberá os pedidos.
            </p>

            <form onSubmit={handleSubmit}>
              <div className='row g-3'>
                <div className='col-md-6'>
                  <label className='form-label small fw-semibold' htmlFor='store-name'>
                    Nome do estabelecimento *
                  </label>
                  <Input
                    id='store-name'
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, name: e.target.value }))
                      setSaved(false)
                    }}
                  />
                </div>

                <div className='col-md-6'>
                  <label className='form-label small fw-semibold' htmlFor='store-whatsapp'>
                    WhatsApp para pedidos (com DDI e DDD) *
                  </label>
                  <Input
                    id='store-whatsapp'
                    required
                    placeholder='5511999999999'
                    value={form.whatsapp}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, whatsapp: e.target.value }))
                      setSaved(false)
                    }}
                  />
                </div>

                <div className='col-12'>
                  <label className='form-label small fw-semibold' htmlFor='store-tagline'>
                    Descrição curta / Slogan
                  </label>
                  <Input
                    id='store-tagline'
                    value={form.tagline}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, tagline: e.target.value }))
                      setSaved(false)
                    }}
                  />
                </div>

                <div className='col-md-6'>
                  <label className='form-label small fw-semibold' htmlFor='store-hours'>
                    Horário de funcionamento
                  </label>
                  <Input
                    id='store-hours'
                    value={form.openingHours}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, openingHours: e.target.value }))
                      setSaved(false)
                    }}
                  />
                </div>

                <div className='col-md-6'>
                  <label className='form-label small fw-semibold' htmlFor='store-address'>
                    Endereço
                  </label>
                  <Input
                    id='store-address'
                    value={form.address}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, address: e.target.value }))
                      setSaved(false)
                    }}
                  />
                </div>

                <div className='col-md-6'>
                  <label className='form-label small fw-semibold d-block'>
                    Cor principal da loja
                  </label>
                  <div className='d-flex align-items-center gap-2'>
                    <input
                      type='color'
                      className='form-control form-control-color'
                      value={form.accentColor}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, accentColor: e.target.value }))
                        setSaved(false)
                      }}
                      aria-label='Escolher cor principal'
                    />
                    {ACCENT_PRESETS.map((color) => (
                      <button
                        key={color}
                        type='button'
                        className='btn rounded-circle p-0 border'
                        style={{
                          width: 28,
                          height: 28,
                          backgroundColor: color
                        }}
                        onClick={() => {
                          setForm((f) => ({ ...f, accentColor: color }))
                          setSaved(false)
                        }}
                        aria-label={`Cor ${color}`}
                      />
                    ))}
                  </div>
                </div>

                <div className='col-md-6 d-flex align-items-end'>
                  <div className='form-check form-switch'>
                    <input
                      id='store-open'
                      type='checkbox'
                      className='form-check-input'
                      checked={form.isOpen}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, isOpen: e.target.checked }))
                        setSaved(false)
                      }}
                    />
                    <label className='form-check-label fw-semibold small' htmlFor='store-open'>
                      Estabelecimento aberto para pedidos
                    </label>
                  </div>
                </div>
              </div>

              <div className='d-flex flex-wrap justify-content-between align-items-center gap-2 mt-4 pt-3 border-top'>
                <Button variant='outline-danger' size='sm' onClick={handleReset}>
                  Restaurar dados iniciais
                </Button>
                <Button type='submit' variant='brand' className='px-4'>
                  Salvar configurações
                </Button>
              </div>
            </form>

            {saved && (
              <div className='alert alert-success small mt-3 mb-0 py-2'>
                Configurações salvas no Local Storage com sucesso!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
