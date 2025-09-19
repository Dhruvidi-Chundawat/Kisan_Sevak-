import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './dashboard.css';

// Import profile avatar - adjust path if needed
const profileAvatar = '/src/assets/login avatar.jpg';

function Dashboard({ lang = "en" }) {
  const [activeSection, setActiveSection] = useState('profile');
  const [userInfo, setUserInfo] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Get user info from login state or localStorage
  useEffect(() => {
    const userData = location.state?.userData || JSON.parse(localStorage.getItem('userData') || '{}');
    if (!userData.name) {
      navigate('/login');
      return;
    }
    setUserInfo(userData);
  }, [location.state, navigate]);

  const texts = {
    en: {
      welcome: "Welcome back",
      dashboard: "Dashboard",
      profile: "My Profile",
      cropPrediction: "Crop Prediction",
      cropRecommendation: "Crop Recommendation", 
      diseaseDetection: "Disease Detection",
      community: "Community",
      marketplace: "Marketplace",
      logout: "Logout"
    },
    hi: {
      welcome: "वापसी पर स्वागत है",
      dashboard: "डैशबोर्ड",
      profile: "मेरी प्रोफ़ाइल",
      cropPrediction: "फसल पूर्वानुमान",
      cropRecommendation: "फसल की सिफारिश",
      diseaseDetection: "रोग की पहचान",
      community: "समुदाय",
      marketplace: "बाज़ार",
      logout: "लॉग आउट"
    }
  };

  const t = texts[lang];

  const sidebarItems = [
    { id: 'profile', name: t.profile, icon: '👤' },
    { id: 'cropPrediction', name: t.cropPrediction, icon: '🌾' },
    { id: 'cropRecommendation', name: t.cropRecommendation, icon: '💡' },
    { id: 'diseaseDetection', name: t.diseaseDetection, icon: '🔍' },
    { id: 'community', name: t.community, icon: '👥' },
    { id: 'marketplace', name: t.marketplace, icon: '🛒' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('userData');
    navigate('/login');
  };

  // Simple content components (inline to avoid import issues)
  const UserProfile = ({ userInfo, lang }) => {
    const profileTexts = {
      en: {
        title: "User Profile",
        name: "Name",
        email: "Email",
        joined: "Member since"
      },
      hi: {
        title: "उपयोगकर्ता प्रोफ़ाइल",
        name: "नाम",
        email: "ईमेल",
        joined: "सदस्य बने"
      }
    };
    const pt = profileTexts[lang];

    return (
      <div className="feature-page">
        <div className="feature-header">
          <h2>{pt.title}</h2>
          <p>Welcome to your profile</p>
        </div>
        <div className="feature-content">
          <div className="profile-card">
            <img 
              src={profileAvatar} 
              alt="Profile" 
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                objectFit: 'cover',
                marginBottom: '1rem'
              }}
            />
            <div className="profile-details">
              <p><strong>{pt.name}:</strong> {userInfo?.name || 'N/A'}</p>
              <p><strong>{pt.email}:</strong> {userInfo?.email || 'N/A'}</p>
              <p><strong>{pt.joined}:</strong> {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const CropPrediction = ({ lang }) => {
    const cpTexts = {
      en: { title: "Crop Prediction", desc: "AI-powered crop yield prediction" },
      hi: { title: "फसल पूर्वानुमान", desc: "AI-संचालित फसल उत्पादन पूर्वानुमान" }
    };
    const cpt = cpTexts[lang];

    return (
      <div className="feature-page">
        <div className="feature-header">
          <h2>{cpt.title}</h2>
          <p>{cpt.desc}</p>
        </div>
        <div className="feature-content">
          <div className="coming-soon">
            <h3>🌾 {lang === 'en' ? 'Coming Soon' : 'जल्द आ रहा है'}</h3>
            <p>{lang === 'en' ? 'Advanced crop prediction features will be available soon.' : 'उन्नत फसल भविष्यवाणी सुविधाएं जल्द ही उपलब्ध होंगी।'}</p>
          </div>
        </div>
      </div>
    );
  };

  const CropRecommendation = ({ lang }) => {
    const crTexts = {
      en: { title: "Crop Recommendation", desc: "Get personalized crop suggestions" },
      hi: { title: "फसल की सिफारिश", desc: "व्यक्तिगत फसल सुझाव प्राप्त करें" }
    };
    const crt = crTexts[lang];

    return (
      <div className="feature-page">
        <div className="feature-header">
          <h2>{crt.title}</h2>
          <p>{crt.desc}</p>
        </div>
        <div className="feature-content">
          <div className="coming-soon">
            <h3>💡 {lang === 'en' ? 'Coming Soon' : 'जल्द आ रहा है'}</h3>
            <p>{lang === 'en' ? 'Smart crop recommendation system will be available soon.' : 'स्मार्ट फसल सिफारिश प्रणाली जल्द ही उपलब्ध होगी।'}</p>
          </div>
        </div>
      </div>
    );
  };

  const DiseaseDetection = ({ lang }) => {
    const ddTexts = {
      en: { title: "Disease Detection", desc: "AI-powered plant disease identification" },
      hi: { title: "रोग की पहचान", desc: "AI-संचालित पौधे रोग पहचान" }
    };
    const ddt = ddTexts[lang];

    return (
      <div className="feature-page">
        <div className="feature-header">
          <h2>{ddt.title}</h2>
          <p>{ddt.desc}</p>
        </div>
        <div className="feature-content">
          <div className="coming-soon">
            <h3>🔍 {lang === 'en' ? 'Coming Soon' : 'जल्द आ रहा है'}</h3>
            <p>{lang === 'en' ? 'Advanced disease detection features will be available soon.' : 'उन्नत रोग का पता लगाने की सुविधाएं जल्द ही उपलब्ध होंगी।'}</p>
          </div>
        </div>
      </div>
    );
  };

  const Community = ({ lang }) => {
    const commTexts = {
      en: { title: "Community", desc: "Connect with fellow farmers" },
      hi: { title: "समुदाय", desc: "साथी किसानों से जुड़ें" }
    };
    const ct = commTexts[lang];

    return (
      <div className="feature-page">
        <div className="feature-header">
          <h2>{ct.title}</h2>
          <p>{ct.desc}</p>
        </div>
        <div className="feature-content">
          <div className="coming-soon">
            <h3>👥 {lang === 'en' ? 'Coming Soon' : 'जल्द आ रहा है'}</h3>
            <p>{lang === 'en' ? 'Farmer community features will be available soon.' : 'किसान समुदाय सुविधाएं जल्द ही उपलब्ध होंगी।'}</p>
          </div>
        </div>
      </div>
    );
  };

  const MarketPlace = ({ lang }) => {
    const mpTexts = {
      en: { title: "Marketplace", desc: "Buy and sell agricultural products" },
      hi: { title: "बाज़ार", desc: "कृषि उत्पाद खरीदें और बेचें" }
    };
    const mpt = mpTexts[lang];

    return (
      <div className="feature-page">
        <div className="feature-header">
          <h2>{mpt.title}</h2>
          <p>{mpt.desc}</p>
        </div>
        <div className="feature-content">
          <div className="coming-soon">
            <h3>🛒 {lang === 'en' ? 'Coming Soon' : 'जल्द आ रहा है'}</h3>
            <p>{lang === 'en' ? 'Marketplace features will be available soon.' : 'बाज़ार सुविधाएं जल्द ही उपलब्ध होंगी।'}</p>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch(activeSection) {
      case 'profile':
        return <UserProfile userInfo={userInfo} lang={lang} />;
      case 'cropPrediction':
        return <CropPrediction lang={lang} />;
      case 'cropRecommendation':
        return <CropRecommendation lang={lang} />;
      case 'diseaseDetection':
        return <DiseaseDetection lang={lang} />;
      case 'community':
        return <Community lang={lang} />;
      case 'marketplace':
        return <MarketPlace lang={lang} />;
      default:
        return <UserProfile userInfo={userInfo} lang={lang} />;
    }
  };

  if (!userInfo) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '1.2rem',
        color: '#2e7d32'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="dashboard-sidebar">
        {/* Profile Section */}
        <div className="sidebar-profile">
          <img 
            src={profileAvatar} 
            alt="Profile" 
            className="profile-avatar"
            onClick={() => setActiveSection('profile')}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '4px solid rgba(255, 255, 255, 0.3)',
              cursor: 'pointer',
              marginBottom: '1rem'
            }}
          />
          <h3 className="profile-name">{userInfo.name}</h3>
          <p className="profile-email">{userInfo.email}</p>
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar-nav">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-text">{item.name}</span>
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <span className="nav-icon">🚪</span>
            <span className="nav-text">{t.logout}</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <header className="dashboard-header">
          <h1>{t.welcome}, {userInfo.name}!</h1>
          <div className="header-actions">
            <span className="current-time">
              {new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-US')}
            </span>
          </div>
        </header>

        <div className="content-area">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

