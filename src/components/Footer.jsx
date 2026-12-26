import { FiArrowUp, FiPlay, FiPause, FiHeart } from 'react-icons/fi'
import { Socials } from './Hero'
import { Magnetic } from './Motion'

export default function Footer({still,toggle}) {
  return <footer>
    <div className="wrap foot-row">
      <a href="#hero" className="footer-name">Aman Kumar<span>Frontend Developer</span></a>
      <Socials footer />
      <button className="inline-flex items-center gap-2" onClick={toggle}>
        {still ? <><FiPlay />Enable motion</> : <><FiPause />Reduce motion</>}
      </button>
      <Magnetic className="round" href="#hero" aria-label="Back to top"><FiArrowUp /></Magnetic>
    </div>
    <p className="credit">Crafted with <FiHeart aria-label="love"/> by Aman Kumar © {new Date().getFullYear()}</p>
    <div className="signature" aria-hidden="true">Aman Kumar</div>
  </footer>
}
