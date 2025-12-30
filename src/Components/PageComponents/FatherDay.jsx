import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../Utility/Button';
import bannerimg from '../../assets/images/Father Day/banner.jpg'
import img1 from '../../assets/images/Father Day/img (1).jpg';
import img2 from '../../assets/images/Father Day/img (2).jpg';
import img3 from '../../assets/images/Father Day/img (3).jpg';
import img4 from '../../assets/images/Father Day/img (4).jpg';
import img5 from '../../assets/images/Father Day/img (5).jpg';
import img6 from '../../assets/images/Father Day/img (6).jpg';
import img7 from '../../assets/images/Father Day/img (7).jpg';
import img8 from '../../assets/images/Father Day/img (8).jpg';
import img9 from '../../assets/images/Father Day/img (9).jpg';
import img10 from '../../assets/images/Father Day/img (10).jpg';
import img11 from '../../assets/images/Father Day/img (11).jpg';
import RecentlyViewed from '../../Utility/RecentlyViewed';
import Discover from '../../Utility/Discover';
const products = [
  {
    image1: img1,
    image2: img2,
    title: 'Father\'s Pride',
    price: '6,999 PKR',
    link: '/fathers-pride'
  },
  {
    image1: img3,
    image2: img3,
    title: 'White & Gold Theme Cupcakes',
    price: '5,799 PKR',
    link: '/white-gold-theme-cupcakes'
  },
  {
    image1: img4,
    image2: img5,
    title: 'Super Dad',
    price: '3,799 PKR',
    link: '/supperdad'
  },
  {
    image1: img6,
    image2: img6,
    title: 'Golden Treats',
    price: '11,999 PKR',
    link: '/golden-treats'
  },
  {
    image1: img7,
    image2: img7,
    title: 'Ivory Splendor',
    price: '13,999 PKR',
    link: '/ivory-splendor'
  },
  {
    image1: img8,
    image2: img9,
    title: 'Love You Dad',
    price: '5,799 PKR',
    link: '/love-you-dad'
  },
  {
    image1: img10,
    image2: img11,
    title: 'Father\'s Day All Buttercream Cupcakes',
    price: '5,799 PKR',
    link: '/father-day-all-buttercream-cupcakes'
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

const FatherDay = () => {
  return (
    <>
      <div className='all'>
        <div className='banner-img'>
          <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
          <h1>Father's Day</h1>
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

export default FatherDay