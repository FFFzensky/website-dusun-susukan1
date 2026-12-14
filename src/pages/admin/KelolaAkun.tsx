import { useState, type FormEvent } from 'react'
import { KeyRound, Pencil, Plus, UserCheck, UserX } from 'lucide-react'
import { Navigate } from 'react-router-dom'
import { AdminPage } from '../../components/admin/AdminLayout'
import { Badge } from '../../components/ui/Badge'
import { Button, IconButton } from '../../components/ui/Button'
import { glassCard } from '../../components/ui/Cards'
import { PasswordField, SelectField, TextField } from '../../components/ui/Form'
import { Modal, Toast } from '../../components/ui/Modal'
import { useAkun } from '../../data/hooks'
import { SANDI_MIN, buatAkun, ubahAkun, type Akun } from '../../lib/akun'
import { kirimResetSandi, labelPeran, useSession, type Peran } from '../../lib/auth'
import { cn } from '../../lib/cn'
import { firebaseAktif } from '../../lib/firebase'

const pilihanPeran = Object.values(labelPeran)
const dariLabel = (label: string): Peran => (label === labelPeran.teknisi ? 'teknisi' : 'admin')

/** Form tambah (tanpa `akun`) atau ubah akun. */
function FormAkun({ akun, sendiri, onSelesai }: { akun?: Akun; sendiri: boolean; onSelesai: (pesan: string) => void }) {
  const [peran, setPeran] = useState<Peran>(akun?.peran ?? 'admin')
  const [error, setError] = useState('')
  const [proses, setProses] = useState(false)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const nama = String(f.get('nama')).trim()
    if (!nama) return setError('Nama belum diisi.')
    setProses(true)
    setError('')
    const err = akun
      ? await ubahAkun(akun, { nama, peran })
      : await buatAkun({ nama, email: String(f.get('email')), sandi: String(f.get('sandi')), peran })
    setProses(false)
    if (err) setError(err)
    else onSelesai(akun ? 'Akun diperbarui.' : `Akun ${nama} dibuat dan bisa langsung dipakai login.`)
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <TextField label="Nama" name="nama" required maxLength={80} defaultValue={akun?.nama} placeholder="mis. Pak Dukuh" autoComplete="off" />
      {!akun && (
        <>
          <TextField
            label="Email"
            name="email"
            type="email"
            required
            autoComplete="off"
            placeholder="nama@email.com"
            helper="Pakai email yang aktif, karena link ganti kata sandi dikirim ke sini."
          />
          <PasswordField
            label="Kata sandi awal"
            name="sandi"
            required
            minLength={SANDI_MIN}
            autoComplete="new-password"
            helper={`Minimal ${SANDI_MIN} karakter. Sampaikan langsung ke pemilik akun.`}
          />
        </>
      )}
      <SelectField
        label="Peran"
        options={pilihanPeran}
        value={labelPeran[peran]}
        onChange={(e) => setPeran(dariLabel(e.target.value))}
        disabled={sendiri}
        helper={sendiri ? 'Peran akun sendiri tidak bisa diubah.' : 'Admin mengelola isi website. Teknisi juga bisa mengelola akun.'}
      />
      {error && (
        <p className="text-body-sm text-fg-danger" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" disabled={proses} className="sm:self-end">
        {proses ? 'Menyimpan…' : akun ? 'Simpan' : 'Buat akun'}
      </Button>
    </form>
  )
}

function DaftarAkun({ uid }: { uid: string }) {
  const [akun, loaded] = useAkun()
  const [form, setForm] = useState<{ akun?: Akun } | null>(null)
  const [matikan, setMatikan] = useState<Akun | null>(null)
  const [proses, setProses] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const ubahStatus = async (a: Akun, aktif: boolean) => {
    setProses(true)
    const err = await ubahAkun(a, { aktif })
    setProses(false)
    setMatikan(null)
    setToast(err ?? (aktif ? `Akun ${a.nama} aktif lagi.` : `Akun ${a.nama} dinonaktifkan.`))
  }

  return (
    <AdminPage
      title="Kelola akun"
      actions={
        <Button size="sm" icon={<Plus />} onClick={() => setForm({})} disabled={!firebaseAktif}>
          Tambah akun
        </Button>
      }
    >
      <p className="text-body text-fg-secondary">
        {firebaseAktif
          ? 'Halaman ini hanya bisa dibuka teknisi. Satu akun boleh dipakai di beberapa perangkat sekaligus.'
          : 'Mode demo: akun hanya bisa dikelola di website yang tersambung ke Firebase.'}
      </p>

      {firebaseAktif && (
        <ul className={cn(glassCard, 'flex flex-col border-line p-3')}>
          {!loaded && <li className="p-10 text-center text-body text-fg-secondary">Memuat akun…</li>}
          {akun.map((a) => {
            const sendiri = a.id === uid
            const aktif = a.aktif !== false
            return (
              <li key={a.id} className="flex flex-col gap-3 border-b border-line p-4 last:border-0 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-body font-semibold text-fg">{a.nama}</span>
                    <Badge tone={a.peran === 'teknisi' ? 'lime' : 'neutral'} dot={false}>
                      {labelPeran[a.peran ?? 'admin']}
                    </Badge>
                    {sendiri && <span className="text-body-sm text-fg-secondary">(Anda)</span>}
                    {!aktif && <span className="text-body-sm font-medium text-fg-danger">Nonaktif</span>}
                  </div>
                  <span className="text-body-sm break-all text-fg-secondary">{a.email || 'Email belum tercatat'}</span>
                </div>
                <div className="flex gap-2">
                  <IconButton aria-label={`Ubah ${a.nama}`} title="Ubah nama & peran" onClick={() => setForm({ akun: a })}>
                    <Pencil />
                  </IconButton>
                  {a.email && aktif && (
                    <IconButton
                      aria-label={`Kirim link ganti sandi ke ${a.nama}`}
                      title="Kirim link ganti kata sandi"
                      disabled={proses}
                      onClick={async () => {
                        setProses(true)
                        const err = await kirimResetSandi(a.email!)
                        setProses(false)
                        setToast(err ?? `Link ganti kata sandi dikirim ke ${a.email}.`)
                      }}
                    >
                      <KeyRound />
                    </IconButton>
                  )}
                  {!sendiri &&
                    (aktif ? (
                      <IconButton tone="danger" aria-label={`Nonaktifkan ${a.nama}`} title="Nonaktifkan akun" onClick={() => setMatikan(a)}>
                        <UserX />
                      </IconButton>
                    ) : (
                      <IconButton aria-label={`Aktifkan ${a.nama}`} title="Aktifkan lagi" disabled={proses} onClick={() => ubahStatus(a, true)}>
                        <UserCheck />
                      </IconButton>
                    ))}
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <Modal open={form !== null} onClose={() => setForm(null)} title={form?.akun ? 'Ubah akun' : 'Tambah akun'}>
        {form && (
          <FormAkun
            akun={form.akun}
            sendiri={form.akun?.id === uid}
            onSelesai={(p) => {
              setForm(null)
              setToast(p)
            }}
          />
        )}
      </Modal>

      <Modal open={matikan !== null} onClose={() => setMatikan(null)} title="Nonaktifkan akun?">
        <p className="text-body text-fg-secondary">
          <span className="font-medium text-fg">{matikan?.nama}</span> langsung keluar dari semua perangkat dan tidak bisa masuk lagi sampai
          diaktifkan kembali.
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={() => setMatikan(null)}>
            Batal
          </Button>
          <Button variant="danger" icon={<UserX />} disabled={proses} onClick={() => matikan && ubahStatus(matikan, false)}>
            Nonaktifkan
          </Button>
        </div>
      </Modal>
      <Toast message={toast} onDone={() => setToast(null)} />
    </AdminPage>
  )
}

/** Hanya untuk teknisi. Aturan Firestore memeriksa hal yang sama di server. */
export default function KelolaAkun() {
  const session = useSession()
  if (session?.peran !== 'teknisi') return <Navigate to="/admin" replace />
  return <DaftarAkun uid={session.uid} />
}
