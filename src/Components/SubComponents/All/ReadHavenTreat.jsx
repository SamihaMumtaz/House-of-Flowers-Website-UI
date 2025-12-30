import React from 'react';
import img1 from '../../../assets/images/All/img (94).jpg';
import Button from '../../../Utility/Button';
import MayAlsoLike from '../../../Utility/MayAlsoLike';
import RecentlyViewed from '../../../Utility/RecentlyViewed';

const ReadHavenTreat = () => {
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
              <h4>Read Haven Treat</h4>
              <h5>9,999 PKR</h5>
              <p>1 Pie in the Sky Chips 1 Lals Pouch</p>
              <p>1 Cadbury Dairy Milk 110g 1 Kitkat (4F)</p>
              <p>1 Bounty 1 Snicker</p>
              <p>1 Choctella </p>
              <p>Card</p>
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

export default ReadHavenTreat;