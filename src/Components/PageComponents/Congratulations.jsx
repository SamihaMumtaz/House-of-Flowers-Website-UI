import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../Utility/Button';
import bannerimg from '../../assets/images/Congratulations/banner.jpg'
import img1 from '../../assets/images/Congratulations/img (1).jpg';
import img2 from '../../assets/images/Congratulations/img (2).jpg';
import img3 from '../../assets/images/Congratulations/img (3).jpg';
import img4 from '../../assets/images/Congratulations/img (4).jpg';
import img5 from '../../assets/images/Congratulations/img (5).jpg';
import img6 from '../../assets/images/Congratulations/img (6).jpg';
import img7 from '../../assets/images/Congratulations/img (7).jpg';
import img8 from '../../assets/images/Congratulations/img (8).jpg';
import img9 from '../../assets/images/Congratulations/img (9).jpg';
import img10 from '../../assets/images/Congratulations/img (10).jpg';
import RecentlyViewed from '../../Utility/RecentlyViewed';
import Discover from '../../Utility/Discover';
const products = [
  {
    image1: img1,
    image2: img2,
    title: 'Violet Cupcakes',
    price: '9,199 PKR - 11,599',
    link: '/violet-cupcakes'
  },
  {
    image1: img3,
    image2: img4,
    title: 'Glow',
    price: '13,999 PKR - 45,999 PKR',
    link: '/glow'
  },
  {
    image1: img5,
    image2: img6,
    title: 'Cloud Nine',
    price: '9,499 PKR',
    link: '/cloud-nine'
  },
  {
    image1: img7,
    image2: img8,
    title: 'Blush',
    price: '14,499 PKR',
    link: '/blush'
  },
  {
    image1: img9,
    image2: img10,
    title: 'Floral Imprints',
    price: '8,199 PKR',
    link: '/floral-imprints'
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

const Congratulations = () => {
  return (
    <>
      <div className='all'>
        <div className='banner-img'>
          <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
        </div>
        <div className='all-text'>
          <h1>Congratulations</h1>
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

export default Congratulations