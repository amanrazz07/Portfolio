import { useState } from 'react'
import { FiSend, FiCopy, FiCheck, FiGithub, FiLinkedin, FiMail, FiZap } from 'react-icons/fi'
import { email, github, linkedin } from '../data'
import { Magnetic } from './Motion'

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '520454ee-7e2d-4479-a74a-7681a83e9e57'

export default function Contact() {
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState('')
  async function copy() {
    try { await navigator.clipboard.writeText(email); setCopied('Copied') }
    catch { setCopied('Select the email address to copy it.') }
    setTimeout(() => setCopied(''), 2600)
  }
  async function submit(event) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    if (!values.name.trim() || values.message.trim().length < 10) {
      setStatus('invalid')
      return
    }
    setStatus('sending')
    try {
      const result = await fetch('https://api.web3forms.com/submit', {
        method:'POST', headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({...values,access_key:accessKey}), signal:AbortSignal.timeout(15000),
      })
      if (!result.ok || !(await result.json()).success) throw new Error('Delivery failed')
      form.reset()
      setStatus('success')
    } catch { setStatus('error') }
  }
  return <section className="chapter contact" id="contact">
    <div className="wrap contact-grid" data-reveal>
      <div>
        <div className="eyebrow" data-rise>Contact</div>
        <h2 data-rise>Let's Connect<span>.</span></h2>
        <p data-rise>Have a project in mind or want to discuss an opportunity? Drop a message or reach out through my social links.</p>
        <div className="email flex items-center gap-3">
          <a href={'mailto:'+email}>{email}</a>
          <button aria-label="Copy email address" onClick={copy} className="round">{copied === 'Copied' ? <FiCheck/> : <FiCopy/>}</button>
        </div>
        <span className="feedback" role="status">{copied}</span>
        <h3>Connect With Me</h3>
        <div className="channels">
          <a href={github} target="_blank" rel="noreferrer"><FiGithub />GitHub<span>View my repositories</span></a>
          <a href={linkedin} target="_blank" rel="noreferrer"><FiLinkedin />LinkedIn<span>Connect professionally</span></a>
          <a href={'mailto:'+email}><FiMail />Email<span>Send me an email</span></a>
          <div><FiZap />Quick Response Guaranteed<span>I typically respond within 24 hours</span></div>
        </div>
      </div>
      <form onSubmit={submit} onChange={() => status !== 'sending' && setStatus('')}>
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
        <label>Name<input name="name" required autoComplete="name" maxLength={100} placeholder="Your name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" maxLength={254} placeholder="your.email@example.com"/></label>
        <label>Message<textarea name="message" required rows="4" minLength={10} maxLength={3000} placeholder="Tell me about your project or opportunity..." /></label>
        <Magnetic as="button" type="submit" className="pill primary" disabled={status==='sending'}>
          {status === 'sending' ? 'Sending...' : 'Send Message'} <FiSend/>
        </Magnetic>
        <div role="status" className="feedback">
          {status==='success' && 'Message sent successfully!'}
          {status==='invalid' && 'Enter your name and a message of at least 10 characters.'}
          {status==='error' && 'Failed to send. Please try again.'}
        </div>
      </form>
    </div>
  </section>
}
