import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal } from '@/components/Reveal'
import { X, Maximize, ArrowLeft, ArrowRight } from 'lucide-react'

// TODO : remplacer ces URLs par les véritables photographies du restaurant.
const GALERIE_PHOTOS = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
    alt: 'Salle du restaurant',
    categorie: 'Interieur',
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop',
    alt: 'Plat du restaurant',
    categorie: 'Plats',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop',
    alt: 'Façade extérieure',
    categorie: 'Exterieur',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200&auto=format&fit=crop',
    alt: 'Ambiance du restaurant',
    categorie: 'Ambiance',
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1556912197-4c925d9b1aa8?q=80&w=1200&auto=format&fit=crop',
    alt: "L'équipe en cuisine",
    categorie: 'Interieur',
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1514933652227-640957984043?q=80&w=1200&auto=format&fit=crop',
    alt: 'Dessert',
    categorie: 'Plats',
  },
  {
    id: 'g7',
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop',
    alt: 'Terrasse extérieure',
    categorie: 'Exterieur',
  },
  {
    id: 'g8',
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
    alt: 'Salle et ambiance',
    categorie: 'Ambiance',
  },
]

export function Galerie() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(0)

  const openModal = (index: number) => {
    setCurrent(index)
    setOpen(true)
  }

  return (
    <section className="relative overflow-hidden">
      <div className="container px-4 lg:px-8 py-26 lg:py-34">
        <Reveal variant="fade">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-brown text-sm font-sans font-semibold uppercase tracking-wider mb-6">
              Galerie
            </div>
            <h2 className="text-4xl lg:text-5xl font-serif text-softblack mb-6 leading-tight">
              L’atmosphère de l’auberge
            </h2>
            <p className="text-lg text-softblack/70 font-sans leading-relaxed max-w-2xl mx-auto">
              Plats, intérieur, extérieur et ambiance. Cliquez sur une photo
              pour l’agrandir.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALERIE_PHOTOS.map((photo, index) => {
            const isWide = index % 4 === 0 || index % 4 === 3
            const isTall = index % 3 === 1
            return (
              <Reveal
                key={photo.id}
                variant="fade"
                delay={index * 0.05}
                className="group relative rounded-soft overflow-hidden cursor-pointer border-fine"
              >
                <div onClick={() => openModal(index)} className="h-full">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={[
                      'w-full h-full object-cover transition-transform duration-700 group-hover:scale-105',
                      isWide ? 'h-64 lg:h-80' : 'h-64 lg:h-80',
                      isTall ? 'object-center' : '',
                    ].join(' ')}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-brown/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Maximize className="w-6 h-6 text-cream" />
                  </div>
                  <div className="absolute bottom-4 left-4 z-10">
                    <span className="text-cream font-sans text-xs font-medium bg-softblack/60 px-2 py-1 rounded">
                      {photo.categorie}
                    </span>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <p className="text-center mt-12 text-xs text-softblack/40 uppercase tracking-widest">
          Photographies à remplacer par les visuels authentiques du restaurant.
        </p>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-softblack/95 flex flex-col items-center justify-center p-6 sm:p-12"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-4xl max-h-[85vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 z-20 text-cream hover:text-brown transition-colors"
                aria-label="Fermer"
              >
                <X className="w-8 h-8" />
              </button>

              <div className="flex items-center justify-between w-full px-4 sm:px-6 mb-4">
                <button
                  onClick={() => setCurrent((c) => (c === 0 ? GALERIE_PHOTOS.length - 1 : c - 1))}
                  disabled={GALERIE_PHOTOS.length === 1}
                  className="text-cream/60 hover:text-white transition-colors opacity-50"
                >
                  <ArrowLeft className="w-8 h-8" />
                </button>
                <span className="text-cream/70 text-sm font-sans">
                  {current + 1} / {GALERIE_PHOTOS.length}
                </span>
                <button
                  onClick={() => setCurrent((c) => (c === GALERIE_PHOTOS.length - 1 ? 0 : c + 1))}
                  disabled={GALERIE_PHOTOS.length === 1}
                  className="text-cream/60 hover:text-white transition-colors opacity-50"
                >
                  <ArrowRight className="w-8 h-8" />
                </button>
              </div>

              <motion.img
                src={GALERIE_PHOTOS[current].src}
                alt={GALERIE_PHOTOS[current].alt}
                className="w-full h-full object-contain max-h-[70vh] rounded-soft shadow-soft-lg"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                loading="lazy"
              />
              <p className="mt-4 text-center text-cream/70 text-sm font-sans">
                {GALERIE_PHOTOS[current].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
