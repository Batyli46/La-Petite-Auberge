import { useEffect } from 'react'

export function SchemaOrg() {
  useEffect(() => {
    // Supprimer un éventuel script existant pour éviter les doublons lors des
    // navigations côté client (React Router).
    const existing = document.querySelector('script[type="application/ld+json"]#schema-restaurant')
    if (existing) existing.remove()

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'schema-restaurant'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: 'La Petite Auberge',
      description: 'Restaurant traditionnel à Rodelle, Aveyron. Cuisine authentique, produits du terroir, atmosphère conviviale.',
      url: 'https://lapetiteauberge-rodelle.fr',
      telephone: '+33 5 65 00 00 00',
      priceRange: '€€',
      servesCuisine: 'Cuisine traditionnelle française, produits du terroir aveyronnais',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'À confirmer',
        addressLocality: 'Rodelle',
        addressRegion: 'Aveyron',
        postalCode: 'À confirmer',
        addressCountry: 'FR',
      },
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '12:00', closes: '14:30' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '19:00', closes: '22:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '19:00', closes: '22:30' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '12:00', closes: '14:30' },
      ],
    })
    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [])
  return null
}
