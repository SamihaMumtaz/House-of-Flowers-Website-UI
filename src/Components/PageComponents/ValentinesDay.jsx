import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../Utility/Button';
import bannerimg from '../../assets/images/Valentines Day/banner.jpg'
import img1 from '../../assets/images/Valentines Day/img (1).jpg';
import img2 from '../../assets/images/Valentines Day/img (2).jpg';
import img3 from '../../assets/images/Valentines Day/img (3).jpg';
import img4 from '../../assets/images/Valentines Day/img (4).jpg';
import img5 from '../../assets/images/Valentines Day/img (5).jpg';
import img6 from '../../assets/images/Valentines Day/img (6).jpg';
import img7 from '../../assets/images/Valentines Day/img (7).jpg';
import img8 from '../../assets/images/Valentines Day/img (8).jpg';
import img9 from '../../assets/images/Valentines Day/img (9).jpg';
import img10 from '../../assets/images/Valentines Day/img (10).jpg';
import img11 from '../../assets/images/Valentines Day/img (11).jpg';
import img12 from '../../assets/images/Valentines Day/img (12).jpg';
import img13 from '../../assets/images/Valentines Day/img (13).jpg';
import img14 from '../../assets/images/Valentines Day/img (14).jpg';
import img15 from '../../assets/images/Valentines Day/img (15).jpg';
import img16 from '../../assets/images/Valentines Day/img (16).jpg';
import img17 from '../../assets/images/Valentines Day/img (17).jpg';
import img18 from '../../assets/images/Valentines Day/img (18).jpg';
import img19 from '../../assets/images/Valentines Day/img (19).jpg';
import img20 from '../../assets/images/Valentines Day/img (20).jpg';
import img21 from '../../assets/images/Valentines Day/img (21).jpg';
import img22 from '../../assets/images/Valentines Day/img (22).jpg';
import img23 from '../../assets/images/Valentines Day/img (23).jpg';
import img24 from '../../assets/images/Valentines Day/img (24).jpg';
import img25 from '../../assets/images/Valentines Day/img (25).jpg';
import img26 from '../../assets/images/Valentines Day/img (26).jpg';
import img27 from '../../assets/images/Valentines Day/img (27).jpg';
import img28 from '../../assets/images/Valentines Day/img (28).jpg';
import RecentlyViewed from '../../Utility/RecentlyViewed';
import Discover from '../../Utility/Discover';
const products = [
  {
    image1: img1,
    image2: img2,
    title: 'Deep Desire',
    price: '7,499 PKR',
    link: '/deep-desire'
  },
  {
    image1: img3,
    image2: img4,
    title: 'Ruby woo',
    price: '8,599 PKR',
    link: '/ruby-woo'
  },
  {
    image1: img5,
    image2: img5,
    title: 'Be my valentine',
    price: '9,455 PKR',
    link: '/be-my-valentine'
  },
  {
    image1: img6,
    image2: img7,
    title: 'Passion Posy',
    price: '9,499 PKR',
    link: '/passion-posy'
  },
  {
    image1: img8,
    image2: img9,
    title: 'Queen\'s Quotient',
    price: '9,599 PKR',
    link: '/queen-qoutient'
  },
  {
    image1: img10,
    image2: img11,
    title: 'Rosy Delight',
    price: '9,750 PKR',
    link: '/rosy-delight'
  },
  {
    image1: img12,
    image2: img13,
    title: 'Flora Fascination',
    price: '11,499 PKR - 12,999 PKR',
    link: '/flora-fascination'
  },
  {
    image1: img14,
    image2: img15,
    title: 'You Stole My Heart Cupcakes',
    price: '12,499 PKR',
    link: '/heart-cupcake'
  },
  {
    image1: img16,
    image2: img17,
    title: 'Pure Passion',
    price: '13,499 PKR',
    link: '/pure-passion'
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
    title: 'Red Nouveau',
    price: '19,650 PKR',
    link: '/red-nouveau'
  },
  {
    image1: img22,
    image2: img22,
    title: 'Blosom Buddy',
    price: '13,999 PKR',
    link: '/blosom-buddy'
  },
  {
    image1: img23,
    image2: img24,
    title: 'Rosy Radiance',
    price: '20,499 PKR',
    link: '/rosy-radiance'
  },
  {
    image1: img25,
    image2: img26,
    title: 'Studded Kiss',
    price: '54,999 PKR',
    link: '/studded-kiss'
  },
  {
    image1: img27,
    image2: img28,
    title: 'Diva',
    price: '26,499 PKR',
    link: '/diva'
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

const ValentinesDay = () => {
  return (
    <>
      <div className='all'>
        <div className='banner-img'>
          <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
          <h1>Valentines</h1>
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

export default ValentinesDay