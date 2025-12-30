import React from 'react';
import img1 from '../../../assets/images/All/img (77).jpg';
import Button from '../../../Utility/Button';
import MayAlsoLike from '../../../Utility/MayAlsoLike';
import RecentlyViewed from '../../../Utility/RecentlyViewed';

const IvorySplendor = () => {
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
              <h4>Ivory Splendor</h4>
              <h5>13,999 PKR</h5>
              <p>Danisa 90g</p>
              <p>Kinder Beuno 43g</p>
              <p>Hersheys 43g</p>
              <p>Cadbury Dairy Milk 45g</p>
              <p>Kitkat (2F)</p>
              <p>Lals Chocolate Bar 80g</p>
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

export default IvorySplendor;