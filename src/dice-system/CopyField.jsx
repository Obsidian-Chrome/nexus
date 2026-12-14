import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

export default function CopyField({ label, value }) {
  const field = useRef(null)
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (!status) return
    const timeout = setTimeout(() => setStatus(''), 3000)
    return () => clearTimeout(timeout)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setStatus('copied')
    } catch {
      window.getSelection()?.selectAllChildren(field.current)
      setStatus('manual')
    }
  }

  return (
    <>
      <div className="copy-field">
        <code ref={field}>{value}</code>
        <button onClick={copy} aria-label={status === 'copied' ? 'Copié' : `Copier ${label}`} aria-live="polite">
          {status === 'copied' ? <><Check /> Copié</> : <><Copy /> Copier</>}
        </button>
      </div>
      {status === 'manual' && <p role="status">Copiez le texte sélectionné avec Ctrl+C ou ⌘C.</p>}
    </>
  )
}
