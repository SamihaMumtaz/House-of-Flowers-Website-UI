import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../Utility/Button';
import bannerimg from '../../assets/images/Eid/banner.jpg'
import img1 from '../../assets/images/Eid/img (1).jpg';
import img2 from '../../assets/images/Eid/img (2).jpg';
import img3 from '../../assets/images/Eid/img (3).jpg';
import img4 from '../../assets/images/Eid/img (4).jpg';
import img5 from '../../assets/images/Eid/img (5).jpg';
import img6 from '../../assets/images/Eid/img (6).jpg';
import img7 from '../../assets/images/Eid/img (7).jpg';
import img8 from '../../assets/images/Eid/img (8).jpg';
import img9 from '../../assets/images/Eid/img (9).jpg';
import img10 from '../../assets/images/Eid/img (10).jpg';
import img11 from '../../assets/images/Eid/img (11).jpg';
import img12 from '../../assets/images/Eid/img (12).jpg';
import RecentlyViewed from '../../Utility/RecentlyViewed';
import Discover from '../../Utility/Discover';
const products = [
  {
    image1: img1,
    image2: img1,
    title: 'Festive Basket',
    price: '25,999 PKR',
    link: '/festive-basket'
  },
  {
    image1: img2,
    image2: img3,
    title: 'Eid Blessings',
    price: '7,999 PKR',
    link: '/eidblessings'
  },
  {
    image1: img4,
    image2: img5,
    title: 'A Little Something',
    price: '2,599 PKR',
    link: '/a-little-something'
  },
  {
    image1: img6,
    image2: img7,
    title: 'Beauty-Full',
    price: '6,499 PKR',
    link: '/beautyfull'
  },
  {
    image1: img8,
    image2: img8,
    title: 'Bliss',
    price: '24,999 PKR',
    link: '/bliss'
  },
  {
    image1: img9,
    image2: img9,
    title: 'Blush Allure',
    price: '7,249 PKR',
    link: '/blushallure'
  },
  {
    image1: img10,
    image2: img10,
    title: 'Ferrero Bouquet',
    price: '8,199 PKR',
    link: '/ferrero-bouquet'
  },
  {
    image1: img11,
    image2: img12,
    title: 'Always & Forever',
    price: '8,899 PKR',
    link: '/always-forever'
  },
];

const Product = ({ product }) => (
  <div className="col-lg-3 col-md-6 col-6 mb-4">
    <div className="image">
      <Link to={product.link}>
        <img src={product.image1} alt="" className="main-img" />
        <img src={product.image2} alt="" className="image-hover" />
      </Link>
      <div className="hover-button">
        <Link to={product.link}><Button text={"Add to Cart"} /></Link>
      </div>
      <div className="image-text text-left">
        <Link to={product.link}>{product.title}</Link>
        <Link to={product.link}><p>{product.price}</p></Link>
      </div>
    </div>
  </div>
);

const Eid = () => {
  return (
    <>
      <div className='all'>
        <div className='banner-img'>
          <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
          <h1>Eid Mubarak</h1>
        </div>
        <div className="all-container">
          <div className="container">
            <div className="row">
              {products.map((product, index) => (
                <Product key={index} product={product} />
              ))}
            </div>
          </div>
        </div> 
      </div>
      <RecentlyViewed />
      <Discover />
    </>
  )
}

export default Eid