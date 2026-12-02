import { AppLink } from './Link'

const footerLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/cuisine', label: 'Notre cuisine' },
  { to: '/carte', label: 'La carte' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/contact', label: 'Contact' },
]

const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/aubergebezonnes', icon: 'instagram' },
  { name: 'Facebook', href: 'https://www.facebook.com/aubergebezonnes', icon: 'facebook' },
]

export function Footer() {
  return (
    <footer className="bg-softblack border-t border-fine">
      <div className="container py-16 lg:py-24 px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-serif text-xl text-cream tracking-tight">
                La <span className="text-brown italic">Petite</span> <span className="text-olive italic">Auberge</span>
              </span>
            </div>
            <p className="text-brown/60 text-sm leading-relaxed max-w-xs">
              Restaurant traditionnel à Rodelle, Aveyron. Une cuisine authentique, des produits du terroir, une atmosphère conviviale.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <a href="https://www.google.fr/maps/place/La+Petite+Auberge/@44.4577106,2.6221015,17z/data=!3m1!5s0x12b28f5be9d64f8b:0xca01be789068b525!4m7!3m6!1s0x12b28f7bf0892453:0xd452df6fd1df9aff!8m2!3d44.4577068!4d2.6246764!10e9!16s%2Fg%2F11jj021f6_?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-cream hover:text-white transition-colors">
                <span className="w-4 h-4 text-brown/60">📍</span> Rodelle, Aveyron, France
              </a>
              <a href="tel:0988332607" className="flex items-center gap-2 text-sm text-cream hover:text-white transition-colors">
                <span className="w-4 h-4 text-brown/60">📞</span> 09 88 33 26 07
              </a>
              <a href="https://www.facebook.com/aubergebezonnes" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-cream hover:text-white transition-colors">
                <span className="w-4 h-4 text-brown/60">📘</span> Facebook
              </a>
              <a href="https://www.instagram.com/aubergebezonnes" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-cream hover:text-white transition-colors">
                <span className="w-4 h-4 text-brown/60">📷</span> Instagram
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-cream font-serif text-lg mb-6">Navigation</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <AppLink
                    to={link.to}
                    className="text-brown/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-cream font-serif text-lg mb-6">Horaires</h3>
            <ul className="space-y-2 text-brown/60 text-sm">
              <li>Mardi – Vendredi : 12h – 14h30 / 19h – 22h</li>
              <li>Samedi : 19h – 22h30</li>
              <li>Dimanche : 12h – 14h30</li>
              <li className="text-brown/40">Lundi : fermé</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brown/20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-brown/50 text-xs">
            © {new Date().getFullYear()} La Petite Auberge. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="text-brown/50 hover:text-white transition-colors text-sm">
                {s.name}
              </a>
            ))}
            <AppLink to="/mentions-legales" className="text-brown/50 hover:text-white transition-colors text-sm">
              Mentions légales
            </AppLink>
            <AppLink to="/confidentialite" className="text-brown/50 hover:text-white transition-colors text-sm">
              Politique de confidentialité
            </AppLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
