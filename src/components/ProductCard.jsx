import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ProductCard({ product, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: 'pointer' }}
    >
      {/* Image area */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#141414',
          aspectRatio: '3/4',
        }}
      >
        {/* Primary swatch */}
        <motion.div
          animate={{ opacity: hovered ? 0 : 1, scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            background: product.colorPrimary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(22px, 3.5vw, 32px)',
              letterSpacing: '-0.02em',
              color: product.textColor,
            }}
          >
            {product.name.toUpperCase()}
          </span>
        </motion.div>

        {/* Hover swatch */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 1.04 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            background: product.colorHover,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          <span
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(13px, 2vw, 18px)',
              color: 'rgba(255,255,255,0.6)',
              textAlign: 'center',
              padding: '0 16px',
              lineHeight: 1.5,
            }}
          >
            {product.verse}
          </span>
        </motion.div>

        {/* Save badge */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            background: '#8B1A1A',
            color: '#fff',
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            padding: '4px 8px',
          }}
        >
          Save 10%
        </div>

        {/* Action buttons */}
        <motion.div
          animate={{ y: hovered ? 0 : '100%' }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            display: 'flex',
            gap: 1,
          }}
        >
          <button
            style={{
              flex: 1,
              padding: '14px 8px',
              background: 'rgba(20,20,20,0.92)',
              color: '#fff',
              border: 'none',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#1a1a1a')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(20,20,20,0.92)')}
          >
            Quick View
          </button>
          <button
            style={{
              flex: 1,
              padding: '14px 8px',
              background: '#8B1A1A',
              color: '#fff',
              border: 'none',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#a61f1f')}
            onMouseLeave={e => (e.currentTarget.style.background = '#8B1A1A')}
          >
            Add to Cart
          </button>
        </motion.div>
      </div>

      {/* Card info */}
      <div style={{ paddingTop: 16 }}>
        <div
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#fff',
            marginBottom: 6,
          }}
        >
          {product.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 700, color: '#fff' }}>
            ₦11,000
          </span>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.3)', textDecoration: 'line-through' }}>
            ₦12,222
          </span>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#8B1A1A', textTransform: 'uppercase' }}>
            Save 10%
          </span>
        </div>
      </div>
    </motion.div>
  )
}
