"use client";

import React, { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import "./imagePreloader.css";

type Props = {
  src?: string | StaticImageData;
  alt?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  style?: React.CSSProperties;
  bufferColor?: string;
  showSpinner?: boolean;
};

export default function ImagePreloader({
  src,
  alt = "",
  width,
  height,
  fill = false,
  className = "",
  priority = false,
  style,
  bufferColor = 'rgba(12,11,9,0.6)',
  showSpinner = false,
}: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`img-preloader ${className}`}
      style={fill ? { position: "relative" } : undefined}
    >
      {!loaded && (
        <div className="img-placeholder" style={{ background: bufferColor }}>
          {showSpinner && <div className="img-spinner" />}
        </div>
      )}

      {src && (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          fill={fill}
          onLoadingComplete={() => setLoaded(true)}
          className={`img-content ${loaded ? "loaded" : ""}`}
          priority={priority}
          style={style}
        />
      )}
    </div>
  );
}
