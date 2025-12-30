import React from 'react';
import img1 from '../../../assets/images/Home/img-8.jpg';

const WithLove = () => (
    <div className="container py-5 withlove">
        <div className="row justify-content-center align-items-center">
            <div className="col-md-6 d-flex flex-column justify-content-center text-center mb-5 pr-md-5">
                <div className="withlove-text">
                    <span className="d-block mb-2"><p>Artifical Flowers</p></span>
                    <h1 className="mb-3">With Love</h1>
                    <p className="mb-4">
                        Immerse your space in everlasting beauty with our meticulously crafted 
                        artificial flower arrangements, capturing the essence of nature's grace with 
                        none of the wilting
                    </p>
                </div>
            </div>
            <div className="col-md-6 mt-4">
                <img src={img1} alt="With Love" className="withlove-img" />
            </div>
        </div>
    </div>
);

export default WithLove;