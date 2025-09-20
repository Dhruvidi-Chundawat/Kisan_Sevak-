import React, { useState, useEffect } from "react";
import "./home.css";
import logo from "../assets/IMG_8186.PNG";
import cropPredictionIcon from "../assets/freepik__icon-for-crop-prediction-a-stylized-weather-vane-p__50420.png";
import cropRecommendationIcon from "../assets/freepik__icon-for-crop-recommendation-a-hand-holding-a-seed__50421.png";
import marketplaceIcon from "../assets/freepik__icon-for-market-community-a-bustling-farmers-marke__50418.png";
import communityIcon from "../assets/freepik__icon-for-image-recognition-a-camera-lens-focusing-__50422.png";
import diseaseDetectionIcon from "../assets/freepik__icon-for-disease-detection-a-closeup-of-a-leaf-wit__50419.png";
import galleryImage1 from "../assets/amol-sonar-Y2bJAj3NwSc-unsplash.jpg";
import galleryImage2 from "../assets/guru-moorthy-gokul-BnsyVc5z0zs-unsplash.jpg";
import galleryImage3 from "../assets/vivek-vk-7YV-1obuFlg-unsplash.jpg";
import footerLogo1 from "../assets/Digital_India.webp";
import footerLogo2 from "../assets/Government_of_India_logo.svg.png";

function Home({ lang = "en" }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const galleryImages = [galleryImage1, galleryImage2, galleryImage3];
  
  const texts = {
    en: {
      siteName: "Kisan Sevak",
      welcomeMessage: "Welcome to Kisan Sevak - Your Farming Partner",
      breakingNews: "Breaking News",
      newsItems: [
        "Govt launches new scheme to support farmers with subsidies",
        "Crop prediction upgraded with latest weather model data", 
        "Plant disease early warning system shows promising results"
      ],
      ourFeatures: "Our Features",
      features: [
        {
          title: "Crop Prediction",
          description: "Forecast your crop growth and yield using advanced AI techniques",
          icon: cropPredictionIcon
        },
        {
          title: "Crop Recommendation", 
          description: "Get personalized suggestions based on your land and weather conditions",
          icon: cropRecommendationIcon
        },
        {
          title: "Marketplace",
          description: "Buy and sell agricultural products directly with other farmers",
          icon: marketplaceIcon
        },
        {
          title: "Community",
          description: "Connect with fellow farmers and share knowledge and experiences",
          icon: communityIcon
        },
        {
          title: "Disease Detection",
          description: "Identify plant diseases early from leaf images for timely treatment",
          icon: diseaseDetectionIcon
        }
      ],
      galleryTitle: "Gallery"
    },
    hi: {
      siteName: "किसान सेवक",
      welcomeMessage: "किसान सेवक में आपका स्वागत है - आपका खेती का साथी",
      breakingNews: "ताज़ा खबर",
      newsItems: [
        "सरकार द्वारा किसानों के लिए सब्सिडी के साथ नई योजना शुरू की गई",
        "नवीनतम मौसम मॉडल डेटा के साथ फसल भविष्यवाणी को अपग्रेड किया गया",
        "पौधे की बीमारी की पूर्व चेतावनी प्रणाली आशाजनक परिणाम दिखा रही है"
      ],
      ourFeatures: "हमारी विशेषताएं",
      features: [
        {
          title: "फसल पूर्वानुमान",
          description: "उन्नत AI तकनीकों का उपयोग करके अपनी फसल की वृद्धि और उपज का पूर्वानुमान लगाएं",
          icon: cropPredictionIcon
        },
        {
          title: "फसल की सिफारिश",
          description: "अपनी भूमि और मौसम की स्थिति के आधार पर व्यक्तिगत सुझाव प्राप्त करें",
          icon: cropRecommendationIcon
        },
        {
          title: "बाज़ार",
          description: "अन्य किसानों के साथ सीधे कृषि उत्पाद खरीदें और बेचें",
          icon: marketplaceIcon
        },
        {
          title: "समुदाय",
          description: "साथी किसानों से जुड़ें और ज्ञान और अनुभव साझा करें",
          icon: communityIcon
        },
        {
          title: "रोग की पहचान",
          description: "समय पर इलाज के लिए पत्ती की छवियों से पौधे की बीमारियों की जल्दी पहचान करें",
          icon: diseaseDetectionIcon
        }
      ],
      galleryTitle: "गैलरी"
    }
  };

  const t = texts[lang];

  // Auto-slide functionality for gallery
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
    }, 4000);
    
    return () => clearInterval(timer);
  }, [galleryImages.length]);

  return (
    <div 
      className="home-page-container"
      style={{
        maxWidth: '2000px',
        margin: '0 auto',
        padding: '1.5rem 20px',
        backgroundColor: 'rgba(245, 255, 245, 0.85)',
        borderRadius: '10px',
        boxShadow: '0 0 20px rgba(110, 165, 90, 0.2)',
        marginTop: '160px', // HUGE margin to clear navbar
        marginBottom: '2rem',
        position: 'relative',
        zIndex: 1
      }}
    >
      {/* SPACER DIV - Forces content below navbar */}
      <div style={{ height: '40px', width: '100%', display: 'block' }}></div>

      {/* Header with logo and site name */}
      <header 
        className="header"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '1rem',
          paddingTop: '30px',
          position: 'relative',
          zIndex: 1
        }}
      >
        <img 
          src={logo} 
          alt="Kisan Sevak Logo" 
          className="logo"
          style={{
            width: '64px',
            height: '64px',
            maxWidth: '64px',
            maxHeight: '64px',
            objectFit: 'contain'
          }}
        />
        <h1 
          className="site-name"
          style={{
            fontSize: '2.2rem',
            fontWeight: '700',
            color: '#2e7d32',
            userSelect: 'none',
            marginTop: '10px'
          }}
        >
          {t.siteName}
        </h1>
      </header>

      {/* Welcome message */}
      <div className="welcome-section" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 
          className="welcome-message"
          style={{
            fontSize: '1.5rem',
            color: '#388e3c',
            fontWeight: '500'
          }}
        >
          {t.welcomeMessage}
        </h2>
      </div>

      {/* Breaking news ticker */}
      <div 
        className="breaking-news"
        style={{
          display: 'flex',
          alignItems: 'center',
          color: '#d32f2f',
          fontWeight: '600',
          fontSize: '1.1rem',
          marginBottom: '2rem',
          overflow: 'hidden',
          position: 'relative',
          height: '30px',
          userSelect: 'none'
        }}
      >
        <span 
          className="breaking-label"
          style={{
            marginRight: '10px',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }}
        >
          {t.breakingNews}:
        </span>
        <div 
          className="ticker"
          style={{
            flex: 1,
            overflow: 'hidden',
            position: 'relative'
          }}
        >
          <div 
            className="ticker-move"
            style={{
              display: 'inline-block',
              whiteSpace: 'nowrap',
              animation: 'tickerScroll 20s linear infinite'
            }}
          >
            {t.newsItems.map((item, index) => (
              <span key={index} className="news-item">
                {item} &nbsp;&nbsp;&nbsp;&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Features section with exactly 5 features */}
      <section className="features-section" style={{ marginBottom: '3rem' }}>
        <h2 style={{
          color: '#2e7d32',
          fontWeight: '700',
          marginBottom: '1.5rem',
          fontSize: '2rem',
          textAlign: 'center'
        }}>
          {t.ourFeatures}
        </h2>
        <div 
          className="features-grid"
          style={{
            display: 'grid',
            gap: '1.8rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))'
          }}
        >
          {t.features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card" 
              tabIndex="0"
              style={{
                backgroundColor: '#eaf6ea',
                borderRadius: '12px',
                padding: '1.8rem 1.5rem',
                boxShadow: '0 3px 10px rgba(46, 125, 50, 0.2)',
                textAlign: 'center',
                transition: 'box-shadow 0.3s ease, transform 0.3s ease',
                cursor: 'pointer',
                userSelect: 'none'
              }}
            >
              <img 
                src={feature.icon} 
                alt={feature.title} 
                className="feature-icon"
                style={{
                  width: '58px',
                  height: '58px',
                  maxWidth: '58px',
                  maxHeight: '58px',
                  objectFit: 'contain',
                  margin: '0 auto 1rem auto'
                }}
              />
              <h3 
                className="feature-title"
                style={{
                  fontSize: '1.4rem',
                  fontWeight: '700',
                  color: '#2e7d32',
                  marginBottom: '0.6rem'
                }}
              >
                {feature.title}
              </h3>
              <p 
                className="feature-desc"
                style={{
                  fontSize: '1rem',
                  color: '#476f3f',
                  lineHeight: '1.5'
                }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery section with slideshow */}
      <section className="gallery-section" style={{ marginBottom: '3rem' }}>
        <h2 
          className="gallery-title"
          style={{
            color: '#2e7d32',
            fontWeight: '700',
            marginBottom: '1rem',
            fontSize: '2rem',
            textAlign: 'center'
          }}
        >
          {t.galleryTitle}
        </h2>
        <div className="gallery-container" style={{ position: 'relative', textAlign: 'center' }}>
          <div className="gallery-slide" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img 
              src={galleryImages[currentSlide]} 
              alt={`Gallery ${currentSlide + 1}`} 
              className="gallery-image"
              style={{
                maxWidth: '100%',
                maxHeight: '350px',
                borderRadius: '12px',
                boxShadow: '0 4px 16px rgba(46, 125, 50, 0.3)',
                objectFit: 'cover'
              }}
            />
          </div>
          <div 
            className="gallery-dots"
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '10px',
              marginTop: '1rem'
            }}
          >
            {galleryImages.map((_, index) => (
              <span
                key={index}
                className={`dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: currentSlide === index ? '#4caf50' : '#ccc',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s ease'
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to action buttons */}
      <div className="hero-cta-buttons" style={{ textAlign: 'center', margin: '2rem 0' }}>
        <a 
          href={`/register?lang=${lang}`} 
          className="btn btn-primary"
          style={{
            margin: '0 12px',
            padding: '13px 32px',
            fontWeight: '700',
            borderRadius: '25px',
            textDecoration: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)',
            display: 'inline-block',
            backgroundColor: '#2e7d32',
            color: 'white'
          }}
        >
          {lang === 'en' ? 'Get Started' : 'शुरू करें'}
        </a>
        <a 
          href={`/guidelines?lang=${lang}`} 
          className="btn btn-secondary"
          style={{
            margin: '0 12px',
            padding: '13px 32px',
            fontWeight: '700',
            borderRadius: '25px',
            textDecoration: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)',
            display: 'inline-block',
            backgroundColor: '#ffffff',
            color: '#4caf50',
            border: '2px solid #4caf50'
          }}
        >
          {lang === 'en' ? 'Learn More' : 'और जानें'}
        </a>
      </div>

      {/* Footer with government logos */}
      <footer 
        className="footer"
        style={{
          backgroundColor: '#2e7d32',
          color: 'white',
          padding: '1rem 30px',
          borderRadius: '8px',
          userSelect: 'none'
        }}
      >
        <div 
          className="footer-content"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}
        >
          <p 
            className="footer-centered"
            style={{
              fontWeight: '700',
              fontSize: '1rem'
            }}
          >
            {t.siteName}
          </p>
          <div 
            className="footer-logos"
            style={{
              position: 'absolute',
              right: 0,
              display: 'flex',
              gap: '1rem',
              alignItems: 'center'
            }}
          >
            <img 
              src={footerLogo1} 
              alt="Digital India" 
              className="footer-logo"
              style={{
                height: '40px',
                maxHeight: '40px',
                objectFit: 'contain'
              }}
            />
            <img 
              src={footerLogo2} 
              alt="Government of India" 
              className="footer-logo"
              style={{
                height: '40px',
                maxHeight: '40px',
                objectFit: 'contain'
              }}
            />
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
