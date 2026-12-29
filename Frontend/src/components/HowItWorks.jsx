import { Link } from 'react-router-dom'
import loungeImage from '../assets/business-lounge-adgm-abu-dhabi-view.webp'
import './HowItWorks.css'

// const steps = [
//   {
//     title: 'Tell Us What You Need',
//     text: 'Share your licence type and team size, or drop by Addax Tower. We will suggest the right desk or office and send you a clear proposal.',
//   },
//   {
//     title: 'Confirm Your Plan',
//     text: 'Happy with the proposal? Approve it, make your payment and your dedicated desk in ADGM is reserved.',
//   },
//   {
//     title: 'Send Your KYC Documents',
//     text: 'We need a few company and shareholder documents. Once we have them all, checks usually take 3 to 4 working hours.',
//   },
//   {
//     title: 'Sign Your Lease Agreement',
//     text: 'You sign, we countersign, and your lease is ready to submit with your ADGM licence application.',
//   },
//   {
//     title: 'Get Licensed and Settle In',
//     text: 'Your desk is ready for you. When ADGM issues your licence, we register your lease on AccessRP.',
//   },
// ]


const steps = [
  {
    title: 'Tell Us How You Work',
    text: 'Is it just you, or a growing team? Do you need an ADGM licence, or simply a good place to work? Tell us and we will suggest what fits.',
  },
  {
    title: 'Choose Your Space',
    text: 'Pick a flexi desk, dedicated desk or private office. We send you a clear proposal, so you know the cost before you decide.',
  },
  {
    title: 'Share Your Documents',
    text: 'If you are taking a lease, we will ask for a few company and shareholder documents. Once we have them all, checks usually take 3 to 4 working hours.',
  },
  {
    title: 'Sign Your Lease',
    text: 'You sign, we countersign, and you have a signed lease for your ADGM licence application.',
  },
  {
    title: 'Move In and Get to Work',
    text: 'Settle in and meet your neighbours. When ADGM issues your licence, we register your lease on AccessRP.',
  },
]
function HowItWorks() {
  return (
    <section className="how-works">
      <div className="how-works-head">
        <span className="contact-eyebrow">HOW IT WORKS</span>
                <h2>How to Get Your Workspace in ADGM</h2>
      
        <p>Here is how it goes, from your first message to your first day.</p>
      </div>

      <div className="how-works-grid">
        <div className="how-works-side">
          <img
            src={loungeImage}
            alt="Business lounge with Al Reem Island views at Aegis Coworking, ADGM"
            width="1448"
            height="1086"
            loading="lazy"
          />
          <div className="how-works-card">
            <div>
              <strong>Come and see it first</strong>
              <span>Walk through the space, see the desks and ask us anything.</span>
            </div>
            <Link to="/contact">Book a Free Tour</Link>
          </div>
        </div>

        <ol className="how-works-steps">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="how-works-number">{i + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HowItWorks
