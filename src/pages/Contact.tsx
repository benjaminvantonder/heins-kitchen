import { useState, type FormEvent } from 'react'
import {
  Clock,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Truck,
} from 'lucide-react'
import PageBanner from '../components/PageBanner'
import {
  CONTACT_EMAIL,
  PHONE_HEIN,
  PHONE_TANYA,
  mailtoLink,
  whatsappLink,
} from '../lib/format'
import { usePageTitle } from '../lib/hooks'

interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

type ContactErrors = Partial<Record<keyof ContactForm, string>>

const EMPTY_FORM: ContactForm = { name: '', email: '', subject: '', message: '' }

function validate(form: ContactForm): ContactErrors {
  const errors: ContactErrors = {}
  if (!form.name.trim()) errors.name = 'Please enter your full name.'
  if (!form.email.trim()) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
    errors.email = 'Please enter a valid email address.'
  if (!form.message.trim()) errors.message = 'Please tell us how we can help.'
  return errors
}

const generalWhatsApp = whatsappLink(
  'Hi Hein’s Kitchen! I have a question about your fudge and gift boxes.',
)

export default function Contact() {
  usePageTitle('Contact Us')
  const [form, setForm] = useState<ContactForm>(EMPTY_FORM)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [submitted, setSubmitted] = useState<{
    firstName: string
    mailtoUrl: string
    whatsappUrl: string
  } | null>(null)

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(null)
      window.setTimeout(() => {
        const firstInvalid = document.querySelector<HTMLElement>(
          '.contact-form .field.has-error input, .contact-form .field.has-error textarea',
        )
        firstInvalid?.focus({ preventScroll: false })
      }, 40)
      return
    }

    const name = form.name.trim()
    const email = form.email.trim()
    const subject = form.subject.trim() || 'General enquiry'
    const message = form.message.trim()

    const body = [
      'Hi Hein’s Kitchen,',
      '',
      message,
      '',
      'Kind regards,',
      name,
      `Email: ${email}`,
    ].join('\n')
    const mailUrl = mailtoLink(`[Website] ${subject} — ${name}`, body)
    const waMessage = `Hi Hein’s Kitchen! ${email ? `My name is ${name} (${email}). ` : `My name is ${name}. `}Subject: ${subject}\n\n${message}`
    const waUrl = whatsappLink(waMessage)

    setSubmitted({
      firstName: name.split(/\s+/)[0] || name,
      mailtoUrl: mailUrl,
      whatsappUrl: waUrl,
    })
    window.location.href = mailUrl
  }

  return (
    <>
      <PageBanner title="Contact Us" />

      <section className="section contact-page" aria-label="Contact Hein’s Kitchen">
        <div className="container contact-grid">
          <div className="contact-card contact-card--peach">
            <p className="script contact-card__script">Get in Touch</p>

            <ul className="contact-list">
              <li>
                <span className="contact-list__icon">
                  <Mail size={23} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="contact-list__link">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <span className="contact-list__icon">
                  <Phone size={23} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>
                  <a href={`tel:${PHONE_HEIN}`} className="contact-list__link">
                    +27 (0) 82 409 3020
                  </a>{' '}
                  <strong>Hein</strong>
                  <br />
                  <a href={`tel:${PHONE_TANYA}`} className="contact-list__link">
                    +27 (0) 72 621 4748
                  </a>{' '}
                  <strong>Tanya</strong>
                </span>
              </li>
              <li>
                <span className="contact-list__icon">
                  <Truck size={23} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>
                  Nationwide Courier Delivery Across South Africa (Door or Locker)
                </span>
              </li>
              <li>
                <span className="contact-list__icon">
                  <Clock size={23} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>Mon – Fri: 8:00 AM – 6:00 PM</span>
              </li>
            </ul>

            <p className="contact-card__note">
              For Corporate Orders, please contact Hein at the above mentioned number.
            </p>

            <div className="contact-card__actions">
              <a
                className="btn btn-primary"
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="contact-card contact-card--white">
            <h2 className="contact-form__title">Send Us a Message</h2>

            {submitted && (
              <div className="contact-result" role="status">
                <span className="contact-result__icon">
                  <Send size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3>Thanks, {submitted.firstName}!</h3>
                  <p>
                    Your email app should open with your message ready to send. If it didn’t, use
                    a button below or email us directly at{' '}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="inline-link">
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                  <div className="contact-result__actions">
                    <a className="btn btn-primary btn-sm" href={submitted.mailtoUrl}>
                      Open Email App
                    </a>
                    <a
                      className="btn btn-outline btn-sm"
                      href={submitted.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Send on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className={`field field--underline ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="contact-name" className="sr-only">
                  Full name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className="field__input"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  autoComplete="name"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && (
                  <p className="field__error" id="contact-name-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={`field field--underline ${errors.email ? 'has-error' : ''}`}>
                <label htmlFor="contact-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className="field__input"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  autoComplete="email"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && (
                  <p className="field__error" id="contact-email-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="field field--underline">
                <label htmlFor="contact-subject" className="sr-only">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="field__input"
                  placeholder="Subject (e.g. Order Inquiry, Corporate Orders)"
                  value={form.subject}
                  onChange={(event) => updateField('subject', event.target.value)}
                />
              </div>

              <div className={`field field--underline ${errors.message ? 'has-error' : ''}`}>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="field__input field__textarea"
                  placeholder="Message"
                  rows={5}
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <p className="field__error" id="contact-message-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="contact-form__submit">
                <button type="submit" className="btn btn-primary btn-lg">
                  Send Message <Send size={16} aria-hidden="true" />
                </button>
                <p className="contact-form__hint">
                  This opens your email app with your message ready to send to{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="inline-link">
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
