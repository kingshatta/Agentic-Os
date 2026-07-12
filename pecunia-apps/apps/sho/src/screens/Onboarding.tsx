import { useState } from 'react'
import type { LocationId } from '../lib/types'
import { LOCATIONS } from '../lib/types'
import { isIosSafariNotInstalled } from '../lib/push'

export function Onboarding({
  onDone,
}: {
  onDone: (name: string, side: LocationId) => void
}) {
  const [name, setName] = useState('')
  const [side, setSide] = useState<LocationId | null>(null)
  const ready = name.trim().length >= 2 && side !== null

  return (
    <div className="flex min-h-dvh flex-col bg-gradient-to-b from-teal-700 to-teal-900 p-6 pt-[max(3rem,env(safe-area-inset-top))] text-white">
      <div className="text-5xl">🧺</div>
      <h1 className="mt-3 text-3xl font-extrabold">The Sho</h1>
      <p className="mt-1 text-teal-100">
        Camp Cho-Yeh laundry, minus the chaos. See what's free, get pinged when your load is
        done.
      </p>

      <label className="mt-8 block text-sm font-semibold text-teal-100" htmlFor="name">
        What's your name?
      </label>
      <input
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g. Sheen K"
        autoComplete="off"
        className="mt-2 w-full rounded-xl border-2 border-teal-500 bg-white/95 px-4 py-3 text-lg font-semibold text-slate-900 placeholder:text-slate-400"
      />
      <div className="mt-1 text-xs text-teal-200">
        Shown on machines you're using, so people know whose load it is.
      </div>

      <div className="mt-6 text-sm font-semibold text-teal-100">Which side are you on?</div>
      <div className="mt-2 grid grid-cols-2 gap-3">
        {LOCATIONS.map((loc) => (
          <button
            key={loc.id}
            onClick={() => setSide(loc.id)}
            className={`rounded-2xl border-2 p-4 text-left font-bold ${
              side === loc.id
                ? 'border-white bg-white text-teal-800'
                : 'border-teal-500 bg-teal-800/50 text-white'
            }`}
          >
            {loc.id === 'pines' ? '🌲' : '🪵'} {loc.name}
          </button>
        ))}
      </div>
      <div className="mt-1 text-xs text-teal-200">You can switch sides anytime.</div>

      {isIosSafariNotInstalled() && (
        <div className="mt-6 rounded-2xl bg-white/10 p-3 text-sm text-teal-50">
          📲 iPhone tip: tap <span className="font-bold">Share → Add to Home Screen</span> so
          notifications work when the app is closed.
        </div>
      )}

      <div className="flex-1" />
      <button
        disabled={!ready}
        onClick={() => side && onDone(name.trim(), side)}
        className="mt-6 w-full rounded-2xl bg-white py-4 text-lg font-extrabold text-teal-800 disabled:opacity-40"
      >
        Let's go
      </button>
    </div>
  )
}
