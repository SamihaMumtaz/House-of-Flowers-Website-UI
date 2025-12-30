import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../Utility/Button';
import img1 from '../../../assets/images/Home/img-7.jpg';

const PinkRose = () => (
    <div className="container py-5">
        <div className="row justify-content-center align-items-center">
            <div className="col-md-6 mt-4">
                <img src={img1} alt="Pink Rose" className="pinkrose-img" />
            </div>
            <div className="col-md-6 d-flex flex-column justify-content-center text-center mb-5 pl-md-5">
                <div className="pinkrose-text">
                    <span className="d-block mb-2"><p>Sweet Serenity</p></span>
                    <h1 className="mb-3">Pink Roses</h1>
                    <p className="mb-4">
                        Pink roses symbolize gratitude, admiration, and affection, making them a perfect 
                        choice to express appreciation and fondness for someone special. The different 
                        shades of pink can also convey various nuances of emotions, from sweetness to 
                        admiration. Lighter shades can convey gentleness and admiration, while deeper 
                        pinks may express gratitude and thankfulness.
                    </p>
                    <Link to="/sweet-serenity">
                        <Button text="Explore" className="btn btn-primary" />
                    </Link>
                </div>
            </div>
        </div>
    </div>
);

export default PinkRose;
