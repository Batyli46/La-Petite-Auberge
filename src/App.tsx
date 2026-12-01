import { Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/Navbar'
import { Head } from '@/components/Head'
import { SchemaOrg } from '@/components/SchemaOrg'
import { Footer } from '@/components/Footer'
import { Home } from '@/pages/Home'
import { Cuisine } from '@/pages/Cuisine'
import { Carte } from '@/pages/Carte'
import { Galerie } from '@/pages/Galerie'
import { Reservation } from '@/pages/Reservation'
import { Contact } from '@/pages/Contact'
import { MentionsLegales } from '@/pages/MentionsLegales'
import { Confidentialite } from '@/pages/Confidentialite'

export function App() {
  return (
    <>
      <Head />
      <SchemaOrg />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cuisine" element={<Cuisine />} />
        <Route path="/carte" element={<Carte />} />
        <Route path="/galerie" element={<Galerie />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/confidentialite" element={<Confidentialite />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
