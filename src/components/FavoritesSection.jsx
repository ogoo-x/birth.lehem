import { useInView } from '../hooks/useInView'
import ProductCard from './ProductCard'

const products = [
  {
    name: 'Loved',
    colorPrimary: '#1a1a2e',
    colorHover: '#16213e',
    textColor: 'rgba(255,255,255,0.9)',
    verse: 'For God So\nLoved You',
  },
  {
    name: 'Chosen',
    colorPrimary: '#1c1a12',
    colorHover: '#14120a',
    textColor: 'rgba(255,210,100,0.85)',
    verse: 'You Did Not\nChoose Me',
  },
  {
    name: 'Disciple',
    colorPrimary: '#0d1a0d',
    colorHover: '#081208',
    textColor: 'rgba(120,220,120,0.85)',
    verse: 'Follow\nMy Way',
  },
  {
    name: 'Kingdom',
    colorPrimary: '#1a0a1a',
    colorHover: '#120812',
    textColor: 'rgba(210,140,255,0.85)',
    verse: 'Seek First\nHis Kingdom',
  },
]

export default function FavoritesSection() {
  const [ref, inView] = useInView()

  return (
    <section
      ref={ref}
      style={{
        padding: '100px 2rem',
        maxWidth: 1200,
        margin: '0 auto',
      }}
    >
      <div
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: '0.4em',
          textTransform: 'uppercase',
          color: '#8B1A1A',
          marginBottom: 12,
        }}
      >
        The Collection
      </div>

      <h2
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: 'clamp(28px, 4vw, 42px)',
          fontWeight: 800,
          letterSpacing: '-0.02em',
          color: '#fff',
          marginBottom: 8,
        }}
      >
        Our Favorites
      </h2>

      <p
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: 13,
          color: 'rgba(255,255,255,0.35)',
          letterSpacing: '0.04em',
          marginBottom: 52,
        }}
      >
        Bestselling pieces from Birthlehem.
      </p>

      {inView && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 2,
          }}
        >
          {products.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
        </div>
      )}
    </section>
  )
}
