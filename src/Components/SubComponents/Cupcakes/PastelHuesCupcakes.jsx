import React, { useState } from 'react';
import img1 from '../../../assets/images/Cupcakes/img (14).jpg';
import img2 from '../../../assets/images/Cupcakes/img (15).jpg';
import img3 from '../../../assets/images/Cupcakes/img (15).webp';
import Button from '../../../Utility/Button';
import MayAlsoLike from '../../../Utility/MayAlsoLike';
import RecentlyViewed from '../../../Utility/RecentlyViewed';

const PastelHuesCupcakes = () => {
  const [selectedImg, setSelectedImg] = useState(img1);

  const images = [img1, img2, img3];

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
              <h4>Pastel Hues Cupcakes</h4>
              <h5>5,999 PKR - 12,499 PKR</h5>
              <p>Decadent cupcakes with buttercream frosting and sugary flower petals on top, providing 
               a delightful sweetness with every bite.</p>
              <p>Available in Lahore Only! </p>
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

export default PastelHuesCupcakes;