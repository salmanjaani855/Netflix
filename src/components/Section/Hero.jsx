import React from 'react'
import './Style.css'
import tv from '../../assets/tv.png'
import  netflix_video from '../../assets/Netflix-Pakistan.mp4'
import mobile  from '../../assets/mobile.jpg'
import kids from '../../assets/kids.png'

const Hero = () => {
  return (

    
    <div>
       <section className="first">
      <div>
        <span>Enjoy on your TV</span>
        <span
          >Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray
          players, and more.</span
        >
      </div>

      <div className="secimg">
        <img src={tv} alt="" />
        <video
          src={netflix_video}
          autoPlay
          loop
          muted
        ></video>
      </div>
    </section>
    <div className="separation"></div>

    <section className="first second">
      <div className="secimg">
        <img src={mobile} alt="" />
      </div>

      <div>
        <span>Download your shows to watch offline</span>
        <span
          >Save your favorites easily and always have something to watch.</span
        >
      </div>
    </section>

    <div className="separation"></div>

    <section className="first third">
      <div className="secimg">
        <img src={kids} alt="" />
      </div>
      <div>
        <span>Create profiles for kids</span>
        <span
          >Send kids on adventures with their favorite characters in a space
          made just for them—free with your membership.</span
        >
      </div>
    </section>

    <div className="separation"></div>

    <section className="faq">
      <h2>Frequently Asked Question</h2>
      <div className="faqbox">
        <span>What IS Netflix?</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="white"
        >
          <path
            d="M12 4V20M20 12H4"
            stroke="#000000"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <div className="faqbox">
        <span>How much does Netflix Cost?</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="white"
        >
          <path
            d="M12 4V20M20 12H4"
            stroke="#000000"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <div className="faqbox">
        <span>Where Can I Watch ON Netflix?</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="white"
        >
          <path
            d="M12 4V20M20 12H4"
            stroke="#000000"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <div className="faqbox">
        <span>What can I watch?</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="white"
        >
          <path
            d="M12 4V20M20 12H4"
            stroke="#000000"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <div className="faqbox">
        <span>Is Netflix good For kids?</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="white"
        >
          <path
            d="M12 4V20M20 12H4"
            stroke="#000000"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </section>

    <div className="separation"></div>
    </div>
  )
}

export default Hero
