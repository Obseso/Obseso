import { useEffect, useRef } from 'react'
import { Trash2 } from 'lucide-react'
import './ConfirmDialog.css'

export default function ConfirmDialog({
  title,
  message,
  onConfirm,
  onCancel
}) {
  const dialogRef = useRef(null)

  useEffect(() => {
    dialogRef.current.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      onCancel={event => {
        event.preventDefault()
        onCancel()
      }}
    >
      <div className="confirm-icon">
        <Trash2 size={26} />
      </div>

      <h2>{title}</h2>

      <p>{message}</p>

      <div className="confirm-actions">
        <button
          type="button"
          className="confirm-cancel"
          onClick={onCancel}
          autoFocus
        >
          Cancelar
        </button>

        <button
          type="button"
          className="confirm-delete"
          onClick={onConfirm}
        >
          Eliminar
        </button>
      </div>
    </dialog>
  )
}