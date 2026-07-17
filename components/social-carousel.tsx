import Image from 'next/image'

const items = [
  { src: '/images/social-1.png', alt: 'Mujer emprendedora con su caja de galletas caseras' },
  { src: '/images/social-2.png', alt: 'Galletas empacadas con etiquetas listas para entregar' },
  { src: '/images/social-3.png', alt: 'Bandeja llena de galletas recien horneadas' },
  { src: '/images/social-4.png', alt: 'Manos empacando una galleta con etiqueta de marca' },
]

export function SocialCarousel() {
  const loop = [...items, ...items]
  return (
    <div className="relative overflow-hidden">
      <div className="flex w-max animate-marquee gap-4">
        {loop.map((item, i) => (
          <div
            key={i}
            className="relative aspect-[4/5] w-56 shrink-0 overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
          >
            <Image src={item.src || '/placeholder.svg'} alt={item.alt} fill className="object-cover" sizes="224px" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background to-transparent" />
    </div>
  )
}
