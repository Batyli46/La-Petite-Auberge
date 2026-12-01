import { Reveal } from '@/components/Reveal'
import { MapPin, Phone, Mail, Link as LinkIcon } from 'lucide-react'
import { INFORMATIONS_TEMPORAIRES } from '@/data'

export function Contact() {
  const info = INFORMATIONS_TEMPORAIRES

  return (
    <section className="relative overflow-hidden">
      <div className="container px-4 lg:px-8 py-26 lg:py-34">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-6">
            <Reveal variant="slide">
              <div className="inline-flex items-center gap-2 text-brown text-sm font-sans font-semibold uppercase tracking-wider mb-6">
                Informations pratiques
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif text-softblack mb-8 leading-tight">
                Nous trouver
              </h2>

              <div className="space-y-10">
                {[
                  {
                    icon: MapPin,
                    title: 'Adresse',
                    text: info.adresse,
                    href: info.googleMapsUrl,
                  },
                  {
                    icon: Phone,
                    title: 'Téléphone',
                    text: info.telephone,
                    href: `tel:${info.telephone}`,
                  },
                  {
                    icon: Mail,
                    title: 'Email',
                    text: info.email,
                    href: `mailto:${info.email}`,
                  },
                  {
                    icon: LinkIcon,
                    title: 'Itinéraire',
                    text: 'Ouvrir sur Google Maps',
                    href: info.googleMapsUrl,
                  },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    target={(item.href.startsWith('http') ? '_blank' : undefined) as string | undefined}
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-6 rounded-soft border border-fine bg-white hover:bg-cream/40 transition-colors group"
                  >
                    <item.icon className="w-6 h-6 text-brown shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-softblack/50 uppercase tracking-wider mb-1">
                        {item.title}
                      </p>
                      <p className="text-softblack font-sans text-sm">
                        {item.text}
                      </p>
                    </div>
                  </a>
                ))}

                <div className="pt-6 border-t border-fine">
                  <p className="text-xs font-medium text-softblack/50 uppercase tracking-wider mb-4">
                    Horaires d’ouverture
                  </p>
                  <div className="space-y-2 text-sm text-softblack/70">
                    <div className="flex justify-between">
                      <span>Mardi – Vendredi</span>
                      <span>12h – 14h30 / 19h – 22h</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Samedi</span>
                      <span>19h – 22h30</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dimanche</span>
                      <span>12h – 14h30</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-softblack/40">Lundi</span>
                      <span className="text-softblack/40">Fermé</span>
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-softblack/40">
                    Informations à confirmer par le restaurateur.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal variant="slide" delay={0.1}>
              <div className="rounded-soft overflow-hidden border-fine shadow-soft aspect-[4/3]">
                <iframe
                  title="Localisation de La Petite Auberge à Rodelle"
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2868.6566741495626!2d2.6247501!3d44.4576249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f7d5c5d5d5d5d5%3A0x1234567890abcdef!2sLa%20Petite%20Auberge!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen=""
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="mt-6 text-xs text-softblack/40 text-center">
                Carte interactive fournie par Google Maps. L’intégration exacte
                sera ajustée une fois l’adresse précise confirmée.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
