import React from 'react'
import { Link, Outlet} from 'react-router-dom'
function Profile() {
  return (
    <div className='profile'>
     <div className='sidebar'>
      <Link to="accout">My accout</Link>
      <Link to="contact">Contact</Link>
     </div>
     <div className='main'>
      <Outlet />
     </div>
      
      Profile
    </div>
  ) 
}

export default Profile
