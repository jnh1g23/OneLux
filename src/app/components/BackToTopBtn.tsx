'use client'

import React, { useState, useEffect } from "react";
import "./backToTop.css";

export default function BackToTopBtn() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scroll]);

  const backToTop = () => {
    window.scrollTo(0, 0);
  };
  return (
    <a
      onClick={backToTop}
      className={`back-to-top d-flex align-itmes-center justify-content-center ${scroll > 100 ? "active" : undefined}`}
    >
      <i className="bi bi-arrow-up-short"></i>
    </a>
  );
}
