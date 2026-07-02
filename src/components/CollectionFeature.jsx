import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useInView } from '../hooks/useInView'

export default function CollectionFeature() {
  const [ref, inView] = useInView()
  const imageRef = useRef(null)
  const [parallaxY, setParallaxY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const el = imageRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
        setParallaxY((progress - 0.5) * 60)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={{
        display: 'grid',
        gridTemplateColumns: '60fr 40fr',
        minHeight: 600,
      }}
    >
      {/* Image side */}
      <div
        ref={imageRef}
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#1a2535',
          minHeight: 500,
        }}
      >
        {/* Ambient background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, #1a2535 0%, #0e1929 50%, #162030 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Parallax Hebrew watermark */}
          <div
            style={{
              fontFamily: 'serif',
              fontSize: 'clamp(48px, 8vw, 90px)',
              fontWeight: 900,
              color: 'rgba(255,255,255,0.05)',
              textAlign: 'center',
              lineHeight: 1,
              padding: '2rem',
              transform: `translateY(${parallaxY}px)`,
              transition: 'transform 0.05s linear',
              userSelect: 'none',
            }}
          >
            אָהַב<br />בָּחַר
          </div>
        </div>

        {/* Bottom overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'flex-end',
            padding: 40,
            background: 'linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 60%)',
          }}
        >
          <div
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.5)',
              marginBottom: 8,
            }}
          >
            Loved &amp; Chosen Collection
          </div>
          <div
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 'clamp(22px, 3vw, 32px)',
              fontWeight: 800,
              color: '#fff',
              letterSpacing: '-0.01em',
            }}
          >
            Clothe Yourselves<br />With Love
          </div>
        </div>
      </div>

      {/* Content side */}
      <div
        style={{
          background: '#111',
          padding: 'clamp(40px, 5vw, 64px) clamp(28px, 5vw, 48px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color: '#8B1A1A',
            marginBottom: 20,
          }}
        >
          Colossians 3 : 14
        </div>

        <h2
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 'clamp(26px, 3.5vw, 40px)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            color: '#fff',
            marginBottom: 20,
          }}
        >
          And over all<br />these virtues,<br />put on love.
        </h2>

        <p
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 13,
            lineHeight: 1.9,
            color: 'rgba(255,255,255,0.45)',
            marginBottom: 36,
          }}
        >
          The Loved &amp; Chosen collection is built around a single truth:
          you were not an afterthought. Before the foundations of the earth,
          you were seen, named, and pursued. Wear that conviction daily.
        </p>

        <motion.button
          whileHover={{ backgroundColor: '#8B1A1A', borderColor: '#8B1A1A' }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 28px',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#fff',
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            width: 'fit-content',
            transition: 'gap 0.3s',
          }}
          onMouseEnter={e => {
            const icon = e.currentTarget.querySelector('.cta-icon')
            if (icon) icon.style.transform = 'translateX(4px)'
          }}
          onMouseLeave={e => {
            const icon = e.currentTarget.querySelector('.cta-icon')
            if (icon) icon.style.transform = 'translateX(0)'
          }}
        >
          Shop Loved &amp; Chosen
          <ArrowRight
            size={14}
            className="cta-icon"
            style={{ transition: 'transform 0.3s' }}
          />
        </motion.button>
      </div>
    </motion.section>
  )
}
