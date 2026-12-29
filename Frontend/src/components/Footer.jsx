import { Link } from 'react-router-dom'
import aegisLogo from '../assets/aegis-logo-footer.webp'
function Footer() {
  return (
    <footer className="footer" style={{ minHeight: '100px' }}>
      <div className="footer-col footer-brand">
        <div className="footer-logo">
          <span className="footer-logo-dot"></span>
          AEGIS <span className="footer-logo-accent">COWORKING</span>
        </div>
        <p>Addax Tower, Al Reem Island, Abu Dhabi.</p>
        <img src={aegisLogo} alt="Aegis Coworking" className="footer-logo-image" width="70" height="70" loading="lazy" decoding="async" />
        <div className="footer-socials">
          <a href="https://www.instagram.com/aegis.coworking/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2"/>
              <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2"/>
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
            </svg>
          </a>
          <a href="https://www.linkedin.com/company/aegis-coworking/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2"/>
              <rect x="6.5" y="10" width="2.5" height="8" fill="currentColor"/>
              <circle cx="7.75" cy="6.75" r="1.5" fill="currentColor"/>
              <path d="M11.5 18V10H14V11.2C14.5 10.4 15.5 9.7 17 9.7C19 9.7 20 11 20 13.3V18H17.5V13.7C17.5 12.5 17 11.8 16 11.8C15 11.8 14.3 12.5 14.3 13.7V18H11.5Z" fill="currentColor"/>
            </svg>
          </a>
          <a href="https://www.facebook.com/aegis.coworking" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2"/>
      <path d="M14.5 8.5H13C12.5 8.5 12 9 12 9.5V11H14.5L14 13.5H12V19H9.5V13.5H8V11H9.5V9.2C9.5 7.4 10.8 6 12.7 6H14.5V8.5Z" fill="currentColor"/>
    </svg>
  </a>
          <a href="https://www.youtube.com/@aegiscoworking-p9o" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="5" width="20" height="14" rx="4" stroke="currentColor" strokeWidth="2"/>
    <path d="M10 9.2V14.8L15 12L10 9.2Z" fill="currentColor"/>
  </svg>
</a>
        </div>
      </div>
      <div className="footer-col">
         <h3>QUICK LINKS</h3>
        <Link to="/">Home</Link>
        <Link to="/pricing">Hot Deals</Link>
         <Link to="/blogs">Blog</Link>
        <Link to="/contact">Contact Us</Link>
        <Link to="/about">About Us</Link>
       
      </div>
      <div className="footer-col">
       <h3>OUR SPACES</h3>
       <Link to="/coworking">Coworking</Link>
        <Link to="/private-office">Private Office</Link>
        <Link to="/virtual-office">Virtual Office</Link>
        <Link to="/meeting-room">Meeting Room</Link>
        <Link to="/day-pass">Day Pass</Link>
          <Link to="/addax-tower-al-reem-island">Addax Tower Business Centre</Link>

       
      </div>
      <div className="footer-col">
        <h3>CONTACT US</h3>
        <p><strong>Phone:</strong>‎ <a href="tel:+971503926316">+971 50 392 6316</a></p>
        <p><strong>Email:</strong> contact@aegiscoworking.ae</p>
        <p><strong>Address:</strong> Addax Tower, 3812, Al Reem Island, RT3, Abu Dhabi, United Arab Emirates</p>
      </div>
      <div className="footer-col">
       <h3>OPENING HOURS</h3>
        <p>24/7 Access for Members</p>
        <p>Tours: Mon–Fri</p>
        <p>Timings: 9:00 AM - 6:00 PM</p>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Aegis Coworking. Aegis is an ADGM-licensed workspace provider (License No.39469) and does not issue Government licenses. This website is not operated  by Abu Dhabi Global Market or any of its authorities.</p>
      <p><Link to="/terms-and-conditions">Terms & Conditions</Link>&nbsp;&nbsp;·&nbsp;&nbsp;<Link to="/privacy-policy">Privacy Policy</Link></p>
      </div>
    </footer>
  )
}
export default Footer
