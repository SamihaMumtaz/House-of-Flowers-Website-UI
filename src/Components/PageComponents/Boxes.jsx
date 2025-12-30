import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../Utility/Button';
import bannerimg from '../../assets/images/Boxes/banner.jpg'
import img1 from '../../assets/images/Boxes/img (1).jpg';
import img2 from '../../assets/images/Boxes/img (2).jpg';
import img3 from '../../assets/images/Boxes/img (3).png';
import img4 from '../../assets/images/Boxes/img (4).png';
import img5 from '../../assets/images/Boxes/img (5).jpg';
import img6 from '../../assets/images/Boxes/img (6).jpg';
import img7 from '../../assets/images/Boxes/img (7).jpg';
import img8 from '../../assets/images/Boxes/img (8).jpg';
import img9 from '../../assets/images/Boxes/img (9).jpg';
import img10 from '../../assets/images/Boxes/img (10).jpg';
import img11 from '../../assets/images/Boxes/img (11).jpg';
import img12 from '../../assets/images/Boxes/img (12).jpg';
import img13 from '../../assets/images/Boxes/img (13).jpg';
import img14 from '../../assets/images/Boxes/img (14).jpg';
import img15 from '../../assets/images/Boxes/img (15).jpg';
import img16 from '../../assets/images/Boxes/img (16).jpg';
import img17 from '../../assets/images/Boxes/img (17).jpg';
import img18 from '../../assets/images/Boxes/img (18).jpg';
import img19 from '../../assets/images/Boxes/img (19).jpg';
import img20 from '../../assets/images/Boxes/img (20).jpg';
import img21 from '../../assets/images/Boxes/img (21).jpg';
import img22 from '../../assets/images/Boxes/img (22).jpg';
import img23 from '../../assets/images/Boxes/img (23).jpg';
import img24 from '../../assets/images/Boxes/img (24).jpg';
import img25 from '../../assets/images/Boxes/img (25).jpg';
import img26 from '../../assets/images/Boxes/img (26).jpg';
import RecentlyViewed from '../../Utility/RecentlyViewed';
import Discover from '../../Utility/Discover';
const products = [
  {
    image1: img1,
    image2: img2,
    title: 'Cloud Nine',
    price: '9,499 PKR',
    link: '/cloud-nine'
  },
  {
    image1: img3,
    image2: img4,
    title: 'Gift Cards',
    price: '2,500 PKR - 15,000 PKR',
    link: '/gift-cards'
  },
  {
    image1: img5,
    image2: img5,
    title: 'Rustic Treat',
    price: '8,999 PKR',
    link: '/rustic-treat'
  },
  {
    image1: img6,
    image2: img6,
    title: 'Red Haven Treats',
    price: '9,999 PKR',
    link: '/red-haven-treats'
  },
  {
    image1: img7,
    image2: img7,
    title: 'Golden Reverie',
    price: '9,999 PKR',
    link: '/golden-reverie'
  },
  {
    image1: img8,
    image2: img8,
    title: 'Golden Treats',
    price: '11,999 PKR',
    link: '/golden-treats'
  },
  {
    image1: img9,
    image2: img9,
    title: 'Ivory Splendor',
    price: '13,999 PKR',
    link: '/ivory-splendor'
  },
  {
    image1: img10,
    image2: img11,
    title: 'Forever Floral Affair',
    price: '10,499 PKR',
    link: '/forever-floral-affair'
  },
  {
    image1: img12,
    image2: img13,
    title: 'Lavender Bliss Basket',
    price: '15,999 PKR',
    link: '/lavender-bliss-basket'
  },
  {
    image1: img14,
    image2: img14,
    title: 'Festive Basket',
    price: '25,999 PKR',
    link: '/festive-basket'
  },
  {
    image1: img15,
    image2: img15,
    title: 'Be my valentine',
    price: '9,455 PKR',
    link: '/be-my-valentine'
  },
  {
    image1: img16,
    image2: img17,
    title: 'Flora Fascination',
    price: '11,499 PKR - 12,999 PKR',
    link: '/flora-fascination'
  },
  {
    image1: img18,
    image2: img19,
    title: 'Viva Glam',
    price: '17,699 PKR - 18,699 PKR',
    link: '/viva-glam'
  },
  {
    image1: img20,
    image2: img21,
    title: 'Rosy Radiance',
    price: '20,499 PKR',
    link: '/rosy-radiance'
  },
  {
    image1: img22,
    image2: img23,
    title: 'Burst of Joy',
    price: '17,499 PKR',
    link: '/burst-of-joy'
  },
  {
    image1: img24,
    image2: img24,
    title: 'Bliss',
    price: '24,999 PKR',
    link: '/bliss'
  },
  {
    image1: img25,
    image2: img26,
    title: 'Sweet Affairs',
    price: '22,999 PKR',
    link: '/sweet-affairs'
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

const Boxes = () => {
  return (
    <>
      <div className='all'>
        <div className='banner-img'>
          <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
          <h1>Boxes</h1>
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

export default Boxes