import React from 'react';
import img1 from '../../../assets/images/All/img (56).jpg';
import Button from '../../../Utility/Button';
import MayAlsoLike from '../../../Utility/MayAlsoLike';
import RecentlyViewed from '../../../Utility/RecentlyViewed';

const Gradulations = () => {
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
              <h4>Gradulations</h4>
              <h5>7,699 PKR</h5>
              <p>A beautiful combination of deep red roses and delicate blue gypso, perfect for 
              expressing both love and admiration. This stunning bouquet is expertly arranged by hand 
              to create a stunning contrast of colors and textures. Perfect for any special occasion, 
              this gift is sure to leave a lasting impression.</p>
              <p>Rose: 12</p>
              <p>Gypso 3</p>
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

export default Gradulations;