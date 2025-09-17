import React, { useState, useEffect } from 'react';
import './about.css';

const images = [
  '/images/photo1.jpg',
  '/images/photo2.jpg',
  '/images/photo3.jpg'
];

const descriptions = {
  en: `Kisan Sevak helps farmers by recommending crops based on soil, temperature, humidity,
        crop rotation prediction, community chat for sharing knowledge, a marketplace to sell goods online,
        and image recognition to diagnose plant diseases from photos. Kisan Sevak is a holistic platform for farmers.`,
  hi: `किसान सेवक किसानों की मदद करता है मिट्टी, तापमान, नमी के आधार पर फसल की सिफारिश करके,
       फसल चक्र का पूर्वानुमान, अनुभव के आधार पर ज्ञान साझा करने के लिए सामुदायिक चैट,
       ऑनलाइन माल बेचने के लिए बाजार, और फोटो से पौधे की बीमारी पहचान।
       किसान सेवक किसान के लिए एक समग्र प्लेटफॉर्म है।`
};

function About({ lang }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about-container">
      <div className="image-carousel">
        <img src={images[currentIndex]} alt={`slide ${currentIndex + 1}`} />
      </div>

      <div className="description">
        <p>{descriptions[lang] || descriptions.en}</p>
      </div>
    </div>
  );
}

export default About;
