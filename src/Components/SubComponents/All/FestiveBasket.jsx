import React from 'react';
import img1 from '../../../assets/images/All/img (103).jpg';
import Button from '../../../Utility/Button';
import MayAlsoLike from '../../../Utility/MayAlsoLike';
import RecentlyViewed from '../../../Utility/RecentlyViewed';

const FestiveBasket = () => {
  return (
    <div className="products">
      <hr />
      <div className="container">
        <div className="row">
          <div className="col-6 clickimg">
            <img src={img1} alt="Selected proposal" />
          </div>
          <div className="col-5 img-details">
            <div className="img-details-text">
              <p>House of Flowers</p>
              <h4>Festive Basket</h4>
              <h5>25,999 PKR</h5>
              <ul>
                <li>Mithai Box</li>
                <li>Lals Chocolate Pouch</li>
                <li>Lals Chocolate Bar</li>
                <li>Cadbury Dairy Milk</li>
                <li>Snickers</li>
                <li>Ferrero Rocher (8)</li>
                <li>Khaadi Perfume - Amber Mystery (30 ml)</li>
                <li>Mehndi</li>
                <li>Bangle Set (Available Colors)</li>
                <li>Rose (4)</li>
                <li>Gypso (1)</li>
              </ul>
              <p>Select An occasion</p>
              <hr />
              <p>Substitution Policy</p>
              <hr />
              <p>Delivery Policy</p>
              <Button text="Add to cart" />
              <p>Pickup available at DHA Lahore Branch</p>
              <p>Usually ready in 4 hours</p>
              <p><u>View store information</u></p>
              <p>Share</p>
            </div>
          </div>
        </div>
      </div>
      <MayAlsoLike />
      <RecentlyViewed />
    </div>
  );
};

export default FestiveBasket;