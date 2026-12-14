import { useRef, useState } from 'react'
import { Download, FolderOpen, X } from 'lucide-react'
import CopyField from './CopyField'
import { sheetFilename, toMasterEvent } from './masterEvent'

const sheetsFolder = String.raw`%APPDATA%\XIVLauncher\pluginConfigs\MasterEvent\sheets`

export default function ExportSheet({ sheet, disabled, onExport }) {
  const dialog = useRef(null)
  const [error, setError] = useState('')
  const [writing, setWriting] = useState(false)
  const filename = sheetFilename(sheet.name)
  const canChooseFile = typeof window.showSaveFilePicker === 'function'

  function serialize() {
    return JSON.stringify(toMasterEvent(sheet), null, 2)
  }

  async function saveAs() {
    setError('')
    setWriting(true)
    try {
      const json = serialize()
      // L’identifiant stable permet au navigateur de retrouver le dernier dossier choisi.
      const handle = await window.showSaveFilePicker({
        id: 'masterevent-sheets',
        suggestedName: filename,
        types: [{ description: 'Fiche MasterEvent', accept: { 'application/json': ['.json'] } }],
      })
      const stream = await handle.createWritable()
      await stream.write(json)
      await stream.close()
      dialog.current.close()
      onExport(`Fiche exportée dans ${handle.name}.`)
    } catch (err) {
      if (err.name !== 'AbortError') setError('Écriture impossible. Téléchargez le fichier et déplacez-le dans le dossier indiqué.')
    } finally {
      setWriting(false)
    }
  }

  function download() {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([serialize()], { type: 'application/json' }))
    link.download = filename
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    dialog.current.close()
    onExport('Téléchargement lancé. Placez le fichier dans le dossier sheets de MasterEvent.')
  }

  return (
    <>
      <button className="save" disabled={disabled} onClick={() => { setError(''); dialog.current.showModal() }}>
        <Download /> Exporter
      </button>
      <dialog className="parchment export-dialog" ref={dialog} aria-labelledby="export-title">
        <div className="library">
          <h2 id="export-title">Exporter vers MasterEvent</h2>
          <button aria-label="Fermer" disabled={writing} onClick={() => dialog.current.close()}><X /></button>
        </div>
        <p>Enregistrez <strong>{filename}</strong> dans le dossier des fiches de MasterEvent.</p>
        <CopyField label="le chemin du dossier" value={sheetsFolder} />
        <p>{canChooseFile
          ? 'Collez ce chemin dans la barre d’adresse de la fenêtre « Enregistrer sous ». Si l’accès est refusé, téléchargez le fichier puis déplacez-le dans ce dossier.'
          : 'Collez ce chemin dans la barre d’adresse de l’Explorateur Windows, puis déplacez-y le fichier téléchargé.'}</p>
        {error && <p role="alert" className="warning">{error}</p>}
        <div className="controls">
          <button disabled={writing} onClick={download}><Download /> Télécharger</button>
          {canChooseFile && <button className="save" disabled={writing} onClick={saveAs}>
            <FolderOpen /> Enregistrer sous…
          </button>}
        </div>
      </dialog>
    </>
  )
}
