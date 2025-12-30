import React from 'react'
import img1 from '../../../assets/images/Discover/img (4).jpg'
const AboutTheShop = () => {
  return (
    <div className='container mt-5'>
        <div className='row'>
            <div className='col-md-10 offset-md-1'>
                <div className='about-text'>
                    <h1>About</h1>
                    <p>Established in 2016, The House Of Flowers embarked on a mission to rejuvenate 
                    the cherished tradition of gifting flowers, infusing it with romance and joy. Guided 
                    by values of transparency, responsibility, and simplicity, we craft authentic moments 
                    of emotional resonance for our customers. Our commitment extends to forging purposeful 
                    bonds with likeminded farmers and florists, empowering their growth, all while 
                    minimizing waste in our journey.</p>
                    <div className='about-img'>
                        <img src={img1} alt='img1' />
                        <h5>FOUNDER & CEO</h5>
                    </div>
                    <p>Zehra Azmat's fervor for innovative enterprises, captivating brands, and 
                    meaningful gestures led her to establish House Of Flowers—a culmination of her 
                    passions. With a background rooted in the Floral Art Society Of Pakistan (FASP) - 
                    Lahore Chapter since 2001, Zehra's journey included representing Pakistan in 
                    numerous Floral Art Competitions. Her accolades in diverse categories like Day 
                    Dream and Magic World underscore her creative prowess</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AboutTheShop
