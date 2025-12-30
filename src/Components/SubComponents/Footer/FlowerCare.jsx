import React from 'react'
import bannerimg from '../../../assets/images/Footer/banner.jpg'
import img1 from '../../../assets/images/Footer/img (5).jpg'
import img2 from '../../../assets/images/Footer/img (6).jpg'
import img3 from '../../../assets/images/Footer/img (7).jpg'
import img4 from '../../../assets/images/Footer/img (4).jpg'
import Button from '../../../Utility/Button'
import { Link } from 'react-router-dom'
const FlowerCare = () => {
  return (
    <>
        <div className='flower-care'>
            <div className='banner-img'>
                <img src={bannerimg} className="img-fluid Image" alt='bannerimg' />
            </div>
            <div className='flower-care-text'>
                <h1>The Art of Flower Care: Simple Steps for Lasting Blooms</h1>
                <p>Welcome to House of Flowers, where we believe every flower is a story waiting to be 
                told. Caring for your blooms is not just about prolonging their life; it's about 
                cherishing the beauty and joy they bring into every moment. Here's a concise, heartfelt 
                guide to making those moments last.</p>
                <h6>Fresh Start: The Clean Vase</h6>
                <p>Begin with love: a clean vase is the cornerstone of flower care, providing a fresh 
                sanctuary with water and a hint of flower food.</p>
                <h6>The First Cut: A New Beginning</h6>
                <p>Trim stems at a 45-degree angle to enhance water intake and vitality. A sharp snip 
                one inch from the bottom does the magic.</p>
                <img src={img1} alt='new-beginning' />
                <h6>Leafy Lessons: Clarity Above Water</h6>
                <p>Eliminate leaves below the waterline, ensuring purity and preventing bacterial growth.</p>
                <img src={img2} alt='clarity' />
                <h6>Arrangement: A Dance of Blooms</h6>
                <p>Arrange each flower thoughtfully, ensuring space for individual beauty and collective harmony.</p>
                <h6>The Perfect Spot: A Gentle Embrace</h6>
                <p>Select a location shielded from sunlight and drafts, offering a serene environment.</p>
                <img src={img3} alt='gentle' />
                <h6>Daily Devotion: A Ritual of Care</h6>
                <p>Regularly refresh the water and trim the stems to maintain freshness and vigor.</p>
                <h6>Special Touches: Understanding Needs</h6>
                <p>Acknowledge the unique requirements of each flower, adjusting care to meet their specific needs.</p>
                <h6>Conclusion</h6>
                <p>At House of Flowers, we see the transformative power of floral care in bringing 
                enduring joy and beauty. Through these mindful practices, cherish the life and story 
                of each bloom.</p>
                <p>Love,</p>
                <p>House of Flowers & Company</p>
                <div className='button-center'>
                  <Link to="">
                      <Button text="Back to news" />
                  </Link>
                </div>
            </div>
            <div className="container mt-5">
                  <div className="row">
                    <div className="col-md-6">
                        <div className="blog-text">
                            <h1 className="text-start">You may also like</h1>
                            <Link to="/flower-care">
                            <img src={img4} alt="img1" className="img-fluid" />
                            </Link>
                            <div className="mt-3">
                            <Link to="/flower-care"> 
                                <h6 className="text-center">The Art of Flower Care: Simple Steps for Lasting Blooms</h6>
                                <span className="text-muted d-block text-center">MARCH 25, 2024</span>
                            </Link>
                            </div>
                        </div>
                    </div>
                  </div>
                </div>
        </div>
    </>
  )
}

export default FlowerCare
