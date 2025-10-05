import React from 'react'
import { FaEnvelope } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
function Footer() {
  return (
    <>
      <footer style={{ backgroundColor: '#056403f0', color: 'bisque', textAlign: 'center', padding: '20px 10px' }}>
        <h3>Contact Us</h3>
        <p><FaEnvelope />studentmanager@gmail.com</p>
        <p><FaPhoneAlt />+123 9857766510</p>

        <h4 style={{ marginTop: "20px" }}>Connect With Us</h4>
        <div style={{ fontSize: "24px", marginTop: "10px", gap: "15px", display: "inline-flex" }}>
          <FaWhatsapp />
          <FaInstagram />
          <FaLinkedin />
        </div>

        <p style={{ marginTop: "20px" }}>
          Designed & built with  using React
        </p>
      </footer>
    </>
  )
}

export default Footer