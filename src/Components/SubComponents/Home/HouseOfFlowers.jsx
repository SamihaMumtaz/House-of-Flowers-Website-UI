import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../Utility/Button';
import img1 from '../../../assets/images/Home/img-1.webp';

const HouseOfFlowers = () => (
    <div className="house-of-flowers">
        <div className="house-img">
            <img src={img1} alt="House of Flowers" />
            <div className="house-text">
                <h1>House of Flowers</h1>
                <p>
                Crafting Emotions through Exquisite Gifts. Elevate your gifting experience with our
                meticulously curated flower bouquets, luxurious gift boxes, and heartfelt creations. 
                Unwrap the beauty of emotions with every thoughtful gesture.
                </p>
                <Link to="/bouquets">
                <Button text="Bouquets" />
                </Link>
            </div>
        </div>
    </div>
);

export default HouseOfFlowers;
