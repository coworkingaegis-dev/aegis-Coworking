import { Link } from 'react-router-dom'
import './AdgmIntro.css'

const points = [
  {
    title: 'Same-Day Lease Agreement',
    text: 'Once your documents are approved, your lease is ready the same day.',
  },
  {
    title: 'Fast, Simple Onboarding',
    text: 'One team looks after you from your first enquiry to your first day.',
  },
  {
    title: '100% Saving on Office Setup Cost',
    text: 'No fit-out, furniture or internet to pay for. Your space is ready to use.',
  },
  {
    title: 'Transparent Pricing, No Hidden Fees',
    text: 'You see every cost upfront, including the one-time due diligence fee.',
  },
  {
    title: 'AccessRP Lease Registration',
    text: 'We register your ADGM lease on AccessRP as soon as your licence is issued.',
  },
  {
    title: 'Registered ADGM Business Address',
    text: 'A professional office address in Addax Tower, Al Reem Island.',
  },
  {
    title: 'Professional Support',
    text: 'Clear guidance on your workspace, company setup and visa requirements.',
  },
]

function AdgmIntro() {
  return (
    <section className="adgm-intro">
      <div className="adgm-intro-grid">
        <div className="adgm-intro-box">
          <h2>Affordable Business Centre in ADGM, Abu Dhabi</h2>
          <p>
            Aegis Coworking is #1 Affordable business centre in ADGM (Abu Dhabi Global Market), on
            the 38th floor of Addax Tower, Al Reem Island. We offer affordable coworking in ADGM for
            founders, freelancers, start-ups and growing teams who want a professional ADGM address
            without high costs. Choose a flexi desk, a dedicated desk in ADGM, a private office, a
            virtual office or a day pass from only AED 100. Every plan includes high-speed Wi-Fi, a
            fully serviced shared office space and access to meeting rooms in Abu Dhabi, with no
            deposit and no joining fee. Our dedicated desk meets ADGM's physical office requirement
            and includes a registered ADGM business address for your licence application. If you're
            looking for the best value coworking space in ADGM, book a free tour of Addax Tower and
            find the plan that fits your business.
          </p>
          <p>
            Setting up a new company in ADGM? Aegis Coworking has partnered with{' '}
            <a href="https://www.bayana.ae/" target="_blank" rel="noopener">
              Bayana Global Limited
            </a>{' '}
            so you can handle ADGM company formation and your workspace in one place. Bayana's team
            supports your ADGM licence application, company registration, AccessRP lease registration
            and visa allocation. Meanwhile, your dedicated desk in ADGM at Addax Tower, Al Reem
            Island gives you the registered business address and physical office your licence
            requires.
          </p>
          <p>
            Whether you're applying for a Tech Start-Up licence, a commercial licence or a
            non-financial licence, this joint business setup in ADGM package keeps costs clear and
            timelines short. Start with a dedicated desk at an affordable price in our coworking
            space in ADGM, and let Bayana take care of the paperwork.
          </p>
          {/* <Link to="/pricing" className="adgm-intro-button">View Desk Prices</Link> */}
        </div>

        <div className="adgm-intro-box adgm-intro-side">
          <h3>Trusted by ADGM Businesses – What Makes Aegis Coworking Different?</h3>
          <ul>
            {points.map((p) => (
              <li key={p.title}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="12" />
                  <path d="M7 12.5l3.3 3.3L17 9" />
                </svg>
                <div>
                  <strong>{p.title}</strong>
                  {p.text}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default AdgmIntro
