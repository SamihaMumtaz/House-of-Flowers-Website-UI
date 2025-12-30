import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../Utility/Button';
import bannerimg from '../../assets/images/Get Well Soon/banner.jpg'
import img1 from '../../assets/images/Get Well Soon/img (1).jpg';
import img2 from '../../assets/images/Get Well Soon/img (2).jpg';
import img3 from '../../assets/images/Get Well Soon/img (3).jpg';
import img4 from '../../assets/images/Get Well Soon/img (4).jpg';
import img5 from '../../assets/images/Get Well Soon/img (5).jpg';
import img6 from '../../assets/images/Get Well Soon/img (6).jpg';
import img7 from '../../assets/images/Get Well Soon/img (7).jpg';
import img8 from '../../assets/images/Get Well Soon/img (8).jpg';
import img9 from '../../assets/images/Get Well Soon/img (9).jpg';
import img10 from '../../assets/images/Get Well Soon/img (10).jpg';
import img11 from '../../assets/images/Get Well Soon/img (11).jpg';
import img12 from '../../assets/images/Get Well Soon/img (12).jpg';
import img13 from '../../assets/images/Get Well Soon/img (13).jpg';
import img14 from '../../assets/images/Get Well Soon/img (14).jpg';
import RecentlyViewed from '../../Utility/RecentlyViewed';
import Discover from '../../Utility/Discover';
const products = [
  {
    image1: img1,
    image2: img2,
    title: 'White Wonders',
    price: '6,299 PKR',
    link: '/whitewonders'
  },
  {
    image1: img3,
    image2: img4,
    title: 'External Love',
    price: '7,899 PKR',
    link: '/external-love'
  },
  {
    image1: img5,
    image2: img6,
    title: 'Moments Cupcakes',
    price: '5,699 PKR - 10,499 PKR',
    link: '/moment-cupcakes'
  },
  {
    image1: img7,
    image2: img8,
    title: 'Wanderlust',
    price: '6,849 PKR',
    link: '/wanderlust'
  },
  {
    image1: img9,
    image2: img10,
    title: 'Glow',
    price: '13,999 PKR - 45,999 PKR',
    link: '/glow'
  },
  {
    image1: img11,
    image2: img12,
    title: 'Cloud Nine',
    price: '9,499 PKR',
    link: '/cloud-nine'
  },
  {
    image1: img13,
    image2: img14,
    title: 'Sweet Tokens Cupcakes',
    price: '6,899 PKR',
    link: '/sweet-tokens-cupcakes'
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

const GetWellSoon = () => {
  return (
    <>
      <div className='all'>
        <div className='banner-img'>
          <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
        </div>
        <div className='all-text'>
          <h1>Get Well Soon</h1>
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

export default GetWellSoon