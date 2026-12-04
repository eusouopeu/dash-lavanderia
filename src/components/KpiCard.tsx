import type { ReactNode } from 'react'
import { Kpi, type Textura } from './padrao'

interface KpiCardProps {
  label: string
  value: string
  detail?: string
  /** Mantido por compatibilidade; o tom do cartão agora vem de `destaque`. */
  accent?: 'petrol' | 'ember' | 'ink'
  icon?: ReactNode
  /** Cartão em destaque roxo (o do meio num grupo de três, o terceiro num de quatro ou mais). */
  destaque?: boolean
  textura?: Textura
}

/* Separa símbolo e sufixo do número ("R$ 390.600" → "R$" + "390.600"; "45,2%" → "45,2" + "%"), para a unidade
   sair em metade do tamanho. */
function partes(valor: string) {
  const m = valor.match(/^(R\$\s?)?([−\-+]?[\d.,]+)\s?(.*)$/)
  if (!m) return { numero: valor }
  return { prefixo: m[1]?.trim(), numero: m[2], unidade: m[3] || undefined }
}

export function KpiCard({ label, value, detail, icon, destaque = false, textura }: KpiCardProps) {
  const { prefixo, numero, unidade } = partes(value)
  return (
    <Kpi
      destaque={destaque}
      textura={textura}
      rotulo={
        <span className="flex w-full items-start justify-between gap-3">
          {label}
          {icon && <span aria-hidden>{icon}</span>}
        </span>
      }
      prefixo={prefixo}
      valor={numero}
      unidade={unidade}
      detalhe={detail}
    />
  )
}
