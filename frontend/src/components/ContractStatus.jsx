import { contractAddresses } from '../lib/config'

export default function ContractStatus() {
  const values = Object.values(contractAddresses)
  const ready = values.every(Boolean)

  return (
    <div className={`rounded-2xl px-4 py-3 text-sm ${ready ? 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-300' : 'border border-amber-500/20 bg-amber-500/10 text-amber-300'}`}>
      {ready ? 'Contratos configurados para Monad testnet' : 'Faltan direcciones de contratos en src/lib/config.js'}
    </div>
  )
}
