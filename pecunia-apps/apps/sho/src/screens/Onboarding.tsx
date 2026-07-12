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
    <div className="flex min-h-dvh flex-col bg-gradient-to-b from-pine to-pine-deep p-6 pt-[max(3rem,env(safe-area-inset-top))] text-white">
      <img
        src="brand/cho-yeh-logo-white.png"
        alt="Camp Cho-Yeh"
        className="anim-scale h-24 w-auto self-start object-contain"
      />
      <h1 className="anim-rise stagger-1 mt-4 font-display text-4xl font-extrabold tracking-tight">
        The Sho
      </h1>
      <p className="anim-rise stagger-2 mt-1 text-lg font-medium text-lime-100/90">
        Nature That Nurtures — laundry that behaves.
      </p>
      <p className="anim-rise stagger-2 mt-1 text-sm text-white/70">
        See what's free in the Pines & Timbers Sho and get pinged the minute your load is done.
      </p>

      <div className="anim-rise stagger-3">
        <label className="mt-8 block text-sm font-semibold text-lime-100" htmlFor="name">
          What's your name?
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Sheen K"
          autoComplete="off"
          className="mt-2 w-full rounded-xl border-2 border-pine-mid bg-white/95 px-4 py-3 text-lg font-semibold text-slate-900 transition-shadow duration-200 placeholder:text-slate-400 focus:shadow-[0_0_0_4px_rgba(56,124,43,0.35)] focus:outline-none"
        />
        <div className="mt-1 text-xs text-white/60">
          Shown on machines you're using, so people know whose load it is.
        </div>
      </div>

      <div className="anim-rise stagger-4">
        <div className="mt-6 text-sm font-semibold text-lime-100">Which side are you on?</div>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {LOCATIONS.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setSide(loc.id)}
              className={`rounded-2xl border-2 p-4 text-left font-display font-bold transition-all duration-200 active:scale-[0.97] ${
                side === loc.id
                  ? 'border-white bg-white text-pine shadow-lg'
                  : 'border-pine-mid bg-white/10 text-white'
              }`}
            >
              {loc.id === 'pines' ? '🌲' : '🪵'} {loc.name}
            </button>
          ))}
        </div>
        <div className="mt-1 text-xs text-white/60">You can switch sides anytime.</div>
      </div>

      {isIosSafariNotInstalled() && (
        <div className="anim-rise stagger-5 mt-6 rounded-2xl bg-white/10 p-3 text-sm text-lime-50">
          📲 iPhone tip: tap <span className="font-bold">Share → Add to Home Screen</span> so
          notifications work when the app is closed.
        </div>
      )}

      <div className="flex-1" />
      <button
        disabled={!ready}
        onClick={() => side && onDone(name.trim(), side)}
        className="anim-rise stagger-5 mt-6 w-full rounded-2xl bg-white py-4 font-display text-lg font-extrabold text-pine shadow-xl transition-all duration-200 active:scale-[0.98] disabled:opacity-40"
      >
        Let's go
      </button>
      <p className="anim-rise stagger-5 mt-4 text-center text-[11px] leading-relaxed text-white/50">
        Camp Cho-Yeh · a place where Jesus Christ transforms lives through meaningful
        relationships and outdoor adventures
      </p>
    </div>
  )
}
