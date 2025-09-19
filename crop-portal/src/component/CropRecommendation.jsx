import React, { useState } from 'react';

function CropRecommendation({ lang }) {
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    location: '',
    soilPH: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    temperature: '',
    humidity: '',
    rainfall: ''
  });

  const texts = {
    en: {
      title: "Crop Recommendation",
      subtitle: "Get personalized crop suggestions based on your soil and climate conditions",
      location: "Location",
      soilPH: "Soil pH Level",
      nitrogen: "Nitrogen Level (N)",
      phosphorus: "Phosphorus Level (P)",
      potassium: "Potassium Level (K)",
      temperature: "Temperature (°C)",
      humidity: "Humidity (%)",
      rainfall: "Rainfall (mm)",
      getRecommendation: "Get Recommendation",
      recommendedCrops: "Recommended Crops",
      suitability: "Suitability Score",
      reason: "Reason"
    },
    hi: {
      title: "फसल की सिफारिश",
      subtitle: "अपनी मिट्टी और जलवायु की स्थिति के आधार पर व्यक्तिगत फसल सुझाव प्राप्त करें",
      location: "स्थान",
      soilPH: "मिट्टी का pH स्तर",
      nitrogen: "नाइट्रोजन स्तर (N)",
      phosphorus: "फास्फोरस स्तर (P)",
      potassium: "पोटेशियम स्तर (K)",
      temperature: "तापमान (°C)",
      humidity: "नमी (%)",
      rainfall: "वर्षा (मिमी)",
      getRecommendation: "सिफारिश प्राप्त करें",
      recommendedCrops: "सुझाई गई फसलें",
      suitability: "उपयुक्तता स्कोर",
      reason: "कारण"
    }
  };

  const t = texts[lang];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRecommendation = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setRecommendations([
        {
          crop: lang === 'en' ? 'Rice' : 'चावल',
          suitability: '92%',
          reason: lang === 'en' ? 'High humidity and good rainfall conditions' : 'उच्च नमी और अच्छी वर्षा की स्थिति',
          expectedYield: '4.5 tons/hectare',
          season: lang === 'en' ? 'Kharif' : 'खरीफ'
        },
        {
          crop: lang === 'en' ? 'Wheat' : 'गेहूं',
          suitability: '78%',
          reason: lang === 'en' ? 'Suitable soil pH and temperature' : 'उपयुक्त मिट्टी pH और तापमान',
          expectedYield: '3.2 tons/hectare',
          season: lang === 'en' ? 'Rabi' : 'रबी'
        },
        {
          crop: lang === 'en' ? 'Maize' : 'मक्का',
          suitability: '85%',
          reason: lang === 'en' ? 'Good NPK levels and moderate rainfall' : 'अच्छे NPK स्तर और मध्यम वर्षा',
          expectedYield: '5.1 tons/hectare',
          season: lang === 'en' ? 'Summer' : 'गर्मी'
        }
      ]);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="feature-page">
      <div className="feature-header">
        <h2>{t.title}</h2>
        <p>{t.subtitle}</p>
      </div>

      <div className="feature-content">
        <div className="recommendation-form">
          <div className="form-grid">
            <div className="input-group">
              <label>{t.location}</label>
              <input 
                type="text" 
                placeholder="e.g., Maharashtra, India"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>{t.soilPH}</label>
              <input 
                type="number" 
                placeholder="6.5" 
                step="0.1"
                value={formData.soilPH}
                onChange={(e) => handleInputChange('soilPH', e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>{t.nitrogen}</label>
              <input 
                type="number" 
                placeholder="20" 
                value={formData.nitrogen}
                onChange={(e) => handleInputChange('nitrogen', e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>{t.phosphorus}</label>
              <input 
                type="number" 
                placeholder="15" 
                value={formData.phosphorus}
                onChange={(e) => handleInputChange('phosphorus', e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>{t.potassium}</label>
              <input 
                type="number" 
                placeholder="25" 
                value={formData.potassium}
                onChange={(e) => handleInputChange('potassium', e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>{t.temperature}</label>
              <input 
                type="number" 
                placeholder="28" 
                value={formData.temperature}
                onChange={(e) => handleInputChange('temperature', e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>{t.humidity}</label>
              <input 
                type="number" 
                placeholder="75" 
                value={formData.humidity}
                onChange={(e) => handleInputChange('humidity', e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>{t.rainfall}</label>
              <input 
                type="number" 
                placeholder="180" 
                value={formData.rainfall}
                onChange={(e) => handleInputChange('rainfall', e.target.value)}
              />
            </div>
          </div>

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
                    <h4>{crop.crop}</h4>
                    <span className="suitability-badge">{crop.suitability}</span>
                  </div>
                  <div className="crop-details">
                    <p><strong>{t.reason}:</strong> {crop.reason}</p>
                    <p><strong>{lang === 'en' ? 'Expected Yield' : 'अपेक्षित उपज'}:</strong> {crop.expectedYield}</p>
                    <p><strong>{lang === 'en' ? 'Season' : 'मौसम'}:</strong> {crop.season}</p>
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
