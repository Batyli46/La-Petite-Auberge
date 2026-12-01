import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { ChevronRight } from 'lucide-react'
import { AppLink } from '@/components/Link'

// TODO : remplacer ces URLs Unsplash par les véritables photographies du restaurant.
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop'

export function Home() {
  return (
    <>
      <Reveal variant="fade" className="relative h-[85vh] lg:h-[90vh] min-h-[700px] overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Salle du restaurant La Petite Auberge à Rodelle"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          decode="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-softblack/70 via-transparent to-transparent" />
        <div className="relative z-10 container px-4 lg:px-8 h-full flex flex-col justify-between">
          <div className="flex flex-col lg:max-w-[600px] pt-20 lg:pt-32 pb-12 space-y-6">
            <Reveal variant="fade" delay={0.1} className="inline-block">
              <span className="tracking-widest text-brown uppercase text-xs font-sans font-semibold border-b border-brown/30 pb-1">
                La Petite Auberge
              </span>
            </Reveal>
            <Reveal variant="slide" delay={0.2}>
              <h1 className="text-[3.5rem] lg:text-[5rem] font-serif text-cream leading-tight text-balance">
                L’authenticité du goût, le plaisir du partage.
              </h1>
            </Reveal>
            <Reveal variant="slide" delay={0.35}>
              <p className="text-lg lg:text-xl text-cream/90 font-sans leading-relaxed max-w-lg">
                Restaurant traditionnel au cœur de Rodelle, en Aveyron. Une cuisine
                de saison, des produits du terroir et une atmosphère conviviale où
                chaque repas devient un moment de partage.
              </p>
            </Reveal>
            <Reveal variant="fade" delay={0.5} className="flex flex-col sm:flex-row gap-4">
              <Link to="/cuisine" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Découvrir notre cuisine
                </Button>
              </Link>
              <Link to="/contact" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Nous trouver
                </Button>
              </Link>
            </Reveal>
          </div>
          <Reveal variant="fade" delay={0.6} className="pb-8">
            <a
              href="#reservation"
              className="flex items-center gap-2 text-cream/90 text-sm font-medium hover:text-white transition-colors"
            >
              Réserver une table <ChevronRight className="w-3 h-3" />
            </a>
          </Reveal>
        </div>
      </Reveal>

      <section id="reservation" className="py-24 bg-cream">
        <div className="container px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal variant="slide">
              <h2 className="text-3xl font-serif text-softblack mb-6">
                Réservez votre table
              </h2>
              <p className="text-softblack/70 text-lg leading-relaxed mb-8">
                Nous serions ravis de vous accueillir. Choisissez votre date, votre
                heure et le nombre de personnes, nous vous confirmerons votre
                réservation dans les plus brefs délais.
              </p>
              <div className="flex items-center gap-3 mb-8">
                <span className="w-10 h-10 rounded-full bg-brown flex items-center justify-center text-cream">
                  ☎
                </span>
                <div>
                  <p className="text-softblack font-medium">Réservation par téléphone</p>
                  <a href="tel:+33565000000" className="text-brown font-sans font-medium hover:underline transition-colors">
                    +33 5 65 00 00 00
                  </a>
                </div>
              </div>
              <Link to="/reservation">
                <Button variant="primary" size="lg">
                  Accéder au formulaire de réservation
                </Button>
              </Link>
            </Reveal>
            <Reveal variant="fade" delay={0.2}>
              <div className="relative h-[400px] rounded-soft overflow-hidden border-fine shadow-soft">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop"
                  alt="Table dressée au restaurant"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-brown/20" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
