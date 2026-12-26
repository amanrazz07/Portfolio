import { useState } from 'react'
import { FiSend, FiCopy, FiCheck } from 'react-icons/fi'
import { email } from '../data'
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
        <div className="eyebrow" data-rise>06 / Contact</div>
        <h2 data-rise>Let’s talk<span>.</span></h2>
        <p data-rise>Open to internships, freelance projects and collaborations.</p>
        <div className="email flex items-center gap-3">
          <a href={'mailto:'+email}>{email}</a>
          <button aria-label="Copy email address" onClick={copy} className="round">{copied === 'Copied' ? <FiCheck/> : <FiCopy/>}</button>
        </div>
        <span className="feedback" role="status">{copied}</span>
      </div>
      <form onSubmit={submit} onChange={() => status !== 'sending' && setStatus('')}>
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
        <label>Your name<input name="name" required autoComplete="name" maxLength={100}/></label>
        <label>Email address<input name="email" type="email" required autoComplete="email" maxLength={254}/></label>
        <label>Message<textarea name="message" required rows="3" minLength={10} maxLength={3000} /></label>
        <Magnetic as="button" type="submit" className="pill primary" disabled={status==='sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'} <FiSend/>
        </Magnetic>
        <div role="status" className="feedback">
          {status==='success' && 'Message sent. Thanks for reaching out!'}
          {status==='invalid' && 'Enter your name and a message of at least 10 characters.'}
          {status==='error' && <>Couldn’t send your message. Try again or <a href={'mailto:'+email}>email me directly</a>.</>}
        </div>
      </form>
    </div>
  </section>
}
