import React from 'react'
import bannerimg from '../../../assets/images/Home/banner.jpg'
const Banner = () => {
  return (
    <div className='main-banner-img'>
        <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
    </div>
  )
}

export default Banner
