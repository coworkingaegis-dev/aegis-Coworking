import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../supabaseClient'

const CLOSED_KEY = 'officeEnquiryClosed'

const EMPTY_FORM = {
  name: '',
  phone: '',
  email: '',
  service: '',
  message: '',
  agreed: false,
}

// Floating message box shown above the WhatsApp button (Office Space page only).
// Saves to the same Supabase "inquiries" table as the Contact form.
function OfficeEnquiryBox() {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  // Opens by itself on desktop, unless the visitor closed it earlier.
  // On phones it stays as a small button so it doesn't cover the page.
  useEffect(() => {
    let closedBefore = false
    try {
      closedBefore = sessionStorage.getItem(CLOSED_KEY) === '1'
    } catch { /* storage not available */ }
    if (closedBefore || window.innerWidth <= 900) return

    const timer = setTimeout(() => setOpen(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setOpen(false)
    try {
      sessionStorage.setItem(CLOSED_KEY, '1')
    } catch { /* storage not available */ }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Enter a valid email'
    }
    if (!formData.service) newErrors.service = 'Please select a service'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    if (!formData.agreed) newErrors.agreed = 'You must agree to the Privacy Policy'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setStatus('loading')

    const { error } = await supabase.from('inquiries').insert([
      {
        name: formData.name.trim(),
        email: formData.email.trim(),
        contact_number: formData.phone.trim(),
        company_name: null,
        interested_in: formData.service,
        message: formData.message.trim(),
        agreed_to_terms: formData.agreed,
      },
    ])

    if (error) {
      console.error(error)
      setStatus('error')
      return
    }

    // Same lead tracking as the Contact form
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        form_name: 'office-space',
        interested_in: formData.service,
      })
    }
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: 'contact_form_success',
      form_name: 'office-space',
      interested_in: formData.service,
    })

    try {
      sessionStorage.setItem(
        'thankYouData',
        JSON.stringify({ name: formData.name.trim(), interestedIn: formData.service })
      )
    } catch { /* storage not available */ }

    // Full page load so GTM's Page View trigger fires on /thank-you
    setTimeout(() => {
      window.location.href = '/thank-you'
    }, 1000)
  }

  const fieldProps = (name) => ({
    name,
    value: formData[name],
    onChange: handleChange,
    className: errors[name] ? 'has-error' : '',
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `oeb-${name}-error` : undefined,
  })

  const errorText = (name) =>
    errors[name] && (
      <p className="field-error" id={`oeb-${name}-error`} role="alert">{errors[name]}</p>
    )

  if (!open) {
    return (
      <button type="button" className="oeb-toggle" onClick={() => setOpen(true)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12Z" />
        </svg>
        Send a query
      </button>
    )
  }

  return (
    <section className="oeb-box" aria-label="Send us your query">
      <div className="oeb-header">
        <div>
          <p className="oeb-title">Send us your query</p>
          <p className="oeb-subtitle">We reply within one business day</p>
        </div>
        <button type="button" className="oeb-close" onClick={handleClose} aria-label="Close query box">
          &times;
        </button>
      </div>

      <form className="oeb-form" onSubmit={handleSubmit} noValidate>
        <div>
          <input type="text" placeholder="Name*" aria-label="Name" autoComplete="name" {...fieldProps('name')} />
          {errorText('name')}
        </div>
        <div>
          <input type="tel" placeholder="Phone*" aria-label="Phone" autoComplete="tel" {...fieldProps('phone')} />
          {errorText('phone')}
        </div>
        <div>
          <input type="email" placeholder="Email*" aria-label="Email" autoComplete="email" {...fieldProps('email')} />
          {errorText('email')}
        </div>
        <div>
          <select aria-label="Service" {...fieldProps('service')}>
            <option value="" disabled>Select a service*</option>
            <option value="dedicated-desk-adgm">Dedicated Desk ADGM</option>
            <option value="flexi-desk">Flexi Desk</option>
            <option value="virtual-office">Virtual Office</option>
            <option value="private-office">Private Office</option>
            <option value="meeting-room">Meeting Room</option>
          </select>
          {errorText('service')}
        </div>
        <div>
          <textarea rows="2" placeholder="Message*" aria-label="Message" {...fieldProps('message')} />
          {errorText('message')}
        </div>
        <div>
          <label className="oeb-agree">
            <input type="checkbox" name="agreed" checked={formData.agreed} onChange={handleChange} />
            <span>I agree to the <Link to="/privacy-policy">Privacy Policy</Link> and to be contacted.*</span>
          </label>
          {errorText('agreed')}
        </div>

        <button type="submit" className="oeb-send" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending...' : 'Send Query'}
        </button>
        {status === 'error' && (
          <p className="form-status error" role="alert">Something went wrong. Please try again.</p>
        )}
      </form>
    </section>
  )
}

export default OfficeEnquiryBox
