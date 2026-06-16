"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { gallery } from "../data/data";
import SectionTitle from "../components/SectionTitle";

export default function Gallery() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoplay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % gallery.length);
    }, 4000);
  };

  useEffect(() => {
    startAutoplay();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const goPrev = () => {
    setCurrent((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
    startAutoplay(); // reset timer after manual click
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % gallery.length);
    startAutoplay(); // reset timer after manual click
  };

  if (gallery.length === 0) return null;

  return (
    <section id="gallery" className="gallery">
      <div className="container" data-aos="fade-up">
        <SectionTitle title="Gallery" subtitle="A Taste of What We Do" />
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 900,
            margin: "0 auto",
            height: 500,
            overflow: "hidden",
            borderRadius: 8,
          }}
        >
          {gallery.map((item: { id: number; image: string }, index: number) => (
            <Image
              key={item.id}
              src={item.image}
              alt=""
              fill
              priority={index === 0}
              style={{
                objectFit: "cover",
                opacity: index === current ? 1 : 0,
                transition: "opacity 0.8s ease-in-out",
                position: "absolute",
              }}
            />
          ))}

          <button
            onClick={goPrev}
            aria-label="Previous image"
            style={{
              position: "absolute",
              top: "50%",
              left: 10,
              transform: "translateY(-50%)",
              background: "rgba(0,0,0,0.5)",
              color: "#fff",
              border: "none",
              borderRadius: "50%",
              width: 40,
              height: 40,
              cursor: "pointer",
              zIndex: 2,
              fontSize: 20,
            }}
          >
            ‹
          </button>

          <button
            onClick={goNext}
            aria-label="Next image"
            style={{
              position: "absolute",
              top: "50%",
              right: 10,
              transform: "translateY(-50%)",
              background: "rgba(0,0,0,0.5)",
              color: "#fff",
              border: "none",
              borderRadius: "50%",
              width: 40,
              height: 40,
              cursor: "pointer",
              zIndex: 2,
              fontSize: 20,
            }}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}