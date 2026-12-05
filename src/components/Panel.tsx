import type { ReactNode } from 'react'
import { Cartao, Info, type Textura } from './padrao'

/* Cartão de painel: título em semibold e a explicação atrás do "i" (a fonte dos dados fica visível). */
export function Panel({
  title,
  note,
  children,
  className = '',
  action,
  textura,
}: {
  title: string
  note?: string
  children: ReactNode
  className?: string
  action?: ReactNode
  textura?: Textura
}) {
  const fonte = note && /^fonte/i.test(note)
  return (
    <Cartao textura={textura} className={`p-6 ${className}`}>
      <section>
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 text-corpo font-semibold text-texto">
              {title}
              {note && !fonte && <Info titulo="Como ler">{note}</Info>}
            </h2>
            {fonte && <p className="mt-1 text-apoio text-texto-sub">{note}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        {children}
      </section>
    </Cartao>
  )
}

/** Cabeçalho de bloco: título e uma linha dizendo o que vem abaixo. */
export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header>
      <h2 className="text-titulo font-bold text-texto">{title}</h2>
      {subtitle && <p className="mt-2 max-w-(--largura-leitura) text-corpo text-texto-sub">{subtitle}</p>}
    </header>
  )
}
