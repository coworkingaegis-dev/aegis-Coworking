import { Link } from 'react-router-dom'
import breakoutImage from '../assets/breakout-area-adgm-al-reem-island.webp'
import flexiImage from '../assets/flexi-desk-adgm-addax-tower.webp'
import './SetupSupport.css'

const support = [
  'A lease agreement prepared for your ADGM licence application',
  'Honest advice on which desk or office suits your licence type',
  'AccessRP lease registration once your licence is issued',
  'Clear guidance on the visa allocation linked to each dedicated desk',
  'Mail handling and a registered business address in Addax Tower',
]

const audiences = [
  {
    title: 'Tech Start-Ups',
    text: 'Launch with a dedicated desk that supports your ADGM Tech Start-Up licence, then add more desks as you hire.',
    to: '/blog/adgm-tech-startup-licence-dedicated-desk',
    link: 'Read the tech licence guide',
  },
  {
    title: 'Consultants and Professional Firms',
    text: 'Meet clients in a proper setting and work from a business address they will recognise.',
    to: '/blog/adgm-workspace-consultants-right-setup',
    link: 'See the best setup for consultants',
  },
  {
    title: 'International Companies',
    text: 'Open your first Abu Dhabi base without fitting out an office or signing for more space than you need.',
    to: '/blog/adgm-company-setup-cost-overseas-founders',
    link: 'View setup costs for overseas founders',
  },
  {
    title: 'Growing Teams',
    text: 'Start with a few desks and move to a private office in ADGM when the team needs its own door.',
    to: '/private-office',
    link: 'Explore private offices',
  },
]

function SetupSupport() {
  return (
    <section className="setup-support">
      <div className="setup-support-grid">
        <div className="setup-support-col">
          <h2>ADGM Licence and Workspace Support</h2>
          <p>
            ADGM is a popular choice for good reason. It follows English common law, has its own
            courts and allows full foreign ownership. What often surprises new founders is the
            office rule: your company needs a physical address in ADGM for as long as it is
            licensed.
          </p>
          <p>
            That is the part we make easy. ADGM makes the final decision on every licence, but our
            team helps you arrive prepared, with:
          </p>
          <ul className="setup-support-list">
            {support.map((item) => (
              <li key={item}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="12" />
                  <path d="M7 12.5l3.3 3.3L17 9" />
                </svg>
                {item}
              </li>
            ))}
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="12" />
                <path d="M7 12.5l3.3 3.3L17 9" />
              </svg>
              <span>
                Company formation and visa support through our partner,{' '}
                <a href="https://www.bayana.ae/" target="_blank" rel="noopener">Bayana Global</a>
              </span>
            </li>
          </ul>
          <Link to="/contact" className="setup-support-button">Speak to Our Team</Link>
          <img
            className="setup-support-photo setup-support-photo-tall"
            src={breakoutImage}
            alt="Breakout area at Aegis Coworking, Al Reem Island, Abu Dhabi"
            width="1448"
            height="1086"
            loading="lazy"
          />
        </div>

        <div className="setup-support-col">
          <h2>Who Our ADGM Workspace Is For</h2>
          <p>
            Some of our members are registering their first company. Others already have a team. If
            you need a desk or office on Al Reem Island, there is a plan that fits.
          </p>
          <img
            className="setup-support-photo setup-support-photo-wide"
            src={flexiImage}
            alt="Flexi desks at Aegis Coworking in Addax Tower, ADGM"
            width="1600"
            height="900"
            loading="lazy"
          />
          <div className="setup-support-cards">
            {audiences.map((a) => (
              <div className="setup-support-card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <Link to={a.to}>{a.link} →</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SetupSupport
