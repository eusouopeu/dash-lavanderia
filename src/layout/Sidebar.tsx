import {
  AdjustmentsHorizontalIcon,
  BanknotesIcon,
  BuildingLibraryIcon,
  ChartBarIcon,
  DocumentTextIcon,
  HomeIcon,
  ScaleIcon,
  UsersIcon,
} from '@heroicons/react/24/outline'
import { NavLink } from 'react-router-dom'
import { METRICAS_VIABILIDADE } from '../data'
import { formatBRLCompact, formatPercent } from '../format'
import { ThemeToggle } from './ThemeToggle'

export interface NavItem {
  label: string
  to: string
  icon: typeof HomeIcon
  end?: boolean
}

interface NavSection {
  title: string
  items: NavItem[]
}

export const SECTIONS: NavSection[] = [
  {
    title: 'Visão geral',
    items: [{ label: 'Panorama geral', to: '/', icon: HomeIcon, end: true }],
  },
  {
    title: 'Mercado',
    items: [{ label: 'Mercado e concorrência', to: '/mercado-e-concorrencia', icon: UsersIcon }],
  },
  {
    title: 'Estudo financeiro',
    items: [
      { label: 'Estrutura do investimento', to: '/estrutura-do-investimento', icon: BuildingLibraryIcon },
      { label: 'Projeções financeiras', to: '/projecoes-financeiras', icon: ChartBarIcon },
      { label: 'Viabilidade do projeto', to: '/viabilidade-do-projeto', icon: ScaleIcon },
      { label: 'Painel de cenários', to: '/painel-de-cenarios', icon: AdjustmentsHorizontalIcon },
    ],
  },
  {
    title: 'Sobre',
    items: [
      { label: 'Fontes e metodologia', to: '/fontes-e-metodologia', icon: BanknotesIcon },
      { label: 'Relatório completo', to: '/relatorio', icon: DocumentTextIcon },
    ],
  },
]

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <div className="mb-9 flex items-start justify-between gap-2 px-1">
        <div>
          <p className="rotulo rotulo-barra">Estudo de viabilidade</p>
          <p className="mt-2 text-corpo font-semibold leading-tight text-texto">
            Lavanderia Self-Service
            <br />
            Rio Vermelho
          </p>
          <p className="mt-2 text-apoio text-texto-sub">Franquia Laundromat · Salvador/BA</p>
        </div>
        <ThemeToggle />
      </div>

      <nav className="flex flex-1 flex-col gap-7">
        {SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="rotulo rotulo-barra mb-2 px-1">{section.title}</p>
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `group flex min-h-controle items-center gap-2 rounded-controle border px-controle-x py-1 text-apoio transition-colors ${
                        isActive
                          ? "relative border-transparent bg-aba-ativa font-semibold text-primaria-forte before:absolute before:inset-y-1.5 before:left-0 before:w-[3px] before:rounded-full before:bg-primaria before:content-['']"
                          : 'border-transparent font-medium text-texto-2 hover:bg-borda/60 hover:text-texto'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <item.icon
                          className={`h-4.5 w-4.5 ${isActive ? 'text-primaria' : 'text-texto-sub group-hover:text-texto'}`}
                        />
                        {item.label}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mt-8 border-t border-borda pt-4">
        <p className="rotulo rotulo-barra mb-2 px-1">Métricas-chave</p>
        <ul className="space-y-1.5 px-1">
          <li className="flex items-center justify-between gap-2">
            <span className="text-apoio font-semibold text-texto">TMA</span>
            <span className="text-apoio text-texto-sub">
              {formatPercent(METRICAS_VIABILIDADE.tma, 2)} a.a.
            </span>
          </li>
          <li className="flex items-center justify-between gap-2">
            <span className="text-apoio font-semibold text-texto">TIR</span>
            <span className="text-apoio text-texto-sub">
              {formatPercent(METRICAS_VIABILIDADE.tir, 1)} a.a.
            </span>
          </li>
          <li className="flex items-center justify-between gap-2">
            <span className="text-apoio font-semibold text-texto">VPL</span>
            <span className="text-apoio text-texto-sub">
              {formatBRLCompact(METRICAS_VIABILIDADE.vpl)}
            </span>
          </li>
        </ul>
      </div>
    </>
  )
}

export function Sidebar() {
  return (
    <aside className="no-print sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto border-r border-borda bg-barra px-4 py-8 lg:flex">
      <SidebarContent />
    </aside>
  )
}
