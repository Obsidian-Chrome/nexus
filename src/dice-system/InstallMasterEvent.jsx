import CopyField from './CopyField'

export default function InstallMasterEvent() {
  return (
    <section className="installation" aria-label="Installer MasterEvent">
      <h2><span>1</span> Ajouter le dépôt à Dalamud</h2>
      <p>Dans les paramètres de Dalamud, ouvrez l’onglet <strong>Expérimental</strong>. Ajoutez cette adresse aux dépôts de plugins et enregistrez les modifications.</p>
      <CopyField label="l’adresse du dépôt" value="https://repo.ashfall-codex.dev/plugins.json" />

      <h2><span>2</span> Installer le plugin</h2>
      <p>Dans la liste des plugins de Dalamud, recherchez <strong>MasterEvent</strong> et cliquez sur <strong>Installer</strong>.</p>

      <h2><span>3</span> Importer le système FFXIV</h2>
      <p>Dans MasterEvent, utilisez ce code pour importer les règles.</p>
      <CopyField label="le code du système" value="PL27EM" />
    </section>
  )
}
