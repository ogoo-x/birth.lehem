import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      style={{
        height: '100vh',
        background: '#8B1A1A',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Radial overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(160,30,30,0.6) 0%, rgba(100,10,10,0.8) 60%, rgba(60,5,5,1) 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 2rem',
        }}
      >
        {/* Hebrew logo */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            fontFamily: 'serif',
            fontSize: 'clamp(60px, 12vw, 130px)',
            fontWeight: 900,
            color: '#fff',
            letterSpacing: '-0.02em',
            lineHeight: 1,
            marginBottom: 28,
            textShadow: '0 0 80px rgba(255,255,255,0.08)',
          }}
        >
          בֵּית לֶחֶם
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.8em' }}
          animate={{ opacity: 1, letterSpacing: '0.5em' }}
          transition={{ delay: 0.6, duration: 1.2, ease: 'easeOut' }}
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 'clamp(11px, 2vw, 15px)',
            fontWeight: 600,
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.65)',
          }}
        >
          Wear What You Believe
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: 36,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <ScrollLine />
        <span
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 9,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: '#fff',
          }}
        >
          Scroll
        </span>
      </motion.div>
    </section>
  )
}

function ScrollLine() {
  return (
    <motion.div
      animate={{ scaleY: [0, 1, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        width: 1,
        height: 40,
        background: 'rgba(255,255,255,0.4)',
        transformOrigin: 'top',
      }}
    />
  )
}
