import React from 'react'
import { Link } from 'react-router-dom'
import { FaHeart } from "react-icons/fa";
import { SlBasket } from "react-icons/sl";
import { PiUserCircleFill } from "react-icons/pi";
function Header() {
  return (
    <div>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/service">Service</Link>
      <Link to="/profile">Profile</Link>

      <div className='log'>

      <FaHeart className='block' />
      <SlBasket className='block' />
      <PiUserCircleFill className='block'  />
      </div>
    </div>
  )
}

export default Header
