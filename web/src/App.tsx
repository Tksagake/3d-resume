import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform } from 'framer-motion'
import * as THREE from 'three'
import Scene from './scene/Scene'
import NoiseOverlay from './ui/NoiseOverlay'
import Resume from './ui/Resume'
import Works from './ui/Works'
import LoadingScreen from './ui/LoadingScreen'

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.45, 0])
  const y = useTransform(scrollYProgress, [0, 1], [0, -90])

  return (
    <section className="hero malcolm-hero" ref={ref}>
      <motion.div className="about malcolm-intro" style={{ opacity, y }}>
        <span className="eyebrow">MUSIC · TECHNOLOGY · IDEAS</span>
        <h1 className="about-title">Malcolm Sikolia</h1>
        <p className="portfolio-role">Multidisciplinary Professional</p>
        <p className="about-body">
          I work across music, technology, education and entrepreneurship — building tools,
          platforms and institutions that make creative work more possible.
        </p>
        <a className="hero-contact" href="mailto:info@vivaceke.co.ke">Get in touch <span>↗</span></a>
      </motion.div>
      <div className="scroll-cue" aria-hidden="true">
        <span className="scroll-cue-label">SCROLL TO EXPLORE</span>
        <span className="scroll-cue-track"><span className="scroll-cue-dot" /></span>
      </div>
    </section>
  )
}

function IdentityNote() {
  return (
    <section className="identity-note">
      <div className="identity-note-inner">
        <span className="eyebrow">A LITTLE MORE PERSONAL · OPTIONAL DRAFT</span>
        <h2>More than the work.</h2>
        <p className="identity-line">Gay. Kenyan. Still becoming.</p>
        <p className="identity-copy">
          A small note about the person behind the projects — included here as a draft,
          not a declaration that this section has to stay.
        </p>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer className="portfolio-footer">
      <div>
        <span className="eyebrow">THE NEXT CONVERSATION</span>
        <h2>Have something worth building?</h2>
        <p>Music, technology, creative work, or an idea that sits somewhere between them.</p>
      </div>
      <div className="footer-links">
        <a href="mailto:info@vivaceke.co.ke">Email ↗</a>
        <a href="https://github.com/Tksagake" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href="https://vivaceke.co.ke" target="_blank" rel="noreferrer">Vivace ↗</a>
      </div>
      <span className="footer-signoff">Malcolm Sikolia · Kenya</span>
    </footer>
  )
}

export default function App() {
  const worksRef = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()
  const scrimOpacity = useTransform(scrollY, [0, 560], [0, 0.56])
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])

  return (
    <>
      <LoadingScreen />
      <div className="scene-bg">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.3, 8.5], fov: 42, near: 0.1, far: 100 }}
          gl={{ antialias: true, alpha: false, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <color attach="background" args={['#100d12']} />
          <Suspense fallback={null}><Scene /></Suspense>
        </Canvas>
      </div>
      <motion.div className="scrim malcolm-scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />
      <motion.div className="hero-chrome" style={{ opacity: cueOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span><span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span><span className="hero-mark br">+</span>
        <div className="hero-meta hm-tl"><span className="hm-name">Malcolm Sikolia</span>Multidisciplinary Professional</div>
        <div className="hero-meta hm-tr">PORTFOLIO · 2026</div>
        <div className="hero-meta hm-bl">MUSIC / CODE / CULTURE</div>
        <div className="hero-meta hm-right">KENYA</div>
      </motion.div>
      <NoiseOverlay />
      <main className="content">
        <Hero />
        <Resume lang="en" />
        <IdentityNote />
        <Works lang="en" innerRef={worksRef} />
        <Contact />
      </main>
    </>
  )
}
