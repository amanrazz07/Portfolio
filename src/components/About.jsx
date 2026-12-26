import Image from 'next/image'
import { FiArrowUpRight } from 'react-icons/fi'
import { github } from '../data'
import { Magnetic } from './Motion'

export default function About() {
  return <section id="about" className="wrap chapter about" data-reveal>
    <div className="portrait">
      <Image src="/profile.jpg" alt="Aman Kumar" fill sizes="(max-width: 700px) 85vw, 34vw" />
    </div>
    <div>
      <div className="eyebrow" data-rise>01 / About me</div>
      <h2 data-rise>Hi, I’m Aman<span>.</span></h2>
      <p data-rise>I’m studying Computer Science Engineering at <strong>Galgotias University</strong> in Greater Noida, India. I graduate in 2027.</p>
      <p data-rise>I started out building interfaces in JavaScript. These days I’m interested in what happens behind them, from ranking grocery deals to teaching a model to recognize a sick plant.</p>
      <p data-rise>I’ve solved <strong>500+ coding problems</strong> across LeetCode, CodeChef and GeeksforGeeks. I keep my solutions organized by pattern so I can revisit the tricky ones.</p>
      <Magnetic className="text-link" href={github + '/Structured-DSA-Practice'} target="_blank" rel="noreferrer">
        My problem-solving journal <FiArrowUpRight />
      </Magnetic>
    </div>
  </section>
}
