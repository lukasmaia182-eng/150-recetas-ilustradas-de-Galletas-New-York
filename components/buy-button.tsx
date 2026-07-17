import { cn } from '@/lib/utils'

export function BuyButton({
  className,
  label = 'QUIERO MIS RECETAS AHORA',
  sub = 'Acceso inmediato por solo $3,90',
}: {
  className?: string
  label?: string
  sub?: string
}) {
  return (
    <a
      href="#oferta"
      className={cn(
        'group flex w-full flex-col items-center rounded-2xl bg-primary px-6 py-4 text-center text-primary-foreground shadow-lg shadow-primary/30 transition-transform active:scale-[0.98]',
        className,
      )}
    >
      <span className="text-base font-bold tracking-wide sm:text-lg">{label}</span>
      {sub ? <span className="mt-0.5 text-xs font-medium opacity-90">{sub}</span> : null}
    </a>
  )
}
