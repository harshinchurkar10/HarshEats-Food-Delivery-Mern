import React from 'react'
import './Navbar.css'
import { assets } from './../../assets/assets';

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className='navbar-header'>
          <h1 className='navbar-title'>HarshEats Admin Panel</h1>
        </div>
        <div className="profile-avatar">
          <span>Admin</span>
        </div>
    </div>
  )
}

export default Navbar