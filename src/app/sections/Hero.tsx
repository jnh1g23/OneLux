'use client'

import React, {useEffect} from 'react'
import './hero.css'
import HeroBtn from '../components/HeroBtn'

export default function Hero() {
    return (
        <section id="hero" className='d-flex align-items-center'>
            <div className='container position-relative text-center text-lg-start' data-aos="zoom-in" data-aos-delay="100">
                <div className='row'>
                    <div className='col-lg-8'>
                        <h1>
                            Welcome to <span className="lux">OneLux</span> <span className="catering">Catering</span>
                            {/* Welcome to <span className="catering">OneLux</span> <span className="lux">Catering</span> */}
                        </h1>
                        <h2>Luxury Catering, Made Personal.</h2>

                        <div className='btns'>
                            <HeroBtn name="make an enquiry" target="enquire"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
