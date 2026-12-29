import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import AdgmIntro from '../components/AdgmIntro'
// import CompanySetup from '../components/CompanySetup'
import WhyChooseUs from '../components/WhyChooseUs'
import HowItWorks from '../components/HowItWorks'
import SetupSupport from '../components/SetupSupport'
import ImageBanner from '../components/ImageBanner'
import Testimonials from '../components/Testimonials'
import Amenities from '../components/Amenities'
import LocationHighlight from '../components/LocationHighlight'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'
import Reveal from '../components/Reveal'
import homeBannerImage from '../assets/Coworking_space_ADGM_AbuDhabi.webp'

const faqs = [
  {
    q: "What is Aegis Coworking?",
    a: "Aegis Coworking is a coworking and business centre based in Addax Tower on Al Reem Island, within Abu Dhabi Global Market (ADGM). It offers flexible workspace — flexi desk (hot desk), dedicated desk, private office, virtual office and meeting room — for startups, freelancers and growing companies working in ADGM. Learn more about Aegis Coworking.",
    aDisplay: (
      <>
        Aegis Coworking is a coworking and business centre based in Addax Tower on Al Reem Island, within Abu Dhabi Global Market (ADGM). It offers flexible workspace — flexi desk (hot desk), dedicated desk, private office, virtual office and meeting room — for startups, freelancers and growing companies working in ADGM. Learn more{' '}
        <Link to="/about" className="inline-link">about Aegis Coworking</Link>.
      </>
    ),
  },
  {
    q: "Where is Aegis Coworking located?",
    a: "Aegis Coworking is located at Addax Tower, 3812, Al Reem Island, RT3, Abu Dhabi, United Arab Emirates, within the ADGM jurisdiction. Learn more about coworking on Al Reem Island.",
    aDisplay: (
      <>
        Aegis Coworking is located at Addax Tower, 3812, Al Reem Island, RT3, Abu Dhabi, United Arab Emirates, within the ADGM jurisdiction. Learn more about{' '}
        <Link to="/blog/affordable-coworking-al-reem-island-adgm" className="inline-link">coworking on Al Reem Island</Link>.
      </>
    ),
  },
  {
    q: "Does Aegis Coworking provide workspace in ADGM?",
    a: "Yes. Aegis Coworking offers flexi desk, dedicated desk, private office and meeting room in Addax Tower, ADGM. Dedicated desk and private office plans include a registered ADGM business address.",
    aDisplay: (
      <>
        Yes. Aegis Coworking offers flexi desk,{' '}
        <Link to="/coworking" className="inline-link">dedicated desk</Link>,{' '}
        <Link to="/private-office" className="inline-link">private office</Link> and meeting room in Addax Tower, ADGM. Dedicated desk and private office plans include a registered ADGM business address.
      </>
    ),
  },
  {
    q: "What is the cheapest coworking option at Aegis?",
    a: "The Coworking Day Pass is the lowest-cost way to work from Aegis — AED 100 for 9am–6pm access, or AED 150 for 24-hour access, with no lease or commitment required. Need a fixed workstation and business address? Choose a dedicated desk. Read our guide to low-cost office options in ADGM.",
    aDisplay: (
      <>
        The{' '}
        <Link to="/day-pass" className="inline-link">Coworking Day Pass</Link> is the lowest-cost way to work from Aegis — AED 100 for 9am–6pm access, or AED 150 for 24-hour access, with no lease or commitment required. Need a fixed workstation and business address? Choose a{' '}
        <Link to="/coworking" className="inline-link">dedicated desk</Link>. Read our guide to{' '}
        <Link to="/blog/low-cost-office-adgm-budget-friendly-workspace-solutions-in-abu-dhabi" className="inline-link">low-cost office options in ADGM</Link>.
      </>
    ),
  },
  {
    q: "What are the best coworking spaces in ADGM?",
    a: "The best coworking space in ADGM depends on your requirements, including location, price, registered business address, workspace type, amenities, and your team size and budget. Aegis Coworking is one option at Addax Tower on Al Reem Island, offering flexi desk, dedicated desk, private office, virtual office and meeting room. Compare our plans to see which desk fits your business.",
    aDisplay: (
      <>
        The best coworking space in ADGM depends on your requirements, including location, price, registered business address, workspace type, amenities, and your team size and budget. Aegis Coworking is one option at Addax Tower on Al Reem Island, offering flexi desk, dedicated desk, private office, virtual office and meeting room.{' '}
        <Link to="/pricing" className="inline-link">Compare our plans</Link> to see which desk fits your business.
      </>
    ),
  },
  {
    q: "Which desk is right for a new ADGM business?",
    a: "Most new businesses choose a dedicated desk for a fixed workstation and registered ADGM business address. Freelancers and visiting teams often prefer a flexi desk. Book a free tour of Addax Tower and our team will help you pick the right plan.",
    aDisplay: (
      <>
        Most new businesses choose a{' '}
        <Link to="/coworking" className="inline-link">dedicated desk</Link> for a fixed workstation and registered ADGM business address. Freelancers and visiting teams often prefer a flexi desk.{' '}
        <Link to="/contact" className="inline-link">Book a free tour</Link> of Addax Tower and our team will help you pick the right plan.
      </>
    ),
  },
  {
    q: "How much do coworking plans cost at Aegis Coworking?",
    a: "Aegis Coworking pricing depends on the workspace type. A day pass starts at AED 100 per day, a flexi desk at AED 1,000 per month, a dedicated desk at AED 1,150 per month, a private office at AED 4,500 per month, and virtual office plans at AED 292 per month. See our full guide to ADGM coworking cost in 2026.",
    aDisplay: (
      <>
        Aegis Coworking pricing depends on the workspace type. A day pass starts at AED 100 per day, a flexi desk at AED 1,000 per month, a dedicated desk at AED 1,150 per month, a private office at AED 4,500 per month, and virtual office plans at AED 292 per month. See our full guide to{' '}
        <Link to="/blog/adgm-coworking-space-cost-2026" className="inline-link">ADGM coworking cost in 2026</Link>.
      </>
    ),
  },
  {
    q: "Is Aegis Coworking a serviced office or business centre?",
    a: "Aegis Coworking is a fully serviced business centre in ADGM, Abu Dhabi — reception, cleaning, high-speed internet and utilities are included, so you're not managing a traditional office yourself.",
  },
  {
    q: "What coworking spaces are available in Addax Tower?",
    a: "Addax Tower on Al Reem Island is an established ADGM coworking hub with several providers, including Aegis Coworking. Aegis offers dedicated desks, private offices, virtual offices and meeting rooms with ADGM-compliant documentation and an on-site ADGM business address. Read more about Addax Tower for businesses.",
    aDisplay: (
      <>
        Addax Tower on Al Reem Island is an established ADGM coworking hub with several providers, including Aegis Coworking. Aegis offers dedicated desks, private offices, virtual offices and meeting rooms with ADGM-compliant documentation and an on-site ADGM business address. Read more about{' '}
        <Link to="/blog/addax-tower-adgm-business-workspace" className="inline-link">Addax Tower for businesses</Link>.
      </>
    ),
  },
  {
    q: "Does a dedicated desk qualify for an ADGM licence application?",
    a: "Yes. A dedicated desk at Aegis Coworking meets ADGM's physical office requirement and includes a registered ADGM business address at Addax Tower, Al Reem Island. You can use it for your ADGM commercial or Tech Start-Up licence application. Dedicated desks start from AED 1,150 per month.",
  },
  {
    q: "Can I use an Aegis workspace for my ADGM licence and visas?",
    a: "Yes, with a dedicated desk or private office. We prepare your lease agreement and register it on AccessRP, ADGM's property portal. Your visa allocation depends on your business activity and the space you lease, so tell us how many people you plan to hire. A flexi desk is for day-to-day work and does not carry visas. ADGM makes the final decision on every licence and visa. See how many visas you get per desk.",
    aDisplay: (
      <>
        Yes, with a <Link to="/coworking" className="inline-link">dedicated desk</Link> or{' '}
        <Link to="/private-office" className="inline-link">private office</Link>. We prepare your lease agreement and register it on AccessRP, ADGM's property portal. Your visa allocation depends on your business activity and the space you lease, so tell us how many people you plan to hire. A flexi desk is for day-to-day work and does not carry visas. ADGM makes the final decision on every licence and visa. See{' '}
        <Link to="/blog/adgm-coworking-visa-quota-employees-per-desk" className="inline-link">how many visas you get per desk</Link>.
      </>
    ),
  },
  {
    q: "Which desk does a Tech Start-Up licence need?",
    a: "Most ADGM operating licences, including the Tech Start-Up licence, need a dedicated desk. A dedicated desk at Aegis gives you a fixed workstation and a registered ADGM business address for your application, from AED 1,150 per month.",
    aDisplay: (
      <>
        Most ADGM operating licences, including the{' '}
        <Link to="/blog/adgm-tech-startup-licence-dedicated-desk" className="inline-link">Tech Start-Up licence</Link>, need a dedicated desk. A dedicated desk at Aegis gives you a fixed workstation and a registered ADGM business address for your application, from AED 1,150 per month.
      </>
    ),
  },
]
function Home() {
  const [openIndex, setOpenIndex] = useState(null)
  const toggleFAQ = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <div className="App">
      <Helmet>
 <title>Coworking Space in ADGM Abu Dhabi from AED 1,000 | Aegis</title>
 <meta name="description" content="Coworking space and business centre in ADGM, Addax Tower, Al Reem Island. Shared office space in Abu Dhabi from AED 1,000 per month. Book a free tour." />
  <link rel="canonical" href="https://www.aegiscoworking.ae/" />

 <meta property="og:title" content="Coworking Space in ADGM Abu Dhabi from AED 1,000 | Aegis" />
  <meta property="og:description" content="Coworking space and business centre in ADGM, Addax Tower, Al Reem Island. Shared office space in Abu Dhabi from AED 1,000 per month. Book a free tour." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.aegiscoworking.ae/" />
  <meta property="og:image" content="https://www.aegiscoworking.ae/og-image.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Coworking Space in ADGM Abu Dhabi from AED 1,000 | Aegis" />
 <meta name="twitter:description" content="Coworking space and business centre in ADGM, Addax Tower, Al Reem Island. Shared office space in Abu Dhabi from AED 1,000 per month. Book a free tour." />
  <meta name="twitter:image" content="https://www.aegiscoworking.ae/og-image.jpg" />
<script type="application/ld+json">
  {JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
               item: "https://www.aegiscoworking.ae/"
      }
      ]
  })}
</script>
<script type="application/ld+json">
  {JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.aegiscoworking.ae/#webpage",
    url: "https://www.aegiscoworking.ae/",
    name: "Coworking Space in Abu Dhabi – ADGM, Addax Tower | Aegis",
    isPartOf: { "@id": "https://www.aegiscoworking.ae/#business" },
    datePublished: "2026-06-01",
    dateModified: "2026-09-25",
  })}
</script>
<script type="application/ld+json">
  {JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  })}
</script>
</Helmet>
      <Navbar />
      <Hero />
        <AdgmIntro />

        <HowItWorks />
<SetupSupport />
      <Reveal><Services /></Reveal>
              
            {/* <Reveal delay={0.1}><CompanySetup /></Reveal> */}

           
      
      <Reveal delay={0.1}><WhyChooseUs /></Reveal>
        
      <Reveal delay={0.1}>
        <ImageBanner image={homeBannerImage} alt="Aegis Coworking workspace with Abu Dhabi skyline view in ADGM" width={1024} height={683} />
      </Reveal>
       <Reveal delay={0.1}><Amenities /></Reveal>
       <section className="vo-faq">
        <h2>ADGM WORKSPACE FAQS</h2>
        <div className="vo-faq-list">
          {faqs.map((f, i) => (
            <div
              className={`vo-faq-item ${openIndex === i ? 'open' : ''}`}
              key={i}
              onClick={() => toggleFAQ(i)}
            >
              <div className="vo-faq-question">
                <span>{f.q}</span>
                <span className="vo-faq-toggle">{openIndex === i ? '−' : '+'}</span>
              </div>
              <div className="vo-faq-answer-wrap">
                  <p className="vo-faq-answer">{f.aDisplay ?? f.a}</p>
                {f.link && (
                  <p className="vo-faq-answer">
                    <a href={f.link.url} target="_blank" rel="noopener noreferrer">
                      {f.link.text}
                    </a>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

    

      <Reveal delay={0.1}><Testimonials /></Reveal>
     
      <Reveal delay={0.1}><LocationHighlight /></Reveal>
      <FinalCTA />
      <Footer />
    </div>
  )
}

export default Home


















