import React, { useState } from 'react';
import img1 from '../../../assets/images/All/img (75).jpg';
import img2 from '../../../assets/images/All/img (76).jpg';
import Button from '../../../Utility/Button';
import MayAlsoLike from '../../../Utility/MayAlsoLike';
import RecentlyViewed from '../../../Utility/RecentlyViewed';

const BestEverDad = () => {
  const [selectedImg, setSelectedImg] = useState(img1);

  const images = [img1, img2];

  const handleImageClick = (img) => {
    setSelectedImg(img);
  };

  return (
    <div className="products">
      <hr />
      <div className="container">
        <div className="row">
          <div className="col-6 clickimg">
            <img src={selectedImg} alt="Selected proposal" />
            <div className="d-flex justify-content-center mt-3">
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Preview ${index + 1}`}
                  className="mx-2 thumbnail-img"
                  onClick={() => handleImageClick(img)}
                />
              ))}
            </div>
          </div>
          <div className="col-5 img-details">
            <div className="img-details-text">
              <p>House of Flowers</p>
              <h4>Best Ever Dad</h4>
              <h5>7,799 PKR</h5>
              <p>Rose (2)</p>
              <p>Sunflower (4)</p>
              <p>Spray Rose (2)</p>
              <p>Chrysanthemum (2)</p>
              <p>Artificial Hydrangea (2)</p>
              <h6>Note: Similar available sheets will be used in case of unavailability of the used sheet.</h6>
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

export default BestEverDad;