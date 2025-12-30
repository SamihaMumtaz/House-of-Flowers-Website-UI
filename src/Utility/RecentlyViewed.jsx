import React from 'react';
import { Link } from 'react-router-dom';
import img1 from '../assets/images/Recently Viewed/img (1).jpg';
import img2 from '../assets/images/Recently Viewed/img (2).jpg';
import img3 from '../assets/images/Recently Viewed/img (3).jpg';
import img4 from '../assets/images/Recently Viewed/img (4).jpg';
import img5 from '../assets/images/Recently Viewed/img (5).jpg';
import img6 from '../assets/images/Recently Viewed/img (6).jpg';
import img7 from '../assets/images/Recently Viewed/img (7).jpg';
import img8 from '../assets/images/Recently Viewed/img (8).jpg';
import Button from './Button';

const products = [
  {
    image1: img1,
    image2: img2,
    title: 'Glow',
    price: '13,999 PKR - 45,999 PKR',
    link: '/glow',
  },
  {
    image1: img3,
    image2: img4,
    title: 'Always & Forever',
    price: '8,899 PKR',
    link: '/always-forever',
  },
  {
    image1: img5,
    image2: img6,
    title: 'Ruby woo',
    price: '8,599 PKR',
    link: '/ruby-woo',
  },
  {
    image1: img7,
    image2: img8,
    title: 'The Proposal',
    price: '4,799 PKR PKR',
    link: '/theproposal',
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
        <Link to={product.link}>
          <Button text="Add to Cart" />
        </Link>
      </div>
      <div className="image-text text-left">
        <Link to={product.link}>{product.title}</Link>
        <Link to={product.link}>
          <p>{product.price}</p>
        </Link>
      </div>
    </div>
  </div>
);

const RecentlyViewed = () => {
  return (
    <div className="recently">
      <hr />
      <h1>Recently Viewed</h1>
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
  );
};

export default RecentlyViewed;
