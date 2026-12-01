import { Reveal } from '@/components/Reveal'

// TODO : remplacer par la véritable photographie de l'équipe/cuisine du restaurant.
const CUISINE_IMAGE =
  'https://images.unsplash.com/photo-1556912197-4c925d9b1aa8?q=80&w=1600&auto=format&fit=crop'

export function Cuisine() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={CUISINE_IMAGE}
          alt="Cuisine du restaurant La Petite Auberge"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          loading="lazy"
          decode="async"
        />
        <div className="absolute inset-0 bg-softblack/40" />
      </div>

      <div className="container px-4 lg:px-8 py-26 lg:py-34 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <Reveal variant="slide">
              <div className="inline-flex items-center gap-2 text-brown text-sm font-sans font-semibold uppercase tracking-wider mb-6">
                Notre cuisine
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif text-cream mb-8 leading-tight">
                Une cuisine de saison,<br />
                du terroir à l’assiette
              </h2>
              <p className="text-lg text-cream/90 font-sans leading-relaxed mb-10 max-w-xl">
                Ici, chaque plat raconte le pays. Nous travaillons avec les
                producteurs d’Aveyron pour proposer des produits de saison,
                cuisinés avec respect et simplicité. Le goût avant tout.
              </p>
              <p className="text-lg text-cream/90 font-sans leading-relaxed">
                L’équipe en cuisine prépare chaque jour des plats faits maison,
                dans l’esprit d’une auberge traditionnelle où l’accueil compte
                autant que l’assiette.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal variant="fade" delay={0.2}>
              <div className="relative h-[500px] rounded-soft overflow-hidden border-fine shadow-soft-lg">
                <img
                  src={CUISINE_IMAGE}
                  alt="Équipe en cuisine"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-softblack/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-serif text-cream">Le savoir-faire en cuisine</h3>
                </div>
              </div>
            </Reveal>

            <Reveal variant="fade" delay={0.4} className="mt-10">
              <div className="space-y-6">
                <div className="flex gap-3">
                  <span className="w-8 h-8 rounded-full bg-cream text-brown flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  <div>
                    <h4 className="text-softblack font-serif">Produits locaux</h4>
                    <p className="text-softblack/70 text-sm">
                      Sélectionnés auprès des producteurs de l’Aveyron.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="w-8 h-8 rounded-full bg-cream text-brown flex items-center justify-center text-xs font-bold">
                    2
                  </span>
                  <div>
                    <h4 className="text-softblack font-serif">Cuisine de saison</h4>
                    <p className="text-softblack/70 text-sm">
                      Une carte qui évolue avec les produits du marché.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="w-8 h-8 rounded-full bg-cream text-brown flex items-center justify-center text-xs font-bold">
                    3
                  </span>
                  <div>
                    <h4 className="text-softblack font-serif">Fait maison</h4>
                    <p className="text-softblack/70 text-sm">
                      Préparé chaque jour par notre équipe en cuisine.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal variant="fade" delay={0.6} className="mt-20">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-serif text-cream mb-6">
              Nos spécialités
            </h3>
            <p className="text-cream/80 text-lg">
              La carte et les spécialités seront présentées ici dès que le
              restaurateur nous aura confirmé les informations. Cette section
              reste facilement modifiable.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
