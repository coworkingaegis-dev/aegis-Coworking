// Records a WhatsApp button click as a Google Ads conversion ("WhatsApp Clicks Dec")
// and as a GA4 event. Safe to call even if gtag hasn't loaded yet.
const GOOGLE_ADS_WHATSAPP_SEND_TO = 'AW-18360001320/gd-3CJjYtsgdEKjG3bJE'

export function trackWhatsApp(location = 'unknown') {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return

  // Google Ads conversion
  window.gtag('event', 'conversion', {
    send_to: GOOGLE_ADS_WHATSAPP_SEND_TO,
  })

  // GA4 event (so WhatsApp clicks also show in Analytics)
  window.gtag('event', 'whatsapp_click', {
    click_location: location,
  })
}
