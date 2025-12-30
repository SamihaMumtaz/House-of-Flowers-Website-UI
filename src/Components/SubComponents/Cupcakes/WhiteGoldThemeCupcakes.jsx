import React from 'react';
import img1 from '../../../assets/images/Cupcakes/img (11).jpg';
import Button from '../../../Utility/Button';
import MayAlsoLike from '../../../Utility/MayAlsoLike';
import RecentlyViewed from '../../../Utility/RecentlyViewed';

const WhiteGoldThemeCupcakes = () => {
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
              <h4>White & Gold Theme Cupcakes</h4>
              <h5>5,799 PKR</h5>
              <p>Choose any theme you love and get these stunning cupcakes! They’re bound to put a 
              smile on your loved one’s face. Celebrate them without needing a reason!</p>
              <p>Available in Lahore only.</p>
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

export default WhiteGoldThemeCupcakes;
