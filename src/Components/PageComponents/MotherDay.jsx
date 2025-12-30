import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../Utility/Button';
import bannerimg from '../../assets/images/Mother Day/banner.jpg'
import img1 from '../../assets/images/Mother Day/img (1).jpg';
import img2 from '../../assets/images/Mother Day/img (2).jpg';
import img3 from '../../assets/images/Mother Day/img (3).jpg';
import img4 from '../../assets/images/Mother Day/img (4).jpg';
import img5 from '../../assets/images/Mother Day/img (5).jpg';
import img6 from '../../assets/images/Mother Day/img (6).jpg';
import img7 from '../../assets/images/Mother Day/img (7).jpg';
import img8 from '../../assets/images/Mother Day/img (8).jpg';
import img9 from '../../assets/images/Mother Day/img (9).jpg';
import img10 from '../../assets/images/Mother Day/img (10).jpg';
import img11 from '../../assets/images/Mother Day/img (11).jpg';
import img12 from '../../assets/images/Mother Day/img (12).jpg';
import img13 from '../../assets/images/Mother Day/img (13).jpg';
import RecentlyViewed from '../../Utility/RecentlyViewed';
import Discover from '../../Utility/Discover';
const products = [
  {
    image1: img1,
    image2: img2,
    title: 'Blooms of Love',
    price: '9,799 PKR',
    link: '/blooms-of-love'
  },
  {
    image1: img3,
    image2: img4,
    title: 'Petal Pink Prism',
    price: '11,799 PKR',
    link: '/petal-pink-prism'
  },
  {
    image1: img5,
    image2: img6,
    title: 'Lavender Bliss Basket',
    price: '15,999 PKR',
    link: '/lavender-bliss-basket'
  },
  {
    image1: img7,
    image2: img8,
    title: 'Forever Floral Affair',
    price: '10,499 PKR',
    link: '/forever-floral-affair'
  },
  {
    image1: img9,
    image2: img10,
    title: 'Pastel Hues Cupcakes',
    price: '5,999 PKR - 12,499 PKR',
    link: '/pastel-hues-cupcakes'
  },
  {
    image1: img11,
    image2: img11,
    title: 'Cupcakes Flower Bunch (Large)',
    price: '12,899 PKR',
    link: '/cupckaes-flower-bunch-large'
  },
  {
    image1: img12,
    image2: img13,
    title: 'Sweet Pink Symphony',
    price: '8,499 PKR',
    link: '/sweete-pink-symphony'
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

const MotherDay = () => {
  return (
    <>
      <div className='all'>
        <div className='banner-img'>
          <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
          <h1>Mothers Day</h1>
        </div>
        <div className='all-text'>
            <p>This Mother's Day, show your mom you care with a gift that's both thoughtful and 
            delightful. Surprise your mother with the best bouquet in town.</p>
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

export default MotherDay