import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../Utility/Button';
import bannerimg from '../../assets/images/Cupcakes/banner.jpg'
import img1 from '../../assets/images/Cupcakes/img (1).jpg';
import img2 from '../../assets/images/Cupcakes/img (2).jpg';
import img3 from '../../assets/images/Cupcakes/img (3).jpg';
import img4 from '../../assets/images/Cupcakes/img (4).jpg';
import img5 from '../../assets/images/Cupcakes/img (5).jpg';
import img6 from '../../assets/images/Cupcakes/img (6).jpg';
import img7 from '../../assets/images/Cupcakes/img (7).jpg';
import img8 from '../../assets/images/Cupcakes/img (8).jpg';
import img9 from '../../assets/images/Cupcakes/img (9).jpg';
import img10 from '../../assets/images/Cupcakes/img (10).jpg';
import img11 from '../../assets/images/Cupcakes/img (11).jpg';
import img12 from '../../assets/images/Cupcakes/img (12).jpg';
import img13 from '../../assets/images/Cupcakes/img (13).jpg';
import img14 from '../../assets/images/Cupcakes/img (14).jpg';
import img15 from '../../assets/images/Cupcakes/img (15).jpg';
import img16 from '../../assets/images/Cupcakes/img (16).jpg';
import img17 from '../../assets/images/Cupcakes/img (17).jpg';
import img18 from '../../assets/images/Cupcakes/img (18).jpg';
import img19 from '../../assets/images/Cupcakes/img (19).jpg';
import img20 from '../../assets/images/Cupcakes/img (20).jpg';
import img21 from '../../assets/images/Cupcakes/img (21).jpg';
import img22 from '../../assets/images/Cupcakes/img (22).jpg';
import img23 from '../../assets/images/Cupcakes/img (23).jpg';
import img24 from '../../assets/images/Cupcakes/img (24).jpg';
import img25 from '../../assets/images/Cupcakes/img (25).jpg';
import img26 from '../../assets/images/Cupcakes/img (26).jpg';
import img27 from '../../assets/images/Cupcakes/img (27).jpg';
import img28 from '../../assets/images/Cupcakes/img (28).jpg';
import img29 from '../../assets/images/Cupcakes/img (29).jpg';
import img30 from '../../assets/images/Cupcakes/img (30).jpg';
import Discover from '../../Utility/Discover';
const products = [
  {
    image1: img1,
    image2: img2,
    title: 'Festive Frosting Cupcakes',
    price: '6,799 PKR - 11,999',
    link: '/festive-frosting-cupcakes'
  },
  {
    image1: img3,
    image2: img4,
    title: 'Pink Lagoon Cupcakes',
    price: '11,999 PKR',
    link: '/pink-lagoon-cupcakes'
  },
  {
    image1: img5,
    image2: img6,
    title: 'Sunset Swirls',
    price: '9,499 PKR',
    link: '/sunset-swirls'
  },
  {
    image1: img7,
    image2: img8,
    title: 'Sunflower Cupcakes',
    price: '5,799 PKR',
    link: '/sunflower-cupcakes'
  },{
    image1: img9,
    image2: img10,
    title: 'Sweet Tokens Cupcakes',
    price: '6,899 PKR',
    link: '/sweet-tokens-cupcakes'
  },
  {
    image1: img11,
    image2: img11,
    title: 'White & Gold Theme Cupcakes',
    price: '5,799 PKR',
    link: '/white-gold-theme-cupcakes'
  },
  {
    image1: img12,
    image2: img13,
    title: 'Its a Girl Cupcakes',
    price: '9,699 PKR',
    link: '/its-a-girl-cupcakes'
  },
  {
    image1: img14,
    image2: img15,
    title: 'Pastel Hues Cupcakes',
    price: '5,999 PKR - 12,499 PKR',
    link: '/pastel-hues-cupcakes'
  },
  {
    image1: img16,
    image2: img17,
    title: 'Violet Cupcakes',
    price: '9,199 PKR - 11,599',
    link: '/violet-cupcakes'
  },
  {
    image1: img18,
    image2: img19,
    title: 'Moment Cupcakes',
    price: '5,699 PKR - 10,499 PKR',
    link: '/moment-cupcakes'
  },
  {
    image1: img20,
    image2: img21,
    title: 'Summer Fresh Cupcakes',
    price: '5,699 PKR - 10,499 PKR',
    link: '/summer-fresh-cupcakes'
  },
  {
    image1: img22,
    image2: img22,
    title: 'Floral Any Day Cupcakes',
    price: '5,800 PKR - 6,900 PKR',
    link: '/floral-any-day-cupcakes'
  },
  {
    image1: img23,
    image2: img24,
    title: 'You Stole My Heart Cupcakes',
    price: '12,499 PKR',
    link: '/you-stole-my-heart-cupcakes'
  },
  {
    image1: img25,
    image2: img25,
    title: 'Cupcakes Flower Bunch (Large)',
    price: '12,899 PKR',
    link: '/cupckaes-flower-bunch-large'
  },
  {
    image1: img26,
    image2: img27,
    title: 'NEW Buttercream Cupcakes',
    price: '5,999 PKR - 10,499 PKR',
    link: '/new-buttercream-cupcakes'
  },
  {
    image1: img28,
    image2: img28,
    title: 'Cupcakes Flower Bunch (Small)',
    price: '7,499 PKR',
    link: '/cupcakes-flower-bunch-small'
  },
  {
    image1: img29,
    image2: img30,
    title: 'Sweet Resolutions Cupcakes',
    price: '6,799 PKR - 9,299 PKR',
    link: '/sweet-resolutions-cupcakes'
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

const Cupcakes = () => {
  return (
    <>
      <div className='all'>
        <div className='banner-img'>
          <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
          <h1>Floral Cupcake Designs (Lahore)</h1>
        </div>
        <div className='all-text'>
            <p>Cupcakes are the most popular desserts, and everyone loves them. The beauty of cupcakes 
            is that you can add your own personal touch to them and make them look like anything you 
            want. Just like our flower cupcakes.</p>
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
      <Discover />
      </>
  )
}

export default Cupcakes
