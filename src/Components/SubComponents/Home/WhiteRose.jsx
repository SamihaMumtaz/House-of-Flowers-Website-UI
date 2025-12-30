import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../Utility/Button';
import img1 from '../../../assets/images/Home/img-6.jpg';

const WhiteRose = () => (
    <div className="container py-5 whiterose">
        <div className="row justify-content-center align-items-center">
            <div className="col-md-6 d-flex flex-column justify-content-center text-center mb-5 pr-md-5"> {/* Added pr-md-5 for right padding */}
                <div className="whiterose-text">
                    <span className="d-block mb-2"><p>Glow</p></span>
                    <h1 className="mb-3">White Roses</h1>
                    <p className="mb-4">
                        White roses symbolize purity, innocence, and new beginnings, making them a 
                        classic choice for weddings and other meaningful occasions. They can also 
                        represent reverence, remembrance, and honor.
                    </p>
                    <Link to="/glow">
                        <Button text="Explore" className="btn btn-primary" />
                    </Link>
                </div>
            </div>
            <div className="col-md-6 mt-4">
                <img src={img1} alt="White Rose" className="whiterose-img" />
            </div>
        </div>
    </div>
);

export default WhiteRose;
