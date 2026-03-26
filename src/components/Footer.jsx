import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram, FaWhatsapp, FaFacebook } from 'react-icons/fa'

export default function Footer(){
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = () => {
    if(email){
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer style={styles.footer}>

      {/* TOP SECTION */}
      <div style={styles.top}>

        {/* BRAND */}
        <div style={styles.section}>
          <h2 style={styles.logo}>🧵 LeatherCraft</h2>
          <p style={styles.text}>
            Crafted in Leather. Built to Last.  
            <br/>Timeless style that grows with you.
          </p>
        </div>

        {/* LINKS */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Explore</h3>
          <ul style={styles.list}>
            <li><Link to="/products" style={styles.link}>Shop</Link></li>
            <li><Link to="/about" style={styles.link}>About</Link></li>
            <li><Link to="/contact" style={styles.link}>Contact</Link></li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Support</h3>
          <ul style={styles.list}>
            <li><Link to="/faqs" style={styles.link}>FAQs</Link></li>
            <li><Link to="/shipping" style={styles.link}>Shipping</Link></li>
            <li><Link to="/privacy" style={styles.link}>Privacy</Link></li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Stay Updated</h3>
          <p style={{fontSize:'12px'}}>Get offers & updates</p>

          {subscribed ? (
            <p style={{color:'lightgreen'}}>✅ Subscribed!</p>
          ) : (
            <div style={styles.subscribeBox}>
              <input 
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                style={styles.input}
              />
              <button onClick={handleSubscribe} style={styles.subscribeBtn}>
                →
              </button>
            </div>
          )}
        </div>

      </div>

      {/* DIVIDER */}
      <div style={styles.divider}></div>

      {/* BOTTOM */}
      <div style={styles.bottom}>
        <p>© 2026 LeatherCraft | Made with ❤️</p>

        <div style={styles.socials}>
          <a href="#" style={styles.icon}><FaInstagram /></a>
          <a href="#" style={styles.icon}><FaWhatsapp /></a>
          <a href="#" style={styles.icon}><FaFacebook /></a>
        </div>
      </div>

    </footer>
  )
}

const styles = {
  footer: {
    marginTop: "30px",
    padding: "25px 15px",
    background: "#2c1b18",
    color: "white"
  },
  top: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "space-between"
  },
  section: {
    minWidth: "150px",
    flex: 1
  },
  logo: {
    fontSize: "20px"
  },
  heading: {
    fontSize: "16px",
    marginBottom: "8px"
  },
  text: {
    fontSize: "12px",
    color: "#ccc"
  },
  list: {
    listStyle: "none",
    padding: 0,
    lineHeight: "1.8",
    fontSize: "13px"
  },
  link: {
    color: "#ddd",
    textDecoration: "none"
  },
  subscribeBox: {
    display: "flex",
    marginTop: "8px"
  },
  input: {
    padding: "6px",
    fontSize: "12px",
    border: "none",
    outline: "none",
    width: "120px",
    borderRadius: "4px 0 0 4px"
  },
  subscribeBtn: {
    padding: "6px 10px",
    background: "#6d4c41",
    border: "none",
    color: "white",
    cursor: "pointer",
    borderRadius: "0 4px 4px 0"
  },
  divider: {
    margin: "20px 0",
    height: "1px",
    background: "rgba(255,255,255,0.15)"
  },
  bottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    fontSize: "12px"
  },
  socials: {
    display: "flex",
    gap: "10px"
  },
  icon: {
    fontSize: "16px",
    color: "#ddd",
    transition: "0.3s"
  }
}