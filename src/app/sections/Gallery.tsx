"use client";

import React, { useState, useEffect } from "react";
import { gallery } from "../data/data";
import type GlightboxType from "glightbox";
import "glightbox/dist/css/glightbox.min.css";
import SectionTitle from "../components/SectionTitle";
import GalleryItem from "../components/GalleryItem";
import ImagePreloader from "../components/ImagePreloader";
export default function Gallery() {
  const [images, setImages] = useState<any | []>([]);
  const getGalleryData = () => {
    setImages(gallery);
  };

  useEffect(() => {
    getGalleryData();
  }, []);
  useEffect(() => {
    if (images.length === 0) return;

    let lightbox: ReturnType<typeof GlightboxType> | null = null;
    let cancelled = false;

    import("glightbox").then(({ default: GLightbox }) => {
      if (cancelled) return;
      lightbox = GLightbox({ selector: ".gallery-lightbox" });
    });
    return () => {
      cancelled = true;
      lightbox?.destroy();
    };
  }, [images]);
  return (
    <section id="gallery" className="gallery">
      <div className="container" data-aos="fade-up">
        <SectionTitle title="Gallery" subtitle="A Taste of What We Do" />
      </div>
      <div className="container-fluid" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-0">
          {images.length === 0
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="col-md-4 col-lg-2 p-2">
                  <ImagePreloader bufferColor="rgba(12,11,9,0.6)" showSpinner />
                </div>
              ))
            : images.map((image: { id: number; image: string }) => (
                <GalleryItem key={image.id} item={image} />
              ))}
        </div>
      </div>
    </section>
  );
}
