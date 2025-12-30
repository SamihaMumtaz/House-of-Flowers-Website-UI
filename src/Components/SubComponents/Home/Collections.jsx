import React from 'react';
import { Link } from 'react-router-dom';
import img2 from '../../../assets/images/Home/img-2.jpg';
import img3 from '../../../assets/images/Home/img-3.jpg';
import img4 from '../../../assets/images/Home/img-4.jpg';

const Collections = () => {
  return (
    <div className='collections'>
      <div className='container'>
        <h1>Collections</h1>
        <div className='row'>
          <div className='col-md-4 d-flex'>
            <Link to='/bouquets' className='image-container'>
              <img src={img2} alt='img2' className='img-fluid equal-height' />
              <div className='overlay-text'>Bouquets</div>
            </Link>
          </div>
          <div className='col-md-4 d-flex'>
            <Link to='/boxes' className='image-container'>
              <img src={img3} alt='img3' className='img-fluid equal-height' />
              <div className='overlay-text'>Boxes</div>
            </Link>
          </div>
          <div className='col-md-4 d-flex'>
            <Link to='/jewellery' className='image-container'>
              <img src={img4} alt='img4' className='img-fluid equal-height' />
              <div className='overlay-text'>Flower Jewellery</div>
            </Link>
          </div>
        </div>
      </div>
      <hr className='hr-line' />
    </div>
  );
};

export default Collections;
