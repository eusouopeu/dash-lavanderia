/** Cores dos gráficos via variáveis CSS — assim eles acompanham o tema
 * claro/escuro em vez de ficarem hardcoded em hex fixo. */
export const CHART_RULE = 'var(--cinza-200)'
export const CHART_CURSOR = 'var(--borda)'
export const CHART_MUTED = 'var(--texto-sub)'
export const CHART_PETROL = 'var(--categoria-1)'
export const CHART_EMBER = 'var(--categoria-2)'
export const CHART_NEGATIVO = 'var(--serie-1)'
export const CHART_INK = 'var(--serie-4)'

export const AXIS_TICK = {
  fontSize: 14,
  fill: 'var(--texto-2)',
  fontFamily: 'IBM Plex Mono, ui-monospace, monospace',
} as const
