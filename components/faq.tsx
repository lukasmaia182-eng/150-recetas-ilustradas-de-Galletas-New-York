'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'No tengo experiencia en reposteria, igual lo puedo hacer?',
    a: 'Si. Las recetas fueron pensadas para principiantes. Cada preparacion viene ilustrada, con medidas exactas y paso a paso, para que consigas galletas altas y bien rellenas desde el primer intento.',
  },
  {
    q: 'Necesito equipos o utensilios profesionales?',
    a: 'No. Todo se prepara con utensilios simples que ya tienes en casa. No necesitas batidora industrial ni horno profesional para lograr un resultado con aspecto de pasteleria.',
  },
  {
    q: 'Como voy a recibir el material despues de pagar?',
    a: 'El acceso es inmediato. Apenas confirmes el pago recibes la cartilla digital ilustrada en formato A4 para ver en el celular o imprimir cuando quieras.',
  },
  {
    q: 'Sirve para vender y ganar dinero desde casa?',
    a: 'Si. Ademas de las recetas, incluye orientaciones de rendimiento, estandarizacion, conservacion y preparacion de encargos para que empieces a vender por WhatsApp, Instagram y a tus clientes.',
  },
  {
    q: 'Cuanto tiempo tengo acceso al material?',
    a: 'El acceso es de por vida. Puedes consultar las 150 recetas cuando quieras, verlas en el celular o imprimirlas sin costo adicional.',
  },
  {
    q: 'Y si no me gusta o no funciona para mi?',
    a: 'Tienes 7 dias de garantia total. Si no quedas satisfecha por cualquier motivo, devolvemos el 100 por ciento de tu dinero sin preguntas.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="flex flex-col gap-3">
      {faqs.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={i} className="overflow-hidden rounded-2xl border border-border bg-card">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-semibold text-foreground">{item.q}</span>
              <ChevronDown
                className={cn('size-5 shrink-0 text-primary transition-transform', isOpen && 'rotate-180')}
              />
            </button>
            <div className={cn('grid transition-all duration-300', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
