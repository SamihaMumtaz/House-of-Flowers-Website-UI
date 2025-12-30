import React, { useEffect, useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
const TopNavbar = () => {
  const tickerRef = useRef(null);

  useEffect(() => {
    const ticker = tickerRef.current;
    if (ticker) {
      ticker.style.animationDuration = `${ticker.scrollWidth / 60}s`;
    }
  }, []);

  return (
    <div className="top-navbar">
      <nav className="nav navbar-expand-lg navbar-light pt-2 pb-2">
        <div className="news-ticker d-flex align-items-center">
          <div className="news-content d-inline-flex" ref={tickerRef}>
            {[...Array(10)].map((_, idx) => (
              <React.Fragment key={idx}>
                <span className="mx-3">Delivery in Lahore & Karachi</span>
                <span className="mx-3">Cupcakes only available in Lahore</span>
                <span className="mx-3">Contact us on: 0333-1110255</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default TopNavbar;