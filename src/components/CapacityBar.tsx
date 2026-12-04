export function CapacityBar({
  label,
  value,
  max,
  valueLabel,
  color = 'var(--barra-celula)',
}: {
  label: string
  value: number
  max: number
  valueLabel: string
  color?: string
}) {
  const width = Math.min((value / max) * 100, 100)
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <h3 className="text-apoio font-semibold text-texto">{label}</h3>
        <span className="text-apoio font-semibold text-texto">
          {valueLabel}
        </span>
      </div>
      <div className="relative h-4 overflow-hidden rounded-marca bg-cinza-200">
        <div
          className="absolute inset-y-0 left-0 rounded-marca transition-[width] duration-500 ease-out"
          style={{ width: `${width}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}
