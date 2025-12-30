import React, { useState } from 'react';
import img1 from '../../../assets/images/Cupcakes/img (26).jpg';
import img2 from '../../../assets/images/Cupcakes/img (31).webp';
import img3 from '../../../assets/images/Cupcakes/img (32).webp';
import img4 from '../../../assets/images/Cupcakes/img (33).webp';
import img5 from '../../../assets/images/Cupcakes/img (34).webp';
import Button from '../../../Utility/Button';
import MayAlsoLike from '../../../Utility/MayAlsoLike';
import RecentlyViewed from '../../../Utility/RecentlyViewed';

const NewButtercreamCupcakes = () => {
  const [selectedImg, setSelectedImg] = useState(img1);

  const images = [img1, img2, img3, img4, img5];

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
              <h4>NEW Buttercream Cupcakes</h4>
              <h5>5,999 PKR - 10,499 PKR</h5>
              <p>Box of 6 or 12 assorted cupcakes in gorgeous new designs.</p>
               <p>Mention any colour choice in order notes and text changes if you want. </p>
               <p>Note: <br /> The above product contains cupcakes that are available for delivery in 
               Lahore only.</p>
               <p>These cupcakes are not available on Valentine’s Day 13th, 14th and 15th of February 
                and on Mother’s Day.</p>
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

export default NewButtercreamCupcakes;