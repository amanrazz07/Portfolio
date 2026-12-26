import { FiArrowUp, FiPlay, FiPause } from 'react-icons/fi'
import { Socials } from './Hero'
import { Magnetic } from './Motion'

export default function Footer({still,toggle}) {
  return <footer>
    <div className="wrap foot-row">
      <span>© {new Date().getFullYear()} Aman Kumar</span>
      <Socials />
      <button className="inline-flex items-center gap-2" onClick={toggle}>
        {still ? <><FiPlay />Enable motion</> : <><FiPause />Reduce motion</>}
      </button>
      <Magnetic className="round" href="#hero" aria-label="Back to top"><FiArrowUp /></Magnetic>
    </div>
    <div className="signature" aria-hidden="true">Aman Kumar</div>
  </footer>
}
