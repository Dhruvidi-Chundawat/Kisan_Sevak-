import React, { useState } from 'react';

function DiseaseDetection({ lang }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const texts = {
    en: {
      title: "Disease Detection",
      subtitle: "Upload plant leaf images to detect diseases using AI",
      uploadImage: "Upload Leaf Image",
      dragDrop: "Drag & drop an image here, or click to select",
      analyze: "Analyze Image",
      result: "Analysis Result",
      disease: "Disease",
      confidence: "Confidence",
      severity: "Severity",
      treatment: "Treatment Recommendations",
      prevention: "Prevention Tips",
      noImage: "Please upload an image first"
    },
    hi: {
      title: "रोग की पहचान",
      subtitle: "AI का उपयोग करके रोगों का पता लगाने के लिए पौधे की पत्ती की छवियां अपलोड करें",
      uploadImage: "पत्ती की छवि अपलोड करें",
      dragDrop: "यहां एक छवि खींचें और छोड़ें, या चुनने के लिए क्लिक करें",
      analyze: "छवि का विश्लेषण करें",
      result: "विश्लेषण परिणाम",
      disease: "रोग",
      confidence: "विश्वास",
      severity: "गंभीरता",
      treatment: "उपचार की सिफारिशें",
      prevention: "बचाव के उपाय",
      noImage: "कृपया पहले एक छवि अपलोड करें"
    }
  };

  const t = texts[lang];

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (!selectedImage) {
      alert(t.noImage);
      return;
    }

    setLoading(true);
    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisResult({
        disease: lang === 'en' ? 'Leaf Blight' : 'पत्ती झुलसा',
        confidence: '89%',
        severity: lang === 'en' ? 'Moderate' : 'मध्यम',
        treatment: lang === 'en' ? [
          'Apply copper-based fungicide',
          'Remove affected leaves immediately',
          'Improve air circulation around plants',
          'Reduce watering frequency'
        ] : [
          'तांबा आधारित कवकनाशी लगाएं',
          'प्रभावित पत्तियों को तुरंत हटा दें',
          'पौधों के चारों ओर हवा का संचार बेहतर बनाएं',
          'पानी देने की आवृत्ति कम करें'
        ],
        prevention: lang === 'en' ? [
          'Maintain proper plant spacing',
          'Water at soil level, not on leaves',
          'Use disease-resistant varieties',
          'Regular field monitoring'
        ] : [
          'उचित पौधे की दूरी बनाए रखें',
          'पत्तियों पर नहीं, मिट्टी के स्तर पर पानी दें',
          'रोग प्रतिरोधी किस्मों का उपयोग करें',
          'नियमित खेत की निगरानी'
        ]
      });
      setLoading(false);
    }, 3000);
  };

  return (
    <div className="feature-page">
      <div className="feature-header">
        <h2>{t.title}</h2>
        <p>{t.subtitle}</p>
      </div>

      <div className="feature-content">
        <div className="image-upload-section">
          <div className="upload-area">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="file-input"
              id="imageUpload"
            />
            <label htmlFor="imageUpload" className="upload-label">
              {selectedImage ? (
                <img src={selectedImage} alt="Selected" className="preview-image" />
              ) : (
                <div className="upload-placeholder">
                  <div className="upload-icon">📷</div>
                  <p>{t.dragDrop}</p>
                </div>
              )}
            </label>
          </div>

          <button 
            className="analyze-btn" 
            onClick={handleAnalyze}
            disabled={loading || !selectedImage}
          >
            {loading ? (lang === 'en' ? 'Analyzing...' : 'विश्लेषण कर रहे हैं...') : t.analyze}
          </button>
        </div>

        {analysisResult && (
          <div className="analysis-result">
            <h3>{t.result}</h3>
            
            <div className="result-summary">
              <div className="result-item">
                <strong>{t.disease}:</strong> {analysisResult.disease}
              </div>
              <div className="result-item">
                <strong>{t.confidence}:</strong> 
                <span className="confidence-badge">{analysisResult.confidence}</span>
              </div>
              <div className="result-item">
                <strong>{t.severity}:</strong> 
                <span className="severity-badge">{analysisResult.severity}</span>
              </div>
            </div>

            <div className="recommendations">
              <div className="recommendation-section">
                <h4>{t.treatment}</h4>
                <ul>
                  {analysisResult.treatment.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="recommendation-section">
                <h4>{t.prevention}</h4>
                <ul>
                  {analysisResult.prevention.map((item, index) => (
                    <li key={index}>{item}</li>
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

export default DiseaseDetection;
