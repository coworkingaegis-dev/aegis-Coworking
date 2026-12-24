// import { Helmet } from 'react-helmet-async'
// import { useEffect, useState } from 'react'
// import { supabase } from '../supabaseClient'
// import Footer from '../components/Footer'

// function Admin() {
//   const [session, setSession] = useState(null)
//   const [authLoading, setAuthLoading] = useState(true)
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [showPassword, setShowPassword] = useState(false)
//   const [loginError, setLoginError] = useState(null)
//   const [loggingIn, setLoggingIn] = useState(false)

//   const [inquiries, setInquiries] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)

//   useEffect(() => {
//     supabase.auth.getSession().then(({ data: { session } }) => {
//       setSession(session)
//       setAuthLoading(false)
//     })

//     const { data: { subscription } } = supabase.auth.onAuthStateChange(
//       (_event, session) => setSession(session)
//     )

//     return () => subscription.unsubscribe()
//   }, [])

//   useEffect(() => {
//     if (session) fetchInquiries()
//   }, [session])

//   const handleLogin = async (e) => {
//     e.preventDefault()
//     setLoginError(null)
//     setLoggingIn(true)
//     const { error } = await supabase.auth.signInWithPassword({ email, password })
//     if (error) setLoginError(error.message)
//     setLoggingIn(false)
//   }

//   const handleLogout = async () => {
//     await supabase.auth.signOut()
//   }

//   const fetchInquiries = async () => {
//     setLoading(true)
//     const { data, error } = await supabase
//       .from('inquiries')
//       .select('*')
//       .order('created_at', { ascending: false })
//     if (error) {
//       console.error(error)
//       setError(error.message)
//     } else {
//       setInquiries(data)
//     }
//     setLoading(false)
//   }

//   const formatDate = (dateStr) => {
//     const date = new Date(dateStr)
//     return date.toLocaleString('en-GB', {
//       day: '2-digit',
//       month: 'short',
//       year: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit',
//     })
//   }

//   const labelMap = {
//     'dedicated-desk-adgm': 'Dedicated Desk ADGM',
//     'virtual-office': 'Virtual Office',
//     'private-office': 'Private Office',
//     'meeting-room': 'Meeting Room',
//   }

//   // still checking for an existing session
//   if (authLoading) {
//     return (
//       <div className="App">
//         <Helmet>
//           <meta name="robots" content="noindex, nofollow" />
//           <title>Admin | Aegis Coworking</title>
//         </Helmet>
//         <section className="admin-section">
//           <p className="admin-status">Checking session...</p>
//         </section>
//         <Footer />
//       </div>
//     )
//   }

//   // not logged in -> show login form instead of the table
//   if (!session) {
//     return (
//       <div className="App">
//         <Helmet>
//           <meta name="robots" content="noindex, nofollow" />
//           <title>Admin Login | Aegis Coworking</title>
//         </Helmet>
//         <section
//           className="admin-section"
//           style={{
//             display: 'flex',
//             justifyContent: 'center',
//             paddingTop: 60,
//             paddingBottom: 60,
//           }}
//         >
//           <div
//             style={{
//               width: '100%',
//               maxWidth: 380,
//               background: '#fff',
//               borderRadius: 12,
//               boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
//               padding: '36px 32px',
//             }}
//           >
//             <div style={{ textAlign: 'center', marginBottom: 24 }}>
//               <span className="contact-eyebrow">ADMIN</span>
//               <h1 style={{ margin: '8px 0 0' }}>Login</h1>
//             </div>

//             <form onSubmit={handleLogin}>
//               <div style={{ marginBottom: 16 }}>
//                 <label
//                   htmlFor="admin-email"
//                   style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14 }}
//                 >
//                   Email
//                 </label>
//                 <input
//                   id="admin-email"
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   style={{
//                     width: '100%',
//                     padding: '10px 12px',
//                     border: '1px solid #ddd',
//                     borderRadius: 6,
//                     fontSize: 14,
//                     boxSizing: 'border-box',
//                   }}
//                 />
//               </div>

//               <div style={{ marginBottom: 24 }}>
//                 <label
//                   htmlFor="admin-password"
//                   style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14 }}
//                 >
//                   Password
//                 </label>
//                 <div style={{ position: 'relative' }}>
//                   <input
//                     id="admin-password"
//                     type={showPassword ? 'text' : 'password'}
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                     style={{
//                       width: '100%',
//                       padding: '10px 40px 10px 12px',
//                       border: '1px solid #ddd',
//                       borderRadius: 6,
//                       fontSize: 14,
//                       boxSizing: 'border-box',
//                     }}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword((prev) => !prev)}
//                     aria-label={showPassword ? 'Hide password' : 'Show password'}
//                     style={{
//                       position: 'absolute',
//                       right: 8,
//                       top: '50%',
//                       transform: 'translateY(-50%)',
//                       background: 'none',
//                       border: 'none',
//                       padding: 4,
//                       cursor: 'pointer',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       color: '#666',
//                     }}
//                   >
//                     {showPassword ? (
//                       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                         <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
//                         <line x1="1" y1="1" x2="23" y2="23" />
//                       </svg>
//                     ) : (
//                       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                         <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                         <circle cx="12" cy="12" r="3" />
//                       </svg>
//                     )}
//                   </button>
//                 </div>
//               </div>

//               {loginError && (
//                 <p className="admin-status error" style={{ marginBottom: 16 }}>
//                   {loginError}
//                 </p>
//               )}

//               <button
//                 type="submit"
//                 className="btn-send-v2"
//                 disabled={loggingIn}
//                 style={{ width: '100%', padding: '12px', fontWeight: 600 }}
//               >
//                 {loggingIn ? 'Logging in...' : 'Log in'}
//               </button>
//             </form>
//           </div>
//         </section>
//         <Footer />
//       </div>
//     )
//   }
//   // logged in -> your original admin table, unchanged
//   return (
//     <div className="App">
//       <Helmet>
//         <meta name="robots" content="noindex, nofollow" />
//         <title>Admin | Aegis Coworking</title>
//       </Helmet>
//       <section className="admin-section">
//         <div className="admin-header">
//           <div>
//             <span className="contact-eyebrow">ADMIN</span>
//             <h1>Inquiries</h1>
//             <p className="contact-subtitle" style={{ margin: 0 }}>
//               {inquiries.length} total submission{inquiries.length !== 1 ? 's' : ''}
//             </p>
//           </div>
//           <div style={{ display: 'flex', gap: 8 }}>
//             <button className="btn-send-v2" onClick={fetchInquiries}>
//               Refresh
//             </button>
//             <button className="btn-send-v2" onClick={handleLogout}>
//               Log out
//             </button>
//           </div>
//         </div>
//         {loading && <p className="admin-status">Loading inquiries...</p>}
//         {error && <p className="admin-status error">Error: {error}</p>}
//         {!loading && !error && inquiries.length === 0 && (
//           <p className="admin-status">No inquiries yet.</p>
//         )}
//         {!loading && !error && inquiries.length > 0 && (
//           <div className="admin-table-wrap">
//             <table className="admin-table">
//               <thead>
//                 <tr>
//                   <th>Date</th>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Contact Number</th>
//                   <th>Company</th>
//                   <th>Interested In</th>
//                   <th>Message</th>
//                   <th>Agreed</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {inquiries.map((row) => (
//                   <tr key={row.id}>
//                     <td>{formatDate(row.created_at)}</td>
//                     <td>{row.name}</td>
//                     <td>{row.email}</td>
//                     <td>{row.contact_number}</td>
//                     <td>{row.company_name || '—'}</td>
//                     <td>
//                       <span className="admin-tag">
//                         {labelMap[row.interested_in] || row.interested_in}
//                       </span>
//                     </td>
//                     <td className="admin-message-cell">{row.message}</td>
//                     <td>{row.agreed_to_terms ? '✓' : '—'}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </section>
//       <Footer />
//     </div>
//   )
// }

// export default Admin
















// import { Helmet } from 'react-helmet-async'
// import { useEffect, useState } from 'react'
// import { supabase } from '../supabaseClient'
// import Navbar from '../components/Navbar'
// import Footer from '../components/Footer'

// function Admin() {
//   const [inquiries, setInquiries] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)

//   useEffect(() => {
//     fetchInquiries()
//   }, [])

//   const fetchInquiries = async () => {
//     setLoading(true)
//     const { data, error } = await supabase
//       .from('inquiries')
//       .select('*')
//       .order('created_at', { ascending: false })

//     if (error) {
//       console.error(error)
//       setError(error.message)
//     } else {
//       setInquiries(data)
//     }
//     setLoading(false)
//   }

//   const formatDate = (dateStr) => {
//     const date = new Date(dateStr)
//     return date.toLocaleString('en-GB', {
//       day: '2-digit',
//       month: 'short',
//       year: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit',
//     })
//   }

//   const labelMap = {
//     'dedicated-desk-adgm': 'Dedicated Desk ADGM',
//     'virtual-office': 'Virtual Office',
//     'private-office': 'Private Office',
//     'meeting-room': 'Meeting Room',
//   }

//   return (
//     <div className="App">
//       <Helmet>
//         <meta name="robots" content="noindex, nofollow" />
//         <title>Admin | Aegis Coworking</title>
//       </Helmet>

//       <Navbar />

//       <section className="admin-section">
//         <div className="admin-header">
//           <div>
//             <span className="contact-eyebrow">ADMIN</span>
//             <h1>Inquiries</h1>
//             <p className="contact-subtitle" style={{ margin: 0 }}>
//               {inquiries.length} total submission{inquiries.length !== 1 ? 's' : ''}
//             </p>
//           </div>
//           <button className="btn-send-v2" onClick={fetchInquiries}>
//             Refresh
//           </button>
//         </div>

//         {loading && <p className="admin-status">Loading inquiries...</p>}
//         {error && <p className="admin-status error">Error: {error}</p>}

//         {!loading && !error && inquiries.length === 0 && (
//           <p className="admin-status">No inquiries yet.</p>
//         )}

//         {!loading && !error && inquiries.length > 0 && (
//           <div className="admin-table-wrap">
//             <table className="admin-table">
//               <thead>
//                 <tr>
//                   <th>Date</th>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Contact Number</th>
//                   <th>Company</th>
//                   <th>Interested In</th>
//                   <th>Message</th>
//                   <th>Agreed</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {inquiries.map((row) => (
//                   <tr key={row.id}>
//                     <td>{formatDate(row.created_at)}</td>
//                     <td>{row.name}</td>
//                     <td>{row.email}</td>
//                     <td>{row.contact_number}</td>
//                     <td>{row.company_name || '—'}</td>
//                     <td>
//                       <span className="admin-tag">
//                         {labelMap[row.interested_in] || row.interested_in}
//                       </span>
//                     </td>
//                     <td className="admin-message-cell">{row.message}</td>
//                     <td>{row.agreed_to_terms ? '✓' : '—'}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </section>

//       <Footer />
//     </div>
//   )
// }

// export default Admin









import { Helmet } from 'react-helmet-async'
import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import Footer from '../components/Footer'

function Admin() {
  const [session, setSession] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState(null)
  const [loggingIn, setLoggingIn] = useState(false)

  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setAuthLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => setSession(session)
    )

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (session) fetchInquiries()
  }, [session])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError(null)
    setLoggingIn(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setLoginError(error.message)
    setLoggingIn(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  const fetchInquiries = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) {
      console.error(error)
      setError(error.message)
    } else {
      setInquiries(data)
    }
    setLoading(false)
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const labelMap = {
    'dedicated-desk-adgm': 'Dedicated Desk ADGM',
    'flexi-desk': 'Flexi Desk',
    'virtual-office': 'Virtual Office',
    'private-office': 'Private Office',
    'meeting-room': 'Meeting Room',
  }

  // still checking for an existing session
  if (authLoading) {
    return (
      <div className="App">
        <Helmet>
          <meta name="robots" content="noindex, nofollow" />
          <title>Admin | Aegis Coworking</title>
        </Helmet>
        <section className="admin-section">
          <p className="admin-status">Checking session...</p>
        </section>
        <Footer />
      </div>
    )
  }

  // not logged in -> show login form instead of the table
  if (!session) {
    return (
      <div className="App">
        <Helmet>
          <meta name="robots" content="noindex, nofollow" />
          <title>Admin Login | Aegis Coworking</title>
        </Helmet>
        <section
          className="admin-section"
          style={{
            display: 'flex',
            justifyContent: 'center',
            paddingTop: 60,
            paddingBottom: 60,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 380,
              background: '#fff',
              borderRadius: 12,
              boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
              padding: '36px 32px',
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <span className="contact-eyebrow">ADMIN</span>
              <h1 style={{ margin: '8px 0 0' }}>Login</h1>
            </div>

            <form onSubmit={handleLogin}>
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="admin-email"
                  style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14 }}
                >
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid #ddd',
                    borderRadius: 6,
                    fontSize: 14,
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ marginBottom: 24 }}>
                <label
                  htmlFor="admin-password"
                  style={{ display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14 }}
                >
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 40px 10px 12px',
                      border: '1px solid #ddd',
                      borderRadius: 6,
                      fontSize: 14,
                      boxSizing: 'border-box',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: 8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      padding: 4,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#666',
                    }}
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <p className="admin-status error" style={{ marginBottom: 16 }}>
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="btn-send-v2"
                disabled={loggingIn}
                style={{ width: '100%', padding: '12px', fontWeight: 600 }}
              >
                {loggingIn ? 'Logging in...' : 'Log in'}
              </button>
            </form>
          </div>
        </section>
        <Footer />
      </div>
    )
  }
  // logged in -> your original admin table, unchanged
  return (
    <div className="App">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
        <title>Admin | Aegis Coworking</title>
      </Helmet>
      <section className="admin-section">
        <div className="admin-header">
          <div>
            <span className="contact-eyebrow">ADMIN</span>
            <h1>Inquiries</h1>
            <p className="contact-subtitle" style={{ margin: 0 }}>
              {inquiries.length} total submission{inquiries.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn-send-v2" onClick={fetchInquiries}>
              Refresh
            </button>
            <button className="btn-send-v2" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </div>
        {loading && <p className="admin-status">Loading inquiries...</p>}
        {error && <p className="admin-status error">Error: {error}</p>}
        {!loading && !error && inquiries.length === 0 && (
          <p className="admin-status">No inquiries yet.</p>
        )}
        {!loading && !error && inquiries.length > 0 && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Contact Number</th>
                  <th>Company</th>
                  <th>Interested In</th>
                  <th>Message</th>
                  <th>Agreed</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((row) => (
                  <tr key={row.id}>
                    <td>{formatDate(row.created_at)}</td>
                    <td>{row.name}</td>
                    <td>{row.email}</td>
                    <td>{row.contact_number}</td>
                    <td>{row.company_name || '—'}</td>
                    <td>
                      <span className="admin-tag">
                        {labelMap[row.interested_in] || row.interested_in}
                      </span>
                    </td>
                    <td className="admin-message-cell">{row.message}</td>
                    <td>{row.agreed_to_terms ? '✓' : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <Footer />
    </div>
  )
}

export default Admin
