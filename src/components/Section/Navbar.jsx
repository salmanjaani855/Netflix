import React from 'react'
import './Style.css'
import logo from  '../../assets/logo.svg'

const Navbar = () => {
  return (
    <>
        <div class="main">
      <nav>
        <span><img width="130" src={logo} alt="" /></span>
        <div>
          <button className="btn">English</button>
          <button className="btn btn-red-sm">Sign In</button>
        </div>
      </nav>

      <div className="box"></div>

      <div className="hero">
        <span>Unlimited movies, TV shows, and more</span>
        <span>Watch anywhere. Cancel anytime.</span>
        <span
          >Ready to watch? Enter your email to create or restart your
          membership.</span>

        <div className="hello">
          <input type="text" name="" id="" placeholder="Email Address" />
          <button className="btn btn-red">Get Started &gt;</button>
        </div>
      </div>

      <div class="separation"></div>
    </div>
    </>
  )
}

export default Navbar
