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
    text: 'Our services are for businesses and adults aged 18 or over. Before we give you a lease or registered address, we must complete KYC and anti-money laundering checks.',
  },
  {
    title: 'Fees and payment',
    text: 'You see all our fees in writing before you agree. Desk plans have a one-time due diligence fee of AED 1,200. ADGM charges its own fees separately.',
  },
  {
    title: 'Your lease',
    text: 'Your signed lease covers your notice period, renewal, late payment and refunds. If it says something different from this page, your lease applies.',
  },
  {
    title: 'Day pass',
    text: 'A day pass gives you a workspace for the day, from 9 AM to 6 PM or for 24 hours. It does not include a lease, registered address or visas.',
  },
  {
    title: 'Business address',
    text: 'You can use our address for your company only if your plan includes it, and only while your plan is active.',
  },
  {
    title: 'Licences and visas',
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
        <h1>Terms and Conditions</h1>
        <p className="terms-intro">
          These terms apply when you use Aegis Coworking in Addax Tower, ADGM.
          <span>Last updated: 29 December 2026</span>
        </p>

        {terms.map((t) => (
          <section className="terms-row" key={t.title}>
            <h2>{t.title}</h2>
            <p>{t.text}</p>
          </section>
        ))}

        <p className="terms-end">
          Questions? Email <a href="mailto:contact@aegiscoworking.ae">contact@aegiscoworking.ae</a> or
          call <a href="tel:+971503926316">+971 50 392 6316</a>. To see how we handle your data, read
          our <Link to="/privacy-policy">Privacy Policy</Link>.
        </p>
      </main>

      <Footer />
    </div>
  )
}

export default TermsAndConditions
