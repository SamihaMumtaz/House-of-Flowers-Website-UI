import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faShoppingCart, faUser } from '@fortawesome/free-solid-svg-icons';
import logo from '../assets/images/Navbar/logo.png';

const Navbar = () => {
  return (
    <div className='navbar'>
        <nav className="navbar navbar-expand-lg">
            <div className="navbar-icons d-flex justify-content-between align-items-center w-100">
                <Link className="navbar-brand" to="/searchicon" >
                    <FontAwesomeIcon icon={faSearch} />
                </Link>
                <div className="navbar-logo-container">
                    <Link className="navbar-brand" to="/">
                        <img src={logo} alt='logo' className="navbar-logo" />
                    </Link>
                </div>
                <div className="d-flex navbar-icons-right">
                    <Link className="navbar-brand" to="/login">
                    <FontAwesomeIcon icon={faUser} />
                    </Link>
                    <Link className="navbar-brand" to="/cart">
                    <FontAwesomeIcon icon={faShoppingCart} />
                    </Link>
                </div>
            </div>
            <button
            className="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
            >
            <span className="navbar-toggler-icon"></span>
            </button>
        </nav>
        <ul className="navbar justify-content-center">
            <li className="nav-item mr-3">
                <Link className="nav-link active" to="/all">All</Link>
            </li>
            <li className="nav-item dropdown mr-3">
                <Link className="nav-link" to="/bouquets" id="bouquetsDropdown">
                    Bouquets
                </Link>
                <div className="dropdown-menu" aria-labelledby="bouquetsDropdown">
                    <Link className="dropdown-item" to="/bouquets-of-flowers">Bouquets of Flowers</Link>
                </div>
            </li>
            <li className="nav-item mr-3">
                <Link className="nav-link" to="/boxes">Boxes</Link>
            </li>
            <li className="nav-item mr-3">
                <Link className="nav-link" to="/cupcakes">Cupcakes</Link>
            </li>
            <li className="nav-item mr-3">
                <Link className="nav-link" to="/jewellery">Jewellery</Link>
            </li>
            <li className="nav-item dropdown mr-3">
                <Link className="nav-link" to="/occasions">
                    Occasions
                </Link>
                <div className="dropdown-menu" aria-labelledby="occasionsDropdown">
                    <Link className="dropdown-item" to="/father-day">Father's Day</Link>
                    <Link className="dropdown-item" to="/happy-birhtday">Happy Birthday</Link>
                    <Link className="dropdown-item" to="/mother-day">Mother's Day</Link>
                    <Link className="dropdown-item" to="/get-well-soon">Get Well Soon</Link>
                    <Link className="dropdown-item" to="/congratulations">Congratulations</Link>
                    <Link className="dropdown-item" to="/express-your-love">Express Your Love</Link>
                    <Link className="dropdown-item" to="/happy-anniversary">Happy Anniversary</Link>
                    <Link className="dropdown-item" to="/valentines-day">Valentines Day</Link>
                    <Link className="dropdown-item" to="/ramadan-mubarak">Ramadan Mubarak</Link>
                    <Link className="dropdown-item" to="/eid">Eid</Link>
                </div>
            </li>
        </ul>
    </div>
  );
}

export default Navbar;
