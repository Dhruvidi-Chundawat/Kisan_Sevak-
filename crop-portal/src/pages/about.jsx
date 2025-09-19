import React from 'react';
import { Link } from 'react-router-dom';

function About({ lang = "en" }) {
  const texts = {
    en: {
      title: "About Kisan Sevak",
      backButton: "← Back to Home",
      hero: {
        title: "Empowering Farmers Through Technology",
        subtitle: "Transforming agriculture with AI-powered solutions for a sustainable future"
      },
      mission: {
        title: "Our Mission",
        content: "At Kisan Sevak, we are dedicated to revolutionizing agriculture by providing farmers with cutting-edge technology and data-driven insights. Our mission is to increase crop productivity, reduce farming risks, and ensure sustainable agricultural practices for future generations."
      },
      vision: {
        title: "Our Vision", 
        content: "To become India's leading digital agricultural platform that bridges the gap between traditional farming methods and modern technology, creating a more prosperous and sustainable farming ecosystem."
      },
      story: {
        title: "Our Story",
        content: "Founded in 2024 by a team of passionate technologists and agricultural experts, Kisan Sevak emerged from the recognition that Indian farmers needed access to modern tools and knowledge. We started with a simple belief: technology should empower, not complicate, the farming process."
      },
      features: {
        title: "What We Offer",
        items: [
          {
            icon: "🌾",
            title: "AI-Powered Crop Prediction",
            description: "Advanced machine learning algorithms analyze weather patterns, soil conditions, and historical data to provide accurate crop yield predictions."
          },
          {
            icon: "💡",
            title: "Smart Crop Recommendations",
            description: "Personalized crop suggestions based on your land characteristics, climate conditions, and market demand analysis."
          },
          {
            icon: "🔍",
            title: "Disease Detection System",
            description: "Revolutionary image recognition technology that identifies plant diseases early, helping prevent crop losses."
          },
          {
            icon: "👥",
            title: "Farmer Community Network",
            description: "Connect with fellow farmers, share experiences, learn best practices, and build valuable agricultural relationships."
          },
          {
            icon: "🛒",
            title: "Digital Marketplace",
            description: "Direct buying and selling platform that connects farmers with buyers, eliminating middlemen and ensuring fair prices."
          },
          {
            icon: "🌤️",
            title: "Weather Intelligence",
            description: "Hyperlocal weather forecasting and alerts specifically designed for agricultural decision-making."
          }
        ]
      },
      achievements: {
        title: "Our Impact",
        stats: [
          {
            number: "50,000+",
            label: "Farmers Served",
            description: "Active users across 15 Indian states"
          },
          {
            number: "2.5M+",
            label: "Acres Covered",
            description: "Agricultural land under our digital ecosystem"
          },
          {
            number: "85%",
            label: "Accuracy Rate",
            description: "Disease detection and crop prediction accuracy"
          },
          {
            number: "₹500Cr+",
            label: "Economic Impact",
            description: "Value generated for farming communities"
          }
        ]
      },
      partnerships: {
        title: "Our Partners",
        description: "Collaborating with leading organizations to maximize our impact",
        partners: [
          "Indian Council of Agricultural Research (ICAR)",
          "Ministry of Agriculture & Farmers Welfare",
          "State Agricultural Universities",
          "Krishi Vigyan Kendras (KVKs)",
          "Agricultural Technology Companies",
          "Research Institutions",
          "Financial Service Providers",
          "Rural Development Organizations"
        ]
      },
      commitment: {
        title: "Our Commitment",
        points: [
          "Empowering farmers with accessible technology",
          "Promoting sustainable agricultural practices",
          "Ensuring data privacy and security",
          "Providing multilingual support",
          "Continuous innovation and improvement",
          "Building inclusive farming communities"
        ]
      },
      contact: {
        title: "Get in Touch",
        description: "Have questions or suggestions? We'd love to hear from you!",
        email: "contact@kisansevak.com",
        phone: "+91-11-4567-8900",
        address: "Agricultural Technology Center, Sector 62, Noida, Uttar Pradesh 201301"
      }
    },
    hi: {
      title: "किसान सेवक के बारे में",
      backButton: "← होम पर वापस जाएं",
      hero: {
        title: "प्रौद्योगिकी के माध्यम से किसानों को सशक्त बनाना",
        subtitle: "एक स्थायी भविष्य के लिए AI-संचालित समाधानों के साथ कृषि को बदलना"
      },
      mission: {
        title: "हमारा मिशन",
        content: "किसान सेवक में, हम किसानों को अत्याधुनिक तकनीक और डेटा-संचालित अंतर्दृष्टि प्रदान करके कृषि में क्रांति लाने के लिए समर्पित हैं। हमारा मिशन फसल उत्पादकता बढ़ाना, कृषि जोखिमों को कम करना, और भविष्य की पीढ़ियों के लिए स्थायी कृषi पद्धतियों को सुनिश्चित करना है।"
      },
      vision: {
        title: "हमारी दृष्टि",
        content: "भारत का अग्रणी डिजिटल कृषि मंच बनना जो पारंपरिक कृषि पद्धतियों और आधुनिक तकनीक के बीच की खाई को पाटता है, एक अधिक समृद्ध और स्थायी कृषि पारिस्थितिकी तंत्र का निर्माण करता है।"
      },
      story: {
        title: "हमारी कहानी",
        content: "2024 में उत्साही प्रौद्योगिकीविदों और कृषि विशेषज्ञों की एक टीम द्वारा स्थापित, किसान सेवक इस पहचान से उभरा कि भारतीय किसानों को आधुनिक उपकरणों और ज्ञान तक पहुंच की आवश्यकता है। हमने एक सरल विश्वास के साथ शुरुआत की: प्रौद्योगिकी को कृषि प्रक्रिया को जटिल नहीं, बल्कि सशक्त बनाना चाहिए।"
      },
      features: {
        title: "हम क्या प्रदान करते हैं",
        items: [
          {
            icon: "🌾",
            title: "AI-संचालित फसल पूर्वानुमान",
            description: "उन्नत मशीन लर्निंग एल्गोरिदम मौसम के पैटर्न, मिट्टी की स्थिति और ऐतिहासिक डेटा का विश्लेषण करके सटीक फसल उत्पादन पूर्वानुमान प्रदान करते हैं।"
          },
          {
            icon: "💡",
            title: "स्मार्ट फसल सिफारिशें",
            description: "आपकी भूमि की विशेषताओं, जलवायु परिस्थितियों और बाजार की मांग विश्लेषण के आधार पर व्यक्तिगत फसल सुझाव।"
          },
          {
            icon: "🔍",
            title: "रोग का पता लगाने की प्रणाली",
            description: "क्रांतिकारी छवि पहचान तकनीक जो पौधों की बीमारियों की जल्दी पहचान करती है, फसल के नुकसान को रोकने में मदद करती है।"
          },
          {
            icon: "👥",
            title: "किसान समुदाय नेटवर्क",
            description: "साथी किसानों से जुड़ें, अनुभव साझा करें, बेहतरीन प्रथाओं को सीखें, और मूल्यवान कृषि संबंध बनाएं।"
          },
          {
            icon: "🛒",
            title: "डिजिटल मार्केटप्लेस",
            description: "प्रत्यक्ष खरीद-बिक्री मंच जो किसानों को खरीदारों से जोड़ता है, बिचौलियों को हटाता है और उचित कीमतों को सुनिश्चित करता है।"
          },
          {
            icon: "🌤️",
            title: "मौसम बुद्धिमत्ता",
            description: "कृषि निर्णय लेने के लिए विशेष रूप से डिज़ाइन की गई हाइपरलोकल मौसम पूर्वानुमान और अलर्ट।"
          }
        ]
      },
      achievements: {
        title: "हमारा प्रभाव",
        stats: [
          {
            number: "50,000+",
            label: "किसानों की सेवा",
            description: "15 भारतीय राज्यों में सक्रिय उपयोगकर्ता"
          },
          {
            number: "2.5M+",
            label: "एकड़ कवर किया गया",
            description: "हमारे डिजिटल पारिस्थितिकी तंत्र के तहत कृषि भूमि"
          },
          {
            number: "85%",
            label: "सटीकता दर",
            description: "रोग का पता लगाने और फसल भविष्यवाणी की सटीकता"
          },
          {
            number: "₹500Cr+",
            label: "आर्थिक प्रभाव",
            description: "कृषि समुदायों के लिए उत्पन्न मूल्य"
          }
        ]
      },
      partnerships: {
        title: "हमारे साझेदार",
        description: "हमारे प्रभाव को अधिकतम करने के लिए अग्रणी संगठनों के साथ सहयोग",
        partners: [
          "भारतीय कृषि अनुसंधान परिषद (ICAR)",
          "कृषि और किसान कल्याण मंत्रालय",
          "राज्य कृषि विश्वविद्यालय",
          "कृषि विज्ञान केंद्र (KVKs)",
          "कृषि प्रौद्योगिकी कंपनियां",
          "अनुसंधान संस्थान",
          "वित्तीय सेवा प्रदाता",
          "ग्रामीण विकास संगठन"
        ]
      },
      commitment: {
        title: "हमारी प्रतिबद्धता",
        points: [
          "सुलभ प्रौद्योगिकी के साथ किसानों को सशक्त बनाना",
          "स्थायी कृषि प्रथाओं को बढ़ावा देना",
          "डेटा गोपनीयता और सुरक्षा सुनिश्चित करना",
          "बहुभाषी समर्थन प्रदान करना",
          "निरंतर नवाचार और सुधार",
          "समावेशी कृषि समुदायों का निर्माण"
        ]
      },
      contact: {
        title: "संपर्क में रहें",
        description: "कोई प्रश्न या सुझाव हैं? हम आपसे सुनना पसंद करेंगे!",
        email: "contact@kisansevak.com",
        phone: "+91-11-4567-8900",
        address: "कृषि प्रौद्योगिकी केंद्र, सेक्टर 62, नोएडा, उत्तर प्रदेश 201301"
      }
    }
  };

  const t = texts[lang];

  return (
    <div className="about-page-container">
      <div className="page-wrapper">
        {/* Back Button */}
        <Link to={`/?lang=${lang}`} className="back-button">
          {t.backButton}
        </Link>

        {/* Hero Section */}
        <div className="hero-section">
          <h1 className="page-header">{t.title}</h1>
          <div className="hero-content">
            <h2 className="hero-title">{t.hero.title}</h2>
            <p className="hero-subtitle">{t.hero.subtitle}</p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mission-vision-section">
          <div className="mission-vision-grid">
            <div className="about-section mission-section">
              <div className="section-icon">🎯</div>
              <h2>{t.mission.title}</h2>
              <p>{t.mission.content}</p>
            </div>

            <div className="about-section vision-section">
              <div className="section-icon">🌟</div>
              <h2>{t.vision.title}</h2>
              <p>{t.vision.content}</p>
            </div>
          </div>
        </div>

        {/* Our Story */}
        <div className="about-section story-section">
          <div className="section-icon">📖</div>
          <h2>{t.story.title}</h2>
          <p>{t.story.content}</p>
        </div>

        {/* Features */}
        <div className="features-showcase">
          <h2 className="section-title">{t.features.title}</h2>
          <div className="features-grid">
            {t.features.items.map((feature, index) => (
              <div key={index} className="feature-showcase-card">
                <div className="feature-showcase-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Impact - Block Style */}
        <div className="about-section achievements-section">
          <div className="section-icon">📈</div>
          <h2>{t.achievements.title}</h2>
          <div className="stats-grid">
            {t.achievements.stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-description">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Partners - Block Style */}
        <div className="about-section partnerships-section">
          <div className="section-icon">🤝</div>
          <h2>{t.partnerships.title}</h2>
          <p className="section-subtitle">{t.partnerships.description}</p>
          <div className="partners-grid">
            {t.partnerships.partners.map((partner, index) => (
              <div key={index} className="partner-item">
                <span className="partner-bullet">🤝</span>
                <span>{partner}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment */}
        <div className="about-section commitment-section">
          <div className="section-icon">💪</div>
          <h2>{t.commitment.title}</h2>
          <ul className="commitment-list">
            {t.commitment.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="contact-section">
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-subtitle">{t.contact.description}</p>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <span>{t.contact.email}</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <span>{t.contact.phone}</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>{t.contact.address}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
