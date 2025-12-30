import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../Utility/Button';
import bannerimg from '../../assets/images/Happy Birthday/banner.jpg'
import img1 from '../../assets/images/Happy Birthday/img (1).jpg';
import img2 from '../../assets/images/Happy Birthday/img (2).jpg';
import img3 from '../../assets/images/Happy Birthday/img (3).jpg';
import img4 from '../../assets/images/Happy Birthday/img (4).jpg';
import img5 from '../../assets/images/Happy Birthday/img (5).jpg';
import img6 from '../../assets/images/Happy Birthday/img (6).jpg';
import img7 from '../../assets/images/Happy Birthday/img (7).jpg';
import img8 from '../../assets/images/Happy Birthday/img (8).jpg';
import img9 from '../../assets/images/Happy Birthday/img (9).jpg';
import img10 from '../../assets/images/Happy Birthday/img (10).jpg';
import img11 from '../../assets/images/Happy Birthday/img (11).jpg';
import img12 from '../../assets/images/Happy Birthday/img (12).jpg';
import img13 from '../../assets/images/Happy Birthday/img (13).jpg';
import img14 from '../../assets/images/Happy Birthday/img (14).jpg';
import img15 from '../../assets/images/Happy Birthday/img (15).jpg';
import img16 from '../../assets/images/Happy Birthday/img (16).jpg';
import RecentlyViewed from '../../Utility/RecentlyViewed';
import Discover from '../../Utility/Discover';
const products = [
  {
    image1: img1,
    image2: img2,
    title: 'Majestic Medley',
    price: '4,999 PKR',
    link: '/majestic-medley'
  },
  {
    image1: img3,
    image2: img4,
    title: 'Winter Fresh',
    price: '15,899 PKR',
    link: '/winterfresh'
  },
  {
    image1: img5,
    image2: img6,
    title: 'Lavish Luster',
    price: '6,550 PKR',
    link: '/lavish-luster'
  },
  {
    image1: img7,
    image2: img8,
    title: 'Winter Whispers',
    price: '4,599 PKR',
    link: '/winter-whisper'
  },
  {
    image1: img9,
    image2: img10,
    title: 'Summer Fresh Cupcakes',
    price: '5,699 PKR - 10,499 PKR',
    link: '/summer-fresh-cupcakes'
  },
  {
    image1: img11,
    image2: img12,
    title: 'XOXO',
    price: '10,999 PKR',
    link: '/xoxo'
  },
  {
    image1: img13,
    image2: img14,
    title: 'Its a Girl Cupcakes',
    price: '9,699 PKR',
    link: '/its-a-girl-cupcakes'
  },
  {
    image1: img15,
    image2: img16,
    title: 'Pink Rush',
    price: '23,099 PKR',
    link: '/pink-rush'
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

const HappyBirthDay = () => {
  return (
    <>
      <div className='all'>
        <div className='banner-img'>
          <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
          <h1>Happy Birthday</h1>
        </div>
        <div className='all-text'>
            <h3>Happy Birthday Bouquet With Gifts & Flowers</h3>
            <p>Flowers are a great gift for any occasion, and that includes birthdays. Giving someone 
            a bouquet of flowers is a lovely way to say "happy birthday" in a way that's both thoughtful 
            and beautiful. </p>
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

export default HappyBirthDay