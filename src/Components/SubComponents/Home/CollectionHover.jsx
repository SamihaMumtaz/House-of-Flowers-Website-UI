import React from 'react';
import { Link } from 'react-router-dom';
import img1 from '../../../assets/images/Home/img (1).jpg';
import img2 from '../../../assets/images/Home/img (2).jpg';
import img3 from '../../../assets/images/Home/img (3).jpg';
import img4 from '../../../assets/images/Home/img (4).jpg';
import img5 from '../../../assets/images/Home/img (5).jpg';
import img6 from '../../../assets/images/Home/img (6).jpg';
import img7 from '../../../assets/images/Home/img (7).jpg';
import img8 from '../../../assets/images/Home/img (8).jpg';
import img9 from '../../../assets/images/Home/img (9).jpg';
import img10 from '../../../assets/images/Home/img (10).jpg';
import img11 from '../../../assets/images/Home/img (11).jpg';
import img12 from '../../../assets/images/Home/img (12).jpg';
import img13 from '../../../assets/images/Home/img (13).jpg';
import img14 from '../../../assets/images/Home/img (14).jpg';
import img15 from '../../../assets/images/Home/img (15).jpg';
import img16 from '../../../assets/images/Home/img (16).jpg';
import img17 from '../../../assets/images/Home/img (17).jpg';
import img18 from '../../../assets/images/Home/img (18).jpg';
import img19 from '../../../assets/images/Home/img (19).jpg';
import img20 from '../../../assets/images/Home/img (20).jpg';
import img21 from '../../../assets/images/Home/img (21).jpg';
import img22 from '../../../assets/images/Home/img (22).jpg';
import img23 from '../../../assets/images/Home/img (23).jpg';
import img24 from '../../../assets/images/Home/img (24).jpg';
import Button from '../../../Utility/Button';

const products = [
  {
    image1: img1,
    image2: img2,
    title: 'Studded Kiss',
    price: '54,999 PKR',
    link: '/studded-kiss'
  },
  {
    image1: img3,
    image2: img4,
    title: 'Just Because',
    price: '5,399 PKR',
    link: '/just-because'
  },
  {
    image1: img5,
    image2: img6,
    title: 'Best Dad Ever',
    price: '7,799 PKR',
    link: '/best-dad-ever'
  },
  {
    image1: img7,
    image2: img8,
    title: 'The Proposal',
    price: '4,799 PKR',
    link: '/theproposal'
  },
  {
    image1: img9,
    image2: img10,
    title: 'Diva',
    price: '26,499 PKR',
    link: '/diva'
  },
  {
    image1: img11,
    image2: img12,
    title: 'Scarlet Bliss',
    price: '8,199 PKR',
    link: '/scarlet-bliss'
  },
  {
    image1: img13,
    image2: img14,
    title: 'Rosy Delight',
    price: '9,750 PKR',
    link: '/rosy-delight'
  },
  {
    image1: img15,
    image2: img16,
    title: 'Ruby woo',
    price: '8,599 PKR',
    link: '/ruby-woo'
  },
  {
    image1: img17,
    image2: img18,
    title: 'Pretty Petals',
    price: '6,199 PKR',
    link: '/pretty-petal'
  },
  {
    image1: img19,
    image2: img20,
    title: 'XOXO',
    price: '10,999 PKR',
    link: '/xoxo'
  },
  {
    image1: img21,
    image2: img22,
    title: 'Always & Forever',
    price: '8,899 PKR',
    link: '/always-forever'
  },
  {
    image1: img23,
    image2: img24,
    title: 'Pure Passion',
    price: '13,499 PKR',
    link: '/pure-passion'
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
                <Link to={product.link}><Button text={"Add to Cart"}/></Link>
            </div>
            <div className="image-text text-left">
                <Link to={product.link}>{product.title}</Link>
                <Link to={product.link}><p>{product.price}</p></Link>
            </div>
        </div>
    </div>
);

const CollectionHover = () => (
    <div className="collection-hover-container">
      <div className="container">
        <div className="row">
          {products.map((product, index) => (
            <Product key={index} product={product} />
          ))}
        </div>
        <div className="button-container">
            <Link to={"/bouquets"}><Button text={"View All"} /></Link>
        </div>
      </div>
    </div>
);

export default CollectionHover;