'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Loader from './Loader'
import Navbar from './Navbar'
import Hero from './Hero'
import About from './About'
import TechStack from './TechStack'
import Projects from './Projects'
import Experience from './Experience'
import Contact from './Contact'
import Footer from './Footer'
import { useChoreography, Cursor } from './Motion'

const MotionPreference = createContext(false)
export const useStill = () => useContext(MotionPreference)

export default function Portfolio() {
  const [still, setStill] = useState(true)
  const [loaded, setLoaded] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    function sync() {
      setStill(query.matches)
      if (query.matches || location.hash) setLoaded(true)
    }
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])
  useChoreography(still)
  return (
    <MotionPreference.Provider value={still}>
      <MotionConfig reducedMotion={still ? 'always' : 'user'}>
        <div className={still && loaded ? 'still' : ''} data-loaded={loaded}>
          <a className="skip" href="#content">Skip to content</a>
          {!loaded && <Loader ready={sceneReady} finish={setLoaded} />}
          <Navbar />
          <main id="content">
            <Hero onReady={setSceneReady} ready={sceneReady} />
            <About />
            <TechStack />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <Footer still={still} toggle={() => setStill(s => !s)} />
          {!still && <Cursor />}
        </div>
      </MotionConfig>
    </MotionPreference.Provider>
  )
}
