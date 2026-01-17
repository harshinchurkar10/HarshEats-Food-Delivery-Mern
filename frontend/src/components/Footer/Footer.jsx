import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <h1 className="footer-logo">HarshEats</h1>
                <p>HarshEats is your favorite food delivery platform in Amravati, India. We bring the best local restaurants right to your doorstep with fast delivery, quality food, and exceptional service. Experience the taste of authentic cuisine from top-rated restaurants across the city.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+91 9999999999</li>
                    <li>support@harshseats.com</li>
                    <li>Amravati, Maharashtra, India</li>
                </ul>
            </div>
           
        </div>
        <hr />
        <p className="footer-copyright">
            Copyright 2024 &copy; HarshEats - All Rights Reserved. | Built on open-source MERN foundation
        </p>
    </div>
  )
}

export default Footer