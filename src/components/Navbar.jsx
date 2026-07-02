import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, User, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useScrolled } from '../hooks/useScrolled'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const scrolled = useScrolled(40)
  const [menuOpen, setMenuOpen] = useState(false)

  const iconColor = scrolled ? '#1a1a1a' : '#fff'

  return (
    <>
      <motion.nav
        animate={{
          backgroundColor: scrolled ? 'rgba(255,255,255,1)' : 'rgba(0,0,0,0)',
          boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,0.08)' : '0 0 0 rgba(0,0,0,0)',
        }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '0 2rem',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Left — Hamburger */}
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
        >
          <Hamburger scrolled={scrolled} />
        </button>

        {/* Center — Brand */}
        <Link
          to="/"
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: scrolled ? '#1a1a1a' : '#fff',
            textDecoration: 'none',
            transition: 'color 0.4s',
            whiteSpace: 'nowrap',
          }}
        >
          Birthlehem
        </Link>

        {/* Right — Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {[Search, User, ShoppingBag].map((Icon, i) => (
            <button
              key={i}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 4,
                color: iconColor,
                transition: 'color 0.4s, opacity 0.2s',
                display: 'flex',
                alignItems: 'center',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.6')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
      </motion.nav>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

function Hamburger({ scrolled }) {
  const lineStyle = {
    display: 'block',
    height: 1.5,
    width: 24,
    background: scrolled ? '#1a1a1a' : '#fff',
    transition: 'background 0.4s',
    borderRadius: 1,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 24 }}>
      <span style={lineStyle} />
      <span style={lineStyle} />
    </div>
  )
}
