import React from "react";
import {
  FaUserPlus,
  FaSignInAlt,
  FaTachometerAlt,
  FaSeedling,
  FaChartLine,
  FaCamera,
  FaUsers,
  FaShoppingCart,
} from "react-icons/fa";
import "./guideline.css";

const guidelines = {
  en: {
    title: "User Guidelines for Kisan Sevak Platform",
    intro:
      "Welcome to Kisan Sevak, a comprehensive platform to assist farmers. Please follow this step-by-step guideline to use the platform efficiently.",
    steps: [
      {
        icon: <FaUserPlus color="#2a4570" />,
        title: "Step 1: Registration",
        description:
          "Create your account by filling the registration form with your personal details including name, contact, land area, state, district, and create a secure password.",
      },
      {
        icon: <FaSignInAlt color="#2a4570" />,
        title: "Step 2: Login",
        description:
          "Use your username and contact number to login. An OTP will be sent for verification to ensure secure access.",
      },
      {
        icon: <FaTachometerAlt color="#2a4570" />,
        title: "Step 3: Dashboard Overview",
        description:
          "After logging in, you will access the dashboard that provides the following key features:",
      },
    ],
    features: [
      {
        icon: <FaSeedling color="#233e84" />,
        title: "Crop Recommendation",
        description:
          "Based on your soil data including temperature and humidity, get tailored recommendations on the best crops to sow for maximum yield.",
      },
      {
        icon: <FaChartLine color="#233e84" />,
        title: "Crop Prediction",
        description:
          "Utilize historical crop data and environmental parameters to predict crop performance and prepare accordingly.",
      },
      {
        icon: <FaCamera color="#233e84" />,
        title: "Image Recognition for Plant Disease",
        description:
          "Upload photos of your plants, and using AI-powered recognition, detect diseases early to safeguard your crops.",
      },
      {
        icon: <FaUsers color="#233e84" />,
        title: "Community Forum",
        description:
          "Engage with other farmers to share knowledge, experiences, and helpful tips in a supportive community.",
      },
      {
        icon: <FaShoppingCart color="#233e84" />,
        title: "Market Insights",
        description:
          "Access real-time information on market conditions to decide when to sell or store your produce for the best returns.",
      },
    ],
    closing:
      "For additional help, contact our support or visit the Help section.",
  },
  hi: {
    title: "किसान सेवक प्लेटफॉर्म के लिए उपयोगकर्ता निर्देश",
    intro:
      "किसान सेवक पर आपका स्वागत है, जो किसानों की सहायता के लिए एक व्यापक प्लेटफ़ॉर्म है। कृपया इस चरण-दर-चरण निर्देश का पालन करके प्लेटफ़ॉर्म का सही उपयोग करें।",
    steps: [
      {
        icon: <FaUserPlus color="#2a4570" />,
        title: "चरण 1: पंजीकरण",
        description:
          "पंजीकरण फॉर्म भरकर अपना खाता बनाएं, जिसमें अपना नाम, संपर्क, भूमि क्षेत्र, राज्य, जिला और सुरक्षित पासवर्ड बनाना शामिल है।",
      },
      {
        icon: <FaSignInAlt color="#2a4570" />,
        title: "चरण 2: लॉगिन",
        description:
          "अपना उपयोगकर्ता नाम और संपर्क नंबर दर्ज करें। सत्यापन के लिए OTP भेजा जाएगा ताकि सुरक्षित पहुंच सुनिश्चित हो सके।",
      },
      {
        icon: <FaTachometerAlt color="#2a4570" />,
        title: "चरण 3: डैशबोर्ड अवलोकन",
        description:
          "लॉगिन करने के बाद, आपको डैशबोर्ड मिलेगा जिसमें निम्नलिखित मुख्य सुविधाएं उपलब्ध हैं:",
      },
    ],
    features: [
      {
        icon: <FaSeedling color="#233e84" />,
        title: "फसल सिफारिश",
        description:
          "आपकी मिट्टी के डेटा जैसे तापमान और नमी के आधार पर सर्वोत्तम फसलें सुझाई जाती हैं ताकि उत्पादन बेहतर हो सके।",
      },
      {
        icon: <FaChartLine color="#233e84" />,
        title: "फसल पूर्वानुमान",
        description:
          "ऐतिहासिक फसल डेटा और पर्यावरणीय परिस्थितियों का उपयोग करके फसल प्रदर्शन का पूर्वानुमान लगाएं और तदनुसार तैयारी करें।",
      },
      {
        icon: <FaCamera color="#233e84" />,
        title: "पौधे की बीमारी के लिए इमेज रिकग्निशन",
        description:
          "अपने पौधों की तस्वीरें अपलोड करें और AI-आधारित पहचान द्वारा बीमारियों का जल्दी पता लगाएं।",
      },
      {
        icon: <FaUsers color="#233e84" />,
        title: "समुदाय मंच",
        description:
          "अन्य किसानों के साथ जुड़ें, ज्ञान और अनुभव साझा करें और एक सहायक समुदाय में भाग लें।",
      },
      {
        icon: <FaShoppingCart color="#233e84" />,
        title: "बाजार जानकारी",
        description:
          "वास्तविक समय की बाजार जानकारी प्राप्त करें जिससे आप अपने उत्पाद को कब बेचें या जमा करें इसका सही निर्णय ले सकें।",
      },
    ],
    closing: "अतिरिक्त सहायता के लिए, हमारे समर्थन से संपर्क करें या हेल्प सेक्शन देखें।",
  },
};

function Guideline({ lang = "en" }) {
  const content = guidelines[lang] || guidelines.en;

  return (
    <div className="page-container">
      <div className="guideline-container">
        <h1 className="guideline-title">{content.title}</h1>

        <p className="guideline-intro">{content.intro}</p>

        <section className="guideline-steps">
          {content.steps.map((step, i) => (
            <div key={i} className="guideline-step">
              <div className="guideline-icon">{step.icon}</div>
              <div>
                <h2 className="guideline-step-title">{step.title}</h2>
                <p className="guideline-step-desc">{step.description}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="guideline-features">
          <h2 className="guideline-features-title">
            {lang === "hi" ? "डैशबोर्ड की प्रमुख सुविधाएं" : "Dashboard Key Features"}
          </h2>
          <ol className="guideline-feature-list">
            {content.features.map((feature, i) => (
              <li key={i} className="guideline-feature">
                <div className="guideline-icon">{feature.icon}</div>
                <div>
                  <strong>{feature.title}:</strong> {feature.description}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <footer className="guideline-footer">{content.closing}</footer>
      </div>
    </div>
  );
}

export default Guideline;
