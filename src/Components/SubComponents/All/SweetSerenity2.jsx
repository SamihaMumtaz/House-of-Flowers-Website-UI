import React from 'react';
import img1 from '../../../assets/images/All/img (55).jpg';
import Button from '../../../Utility/Button';
import MayAlsoLike from '../../../Utility/MayAlsoLike';
import RecentlyViewed from '../../../Utility/RecentlyViewed';

const SweetSerenity2 = () => {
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
              <h4>Sweet Serenity2</h4>
              <h5>10,399 PKR</h5>
              <p>Rose 9</p>
              <p>Spray 7</p>
              <p>Gypso 4</p>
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

export default SweetSerenity2;