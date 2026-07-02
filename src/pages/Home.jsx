import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ValueProps from '../components/ValueProps'
import FavoritesSection from '../components/FavoritesSection'
import CollectionFeature from '../components/CollectionFeature'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ValueProps />
        <FavoritesSection />
        <CollectionFeature />
      </main>
      <Footer />
    </>
  )
}
