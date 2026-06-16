'use client'

import React, {useEffect, useState} from 'react'
import './topBar.css'

export default function TopBar() {
    const [scroll,setScroll] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScroll(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);
  return (
    <div id='topbar' className={`d-flex align-items-center fixed-top ${scroll > 100 ? 'topbar-scrolled':undefined}`}>
        <div className='container d-flex justify-content-center justify-content-md-between'>
            <div className='contact-info d-flex align-items-center'>
                <i className='bi bi-phone d-flex align-items-center'>
                    <span>+44 7549 202257</span>
                </i>
                <i className='bi bi-envelope d-flex align-items-center ms-4'>
                    <span>oneluxcatering@hotmail.com</span>
                </i>
            </div>
        </div>
    </div>
  )
}
