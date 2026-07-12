import { useState } from 'react'

const LEVELS = [
  { max: 0.34, label: 'Not busy', bar: 'bg-emerald-600', chip: 'bg-emerald-100 text-emerald-800' },
  { max: 0.7, label: 'Getting busy', bar: 'bg-amber-600', chip: 'bg-amber-100 text-amber-800' },
  { max: Infinity, label: 'Packed', bar: 'bg-rose-600', chip: 'bg-rose-100 text-rose-800' },
]

function hourLabel(h: number): string {
  if (h === 0) return '12 AM'
  if (h === 12) return '12 PM'
  return h < 12 ? `${h} AM` : `${h - 12} PM`
}

export function BusynessMeter({
  inUse,
  total,
  history,
}: {
  inUse: number
  total: number
  history: number[]
  }) {
  const [selectedHour, setSelectedHour] = useState<number | null>(null)
  const pct = total > 0 ? inUse / total : 0
  const level = LEVELS.find((l) => pct <= l.max)!
  const currentHour = new Date().getHours()

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm" aria-label="How busy is the Sho">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-slate-500">Right now</div>
          <div className="text-lg font-semibold text-slate-900">
            {inUse} of {total} machines in use
          </div>
        </div>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${level.chip}`}>
          {level.label}
        </span>
      </div>
      <div
        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={inUse}
        aria-label="Machines in use"
      >
        <div
          className={`h-full rounded-full ${level.bar} transition-all`}
          style={{ width: `${Math.round(pct * 100)}%` }}
        />
      </div>

      <div className="mt-4 text-sm text-slate-500">Typically busy · tap a bar for details</div>
      <div className="mt-1 flex h-16 items-end gap-[2px]">
        {history.map((v, h) => (
          <button
            key={h}
            onClick={() => setSelectedHour(selectedHour === h ? null : h)}
            className="group relative flex h-full flex-1 items-end"
            aria-label={`${hourLabel(h)}: usually ${Math.round(v * 100)}% full`}
          >
            <div
              className={`w-full rounded-t-[3px] ${
                h === currentHour || h === selectedHour ? 'bg-teal-900' : 'bg-[#0d9488]'
              }`}
              style={{ height: `${Math.max(4, Math.round(v * 100))}%` }}
            />
          </button>
        ))}
      </div>
      <div className="mt-1 flex text-[10px] text-slate-500">
        {history.map((_, h) => (
          <div key={h} className="flex-1 text-center">
            {h === currentHour ? '▲' : h % 6 === 0 ? hourLabel(h).replace(' ', '') : ''}
          </div>
        ))}
      </div>
      <div className="mt-1 text-center text-xs font-medium text-slate-700">
        {selectedHour !== null
          ? `${hourLabel(selectedHour)} — usually ${Math.round((history[selectedHour] ?? 0) * 100)}% full`
          : `▲ now (${hourLabel(currentHour)})`}
      </div>
    </section>
  )
}
