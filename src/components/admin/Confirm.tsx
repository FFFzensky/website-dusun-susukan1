import { Trash2 } from 'lucide-react'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'

export function ConfirmDelete({
  open,
  name,
  onCancel,
  onConfirm,
}: {
  open: boolean
  name: string
  onCancel: () => void
  onConfirm: () => void
}) {
  return (
    <Modal open={open} onClose={onCancel} title="Hapus data?">
      <p className="text-body text-fg-secondary">
        “<span className="font-medium text-fg">{name}</span>” akan dihapus permanen dan tidak bisa dikembalikan.
      </p>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>
          Batal
        </Button>
        <Button variant="danger" icon={<Trash2 />} onClick={onConfirm}>
          Hapus
        </Button>
      </div>
    </Modal>
  )
}
