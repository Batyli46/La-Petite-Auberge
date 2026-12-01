import { useState } from 'react'
import { Reveal } from '@/components/Reveal'
import { Phone, Calendar, Clock as ClockIcon, Users, MessageSquare } from 'lucide-react'
import { Button } from '@/components/Button'

// TODO : brancher ce formulaire sur un système de réception des demandes
// (email, webhook, ou API de réservation) une fois configuré par le restaurateur.
const API_ENDPOINT = 'https://api.lapetiteauberge-rodelle.fr/reservations'

export function Reservation() {
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setStatus('idle')

    const formData = new FormData(e.currentTarget)
    const donnees = Object.fromEntries(formData)

    try {
      // Remplacer cet appel par l'intégration réelle une fois configurée.
      // Exemple : await fetch(API_ENDPOINT, { method: 'POST', body: JSON.stringify(donnees) })
      await new Promise((r) => setTimeout(r, 1200))
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="relative overflow-hidden">
      <div className="container px-4 lg:px-8 py-26 lg:py-34">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-6">
            <Reveal variant="slide">
              <div className="inline-flex items-center gap-2 text-brown text-sm font-sans font-semibold uppercase tracking-wider mb-6">
                Réservation
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif text-softblack mb-8 leading-tight">
                Réservez votre table
              </h2>
              <p className="text-lg text-softblack/70 font-sans leading-relaxed mb-10 max-w-lg">
                Merci de votre intérêt pour La Petite Auberge. Remplissez le
                formulaire ci-dessous : nous vous confirmerons votre réservation
                par téléphone ou par email dans les plus brefs délais.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-brown mt-0.5 shrink-0" />
                  <div>
                    <p className="text-softblack font-medium">Par téléphone</p>
                    <a
                      href="tel:+33565000000"
                      className="text-brown font-sans font-medium hover:underline transition-colors"
                    >
                      +33 5 65 00 00 00
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ClockIcon className="w-5 h-5 text-brown mt-0.5 shrink-0" />
                  <div>
                    <p className="text-softblack font-medium">Horaires d’accueil</p>
                    <p className="text-softblack/60 text-sm">
                      Mardi–Dimanche (lundi fermé)
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal variant="slide" delay={0.1}>
              <form onSubmit={onSubmit} className="space-y-5 bg-white p-8 lg:p-10 rounded-soft border border-fine shadow-soft">
                {status === 'success' ? (
                  <div className="rounded-soft bg-cream p-6 text-center">
                    <p className="text-softblack font-serif text-lg mb-3">
                      Votre demande a été envoyée.
                    </p>
                    <p className="text-softblack/70 text-sm">
                      Nous vous confirmons votre réservation très bientôt.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-4 text-brown font-medium hover:text-brown/80 transition-colors"
                    >
                      Nouvelle demande
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-medium text-softblack mb-2 uppercase tracking-wider">
                          Nom
                        </label>
                        <input
                          name="nom"
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-soft border border-fine bg-offwhite text-softblack focus:outline-none focus:border-brown transition-colors placeholder:text-softblack/40"
                          placeholder="Votre nom"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-softblack mb-2 uppercase tracking-wider">
                          Téléphone
                        </label>
                        <input
                          name="telephone"
                          type="tel"
                          required
                          className="w-full px-4 py-3 rounded-soft border border-fine bg-offwhite text-softblack focus:outline-none focus:border-brown transition-colors placeholder:text-softblack/40"
                          placeholder="+33 6 .."
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-medium text-softblack mb-2 uppercase tracking-wider">
                          Date souhaitée
                        </label>
                        <input
                          name="date"
                          type="date"
                          required
                          className="w-full px-4 py-3 rounded-soft border border-fine bg-offwhite text-softblack focus:outline-none focus:border-brown transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-softblack mb-2 uppercase tracking-wider">
                          Heure souhaitée
                        </label>
                        <input
                          name="heure"
                          type="time"
                          required
                          className="w-full px-4 py-3 rounded-soft border border-fine bg-offwhite text-softblack focus:outline-none focus:border-brown transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-softblack mb-2 uppercase tracking-wider">
                        Nombre de personnes
                      </label>
                      <select
                        name="personnes"
                        required
                        className="w-full px-4 py-3 rounded-soft border border-fine bg-offwhite text-softblack focus:outline-none focus:border-brown transition-colors"
                      >
                        <option value="2">2 personnes</option>
                        <option value="4">4 personnes</option>
                        <option value="6">6 personnes</option>
                        <option value="8">8 personnes</option>
                        <option value="10">10 personnes et plus</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-softblack mb-2 uppercase tracking-wider">
                        Commentaire (facultatif)
                      </label>
                      <textarea
                        name="commentaire"
                        rows={4}
                        className="w-full px-4 py-3 rounded-soft border border-fine bg-offwhite text-softblack focus:outline-none focus:border-brown transition-colors placeholder:text-softblack/40"
                        placeholder="Allergies, occasion particulière…"
                      />
                    </div>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={submitting}
                      className="w-full"
                    >
                      {submitting ? "Envoi en cours..." : "Envoyer la demande"}
                    </Button>
                    {status === 'error' && (
                      <p className="mt-3 text-sm text-brown/70">
                        Une erreur est survenue. Merci de nous contacter par
                        téléphone.
                      </p>
                    )}
                  </>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
