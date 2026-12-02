import { useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from '@/components/Reveal'
import { MENU, MENUS } from '@/data'

type Categorie = keyof typeof MENU

const CATEGORIES: Record<Categorie, { label: string }> = {
  entrees: { label: 'Entrées' },
  plats: { label: 'Plats' },
  desserts: { label: 'Desserts' },
  boissons: { label: 'Boissons' },
}

export function Carte() {
  const [active, setActive] = useState<Categorie>('plats')

  const plats = MENU[active]

  return (
    <section className="relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-offwhite" />

      <div className="container px-4 lg:px-8 py-26 lg:py-34">
        <Reveal variant="fade">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-brown text-sm font-sans font-semibold uppercase tracking-wider mb-6">
              La carte
            </div>
            <h2 className="text-4xl lg:text-5xl font-serif text-softblack mb-6 leading-tight">
              Une carte au fil des saisons
            </h2>
            {plats.length === 0 && (
              <p className="text-lg text-softblack/70 font-sans leading-relaxed max-w-2xl mx-auto">
                Cette catégorie sera complétée prochainement par le
                restaurateur.
              </p>
            )}
            {plats.length > 0 && (
              <p className="text-lg text-softblack/70 font-sans leading-relaxed max-w-2xl mx-auto">
                Nos plats évoluent avec les produits du marché.
              </p>
            )}
          </div>
        </Reveal>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-72 flex-shrink-0 sticky top-24">
            <div className="space-y-2">
              {(Object.keys(CATEGORIES) as Categorie[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={[
                    'w-full text-left py-3 px-4 rounded-soft border transition-all',
                    active === cat
                      ? 'bg-brown text-cream border-brown font-medium shadow-soft'
                      : 'text-softblack/60 hover:text-brown border-transparent hover:bg-brown/5',
                  ].join(' ')}
                >
                  {CATEGORIES[cat].label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 space-y-16">
            {plats.map((plat) => (
              <motion.div
                key={plat.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="flex items-baseline gap-4 border-b border-fine pb-8 last:border-0"
              >
                <div className="flex-1">
                  <h4 className="text-xl font-serif text-softblack">
                    {plat.nom}
                  </h4>
                  {plat.description && (
                    <p className="text-softblack/70 text-sm mt-1 leading-relaxed">
                      {plat.description}
                    </p>
                  )}
                </div>
                <span className="text-softblack font-sans font-medium whitespace-nowrap">
                  {plat.prix} €
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {MENUS.length > 0 && (
          <Reveal variant="fade" delay={0.2} className="mt-20 border-t border-fine pt-16">
            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {MENUS.map((menu) => (
                <div
                  key={menu.nom}
                  className="p-8 rounded-soft border border-fine bg-white"
                >
                  <h4 className="text-2xl font-serif text-softblack mb-2">
                    {menu.nom}
                  </h4>
                  <p className="text-softblack/70 text-sm mb-4">
                    {menu.description}
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-serif text-brown">{menu.prix}</span>
                    <span className="text-softblack/60 text-sm">€</span>
                  </div>
                  <p className="text-xs text-softblack/50 mt-2">
                    À confirmer par le restaurateur.
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
