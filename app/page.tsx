import Image from 'next/image'
import {
  Check,
  ShieldCheck,
  Clock,
  Sparkles,
  BookOpen,
  Cookie,
  Snowflake,
  Tag,
  Star,
} from 'lucide-react'
import { BuyButton } from '@/components/buy-button'
import { Countdown } from '@/components/countdown'
import { SocialCarousel } from '@/components/social-carousel'
import { Faq } from '@/components/faq'

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-md bg-background pb-16">
      {/* DOBRA 1 - PROMESSA */}
      <section className="px-5 pt-8">
        <div className="mb-4 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <Sparkles className="size-3.5" />
            Recetas listas para vender
          </span>
        </div>

        <h1 className="text-balance text-center font-serif text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
          150 recetas ilustradas de Galletas New York listas para preparar y vender
        </h1>

        <div className="relative mt-6 aspect-square w-full overflow-hidden rounded-3xl border border-border shadow-xl">
          <Image
            src="/images/hero.png"
            alt="Galleta New York alta y rellena con chocolate derretido"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 448px) 100vw, 448px"
          />
        </div>

        <p className="mt-5 text-pretty text-center text-base leading-relaxed text-muted-foreground">
          Aprende a hacer galletas altas, suaves por dentro, crocantes por fuera y muy rellenas, aun sin experiencia en
          reposteria y usando utensilios simples de tu cocina.
        </p>

        <ul className="mt-6 grid grid-cols-2 gap-2.5">
          {[
            'Sin experiencia previa',
            'Con utensilios simples',
            'Medidas exactas',
            'Recetas ilustradas',
            'Acceso inmediato',
            'Listas para vender',
          ].map((b) => (
            <li
              key={b}
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-sm font-medium text-foreground"
            >
              <Check className="size-4 shrink-0 text-secondary" />
              {b}
            </li>
          ))}
        </ul>

        <BuyButton className="mt-6" />
      </section>

      {/* DOBRA 2 - VEJA NA PRATICA */}
      <section className="mt-14 px-5">
        <h2 className="text-balance text-center font-serif text-2xl font-bold text-foreground">
          Mira como funciona en la practica
        </h2>

        <div className="relative mt-5 aspect-square w-full overflow-hidden rounded-3xl border border-border shadow-lg">
          <Image
            src="/images/tutorial.png"
            alt="Celular mostrando la cartilla digital de recetas ilustradas"
            fill
            className="object-cover"
            sizes="(max-width: 448px) 100vw, 448px"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-chocolate/90 px-3 py-1 text-xs font-semibold text-cream">
            Todo desde tu celular
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { src: '/images/product-1.png', alt: 'Galleta de chocolate intenso' },
            { src: '/images/product-2.png', alt: 'Galleta red velvet con chocolate blanco' },
            { src: '/images/product-3.png', alt: 'Galleta de pistacho' },
          ].map((p) => (
            <div key={p.src} className="relative aspect-square overflow-hidden rounded-2xl border border-border shadow-sm">
              <Image src={p.src || '/placeholder.svg'} alt={p.alt} fill className="object-cover" sizes="140px" />
            </div>
          ))}
        </div>
      </section>

      {/* DOBRA 3 - IDEAL PARA VOCE */}
      <section className="mt-14 px-5">
        <h2 className="text-balance text-center font-serif text-2xl font-bold text-foreground">
          Ideal para ti que deseas
        </h2>

        <div className="mt-5 flex flex-col gap-3">
          {[
            {
              icon: Cookie,
              t: 'Generar ingresos desde casa',
              d: 'Empezar un negocio de galletas sin salir de tu cocina ni gastar de mas.',
            },
            {
              icon: BookOpen,
              t: 'Aprender de forma simple',
              d: 'Seguir recetas ilustradas con medidas exactas, sin terminos complicados.',
            },
            {
              icon: Sparkles,
              t: 'Lograr galletas profesionales',
              d: 'Conseguir galletas altas, rellenas y con aspecto de pasteleria.',
            },
            {
              icon: Tag,
              t: 'Vender con seguridad',
              d: 'Recibir encargos por WhatsApp e Instagram y organizar tu produccion.',
            },
          ].map((item) => (
            <div key={item.t} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                <item.icon className="size-5" />
              </span>
              <div>
                <p className="font-semibold text-foreground">{item.t}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{item.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DOBRA 4 - ESCASSEZ */}
      <section className="mt-14 px-5">
        <div className="rounded-3xl border border-primary/30 bg-card p-6 text-center shadow-lg">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
            <Clock className="size-3.5" />
            Oferta por tiempo limitado
          </span>
          <h2 className="mt-3 font-serif text-2xl font-bold text-foreground">El precio de $3,90 termina pronto</h2>
          <div className="mt-5">
            <Countdown minutes={15} />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Cuando el cronometro llegue a cero, el valor vuelve a su precio normal de $147,00. Asegura tu acceso ahora
            mismo.
          </p>
          <BuyButton className="mt-5" />
        </div>
      </section>

      {/* DOBRA 5 - PROVA SOCIAL */}
      <section className="mt-14">
        <h2 className="mb-5 text-balance px-5 text-center font-serif text-2xl font-bold text-foreground">
          Mujeres que ya estan preparando y vendiendo
        </h2>
        <SocialCarousel />
      </section>

      {/* DOBRA 6 - CARD TUDO O QUE VOCE VAI RECEBER */}
      <section id="oferta" className="mt-14 scroll-mt-6 px-5">
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
          <div className="bg-primary px-5 py-2 text-center text-sm font-bold uppercase tracking-wide text-primary-foreground">
            Promocion de lanzamiento 97% OFF
          </div>

          <div className="p-6">
            <h2 className="text-balance text-center font-serif text-2xl font-bold text-foreground">
              Todo lo que vas a recibir hoy
            </h2>

            <div className="relative mx-auto mt-5 aspect-square w-full overflow-hidden rounded-2xl border border-border">
              <Image
                src="/images/product-mockup.png"
                alt="Cartilla digital de Galletas New York Lucrativas"
                fill
                className="object-cover"
                sizes="(max-width: 448px) 100vw, 400px"
              />
            </div>

            <ul className="mt-6 flex flex-col gap-2.5">
              {[
                'Cartilla digital ilustrada en formato A4',
                '150 recetas y combinaciones de galletas',
                'Receta completa de la masa base con medidas exactas',
                'Descanso, modelado, porcionado y tiempo de horno',
                'Rellenos, coberturas, chocolates y terminaciones',
                'Chocolate intenso, red velvet, pistacho y cookies and cream',
                'Como evitar masa esparcida y relleno que se escapa',
                'Rendimiento, estandarizacion, conservacion y encargos',
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-secondary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl bg-muted p-5 text-center">
              <p className="text-sm font-medium text-muted-foreground">
                Valor real <span className="line-through">$147,00</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">Hoy pagas solo</p>
              <p className="font-serif text-5xl font-extrabold text-primary">$3,90</p>
              <p className="mt-1 text-xs text-muted-foreground">Pago unico. Acceso inmediato y de por vida.</p>
            </div>

            <BuyButton className="mt-5" />
          </div>
        </div>
      </section>

      {/* DOBRA 7 - GARANTIA */}
      <section className="mt-14 px-5">
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-card p-6 text-center">
          <div className="relative size-32">
            <Image src="/images/guarantee.png" alt="Sello de garantia de 7 dias" fill className="object-contain" sizes="128px" />
          </div>
          <div className="flex items-center gap-2 text-secondary">
            <ShieldCheck className="size-5" />
            <span className="font-serif text-xl font-bold text-foreground">Garantia de 7 dias</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Prueba todas las recetas sin riesgo. Si no quedas satisfecha por cualquier motivo, devolvemos el 100 por
            ciento de tu dinero. El riesgo es todo nuestro.
          </p>
        </div>
      </section>

      {/* DOBRA 8 - FAQ */}
      <section className="mt-14 px-5">
        <h2 className="mb-5 text-center font-serif text-2xl font-bold text-foreground">Preguntas frecuentes</h2>
        <Faq />

        <div className="mt-8 flex items-center justify-center gap-1 text-primary">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-5 fill-current" />
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Miles de mujeres ya empezaron su negocio de galletas desde casa
        </p>

        <BuyButton className="mt-6" />
      </section>

      <footer className="mt-12 px-5 text-center">
        <p className="flex items-center justify-center gap-1.5 text-sm font-semibold text-foreground">
          <Snowflake className="size-4 text-secondary" />
          Galletas New York Lucrativas
        </p>
        <p className="mt-1 text-xs text-muted-foreground">Todos los derechos reservados</p>
      </footer>
    </main>
  )
}
