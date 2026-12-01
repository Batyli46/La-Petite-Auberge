import { useState } from 'react'
import { useLocation, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, MapPin, Clock } from 'lucide-react'
import { AppLink } from './Link'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/cuisine', label: 'Notre cuisine' },
  { to: '/carte', label: 'La carte' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 bg-offwhite/90 backdrop-blur-md border-b border-fine"
      >
        <div className="container flex items-center justify-between h-20">
          <NavLink
            to="/"
            className="flex items-center gap-2 font-serif text-xl text-softblack tracking-tight"
          >
            La <span className="text-brown italic">Petite</span> <span className="text-olive italic">Auberge</span>
          </NavLink>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <AppLink
                key={link.to}
                to={link.to}
                activeClassName="text-brown"
                className={location.pathname === link.to ? 'text-brown font-medium' : 'text-softblack hover:text-brown transition-colors text-sm font-medium'}
              >
                {link.label}
              </AppLink>
            ))}
            <a
              href="tel:+33565000000"
              className="text-xs font-medium text-brown underline decoration-brown/40 decoration-2 underline-offset-4 hover:decoration-brown hover:text-brown transition-all"
            >
              <Phone className="w-3 h-3 mr-1.5" /> Réserver
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden text-softblack hover:text-brown transition-colors"
              aria-label="Ouvrir le menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 bg-offwhite md:hidden"
          >
            <div className="container px-4 py-12">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-4 text-softblack hover:text-brown transition-colors"
                aria-label="Fermer le menu"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col gap-6 pt-4">
                {links.map((link) => (
                  <AppLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    activeClassName="text-brown"
                    className={[
                      'block py-3 text-xl font-serif text-softblack hover:text-brown transition-colors border-b border-fine pb-2',
                      location.pathname === link.to ? 'text-brown' : '',
                    ].join(' ')}
                  >
                    {link.label}
                  </AppLink>
                ))}
                <a
                  href="tel:+33565000000"
                  onClick={() => setIsOpen(false)}
                  className="block py-3 text-xl font-serif text-brown hover:text-softblack transition-colors border-b border-fine pb-2"
                >
                  Réserver par téléphone
                </a>
              </div>

              <div className="mt-10 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-softblack">
                  <MapPin className="w-4 h-4 text-brown" /> Rodelle, Aveyron, France
                </div>
                <div className="flex items-center gap-2 text-sm text-softblack">
                  <Clock className="w-4 h-4 text-brown" /> Mar.-Dim. 12h–14h30 / 19h–22h
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
