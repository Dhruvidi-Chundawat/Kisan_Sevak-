import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ChatBot from "./component/ChatBot";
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
    console.log("=== DASHBOARD USEEFFECT DEBUG ===");
    console.log("location.state:", location.state);
    console.log("localStorage userData:", localStorage.getItem('userData'));
    
    const userData = location.state?.userData || JSON.parse(localStorage.getItem('userData') || '{}');
    console.log("Parsed userData:", userData);
    
    // Check for different possible name fields
    const hasUserData = userData && (
      userData.name || 
      userData.first_name || 
      userData.username || 
      userData.phone_number ||
      userData.id
    );
    
    console.log("hasUserData:", hasUserData);
    
    if (!hasUserData) {
      console.log("❌ No user data found, redirecting to login");
      navigate('/login');
      return;
    }
    
    // Normalize user data structure
    const normalizedUserData = {
      ...userData,
      name: userData.name || `${userData.first_name || ''} ${userData.middle_name || ''} ${userData.last_name || ''}`.trim() || userData.username || 'User',
      email: userData.email || userData.phone_number || 'No email provided'
    };
    
    console.log("✅ Setting normalized user data:", normalizedUserData);
    setUserInfo(normalizedUserData);
  }, [location.state, navigate]);

  const texts = {
    en: {
      welcome: "Welcome back",
      dashboard: "Dashboard", 
      profile: "My Profile",
      cropRecommendation: "Crop Recommendation", 
      diseaseDetection: "Disease Detection",
      community: "Community",
      marketplace: "Marketplace",
      aiAssistant: "AI Assistant",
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
      aiAssistant: "AI सहायक",
      logout: "लॉग आउट"
    }
  };

  const t = texts[lang];

  const sidebarItems = [
    { id: 'profile', name: t.profile, icon: '👤' },
    { id: 'cropRecommendation', name: t.cropRecommendation, icon: '💡' },
    { id: 'diseaseDetection', name: t.diseaseDetection, icon: '🔍' },
    { id: 'community', name: t.community, icon: '👥' },
    { id: 'marketplace', name: t.marketplace, icon: '🛒' },
    { id: 'aiAssistant', name: t.aiAssistant, icon: '🤖' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('userData');
    localStorage.removeItem('authToken');
    navigate(`/login?lang=${lang}`);
  };

  // Simple content components (inline to avoid import issues)
  const UserProfile = ({ userInfo, lang }) => {
    const profileTexts = {
      en: {
        title: "User Profile",
        name: "Name",
        phone: "Phone Number",
        state: "State",
        district: "District",
        landArea: "Land Area",
        joined: "Member since"
      },
      hi: {
        title: "उपयोगकर्ता प्रोफ़ाइल",
        name: "नाम",
        phone: "फोन नंबर",
        state: "राज्य",
        district: "जिला", 
        landArea: "भूमि क्षेत्रफल",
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
              <p><strong>{pt.phone}:</strong> {userInfo?.phone_number || userInfo?.email || 'N/A'}</p>
              <p><strong>{pt.state}:</strong> {userInfo?.state || 'N/A'}</p>
              <p><strong>{pt.district}:</strong> {userInfo?.district || 'N/A'}</p>
              <p><strong>{pt.landArea}:</strong> {userInfo?.land_area || 'N/A'} {lang === 'en' ? 'acres' : 'एकड़'}</p>
              <p><strong>{pt.joined}:</strong> {new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-US')}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const AIAssistant = ({ lang }) => {
    const aiTexts = {
      en: { title: "AI Assistant", desc: "Get help with your farming questions" },
      hi: { title: "AI सहायक", desc: "अपने कृषि प्रश्नों में सहायता प्राप्त करें" }
    };
    const ait = aiTexts[lang];

    return (
      <div className="feature-page">
        <div className="feature-header">
          <h2>{ait.title}</h2>
          <p>{ait.desc}</p>
        </div>
        <div className="feature-content" style={{ marginTop: '2rem' }}>
          <ChatBot />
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
    const [formData, setFormData] = useState({
      soilType: '',
      irrigationMethod: 'Tube Well',
      soilPH: '7.2',
      nitrogen: '',
      phosphorus: '',
      potassium: '',
      location: 'Bhopal, Madhya Pradesh',
      temperature: '15.0',
      season: '',
      lastCropSown: 'Rice',
      rainfall: 'Low'
    });

    const [loading, setLoading] = useState(false);
    const [weatherLoading, setWeatherLoading] = useState(false);
    const [recommendations, setRecommendations] = useState(null);
    const [error, setError] = useState('');

    const texts = {
      en: {
        title: "Crop Recommendation System",
        subtitle: "Get personalized crop suggestions based on your soil and environmental conditions",
        soilType: "Soil Type",
        irrigationMethod: "Irrigation Method", 
        soilPH: "Soil pH Level",
        nitrogen: "Nitrogen Status",
        phosphorus: "Phosphorus Status",
        potassium: "Potassium Status",
        location: "Location (City, State)",
        temperature: "Average Temperature (°C)",
        season: "Season",
        lastCropSown: "Last Crop Grown",
        rainfall: "Rainfall Level",
        getRecommendation: "Get Crop Recommendation",
        recommendedCrops: "Recommended Crops",
        probability: "Probability",
        reason: "Recommendation Reason",
        fillAllFields: "Please fill in all the required fields.",
        apiError: "Error getting crop recommendations. Please try again.",
        noToken: "Please login first to get crop recommendations.",
        high: "High",
        medium: "Medium",
        low: "Low",
        selectOption: "Select an option",
        fetchingWeather: "Fetching weather data...",
        weatherError: "Could not fetch weather data. Please enter temperature manually."
      },
      hi: {
        title: "फसल सिफारिश प्रणाली",
        subtitle: "अपनी मिट्टी और पर्यावरणीय परिस्थितियों के आधार पर व्यक्तिगत फसल सुझाव प्राप्त करें",
        soilType: "मिट्टी का प्रकार",
        irrigationMethod: "सिंचाई विधि",
        soilPH: "मिट्टी का pH स्तर",
        nitrogen: "नाइट्रोजन स्थिति",
        phosphorus: "फास्फोरस स्थिति",
        potassium: "पोटेशियम स्थिति",
        location: "स्थान (शहर, राज्य)",
        temperature: "औसत तापमान (°C)",
        season: "मौसम",
        lastCropSown: "पिछली उगाई गई फसल",
        rainfall: "वर्षा स्तर",
        getRecommendation: "फसल की सिफारिश प्राप्त करें",
        recommendedCrops: "सुझाई गई फसलें",
        probability: "संभावना",
        reason: "सिफारिश कारण",
        fillAllFields: "कृपया सभी आवश्यक फील्ड भरें।",
        apiError: "फसल सिफारिश प्राप्त करने में त्रुटि। कृपया पुनः प्रयास करें।",
        noToken: "फसल सिफारिश प्राप्त करने के लिए कृपया पहले लॉगिन करें।",
        high: "उच्च",
        medium: "मध्यम",
        low: "कम",
        selectOption: "एक विकल्प चुनें",
        fetchingWeather: "मौसम डेटा प्राप्त कर रहे हैं...",
        weatherError: "मौसम डेटा प्राप्त नहीं हो सका। कृपया तापमान मैन्युअल रूप से दर्ज करें।"
      }
    };

    const t = texts[lang];

    // Soil types for dropdown
    const soilTypes = {
      en: ["Loamy", "Clay", "Sandy", "Silty", "Peaty", "Chalky", "Saline"],
      hi: ["दोमट", "चिकनी", "बलुई", "गादयुक्त", "पीटी", "चूनायुक्त", "नमकीन"]
    };

    // Seasons for dropdown
    const seasons = {
      en: ["Kharif", "Rabi", "Zaid"],
      hi: ["खरीफ", "रबी", "जायद"]
    };

    // Content levels for NPK
    const contentLevels = [
      { value: 'High', label: t.high },
      { value: 'Medium', label: t.medium },
      { value: 'Low', label: t.low }
    ];

    // Rainfall levels for dropdown
    const rainfallLevels = [
      { value: 'High', label: t.high },
      { value: 'Medium', label: t.medium },
      { value: 'Low', label: t.low }
    ];

    const handleInputChange = (field, value) => {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));

      // If location is changed, fetch weather data
      if (field === 'location' && value.trim().length > 2) {
        fetchWeatherData(value);
      }
    };

    // Enhanced weather API integration with Google Places Geocoding + OpenWeather
    const fetchWeatherData = async (locationString) => {
      if (!locationString.trim()) return;

      setWeatherLoading(true);
      try {
        // Step 1: Get coordinates using Google Geocoding API or OpenWeather's geocoding
        // Using OpenWeatherMap's geocoding service (free alternative)
        const OPENWEATHER_API_KEY = 'YOUR_OPENWEATHER_API_KEY'; // Replace with your OpenWeatherMap API key
        
        // First get coordinates from location name
        const geoResponse = await axios.get(
          `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(locationString)}&limit=1&appid=${OPENWEATHER_API_KEY}`
        );

        if (geoResponse.data && geoResponse.data.length > 0) {
          const { lat, lon } = geoResponse.data[0];
          
          // Step 2: Get weather data using coordinates
          const weatherResponse = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`
          );

          if (weatherResponse.data && weatherResponse.data.main) {
            const temperature = Math.round(weatherResponse.data.main.temp * 10) / 10; // Round to 1 decimal
            setFormData(prev => ({
              ...prev,
              temperature: temperature.toString()
            }));
            console.log(`🌡️ Temperature fetched: ${temperature}°C for ${locationString}`);
          }
        } else {
          // Fallback: Use a simple mock temperature based on location if geocoding fails
          const mockTemp = generateMockTemperature(locationString);
          setFormData(prev => ({
            ...prev,
            temperature: mockTemp.toString()
          }));
          console.log(`🌡️ Using mock temperature: ${mockTemp}°C for ${locationString}`);
        }
      } catch (error) {
        console.error('❌ Weather API error:', error);
        
        // Fallback: Generate mock temperature based on location
        const mockTemp = generateMockTemperature(locationString);
        setFormData(prev => ({
          ...prev,
          temperature: mockTemp.toString()
        }));
        console.log(`🌡️ Weather API failed, using mock temperature: ${mockTemp}°C`);
      } finally {
        setWeatherLoading(false);
      }
    };

    // Generate realistic mock temperature based on location (fallback)
    const generateMockTemperature = (location) => {
      const locationLower = location.toLowerCase();
      
      // Indian cities with typical temperatures
      if (locationLower.includes('mumbai') || locationLower.includes('chennai') || locationLower.includes('kerala')) {
        return Math.floor(Math.random() * (32 - 26) + 26); // 26-32°C (hot coastal)
      } else if (locationLower.includes('delhi') || locationLower.includes('rajasthan') || locationLower.includes('ahmedabad')) {
        return Math.floor(Math.random() * (35 - 28) + 28); // 28-35°C (hot inland)
      } else if (locationLower.includes('bangalore') || locationLower.includes('pune') || locationLower.includes('hyderabad')) {
        return Math.floor(Math.random() * (28 - 22) + 22); // 22-28°C (moderate)
      } else if (locationLower.includes('shimla') || locationLower.includes('manali') || locationLower.includes('kashmir')) {
        return Math.floor(Math.random() * (18 - 8) + 8); // 8-18°C (cool mountains)
      } else {
        // Default for other locations
        return Math.floor(Math.random() * (30 - 20) + 20); // 20-30°C (general)
      }
    };

    const validateForm = () => {
      const requiredFields = ['soilType', 'irrigationMethod', 'soilPH', 'nitrogen', 'phosphorus', 'potassium', 'location', 'season', 'temperature', 'rainfall'];
      
      for (let field of requiredFields) {
        if (!formData[field] || formData[field].trim() === '') {
          setError(t.fillAllFields);
          return false;
        }
      }
      
      const pH = parseFloat(formData.soilPH);
      if (isNaN(pH) || pH < 3.0 || pH > 10.0) {
        setError(lang === 'en' ? 'Please enter a valid pH value between 3.0 and 10.0' : 'कृपया 3.0 और 10.0 के बीच एक वैध pH मान दर्ज करें');
        return false;
      }

      const temp = parseFloat(formData.temperature);
      if (isNaN(temp) || temp < -10 || temp > 50) {
        setError(lang === 'en' ? 'Please enter a valid temperature between -10°C and 50°C' : 'कृपया -10°C और 50°C के बीच एक वैध तापमान दर्ज करें');
        return false;
      }
      
      setError('');
      return true;
    };

    const handleRecommendation = async () => {
      if (!validateForm()) return;

      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError(t.noToken);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const apiData = {
          Soil_Type: formData.soilType.trim(),
          Irrigation_Method: formData.irrigationMethod.trim(),
          Soil_pH: parseFloat(formData.soilPH),
          Nitrogen_Status: formData.nitrogen.trim(),
          Phosphorus_Status: formData.phosphorus.trim(),
          Potassium_Status: formData.potassium.trim(),
          Season: formData.season.trim(),
          Last_Crop: formData.lastCropSown.trim() || "None",
          Avg_Temp: parseFloat(formData.temperature),
          Rainfall: formData.rainfall.trim(),
          top_n: 2
        };

        console.log('📤 Sending crop prediction data:', apiData);

        const response = await axios.post("http://localhost:8000/predict_crop", apiData, {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${authToken}`
          },
          timeout: 15000
        });

        console.log('✅ Crop prediction success:', response.data);

        if (response.data && response.data.predictions && response.data.predictions.length > 0) {
          const formattedRecommendations = response.data.predictions.map((pred, index) => ({
            crop: pred.crop,
            suitability: `${(pred.probability * 100).toFixed(1)}%`,
            reason: lang === 'en' 
              ? `Based on ${formData.soilType} soil, ${formData.irrigationMethod} irrigation, ${formData.season} season, and current nutrient levels.`
              : `${formData.soilType} मिट्टी, ${formData.irrigationMethod} सिंचाई, ${formData.season} मौसम के आधार पर।`,
            probability: pred.probability,
            rank: index + 1
          }));

          setRecommendations(formattedRecommendations);
        } else {
          setError(lang === 'en' ? 'No crop recommendations found for your conditions.' : 'आपकी स्थितियों के लिए कोई फसल सिफारिश नहीं मिली।');
        }

      } catch (error) {
        console.error('❌ Crop prediction error:', error);
        
        if (error.response?.status === 401) {
          setError(t.noToken);
        } else if (error.response?.status === 422) {
          setError("API Validation Error: Please check your input values.");
        } else if (error.code === 'ECONNREFUSED') {
          setError(lang === 'en' ? 'Cannot connect to server. Please check if the API server is running.' : 'सर्वर से कनेक्ट नहीं हो सका।');
        } else {
          setError(error.response?.data?.message || t.apiError);
        }
      } finally {
        setLoading(false);
      }
    };

    const fillSampleData = () => {
      setFormData({
        soilType: 'Loamy',
        irrigationMethod: 'Tube Well',
        soilPH: '7.2',
        nitrogen: 'Medium',
        phosphorus: 'High',
        potassium: 'Low',
        location: 'Bhopal, Madhya Pradesh',
        temperature: '15.0',
        season: 'Rabi',
        lastCropSown: 'Rice',
        rainfall: 'Low'
      });
    };

    return (
      <div className="feature-page">
        <div className="feature-header">
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <div className="feature-content">
          <div className="crop-recommendation-form">
            <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
              <button 
                type="button" 
                onClick={fillSampleData}
                style={{
                  background: '#ff9800',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}
              >
                📋 {lang === 'en' ? 'Fill Sample Data' : 'नमूना डेटा भरें'}
              </button>
            </div>

            <div className="form-grid">
              {/* Soil Type - DROPDOWN */}
              <div className="input-group">
                <label>{t.soilType} *</label>
                <select 
                  value={formData.soilType}
                  onChange={(e) => handleInputChange('soilType', e.target.value)}
                  required
                >
                  <option value="">{t.selectOption}</option>
                  {soilTypes[lang].map((type, index) => (
                    <option key={index} value={soilTypes.en[index]}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Irrigation Method - TEXT INPUT */}
              <div className="input-group">
                <label>{t.irrigationMethod} *</label>
                <input 
                  type="text"
                  placeholder="e.g., Drip, Sprinkler, Tube Well"
                  value={formData.irrigationMethod}
                  onChange={(e) => handleInputChange('irrigationMethod', e.target.value)}
                  required
                />
              </div>

              {/* Soil pH - NUMBER INPUT */}
              <div className="input-group">
                <label>{t.soilPH} *</label>
                <input 
                  type="number"
                  step="0.1"
                  min="3.0"
                  max="10.0"
                  placeholder="e.g., 7.2"
                  value={formData.soilPH}
                  onChange={(e) => handleInputChange('soilPH', e.target.value)}
                  required
                />
              </div>

              {/* Nitrogen Status - DROPDOWN */}
              <div className="input-group">
                <label>{t.nitrogen} *</label>
                <select 
                  value={formData.nitrogen}
                  onChange={(e) => handleInputChange('nitrogen', e.target.value)}
                  required
                >
                  <option value="">{t.selectOption}</option>
                  {contentLevels.map((level) => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Phosphorus Status - DROPDOWN */}
              <div className="input-group">
                <label>{t.phosphorus} *</label>
                <select 
                  value={formData.phosphorus}
                  onChange={(e) => handleInputChange('phosphorus', e.target.value)}
                  required
                >
                  <option value="">{t.selectOption}</option>
                  {contentLevels.map((level) => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Potassium Status - DROPDOWN */}
              <div className="input-group">
                <label>{t.potassium} *</label>
                <select 
                  value={formData.potassium}
                  onChange={(e) => handleInputChange('potassium', e.target.value)}
                  required
                >
                  <option value="">{t.selectOption}</option>
                  {contentLevels.map((level) => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Location - TEXT INPUT */}
              <div className="input-group">
                <label>{t.location} *</label>
                <input 
                  type="text" 
                  placeholder="e.g., Bhopal, Madhya Pradesh"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  required
                />
                {weatherLoading && (
                  <div style={{ color: '#4caf50', fontSize: '0.8rem', fontStyle: 'italic', marginTop: '0.25rem' }}>
                    {t.fetchingWeather}
                  </div>
                )}
              </div>

              {/* Temperature - NUMBER INPUT (AUTO-FILLED) */}
              <div className="input-group">
                <label>{t.temperature} *</label>
                <input 
                  type="number" 
                  step="0.1"
                  placeholder="e.g., 25.5"
                  value={formData.temperature}
                  onChange={(e) => handleInputChange('temperature', e.target.value)}
                  className="temperature-field"
                  style={{
                    backgroundColor: weatherLoading ? '#e3f2fd' : formData.temperature !== '15.0' ? '#f0f8f0' : 'white',
                    borderColor: weatherLoading ? '#2196f3' : formData.temperature !== '15.0' ? '#4caf50' : '#e0e0e0'
                  }}
                  required
                />
                <div style={{ fontSize: '0.8rem', color: '#666', fontStyle: 'italic', marginTop: '0.25rem' }}>
                  {lang === 'en' 
                    ? '🌡️ Auto-filled from weather API when location is entered' 
                    : '🌡️ स्थान दर्ज करने पर मौसम API से स्वतः भरा जाता है'
                  }
                </div>
              </div>

              {/* Season - DROPDOWN */}
              <div className="input-group">
                <label>{t.season} *</label>
                <select 
                  value={formData.season}
                  onChange={(e) => handleInputChange('season', e.target.value)}
                  required
                >
                  <option value="">{t.selectOption}</option>
                  {seasons[lang].map((season, index) => (
                    <option key={index} value={seasons.en[index]}>
                      {season}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rainfall - DROPDOWN */}
              <div className="input-group">
                <label>{t.rainfall} *</label>
                <select 
                  value={formData.rainfall}
                  onChange={(e) => handleInputChange('rainfall', e.target.value)}
                  required
                >
                  <option value="">{t.selectOption}</option>
                  {rainfallLevels.map((level) => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Last Crop Sown - TEXT INPUT */}
              <div className="input-group">
                <label>{t.lastCropSown}</label>
                <input 
                  type="text" 
                  placeholder="e.g., Rice, Wheat, Maize"
                  value={formData.lastCropSown}
                  onChange={(e) => handleInputChange('lastCropSown', e.target.value)}
                />
              </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <button 
              className="recommend-btn" 
              onClick={handleRecommendation}
              disabled={loading}
            >
              {loading ? (lang === 'en' ? 'Analyzing...' : 'विश्लेषण कर रहे हैं...') : t.getRecommendation}
            </button>
          </div>

          {recommendations && (
            <div className="recommendations-result">
              <h3>{t.recommendedCrops}</h3>
              <div className="crops-grid">
                {recommendations.map((crop, index) => (
                  <div key={index} className="crop-card">
                    <div className="crop-header">
                      <h4>#{crop.rank} {crop.crop}</h4>
                      <span className="suitability-badge">{crop.suitability}</span>
                    </div>
                    <div className="crop-details">
                      <p><strong>{t.reason}:</strong> {crop.reason}</p>
                      <div className="probability-bar" style={{ background: '#e0e0e0', borderRadius: '4px', height: '8px', marginTop: '0.5rem' }}>
                        <div 
                          style={{
                            width: `${crop.probability * 100}%`,
                            background: `linear-gradient(90deg, #4caf50 0%, #2e7d32 100%)`,
                            height: '8px',
                            borderRadius: '4px',
                            transition: 'width 0.5s ease'
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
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
      case 'aiAssistant':
        return <AIAssistant lang={lang} />;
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
