import React, { useState } from 'react';

function CropPrediction({ lang }) {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const texts = {
    en: {
      title: "Crop Prediction",
      subtitle: "Get AI-powered predictions for your crop yield",
      cropType: "Crop Type",
      soilType: "Soil Type",
      season: "Season",
      rainfall: "Expected Rainfall (mm)",
      temperature: "Average Temperature (°C)",
      predict: "Predict Yield",
      result: "Prediction Result"
    },
    hi: {
      title: "फसल पूर्वानुमान",
      subtitle: "अपनी फसल की उपज के लिए AI-संचालित भविष्यवाणी प्राप्त करें",
      cropType: "फसल का प्रकार",
      soilType: "मिट्टी का प्रकार",
      season: "मौसम",
      rainfall: "अपेक्षित वर्षा (मिमी)",
      temperature: "औसत तापमान (°C)",
      predict: "उपज की भविष्यवाणी करें",
      result: "भविष्यवाणी का परिणाम"
    }
  };

  const t = texts[lang];

  const handlePredict = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setPrediction({
        yield: "4.2 tons/hectare",
        confidence: "87%",
        recommendations: ["Use organic fertilizer", "Monitor for pests", "Ensure adequate irrigation"]
      });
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
        <div className="input-form">
          <div className="input-group">
            <label>{t.cropType}</label>
            <select>
              <option value="rice">Rice</option>
              <option value="wheat">Wheat</option>
              <option value="maize">Maize</option>
            </select>
          </div>

          <div className="input-group">
            <label>{t.soilType}</label>
            <select>
              <option value="clay">Clay</option>
              <option value="sandy">Sandy</option>
              <option value="loamy">Loamy</option>
            </select>
          </div>

          <div className="input-group">
            <label>{t.season}</label>
            <select>
              <option value="kharif">Kharif</option>
              <option value="rabi">Rabi</option>
              <option value="summer">Summer</option>
            </select>
          </div>

          <div className="input-group">
            <label>{t.rainfall}</label>
            <input type="number" placeholder="150" />
          </div>

          <div className="input-group">
            <label>{t.temperature}</label>
            <input type="number" placeholder="25" />
          </div>

          <button 
            className="predict-btn" 
            onClick={handlePredict}
            disabled={loading}
          >
            {loading ? "Predicting..." : t.predict}
          </button>
        </div>

        {prediction && (
          <div className="prediction-result">
            <h3>{t.result}</h3>
            <div className="result-card">
              <p><strong>Expected Yield:</strong> {prediction.yield}</p>
              <p><strong>Confidence:</strong> {prediction.confidence}</p>
              <div className="recommendations">
                <strong>Recommendations:</strong>
                <ul>
                  {prediction.recommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CropPrediction;
