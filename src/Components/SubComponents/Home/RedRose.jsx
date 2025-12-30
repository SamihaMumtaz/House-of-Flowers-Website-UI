import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../Utility/Button';
import img1 from '../../../assets/images/Home/img-5.jpg';

const RedRose = () => {
  return (
    <div className="redrose-container">
      <div className="redrose-img">
        <img src={img1} alt="Red Rose" className="img-fluid w-100" />
        <div className="redrose-text">
          <span className="text-uppercase text-muted mb-2 d-block">Box of love</span>
          <h1>The Red Rose</h1>
          <p className="mt-3">
            The red rose symbolizes love due to its deep, vibrant color, which has been culturally
            associated with passion and affection for centuries, making it an iconic representation
            of romantic emotions.
          </p>
          <Link to="/all">
            <Button text="Explore" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RedRose;
