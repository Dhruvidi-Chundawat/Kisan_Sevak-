import React, { useState } from 'react';
import axios from 'axios';

function CropRecommendation({ lang = "en" }) {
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
      // Sample placeholders
      soilTypePlaceholder: "e.g., Loamy, Clay, Sandy, Silty",
      irrigationPlaceholder: "e.g., Drip, Sprinkler, Tube Well, Canal",
      pHPlaceholder: "e.g., 7.2 (6.0-8.5 range)",
      nutrientPlaceholder: "e.g., High, Medium, Low",
      seasonPlaceholder: "e.g., Kharif, Rabi, Zaid",
      locationPlaceholder: "e.g., Bhopal, Madhya Pradesh",
      tempPlaceholder: "e.g., 25.5",
      cropPlaceholder: "e.g., Rice, Wheat, Maize"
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
      // Sample placeholders in Hindi
      soilTypePlaceholder: "जैसे, दोमट, चिकनी, बलुई, गादयुक्त",
      irrigationPlaceholder: "जैसे, ड्रिप, स्प्रिंकलर, ट्यूब वेल, नहर",
      pHPlaceholder: "जैसे, 7.2 (6.0-8.5 रेंज)",
      nutrientPlaceholder: "जैसे, उच्च, मध्यम, कम",
      seasonPlaceholder: "जैसे, खरीफ, रबी, जायद",
      locationPlaceholder: "जैसे, भोपाल, मध्य प्रदेश",
      tempPlaceholder: "जैसे, 25.5",
      cropPlaceholder: "जैसे, चावल, गेहूं, मक्का"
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

  // Weather API integration
  const fetchWeatherData = async (location) => {
    if (!location.trim()) return;

    setWeatherLoading(true);
    try {
      // Mock weather data for demo - replace with real API
      setTimeout(() => {
        const mockTemp = Math.floor(Math.random() * (30 - 10) + 10); // Random temp between 10-30°C
        setFormData(prev => ({
          ...prev,
          temperature: mockTemp.toString()
        }));
        setWeatherLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching weather:', error);
      setWeatherLoading(false);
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
    
    // Validate pH range
    const pH = parseFloat(formData.soilPH);
    if (isNaN(pH) || pH < 3.0 || pH > 10.0) {
      setError(lang === 'en' ? 'Please enter a valid pH value between 3.0 and 10.0' : 'कृपया 3.0 और 10.0 के बीच एक वैध pH मान दर्ज करें');
      return false;
    }

    // Validate temperature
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

    // Check if user is logged in
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      setError(t.noToken);
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Prepare API data according to the expected format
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
        top_n: 5 // Get top 5 recommendations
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
            ? `Based on ${formData.soilType} soil, ${formData.irrigationMethod} irrigation, ${formData.season} season, and current nutrient levels (N:${formData.nitrogen}, P:${formData.phosphorus}, K:${formData.potassium}).`
            : `${formData.soilType} मिट्टी, ${formData.irrigationMethod} सिंचाई, ${formData.season} मौसम, और वर्तमान पोषक तत्व स्तर (N:${formData.nitrogen}, P:${formData.phosphorus}, K:${formData.potassium}) के आधार पर।`,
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
        const errorDetails = error.response.data;
        let errorMsg = "API Validation Error: ";
        if (errorDetails.detail) {
          if (Array.isArray(errorDetails.detail)) {
            errorMsg += errorDetails.detail.map(detail => 
              `${detail.loc ? detail.loc.join('.') : 'field'}: ${detail.msg}`
            ).join(', ');
          } else {
            errorMsg += JSON.stringify(errorDetails.detail);
          }
        }
        setError(errorMsg);
      } else if (error.code === 'ECONNREFUSED') {
        setError(lang === 'en' ? 'Cannot connect to server. Please check if the API server is running.' : 'सर्वर से कनेक्ट नहीं हो सका। कृपया जांचें कि API सर्वर चल रहा है।');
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
          {/* Sample Data Button */}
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
                placeholder={t.irrigationPlaceholder}
                value={formData.irrigationMethod}
                onChange={(e) => handleInputChange('irrigationMethod', e.target.value)}
                required
              />
            </div>

            {/* Soil pH - TEXT INPUT */}
            <div className="input-group">
              <label>{t.soilPH} *</label>
              <input 
                type="number"
                step="0.1"
                min="3.0"
                max="10.0"
                placeholder={t.pHPlaceholder}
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
                placeholder={t.locationPlaceholder}
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                required
              />
              {weatherLoading && (
                <div className="weather-loading">
                  {lang === 'en' ? 'Fetching weather data...' : 'मौसम डेटा प्राप्त कर रहे हैं...'}
                </div>
              )}
            </div>

            {/* Temperature - TEXT INPUT */}
            <div className="input-group">
              <label>{t.temperature} *</label>
              <input 
                type="number" 
                step="0.1"
                placeholder={t.tempPlaceholder}
                value={formData.temperature}
                onChange={(e) => handleInputChange('temperature', e.target.value)}
                className="temperature-field"
                required
              />
              <div className="field-helper">
                {lang === 'en' ? 'Auto-filled from weather API or enter manually' : 'मौसम API से स्वतः भरा गया या मैन्युअल रूप से दर्ज करें'}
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
                placeholder={t.cropPlaceholder}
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
                    <p><strong>{t.probability}:</strong> {crop.suitability}</p>
                    <div className="probability-bar" style={{ background: '#e0e0e0', borderRadius: '4px', height: '8px', marginTop: '0.5rem' }}>
                      <div 
                        className="probability-fill" 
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
}

export default CropRecommendation;
