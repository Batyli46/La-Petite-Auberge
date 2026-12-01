import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'La Petite Auberge - Restaurant traditionnel à Rodelle, Aveyron',
    description:
      'Restaurant traditionnel à Rodelle, Aveyron. Cuisine authentique, produits du terroir, atmosphère conviviale. Réservez votre table.',
  },
  '/cuisine': {
    title: 'Notre cuisine - La Petite Auberge, Rodelle',
    description:
      'Découvrez l’identité culinaire de La Petite Auberge à Rodelle, Aveyron. Produits locaux, cuisine de saison, fait maison.',
  },
  '/carte': {
    title: 'La carte - La Petite Auberge, Rodelle',
    description:
      'Consultez la carte de La Petite Auberge à Rodelle, Aveyron. Entrées, plats, desserts, boissons et menus.',
  },
  '/galerie': {
    title: 'Galerie photos - La Petite Auberge, Rodelle',
    description:
      'Photos des plats, de l’intérieur, de l’extérieur et de l’ambiance du restaurant La Petite Auberge à Rodelle.',
  },
  '/reservation': {
    title: 'Réserver une table - La Petite Auberge, Rodelle',
    description:
      'Réservez votre table à La Petite Auberge à Rodelle, Aveyron. Formulaire de réservation et contact téléphonique.',
  },
  '/contact': {
    title: 'Contact - La Petite Auberge, Rodelle, Aveyron',
    description:
      'Informations pratiques, adresse, horaires et carte pour trouver le restaurant La Petite Auberge à Rodelle, Aveyron.',
  },
}

export function Head() {
  const { pathname } = useLocation()
  useEffect(() => {
    const config = META[pathname] || META['/']
    document.title = config.title
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', config.description)
  }, [pathname])
  return null
}
