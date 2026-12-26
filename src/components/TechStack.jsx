import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaGitAlt, FaFigma } from 'react-icons/fa'
import { SiTailwindcss, SiVite } from 'react-icons/si'

export const tools = [
  ['HTML', FaHtml5, '#ff7241'], ['CSS', FaCss3Alt, '#469bff'],
  ['JavaScript', FaJsSquare, '#f8dc4a'], ['React', FaReact, '#62dafb'],
  ['Tailwind CSS', SiTailwindcss, '#29cbff'], ['Vite', SiVite, '#a587ff'],
  ['Git', FaGitAlt, '#ff6e4c'], ['Figma', FaFigma, '#c495ff'],
]

export default function TechStack() {
  return <div className="stack-bar" id="skills">
    <div className="wrap stack-inner">
      <h2>Tech Stack</h2>
      <div className="ticker">
        {[0,1].map(copy => <ul key={copy} aria-hidden={!!copy}>
          {tools.map(([name,Icon,color]) => <li key={name}>
            <Icon style={{color}} aria-hidden="true" /> {name}
          </li>)}
        </ul>)}
      </div>
    </div>
  </div>
}
