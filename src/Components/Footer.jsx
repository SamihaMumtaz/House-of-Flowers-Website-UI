import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram} from "react-icons/fa";
import img1 from '../assets/images/Footer/img (1).png'
import img2 from '../assets/images/Footer/img (2).png'
import img3 from '../assets/images/Footer/img (3).PNG'
const Footer = () => {
  return (
    <footer className=" text-white pt-4">
        <div className="container">
            <div className="row d-flex flex-wrap">
                <div className="col-md-3 mb-4">
                    <h5 className='footer_text'>Our Stores</h5>
                    <div className='ul_text'>
                        <ul className='list-unstyled'>
                            <li><Link to="/store-locator">Store Locator</Link></li>
                            <li><Link to="/floral-care">Floral Care</Link></li>
                            <li><Link to="/delivery-info">Delivery Information</Link></li>
                            <li><Link to="/returns-policy">Returns Policy</Link></li>
                            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                            <li><Link to="/terms&conditions">Terms & Conditions</Link></li>
                            <li><Link to="/FAQ">FAQs</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="col-md-3 mb-4">
                    <h5 className='footer_text'>Explore</h5>
                    <div className='ul_text'>
                        <ul className="list-unstyled">
                            <li><Link to="/blogs">Blogs</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="col-md-3 mb-4">
                    <h5 className='footer_text'>More</h5>
                    <div className='ul_text'>
                        <ul className="list-unstyled">
                            <li><Link to="/father-day">Father's Day</Link></li>
                            <li><Link to="/mother-day">Mother's Day</Link></li>
                            <li><Link to="/eid">Eid</Link></li>
                            <li><Link to="/happy-birhtday">Happy Birthday</Link></li>
                            <li><Link to="/get-well-soon">Get Well Soon</Link></li>
                            <li><Link to="/congratulations">Congratulations</Link></li>
                            <li><Link to="/express-your-love">Express Your Love</Link></li>
                            <li><Link to="/happy-anniversary">Happy Anniversary</Link></li>
                            <li><Link to="/valentines-day">Valentines Day</Link></li>
                            <li><Link to="/ramadan-mubarak">Ramadan Mubarak</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="col-md-3 mb-4">
                    <h5 className='footer_text'>Exclusive Benefits</h5>
                    <p className='footer-text-p'>Apply for our free membership to receive exclusive deals, news, and events.</p>
                    <h5 className='footer_text'>We Accept</h5>
                    <div className='ul_text'>
                        <ul className='list_unstyled'>
                            <div className="social_icons">
                                <div className='footer-img'>
                                    <li>
                                        <img src={img1} alt='img1' />
                                        <img src={img2} alt='img2' />
                                        <img src={img3} alt='img3' />
                                    </li>
                                </div>
                            </div>
                            <li className='social-icons'>
                                <a href="https://www.facebook.com/jazminonline/" target="_blank" rel="noopener noreferrer">
                                    <FaFacebookF />
                                </a>
                                <a href="https://www.instagram.com/houseofflowerspk/" target="_blank" rel="noopener noreferrer">
                                    <FaInstagram />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="footer-botom pb-3">
                <p className="mb-0">&copy; 2025, House of Flowers . All rights reserved.</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer
