import React from 'react'
import "./Footer.css"

const Footer = () => {
    return (
        <>
            <div className='first'>
                <ul>
                    <li className='top'>SHOP</li>
                    <li>Milk Tea</li>
                    <li>Bubble Tea</li>
                    <li>Cold Drinks</li>
                    <li>Hot Tea</li>
                    <li>Seasonal Specials</li>
                </ul>

                <ul>
                    <li className='top'>ABOUT</li>
                    <li>Our Story</li>
                    <li>FAQ's</li>
                    <li>Setup</li>
                </ul>

                <ul>
                    <li className='top'>LEGAL</li>
                    <li>RETURNS</li>
                    <li>POLICY</li>
                    <li>TERMS</li>
                </ul>
            </div>

            <div className='second'>
                NEWSLETTER SIGNUP
              <button>Your email address</button>
            </div>
        </>
    )
}

export default Footer;