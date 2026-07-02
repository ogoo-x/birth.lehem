import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const menuItems = [
  { label: 'Our Story', to: '/story' },
  { label: 'Devos', to: '/devos' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Missions!', to: '/missions', accent: true },
]

const drawerVariants = {
  hidden: { x: '-100%' },
  visible: { x: 0, transition: { type: 'tween', duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
  exit:   { x: '-100%', transition: { type: 'tween', duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
}

const overlayVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1 },
  exit:    { opacity: 0 },
}

const itemVariants = {
  hidden:  { y: 24, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: { delay: i * 0.06 + 0.1, duration: 0.35, ease: 'easeOut' },
  }),
}

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            key="overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.6)',
              zIndex: 199,
            }}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: 300,
              height: '100vh',
              background: '#0d0d0d',
              zIndex: 200,
              padding: '80px 40px 40px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Nav items */}
            <nav style={{ flex: 1 }}>
              <ul style={{ listStyle: 'none' }}>
                {menuItems.map((item, i) => (
                  <motion.li
                    key={item.label}
                    custom={i}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    style={{ marginBottom: 8, overflow: 'hidden' }}
                  >
                    <Link
                      to={item.to}
                      onClick={onClose}
                      style={{
                        display: 'block',
                        fontSize: 26,
                        fontWeight: 700,
                        fontFamily: 'Montserrat, sans-serif',
                        letterSpacing: '0.02em',
                        color: item.accent ? '#c0392b' : '#fff',
                        textDecoration: 'none',
                        padding: '8px 0',
                        transition: 'opacity 0.2s',
                      }}
                      onMouseEnter={e => { if (!item.accent) e.target.style.color = '#c0392b' }}
                      onMouseLeave={e => { if (!item.accent) e.target.style.color = '#fff' }}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* Footer links */}
            <div
              style={{
                borderTop: '0.5px solid rgba(255,255,255,0.12)',
                paddingTop: 24,
                display: 'flex',
                gap: 24,
              }}
            >
              {['Login', 'Create Account'].map(label => (
                <Link
                  key={label}
                  to="#"
                  onClick={onClose}
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    color: 'rgba(255,255,255,0.45)',
                    textDecoration: 'none',
                    textTransform: 'uppercase',
                    fontFamily: 'Montserrat, sans-serif',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.target.style.color = '#fff')}
                  onMouseLeave={e => (e.target.style.color = 'rgba(255,255,255,0.45)')}
                >
                  {label}
                </Link>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
