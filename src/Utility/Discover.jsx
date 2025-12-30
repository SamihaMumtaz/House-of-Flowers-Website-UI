import React from 'react';
import { Link } from 'react-router-dom';
import img1 from '../assets/images/Discover/img (1).jpg';
import img2 from '../assets/images/Discover/img (2).jpg';
import img3 from '../assets/images/Discover/img (3).jpg';
import Button from './Button';

const discoverItems = [
  {
    image: img1,
    title: 'Substitution Policy',
    link: '/substitution-policy',
    buttonText: 'Policy',
  },
  {
    image: img2,
    title: 'Delivery Info',
    link: '/delivery-info',
    buttonText: 'Explore',
  },
  {
    image: img3,
    title: 'About The Shop',
    link: '/about-the-shop',
    buttonText: 'Know us',
  },
];

const DiscoverItem = ({ item }) => (
    <div className="col-md-4">
        <Link to={item.link}>
            <img src={item.image} alt={item.title} className="img-fluid" />
        </Link>
        <h4>{item.title}</h4>
        <Link to={item.link}>
            <Button text={item.buttonText} />
        </Link>
    </div>
);

const Discover = () => {
  return (
    <div className="recently">
      <div className="discover">
        <h1>More to Discover</h1>
        <div className="container">
          <div className="row">
            {discoverItems.map((item, index) => (
              <DiscoverItem key={index} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discover;
