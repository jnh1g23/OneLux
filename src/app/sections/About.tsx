import React from 'react'
import './about.css'
import aboutImage from '../../../public/assets/img/about-img.jpg'
import Image from 'next/image'
import SectionTitle from '../components/SectionTitle'

export default function About() {
  return (
    <section id='about' className='about'>
        <div className='container' data-aos="fade-up">
            
            <div className='row'>
                <div className='col-lg-6 order-1 order-lg-2' data-aos="zoom-in" data-aos-delay="100">
                    <div className='about-img'>
                        <Image src={aboutImage} alt=''/>
                    </div>
                </div>
                <div className='col-lg-6 pt-4 pt-lg-0 order-2 order-lg-1 content'>
                    <h3>
                        We believe great catering is about more than just food — it is about creating a warm, memorable experience for you and your guests.
                    </h3>
                    <p/>
                    <p className='fst-italic'>
                        At OneLux Catering, we provide elegant and reliable catering for events of all sizes across London. From private gatherings to corporate functions, our aim is to deliver fresh, beautifully presented food with a professional service that makes every occasion feel special.
                    </p>
                    <p className='fst-italic'>
                        Every menu we create is bespoke. We work closely with each client to understand their tastes and vision, then craft a menu to match — from refined canapés for a corporate reception to a curated spread for an intimate gathering.
                    </p>
                    <p className='fst-italic'>
                        Based in London, we cater for corporate events and private celebrations throughout the city. From the first tasting to the final course, our team is with you every step of the way.
                    </p>
                </div>
            </div>
        </div>
    </section>
  )
}
