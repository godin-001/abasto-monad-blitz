import { useMemo, useState } from 'react'
import ConnectWalletButton from './components/ConnectWalletButton'
import ContractStatus from './components/ContractStatus'
import InventoryLookup from './components/InventoryLookup'
import StatCard from './components/StatCard'
import { contractAddresses, onchainLinks } from './lib/config'

function shortDate(timestamp) {
  if (!timestamp) return '-'
  return new Date(Number(timestamp) * 1000).toLocaleString('es-MX')
}

function Field({ value, onChange, placeholder, type = 'text', list }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      list={list}
      className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500"
    />
  )
}

function SelectField({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

export default function App() {
  const baseMedicationCatalog = {
    Paracetamol: 'Acetaminofén',
    Ibuprofeno: 'Ibuprofeno',
    Aspirina: 'Ácido acetilsalicílico',
    Amoxicilina: 'Amoxicilina',
    Loratadina: 'Loratadina',
    Omeprazol: 'Omeprazol',
    Naproxeno: 'Naproxeno',
    Diclofenaco: 'Diclofenaco',
    Metformina: 'Metformina',
    Losartán: 'Losartán',
    Enalapril: 'Enalapril',
    Salbutamol: 'Salbutamol',
    Cetirizina: 'Cetirizina',
    Azitromicina: 'Azitromicina',
    Cefalexina: 'Cefalexina',
    Tramadol: 'Tramadol',
    Prednisona: 'Prednisona',
    'Insulina glargina': 'Insulina glargina',
    Clonazepam: 'Clonazepam',
    Amlodipino: 'Amlodipino',
    Furosemida: 'Furosemida',
    Hidroclorotiazida: 'Hidroclorotiazida',
    Atorvastatina: 'Atorvastatina',
    Simvastatina: 'Simvastatina',
    Levotiroxina: 'Levotiroxina',
    Fluoxetina: 'Fluoxetina',
    Sertralina: 'Sertralina',
    Alprazolam: 'Alprazolam',
    Warfarina: 'Warfarina',
    Heparina: 'Heparina',
    Dexametasona: 'Dexametasona',
    Clindamicina: 'Clindamicina',
    Ciprofloxacino: 'Ciprofloxacino',
    Vancomicina: 'Vancomicina',
    Meropenem: 'Meropenem',
  }

  const presentationCatalog = {
    Paracetamol: [
      { label: 'Tabletas 500mg, caja con 10 tabletas', form: 'Tabletas', strength: '500mg', packageDescription: 'Caja con 10 tabletas' },
      { label: 'Tabletas 500mg, caja con 20 tabletas', form: 'Tabletas', strength: '500mg', packageDescription: 'Caja con 20 tabletas' },
      { label: 'Jarabe 120mg/5ml, frasco 120ml', form: 'Jarabe', strength: '120mg/5ml', packageDescription: 'Frasco 120ml' },
    ],
    Ibuprofeno: [
      { label: 'Tabletas 400mg, caja con 10 tabletas', form: 'Tabletas', strength: '400mg', packageDescription: 'Caja con 10 tabletas' },
      { label: 'Suspensión 200mg/5ml, frasco 100ml', form: 'Suspensión', strength: '200mg/5ml', packageDescription: 'Frasco 100ml' },
    ],
    Aspirina: [
      { label: 'Tabletas 100mg, caja con 28 tabletas', form: 'Tabletas', strength: '100mg', packageDescription: 'Caja con 28 tabletas' },
      { label: 'Tabletas 500mg, caja con 20 tabletas', form: 'Tabletas', strength: '500mg', packageDescription: 'Caja con 20 tabletas' },
    ],
    Amoxicilina: [
      { label: 'Cápsulas 500mg, caja con 12 cápsulas', form: 'Cápsulas', strength: '500mg', packageDescription: 'Caja con 12 cápsulas' },
      { label: 'Suspensión 250mg/5ml, frasco 75ml', form: 'Suspensión', strength: '250mg/5ml', packageDescription: 'Frasco 75ml' },
    ],
    Loratadina: [
      { label: 'Tabletas 10mg, caja con 10 tabletas', form: 'Tabletas', strength: '10mg', packageDescription: 'Caja con 10 tabletas' },
      { label: 'Jarabe 5mg/5ml, frasco 60ml', form: 'Jarabe', strength: '5mg/5ml', packageDescription: 'Frasco 60ml' },
    ],
    Omeprazol: [
      { label: 'Cápsulas 20mg, caja con 14 cápsulas', form: 'Cápsulas', strength: '20mg', packageDescription: 'Caja con 14 cápsulas' },
      { label: 'Cápsulas 40mg, caja con 7 cápsulas', form: 'Cápsulas', strength: '40mg', packageDescription: 'Caja con 7 cápsulas' },
    ],
  }

  const [medicationForm, setMedicationForm] = useState({ name: '', activeIngredient: '' })
  const [presentationForm, setPresentationForm] = useState({ medicationName: 'Paracetamol', medicationId: '1', selectedPresentation: 'Tabletas 500mg, caja con 20 tabletas', form: 'Tabletas', strength: '500mg', packageDescription: 'Caja con 20 tabletas' })
  const [lookup, setLookup] = useState({ hospitalId: '1', presentationId: '1' })
  const [feedback, setFeedback] = useState('Modo demo activo. Al registrar medicamentos y presentaciones, el inventario se actualiza automáticamente.')

  const [demoData, setDemoData] = useState({
    medications: [{ id: 1, name: 'Paracetamol', activeIngredient: 'Acetaminofén' }],
    presentations: [{ id: 1, medicationId: 1, form: 'Tabletas', strength: '500mg', packageDescription: 'Caja con 20 tabletas' }],
    autoInventory: [{ hospitalId: 1, presentationId: 1, quantity: 140, reference: 'AUTO-2026-001' }],
    movements: [
      {
        id: 1,
        hospitalId: 1,
        presentationId: 1,
        quantity: 140,
        timestamp: Math.floor(Date.now() / 1000),
        movementType: 'AUTO_REGISTER',
        reference: 'AUTO-2026-001',
      },
    ],
  })

  const medicationCatalog = {
    ...baseMedicationCatalog,
    ...Object.fromEntries(demoData.medications.map((medication) => [medication.name, medication.activeIngredient])),
  }

  const medicationOptions = Object.keys(medicationCatalog).map((name) => ({
    value: name,
    label: name,
  }))

  const filteredMedicationSuggestions = medicationForm.name.trim()
    ? medicationOptions.filter((option) => option.label.toLowerCase().includes(medicationForm.name.trim().toLowerCase()))
    : medicationOptions

  const simulatedInstitutions = [
    { id: 1, name: 'IMSS Hospital General Regional No. 33', location: 'Monterrey, Nuevo León', status: 'Activo' },
    { id: 2, name: 'ISSSTE Clínica Hospital Monterrey', location: 'Monterrey, Nuevo León', status: 'Sincronizado' },
    { id: 3, name: 'Hospital Universitario Dr. José Eleuterio González', location: 'Monterrey, Nuevo León', status: 'Inventario reportando' },
    { id: 4, name: 'Hospital Metropolitano', location: 'San Nicolás de los Garza, Nuevo León', status: 'Activo' },
  ]

  const institutionOptions = simulatedInstitutions.map((institution) => ({
    value: String(institution.id),
    label: institution.name,
  }))

  const inventoryOptions = demoData.autoInventory
    .filter((item) => String(item.hospitalId) === String(lookup.hospitalId))
    .map((item) => {
      const presentation = demoData.presentations.find((presentationItem) => presentationItem.id === item.presentationId)
      const label = presentation
        ? `${presentation.form}, ${presentation.strength}, ${presentation.packageDescription}`
        : `Presentación #${item.presentationId}`

      return {
        value: String(item.presentationId),
        label,
      }
    })

  const stats = useMemo(
    () => [
      { label: 'Medicamentos', value: demoData.medications.length, accent: 'emerald' },
      { label: 'Presentaciones', value: demoData.presentations.length, accent: 'cyan' },
      { label: 'Instituciones', value: simulatedInstitutions.length, accent: 'violet' },
      { label: 'Movimientos automáticos', value: demoData.movements.length, accent: 'amber' },
    ],
    [demoData, simulatedInstitutions.length],
  )

  const latestMovement = demoData.movements[demoData.movements.length - 1]

  function handleMedicationNameChange(value) {
    const matchedOption = medicationOptions.find((option) => option.label.toLowerCase() === value.trim().toLowerCase())
    const resolvedName = matchedOption?.label ?? value
    const suggestedActiveIngredient = medicationCatalog[resolvedName]

    setMedicationForm((prev) => ({
      ...prev,
      name: value,
      activeIngredient: suggestedActiveIngredient ?? prev.activeIngredient,
    }))

    if (suggestedActiveIngredient) {
      setFeedback(`Ingrediente activo cargado automáticamente: ${suggestedActiveIngredient}`)
    }
  }


  function handleMedicationSubmit(e) {
    e.preventDefault()
    const nextId = demoData.medications.length + 1
    setDemoData((prev) => ({
      ...prev,
      medications: [
        ...prev.medications,
        { id: nextId, name: medicationForm.name, activeIngredient: medicationForm.activeIngredient },
      ],
    }))
    setFeedback(`Medicamento registrado en demo: ${medicationForm.name}`)
    setMedicationForm({ name: '', activeIngredient: '' })
  }

  function handlePresentationMedicationChange(value) {
    const suggestions = presentationCatalog[value] || []
    const firstSuggestion = suggestions[0]

    setPresentationForm((prev) => ({
      ...prev,
      medicationName: value,
      selectedPresentation: firstSuggestion?.label ?? '',
      form: firstSuggestion?.form ?? prev.form,
      strength: firstSuggestion?.strength ?? prev.strength,
      packageDescription: firstSuggestion?.packageDescription ?? prev.packageDescription,
    }))
  }

  function handlePresentationSuggestionChange(value) {
    const suggestions = presentationCatalog[presentationForm.medicationName] || []
    const selected = suggestions.find((item) => item.label === value)
    if (!selected) return

    setPresentationForm((prev) => ({
      ...prev,
      selectedPresentation: value,
      form: selected.form,
      strength: selected.strength,
      packageDescription: selected.packageDescription,
    }))

    setFeedback(`Presentación sugerida cargada: ${value}`)
  }

  function handlePresentationSubmit(e) {
    e.preventDefault()
    const nextId = demoData.presentations.length + 1
    const newPresentation = {
      id: nextId,
      medicationId: Number(presentationForm.medicationId),
      form: presentationForm.form,
      strength: presentationForm.strength,
      packageDescription: presentationForm.packageDescription,
    }
    const autoQuantity = 80
    const newMovement = {
      id: demoData.movements.length + 1,
      hospitalId: 1,
      presentationId: nextId,
      quantity: autoQuantity,
      timestamp: Math.floor(Date.now() / 1000),
      movementType: 'AUTO_REGISTER',
      reference: `AUTO-${String(nextId).padStart(3, '0')}`,
    }

    setDemoData((prev) => ({
      ...prev,
      presentations: [...prev.presentations, newPresentation],
      autoInventory: [
        ...prev.autoInventory,
        { hospitalId: 1, presentationId: nextId, quantity: autoQuantity, reference: newMovement.reference },
      ],
      movements: [...prev.movements, newMovement],
    }))
    setFeedback(`Presentación registrada y agregada automáticamente al inventario institucional: ${presentationForm.selectedPresentation}`)
    setLookup({ hospitalId: '1', presentationId: String(nextId) })
    setPresentationForm({ medicationName: 'Paracetamol', medicationId: '1', selectedPresentation: 'Tabletas 500mg, caja con 20 tabletas', form: 'Tabletas', strength: '500mg', packageDescription: 'Caja con 20 tabletas' })
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">Abasto</p>
            <h1 className="mt-2 text-4xl font-bold">Trazabilidad hospitalaria de medicamentos</h1>
            <p className="mt-3 max-w-3xl text-slate-400">
              Simulación funcional del flujo de registro para una red nacional compartida de abastecimiento hospitalario.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <ConnectWalletButton />
            <ContractStatus />
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </section>

        <section className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          {feedback}
        </section>

        <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Estado onchain</h2>
              <p className="mt-1 text-sm text-slate-400">Abasto ya está desplegado en {onchainLinks.network}. Puedes abrir los contratos directamente en el explorer.</p>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">Deploy activo</span>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <a href={onchainLinks.contractUrls.medicationRegistry} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-800 bg-slate-950 p-4 transition hover:border-emerald-500/30">
              <p className="text-sm text-slate-400">MedicationRegistry</p>
              <p className="mt-2 break-all text-sm text-white">{contractAddresses.medicationRegistry}</p>
              <p className="mt-3 text-xs text-emerald-300">Ver en explorer</p>
            </a>
            <a href={onchainLinks.contractUrls.participantRegistry} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-800 bg-slate-950 p-4 transition hover:border-emerald-500/30">
              <p className="text-sm text-slate-400">ParticipantRegistry</p>
              <p className="mt-2 break-all text-sm text-white">{contractAddresses.participantRegistry}</p>
              <p className="mt-3 text-xs text-emerald-300">Ver en explorer</p>
            </a>
            <a href={onchainLinks.contractUrls.inventoryManager} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-800 bg-slate-950 p-4 transition hover:border-emerald-500/30">
              <p className="text-sm text-slate-400">InventoryManager</p>
              <p className="mt-2 break-all text-sm text-white">{contractAddresses.inventoryManager}</p>
              <p className="mt-3 text-xs text-emerald-300">Ver en explorer</p>
            </a>
          </div>

          {onchainLinks.deployTxUrl ? (
            <div className="mt-4">
              <a href={onchainLinks.deployTxUrl} target="_blank" rel="noreferrer" className="text-sm text-cyan-300 underline underline-offset-4">
                Ver transacción onchain de deploy
              </a>
            </div>
          ) : null}
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          <form className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6" onSubmit={handleMedicationSubmit}>
            <h3 className="text-lg font-semibold">Registrar medicamento</h3>
            <p className="mt-2 text-sm text-slate-400">Escribe el nombre del medicamento y Abasto te sugerirá coincidencias de la base de datos. Si encuentra una coincidencia exacta, autollenará el ingrediente activo.</p>
            <div className="mt-4 grid gap-3">
              <Field value={medicationForm.name} onChange={(e) => handleMedicationNameChange(e.target.value)} placeholder="Nombre del medicamento" list="medication-suggestions" />
              <datalist id="medication-suggestions">
                {filteredMedicationSuggestions.map((option) => (
                  <option key={option.value} value={option.label} />
                ))}
              </datalist>
              <Field value={medicationForm.activeIngredient} onChange={(e) => setMedicationForm((s) => ({ ...s, activeIngredient: e.target.value }))} placeholder="Ingrediente activo" />
            </div>
            <button className="mt-4 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-medium text-slate-950">
              Guardar medicamento
            </button>
          </form>

          <form className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6" onSubmit={handlePresentationSubmit}>
            <h3 className="text-lg font-semibold">Agregar presentación</h3>
            <p className="mt-2 text-sm text-slate-400">Selecciona un medicamento y Abasto cargará presentaciones sugeridas de catálogo. Al guardar, se reflejará automáticamente en el inventario.</p>
            <div className="mt-4 grid gap-3">
              <SelectField value={presentationForm.medicationName} onChange={(e) => handlePresentationMedicationChange(e.target.value)} options={medicationOptions} />
              <SelectField value={presentationForm.selectedPresentation} onChange={(e) => handlePresentationSuggestionChange(e.target.value)} options={(presentationCatalog[presentationForm.medicationName] || []).map((item) => ({ value: item.label, label: item.label }))} />
              <Field value={presentationForm.medicationId} onChange={(e) => setPresentationForm((s) => ({ ...s, medicationId: e.target.value }))} placeholder="ID medicamento" type="number" />
              <Field value={presentationForm.form} onChange={(e) => setPresentationForm((s) => ({ ...s, form: e.target.value }))} placeholder="Forma" />
              <Field value={presentationForm.strength} onChange={(e) => setPresentationForm((s) => ({ ...s, strength: e.target.value }))} placeholder="Gramaje" />
              <Field value={presentationForm.packageDescription} onChange={(e) => setPresentationForm((s) => ({ ...s, packageDescription: e.target.value }))} placeholder="Empaque" />
            </div>
            <button className="mt-4 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-medium text-slate-950">
              Guardar presentación
            </button>
          </form>

          <section className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
            <h3 className="text-lg font-semibold">Instituciones conectadas a la red Abasto</h3>
            <p className="mt-2 text-sm text-slate-400">Simulación de instituciones de salud ya integradas a una capa nacional compartida.</p>
            <div className="mt-4 space-y-3">
              {simulatedInstitutions.map((institution) => (
                <div key={institution.name} className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-white">{institution.name}</p>
                    <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">{institution.status}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{institution.location}</p>
                </div>
              ))}
            </div>
          </section>
        </section>

        <section className="mt-10 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
            <h3 className="text-lg font-semibold">Consultar inventario</h3>
            <p className="mt-2 text-sm text-slate-400">Selecciona una institución y luego una presentación ya registrada para visualizar el inventario disponible.</p>
            <div className="mt-4 grid gap-3">
              <SelectField
                value={lookup.hospitalId}
                onChange={(e) => setLookup({ hospitalId: e.target.value, presentationId: '' })}
                options={institutionOptions}
              />
              <SelectField
                value={lookup.presentationId}
                onChange={(e) => setLookup((s) => ({ ...s, presentationId: e.target.value }))}
                options={inventoryOptions.length > 0 ? inventoryOptions : [{ value: '', label: 'No hay inventario registrado' }]}
              />
            </div>
            <div className="mt-4">
              <InventoryLookup
                hospitalId={lookup.hospitalId}
                presentationId={lookup.presentationId}
                movements={demoData.movements}
              />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
            <h3 className="text-lg font-semibold">Último movimiento automático</h3>
            {latestMovement ? (
              <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950 p-4">
                <div className="grid gap-3 md:grid-cols-2">
                  <p className="text-sm text-slate-300">Movimiento #{String(latestMovement.id)}</p>
                  <p className="text-sm text-slate-500">{shortDate(latestMovement.timestamp)}</p>
                  <p className="text-sm text-slate-300">Institución ID: {String(latestMovement.hospitalId)}</p>
                  <p className="text-sm text-slate-300">Presentación ID: {String(latestMovement.presentationId)}</p>
                  <p className="text-sm text-cyan-300">Cantidad: {String(latestMovement.quantity)}</p>
                  <p className="text-sm text-emerald-300">Tipo: Alta automática en inventario</p>
                  <p className="text-sm text-slate-400">Referencia: {latestMovement.reference}</p>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">Aún no hay movimientos para mostrar.</p>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
