import React, { useEffect, useState } from "react";
import "../styles/Home.css";

const images = [
  "/gallery1.jpg",
  "/gallery2.jpg",
  "/gallery3.jpg",
];

function Gallery() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="gallery">
      <img src={images[current]} alt="Farm" className="gallery-img" />
    </div>
  );
}

export default Gallery;
