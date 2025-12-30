import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../Utility/Button';
import bannerimg from '../../assets/images/Happy Anniversary/banner.jpg'
import img1 from '../../assets/images/Happy Anniversary/img (1).jpg';
import img2 from '../../assets/images/Happy Anniversary/img (2).jpg';
import img3 from '../../assets/images/Happy Anniversary/img (3).jpg';
import img4 from '../../assets/images/Happy Anniversary/img (4).jpg';
import img5 from '../../assets/images/Happy Anniversary/img (5).jpg';
import img6 from '../../assets/images/Happy Anniversary/img (6).jpg';
import RecentlyViewed from '../../Utility/RecentlyViewed';
import Discover from '../../Utility/Discover';
const products = [
  {
    image1: img1,
    image2: img2,
    title: 'Lavish Luster',
    price: '6,550 PKR',
    link: '/lavish-luster'
  },
  {
    image1: img3,
    image2: img4,
    title: 'You Stole My Heart Cupcakes',
    price: '12,499 PKR',
    link: '/heart-cupcake'
  },
  {
    image1: img5,
    image2: img6,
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

const ExpressYourLove = () => {
  return (
    <>
      <div className='all'>
        <div className='banner-img'>
          <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
        </div>
        <div className='all-text'>
        <h1>Haapy Anniversary</h1>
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

export default ExpressYourLove