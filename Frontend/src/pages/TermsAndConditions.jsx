import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './TermsAndConditions.css'

const TITLE = 'Terms and Conditions | Aegis Coworking ADGM'
const DESCRIPTION =
  'Simple terms for using Aegis Coworking in Addax Tower, ADGM: membership checks, payments, leases, day passes and registered address use.'
const URL = 'https://www.aegiscoworking.ae/terms-and-conditions'

const terms = [
  {
    title: 'Who can join',
    icon: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21v-2a5 5 0 015-5h4a5 5 0 015 5v2M16 11l2 2 4-4',
    text: 'Our services are for businesses and adults aged 18 or over. Before we give you a lease or registered address, we must complete KYC and anti-money laundering checks.',
  },
  {
    title: 'Fees and payment',
    icon: 'M3 6h18v12H3zM3 10h18M7 15h4',
    text: 'You see all our fees in writing before you agree. Desk plans have a one-time due diligence fee of AED 1,200. ADGM charges its own fees separately.',
  },
  {
    title: 'Your lease',
    icon: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
    text: 'Your signed lease covers your notice period, renewal, late payment and refunds. If it says something different from this page, your lease applies.',
  },
  {
    title: 'Day pass',
    icon: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
    text: 'A day pass gives you a workspace for the day, from 9 AM to 6 PM or for 24 hours. It does not include a lease, registered address or visas.',
  },
  {
    title: 'Business address',
    icon: 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z',
    text: 'You can use our address for your company only if your plan includes it, and only while your plan is active.',
  },
  {
    title: 'Licences and visas',
    icon: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
    text: 'We provide your workspace and lease documents. ADGM and the UAE authorities decide on every licence and visa, so we cannot guarantee approval.',
  },
]

function TermsAndConditions() {
  return (
    <div className="App">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content="https://www.aegiscoworking.ae/og-image.jpg" />
      </Helmet>

      <Navbar />

      <main className="terms">
        <header className="terms-hero">
          <h1>Terms and Conditions</h1>
          <p>These terms apply when you use Aegis Coworking in Addax Tower, ADGM.</p>
          <span>Last updated: 29 December 2026</span>
        </header>

        <div className="terms-grid">
          {terms.map((t) => (
            <section className="terms-card" key={t.title}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.icon} /></svg>
              <h2>{t.title}</h2>
              <p>{t.text}</p>
            </section>
          ))}
        </div>

        <div className="terms-help">
          <div>
            <h2>Have a question?</h2>
            <p>
              Email <a href="mailto:contact@aegiscoworking.ae">contact@aegiscoworking.ae</a> or call{' '}
              <a href="tel:+971503926316">+971 50 392 6316</a>. To see how we handle your data, read
              our <Link to="/privacy-policy">Privacy Policy</Link>.
            </p>
          </div>
          <Link to="/contact" className="terms-button">Contact Us</Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default TermsAndConditions
