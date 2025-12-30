import React from 'react'
import img9 from '../../../assets/images/Home/img-9.jpg'
import img10 from '../../../assets/images/Home/img-10.jpg'
import img11 from '../../../assets/images/Home/img-11.jpg'
import img12 from '../../../assets/images/Home/img-12.jpg'
import img13 from '../../../assets/images/Home/img-13.jpg'
import { Link } from 'react-router-dom'

const Express = () => {
  return (
    <div className='express'>
        <div className='express-text'>
            <h1>Express yourself with</h1>
            <p>
                Captivating Gifts: Elegance and Enchantment in Every Gesture
            </p>
            <div className='express-container-fluid'>
                <div className='express-row row g-0'>
                    <div className='col'>
                        <img src={img9} alt='img9' />
                    </div>
                    <div className='col'>
                        <img src={img10} alt='img10' />
                    </div>
                    <div className='col'>
                        <img src={img11} alt='img11' />
                    </div>
                    <div className='col'>
                        <img src={img12} alt='img12' />
                    </div>
                    <div className='col link-img'>
                        <Link to={"/cupcakes"}><img src={img13} alt='img13' /></Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Express