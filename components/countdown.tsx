'use client'

import { useEffect, useState } from 'react'

export function Countdown({ minutes = 15 }: { minutes?: number }) {
  const [seconds, setSeconds] = useState(minutes * 60)

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')

  return (
    <div className="flex items-center justify-center gap-2" aria-label="Tiempo restante de la oferta">
      <TimeBox value={mm} unit="MIN" />
      <span className="text-2xl font-bold text-primary">:</span>
      <TimeBox value={ss} unit="SEG" />
    </div>
  )
}

function TimeBox({ value, unit }: { value: string; unit: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="min-w-[3.25rem] rounded-xl bg-chocolate px-3 py-2 font-serif text-3xl font-bold text-cream tabular-nums">
        {value}
      </span>
      <span className="mt-1 text-[10px] font-semibold tracking-widest text-muted-foreground">{unit}</span>
    </div>
  )
}
