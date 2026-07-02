import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Send } from 'lucide-react'

const socials = [
  { label: 'Instagram', Icon: Send, href: 'https://instagram.com' },
  { label: 'TikTok', Icon: Send, href: 'https://tiktok.com' },
  { label: 'X (Twitter)', Icon: Send, href: 'https://x.com' },
  { label: 'WhatsApp', Icon: Send, href: 'https://wa.me' },
]

const support = [
  'Delivery Policy',
  'Terms of Service',
  'Refunds & Exchanges',
  'Bulk / Wholesale',
  'Contact Us',
  'FAQs',
]

const community = [
  { label: 'Our Story', to: '/story' },
  { label: 'Missions!', to: '/missions', accent: true },
  { label: 'Devos', to: '/devos' },
]

function FooterLink({ children, to = '#', accent = false, href }) {
  const style = {
    fontFamily: 'Montserrat, sans-serif',
    fontSize: 13,
    color: accent ? '#c0392b' : 'rgba(255,255,255,0.55)',
    textDecoration: 'none',
    letterSpacing: '0.02em',
    transition: 'color 0.2s',
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={style}
        onMouseEnter={e => (e.target.style.color = '#fff')}
        onMouseLeave={e => (e.target.style.color = accent ? '#c0392b' : 'rgba(255,255,255,0.55)')}
      >
        {children}
      </a>
    )
  }

  return (
    <Link
      to={to}
      style={style}
      onMouseEnter={e => (e.target.style.color = '#fff')}
      onMouseLeave={e => (e.target.style.color = accent ? '#c0392b' : 'rgba(255,255,255,0.55)')}
    >
      {children}
    </Link>
  )
}

function ColTitle({ children }) {
  return (
    <div
      style={{
        fontFamily: 'Montserrat, sans-serif',
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.3)',
        marginBottom: 20,
      }}
    >
      {children}
    </div>
  )
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = () => {
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer
      style={{
        background: '#080808',
        borderTop: '0.5px solid rgba(255,255,255,0.07)',
        padding: '80px 2rem 0',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 48,
          paddingBottom: 64,
        }}
      >
        {/* Socials */}
        <div>
          <ColTitle>Follow Us</ColTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {socials.map(({ label, Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  color: 'rgba(255,255,255,0.55)',
                  textDecoration: 'none',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 13,
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
              >
                <Icon size={17} />
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Account */}
        <div>
          <ColTitle>My Account</ColTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <FooterLink to="/login">Login</FooterLink>
            <FooterLink to="/register">Register</FooterLink>
          </div>
        </div>

        {/* Support */}
        <div>
          <ColTitle>Support</ColTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {support.map(item => (
              <FooterLink key={item} to="#">{item}</FooterLink>
            ))}
          </div>
        </div>

        {/* Community + Newsletter */}
        <div>
          <ColTitle>Community</ColTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
            {community.map(({ label, to, accent }) => (
              <FooterLink key={label} to={to} accent={accent}>{label}</FooterLink>
            ))}
          </div>

          {/* Newsletter */}
          {subscribed ? (
            <p
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 12,
                color: '#8B1A1A',
                letterSpacing: '0.05em',
              }}
            >
              You're in. Welcome to the family.
            </p>
          ) : (
            <div
              style={{
                display: 'flex',
                border: '0.5px solid rgba(255,255,255,0.15)',
                transition: 'border-color 0.2s',
              }}
              onFocus={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)')}
              onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)')}
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubscribe()}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  padding: '12px 14px',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 12,
                  color: '#fff',
                }}
              />
              <button
                onClick={handleSubscribe}
                style={{
                  padding: '12px 16px',
                  background: '#8B1A1A',
                  border: 'none',
                  color: '#fff',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                  flexShrink: 0,
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#a61f1f')}
                onMouseLeave={e => (e.currentTarget.style.background = '#8B1A1A')}
              >
                Subscribe
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: '0.5px solid rgba(255,255,255,0.06)',
          padding: '24px 0',
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.2)',
          }}
        >
          Birthlehem
        </span>
        <span
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 11,
            color: 'rgba(255,255,255,0.2)',
            letterSpacing: '0.04em',
          }}
        >
          © {new Date().getFullYear()} Birthlehem. All rights reserved.
        </span>
      </div>
    </footer>
  )
}
