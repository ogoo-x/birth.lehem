import { motion } from 'framer-motion'
import { Tag, Globe, Heart } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { Link } from 'react-router-dom'

const props = [
  {
    Icon: Tag,
    title: '10% Off Your First Order',
    sub: 'Welcome to the family. Use code BELIEVE at checkout.',
  },
  {
    Icon: Globe,
    title: '100% of Profits Go to',
    titleLink: 'Missions',
    sub: 'Every purchase fuels the Great Commission, one shirt at a time.',
  },
  {
    Icon: Heart,
    title: 'Affordable Christian Apparel',
    sub: "Faith shouldn't cost a fortune. Premium quality, accessible pricing.",
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
}

export default function ValueProps() {
  const [ref, inView] = useInView()

  return (
    <section
      ref={ref}
      style={{
        background: '#0a0a0a',
        padding: '100px 2rem',
        maxWidth: 1100,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 2,
      }}
    >
      {props.map(({ Icon, title, titleLink, sub }, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={cardVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          whileHover={{ backgroundColor: 'rgba(139,26,26,0.08)' }}
          style={{
            padding: '48px 32px',
            border: '0.5px solid rgba(255,255,255,0.08)',
            cursor: 'default',
          }}
        >
          <Icon
            size={22}
            color="#8B1A1A"
            style={{ marginBottom: 20 }}
          />
          <div
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#fff',
              marginBottom: 10,
              lineHeight: 1.5,
            }}
          >
            {title}{' '}
            {titleLink && (
              <Link
                to="/missions"
                style={{
                  color: '#c0392b',
                  textDecoration: 'none',
                  borderBottom: '1px solid rgba(192,57,43,0.4)',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={e => (e.target.style.borderColor = '#c0392b')}
                onMouseLeave={e => (e.target.style.borderColor = 'rgba(192,57,43,0.4)')}
              >
                {titleLink}
              </Link>
            )}
          </div>
          <p
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 12,
              color: 'rgba(255,255,255,0.35)',
              letterSpacing: '0.04em',
              lineHeight: 1.7,
            }}
          >
            {sub}
          </p>
        </motion.div>
      ))}
    </section>
  )
}
