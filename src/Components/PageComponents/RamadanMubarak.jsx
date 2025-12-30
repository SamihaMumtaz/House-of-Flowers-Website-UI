import React from 'react'
import bannerimg from '../../assets/images/Ramadan Mubarak/banner.webp'
import RecentlyViewed from '../../Utility/RecentlyViewed';
import Discover from '../../Utility/Discover';

const RamadanMubarak = () => {
  return (
    <>
      <div className='all'>
        <div className='banner-img'>
          <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
        </div>
        <div className='all-text'>
            <h1>Ramadan Mubarak</h1>
            <h3>Sorry, there are no products in this collection</h3>
        </div>
      </div>
      <RecentlyViewed />
      <Discover />
    </>
  )
}

export default RamadanMubarak