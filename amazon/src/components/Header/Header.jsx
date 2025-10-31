import React from 'react'
import { Link } from 'react-router-dom'
function Header() {
  return (
    <div>
      Header
      <Link to="/">Home</Link>
      <Link to="/profile">Profile</Link>
      <Link to= "/service">Service</Link>  
      <Link to= "/about">About</Link> 
         <header class="header">
        <nav class="nav">
            <div class="nav-left">
                <h2>COOK</h2>
                <ul>
                    <li>Cooking Classes</li>
                    <li>Become a Chef</li>
                    <li>Group Cooking</li>
                </ul>
            </div>
            <div class="nav-right">
                <select name="" id="">
                    <option value="">KGZ</option>
                    <option value="">USD</option>
                    <option value="">RUS</option>
                </select>

                <select name="" id="">
                    <option value="">SOM</option>
                    <option value="">RUB</option>
                    <option value="">USD</option>
                </select>
                <button class="login">Login</button>
            </div>
        </nav>
    </header> 
                                                               
    </div>
  )
}

export default Header
