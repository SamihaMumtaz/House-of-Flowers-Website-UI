import React from 'react'
import img1 from '../../../assets/images/Footer/img (8).png'
import img2 from '../../../assets/images/Footer/img (9).png'
import img3 from '../../../assets/images/Footer/img (10).png'
export const FloralCare = () => {
  return (
    <div className='container mt-5'>
        <div className='row'>
            <div className='col-md-11 offset-md-0'>
                <div className='floral-care-text'>
                    <p>
                      <h1>Floral Care</h1>
                      <h5>GENERAL CARE</h5>
                      Welcome to House Of Flowers Care! Here you will find all you need to know to make your 
                      flowers last longer and look greater. With little or o effort you can master the art of 
                      flower care with these care tips. <br />
                      <img src={img1} alt="img-1" /> 
                      <h6>UNTIE FLOWERS</h6>
                      Unsecure your flowers from the bottom stems. Remove the scotch tapes or any protective 
                      wrapping. <br />
                      <img src={img2} alt="img-2" />
                      <h6>CUT THE STEMS</h6>
                      Measure your stems to the height of your vase and then trim them all evenly so they fit. 
                      To help your flowers draw water, cut each stem at a 45-degree angle. <br />
                      <img src={img3} alt="img-3" />
                      <h6>CHANGE THE WATER</h6>
                      Make sure you add flower food and change your water every 2 days. Also, keep your 
                      flowers out of direct sunlight! <br />
                      <h5>CARING FOR ROSES</h5>
                      <hr className='floral-hr' />
                      To care for your Roses trim the stems at a 45-degree angle, and remove the green, 
                      discolored outer petals (a.k.a. guard petals). Also, remove the majority of the leaves. 
                      Change the water and re-trim the stems every 2 days to maximize vase life. Some roses 
                      may have smaller blooms, and open different than others, it’s based on variety.
                      <h5>CARING FOR LILIES</h5>
                      <hr className='floral-hr' />
                      Your Lilies will open, please just give them time! Like lots of our flowers, Lilies 
                      arrive in closed-bud form and will need time to hydrate prior to opening. To encourage 
                      them to open trim the stems and remove the leaves. To maximize vase life trim the stems 
                      and change the water every 2 days.
                    </p>
                </div>
            </div>
        </div>
    </div>
  )
};

export default FloralCare