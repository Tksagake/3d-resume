import { motion } from 'framer-motion'

type Entry = {
  index: string
  label: string
  title: string
  subtitle: string
  description: string
  tags: string[]
}

const ENTRIES: Entry[] = [
  {
    index: '01',
    label: 'THE FOUNDATION',
    title: 'Music',
    subtitle: 'Education · Practice · Creative work',
    description: 'Music is the foundation. My work includes music education, consultancy and creating better opportunities for musicians to learn, make, share and sustain their work.',
    tags: ['Music education', 'Artist empowerment', 'Kenyan music'],
  },
  {
    index: '02',
    label: 'THE INSTITUTION',
    title: 'Vivace Music Consultancy',
    subtitle: 'Founder & Director · Established 2022',
    description: 'Vivace exists to empower the Kenyan artist and musician through education and practical tools. Established in June 2022 and formally registered in Kenya in November 2024. Trinity Centre No. 74255.',
    tags: ['Vivace School of Music', 'Trinity', 'MTB UK'],
  },
  {
    index: '03',
    label: 'THE CREATIVE TOOLKIT',
    title: 'Nzumari',
    subtitle: 'A composer-first product ecosystem',
    description: 'Nzumari is being built around the needs of African composers: notation, music production, a place to present work, and tools that help music travel beyond the folder it was created in.',
    tags: ['Nzumari Studio', 'Nzumari Suite', 'African music'],
  },
  {
    index: '04',
    label: 'THE DIGITAL SIDE',
    title: 'Software & product building',
    subtitle: 'Independent product development',
    description: 'I design and build digital products, platforms and workflows. Current work includes SemaDesk, a follow-up CRM for people and small organisations, alongside the systems that support Vivace.',
    tags: ['SaaS', 'Product design', 'Web development'],
  },
  {
    index: '05',
    label: 'THE THROUGH-LINE',
    title: 'Technology in service of culture',
    subtitle: 'Kenya · Africa · What comes next',
    description: 'The different disciplines are connected by one ambition: make useful technology accessible to the people creating, teaching and carrying culture forward.',
    tags: ['Creative technology', 'Education', 'Cultural infrastructure'],
  },
]

const EASE = [0.22, 1, 0.36, 1]

export default function Resume({ lang: _lang }: { lang: 'en' | 'zh' }) {
  return (
    <section className="resume malcolm-resume">
      <div className="section-heading">
        <span className="eyebrow">A FEW CONNECTING THREADS</span>
        <h2 className="resume-title">What I do</h2>
        <p>Not separate identities. Different expressions of the same curiosity.</p>
      </div>
      <div className="timeline malcolm-timeline">
        {ENTRIES.map((entry) => (
          <motion.article
            className="tl-entry malcolm-entry"
            key={entry.index}
            data-point={`focus-${entry.index}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="tl-dot" aria-hidden="true" />
            <div className="tl-body">
              <span className="entry-label">{entry.index} / {entry.label}</span>
              <h3 className="tl-place">{entry.title}</h3>
              <p className="tl-role">{entry.subtitle}</p>
              <p className="entry-description">{entry.description}</p>
              <div className="entry-tags">
                {entry.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
