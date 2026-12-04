// import { useState, useEffect } from 'react'
// import { Link } from 'react-router-dom'
// import { Helmet } from 'react-helmet-async'
// import heroVideo from '../assets/hero_video_compressed.mp4'
// import heroPoster from '../assets/hero-poster.webp'
// function Hero() {
//   const [loadVideo, setLoadVideo] = useState(false)
//   useEffect(() => {
//     if (window.matchMedia('(max-width: 768px)').matches) return
//     const trigger = () => setLoadVideo(true)
//     if ('requestIdleCallback' in window) {
//       const id = requestIdleCallback(trigger, { timeout: 2000 })
//       return () => cancelIdleCallback(id)
//     } else {
//       const t = setTimeout(trigger, 1500)
//       return () => clearTimeout(t)
//     }
//   }, [])
//   return (
//     <section className="hero hero-video-wrap">
//       <Helmet>
//         <link rel="preload" as="image" href={heroPoster} fetchpriority="high" />
//       </Helmet>
//       <img
//         className="hero-video"
//         src={heroPoster}
//         alt="Aegis Coworking space at Addax Tower, ADGM, Abu Dhabi"
//         style={{
//           position: 'absolute',
//           inset: 0,
//           width: '100%',
//           height: '100%',
//           objectFit: 'cover',
//           display: loadVideo ? 'none' : 'block',
//         }}
//         fetchpriority="high"
//       />
//       {loadVideo && (
//         <video
//           className="hero-video"
//           poster={heroPoster}
//           autoPlay
//           loop
//           muted
//           playsInline
//           preload="auto"
//           aria-label="Aegis Coworking space at Addax Tower, ADGM, Abu Dhabi"
//         >
//           <source src={heroVideo} type="video/mp4" />
//         </video>
//       )}
//       <div className="hero-overlay"></div>
//       <div className="hero-content">
//        <h1>
//   COWORKING&nbsp;SPACE <br className="hero-line-break" />
//   IN&nbsp;ADGM <span className="hero-city">ABU&nbsp;DHABI</span>
// </h1>
//         <p className="hero-intro">
//           Aegis Coworking is a business centre in ADGM (Abu Dhabi Global Market), offers affordable hot desk, dedicated desk, private office, virtual office, meeting room and day pass in Al Reem Island , with plans starting from AED 100.
//         </p>
//                                 <p className="hero-partner">
//           For company services in an affordable price, visit our partner company service provider,{' '}
//           <a href="https://www.bayana.ae/" target="_blank" rel="noopener" className="hero-partner-link">
//             Bayana Global Limited
//           </a>
//           .
//         </p>
//         <Link to="/contact">
//           <button className="btn-secondary" aria-label="Book a coworking space tour in ADGM Addax Tower">
//             BOOK TOUR
//           </button>
//         </Link>
//       </div>
//     </section>
//   )
// }
// export default Hero













import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import heroVideo from '../assets/hero_video_compressed.mp4'
import heroPoster from '../assets/hero-poster.webp'

function Hero() {
  const [loadVideo, setLoadVideo] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(max-width: 768px)').matches) return
    const trigger = () => setLoadVideo(true)
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(trigger, { timeout: 2000 })
      return () => cancelIdleCallback(id)
    } else {
      const t = setTimeout(trigger, 1500)
      return () => clearTimeout(t)
    }
  }, [])

  return (
    <section className="hero hero-video-wrap">
      <Helmet>
        <link rel="preload" as="image" href={heroPoster} fetchpriority="high" />
      </Helmet>

      <img
        className="hero-video"
        src={heroPoster}
        alt="Aegis Coworking space at Addax Tower, ADGM, Abu Dhabi"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: loadVideo ? 'none' : 'block',
        }}
        fetchpriority="high"
      />

      {loadVideo && (
        <video
          className="hero-video"
          poster={heroPoster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Aegis Coworking space at Addax Tower, ADGM, Abu Dhabi"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      )}

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>
          COWORKING&nbsp;SPACE <br className="hero-line-break" />
          IN&nbsp;ADGM ABU&nbsp;DHABI
        </h1>

                <p className="hero-intro">
          Aegis Coworking is a modern business centre in Abu Dhabi, on the 38th floor of Addax Tower,
          Al Reem Island, within Abu Dhabi Global Market (ADGM). We offer affordable coworking in ADGM
          for founders, freelancers, start-ups and growing teams who want a professional ADGM address
          without high costs. Choose a flexi desk, a dedicated desk in ADGM, a private office, a virtual
          office or a day pass from only AED 100. Every plan includes high-speed Wi-Fi, a fully serviced
          shared office space and access to meeting rooms in Abu Dhabi, with no deposit and no joining
          fee. Our dedicated desk meets ADGM's physical office requirement and includes a registered
          ADGM business address for your licence application. If you're looking for the best value
          coworking space in ADGM, book a free tour of Addax Tower and find the plan that fits your
          business.{' '}
          <Link to="/pricing" className="hero-partner-link">
            View Desk Prices
          </Link>
        </p>

        <div className="hero-partner-block">
          <p>
            Setting up a new company in ADGM? Aegis Coworking has partnered with{' '}
            <a href="https://www.bayana.ae/" target="_blank" rel="noopener" className="hero-partner-link">
              Bayana Global Limited
            </a>{' '}
            so you can handle ADGM company formation and your workspace in one place. Bayana's team
            supports your ADGM licence application, company registration, AccessRP lease registration
            and visa allocation. Meanwhile, your dedicated desk in ADGM at Addax Tower, Al Reem Island
            gives you the registered business address and physical office your licence requires.
          </p>
          <p>
            Whether you're applying for a Tech Start-Up licence, a commercial licence or a
            non-financial licence, this joint business setup in ADGM package keeps costs clear and
            timelines short. Start with a dedicated desk at an affordable price in our coworking space
            in ADGM, and let Bayana take care of the paperwork.
          </p>
        </div>

        <div className="hero-buttons">
          <Link to="/contact">
            <button className="btn-secondary" aria-label="Book a coworking space tour in ADGM Addax Tower">
              BOOK TOUR
            </button>
          </Link>

        </div>
      </div>
    </section>
  )
}

export default Hero
