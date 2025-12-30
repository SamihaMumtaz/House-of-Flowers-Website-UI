import React from 'react';
import img1 from '../../../assets/images/Footer/img (4).jpg';
import { Link } from "react-router-dom";

const Blogs = () => {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
            <div className="blog-text">
                <h1 className="text-start">Blog Posts</h1>
                <Link to="/flower-care">
                <img src={img1} alt="img1" className="img-fluid" />
                </Link>
                <div className="mt-3">
                <Link to="/flower-care"> 
                    <h6 className="text-center">The Art of Flower Care: Simple Steps for Lasting Blooms</h6>
                    <span className="text-muted d-block text-center">MARCH 25, 2024</span>
                    <p className="text-center mt-2">
                    This guide infuses practical advice with a touch of love and care, echoing
                    the ethos of House of Flowers & Company. It's designed to resonate with readers,
                    encouraging them to...
                    </p>
                    <span className="d-block text-center">Read More</span> 
                </Link>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
