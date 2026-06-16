'use client'
import React, {useEffect} from "react";
import './galleryItem.css'
import Image from "next/image";

export default function GalleryItem({item}: {
  item : {
    id:number;
    image:string;
  }
}) {
  return (
    <div className="col-lg-3 col-md-4">
      <div className="gallery-item">
        <a href={item.image} className="gallery-lightbox" data-gall="gallery-item">
          <Image
            src={item.image}
            alt=""
            width={500}
            height={300}
            style={{ width: '100%', height: 200, objectFit: 'cover' }}
            className="img-fluid"
          />
        </a>
      </div>
    </div>
  );
}
