export default function InventoryLookup({ hospitalId, presentationId, movements = [] }) {
  const total = movements
    .filter(
      (movement) =>
        String(movement.hospitalId) === String(hospitalId) &&
        String(movement.presentationId) === String(presentationId),
    )
    .reduce((sum, movement) => {
      const quantity = Number(movement.quantity || 0)
      return movement.movementType === 'OUTBOUND' ? sum - quantity : sum + quantity
    }, 0)

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
      <p className="text-sm text-slate-400">Inventario consultado</p>
      <p className="mt-2 text-2xl font-semibold text-cyan-300">{total} unidades</p>
      <p className="mt-1 text-xs text-slate-500">Institución #{hospitalId || '-'} , Presentación #{presentationId || '-'}</p>
    </div>
  )
}
