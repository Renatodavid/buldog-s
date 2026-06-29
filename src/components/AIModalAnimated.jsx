import { useEffect, useState } from 'react'
import './AIModalAnimated.css'

export default function AIModalAnimated({ config, onClose }) {
  const [animacao, setAnimacao] = useState('bloqueado')

  useEffect(() => {
    if (!config) return

    setAnimacao('bloqueado')
    const timer = window.setTimeout(() => {
      setAnimacao('desbloqueando')
    }, 5800)

    return () => window.clearTimeout(timer)
  }, [config])

  if (!config) return null

  const { title, description, confirmText, cancelText, onConfirm, onContact } = config

  const handleLiberar = () => {
    onClose()
    onConfirm?.()
  }

  const handleContato = () => {
    onClose()
    if (onContact) {
      onContact()
      return
    }
    window.open('mailto:renatomarquesdavid@gmail.com', '_blank')
  }

  return (
    <div className="modal-overlay">
      <div className={`modal-content ${animacao}`}>
        <div className={`bot-avatar ${animacao}`}>
          <div className="bot-face">
            <div className="bot-eye left" />
            <div className="bot-eye right" />
            <div className="bot-mouth" />
          </div>
        </div>

        <div className="modal-copy">
          <h2>{animacao === 'bloqueado' ? '🔒 Acesso Bloqueado' : '✅ Acesso Liberado'}</h2>
          <p>{description}</p>
        </div>

        <div className="modal-buttons">
          <button type="button" onClick={handleLiberar} className="btn-liberar">
            {confirmText || 'Liberar acesso'}
          </button>
          <button type="button" onClick={handleContato} className="btn-contato">
            {cancelText || 'Entrar em contato'}
          </button>
        </div>
      </div>
    </div>
  )
}
