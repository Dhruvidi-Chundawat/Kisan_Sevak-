import React, { useState } from "react";
import { FaQuestionCircle, FaAngleDown, FaAngleUp } from "react-icons/fa";
import './faq.css';

const faqs = {
  en: [
    {
      question: "What is Kisan Sevak?",
      answer:
        "Kisan Sevak is an AI-driven platform that provides personalized crop recommendations, crop prediction, plant disease detection through image recognition, a community forum, and market insights to farmers."
    },
    {
      question: "How does the crop recommendation system work?",
      answer:
        "It uses real-time soil data from satellite and IoT sensors combined with localized weather forecasts and crop rotation history to suggest suitable crops for your land conditions."
    },
    {
      question: "Can I use the platform offline?",
      answer:
        "Yes, the platform supports offline operation to assist farmers in low-connectivity regions."
    },
    {
      question: "Which languages are supported?",
      answer:
        "The platform features a multilingual interface supporting local languages including Hindi and English."
    },
    {
      question: "How is plant disease detected?",
      answer:
        "You can upload photos of your crops and our AI-powered image recognition system analyzes them to detect diseases early."
    },
    {
      question: "What is the community forum?",
      answer:
        "It is a space where farmers share their experiences, knowledge, and tips, fostering peer learning and support."
    },
    {
      question: "How does market insights help farmers?",
      answer:
        "It provides real-time market demand and price trends to help farmers decide when to sell or store their produce for better income."
    },
    {
      question: "Is my data secure and private?",
      answer:
        "Yes, we prioritize your data privacy and security, adhering to best practices and standards."
    },
    {
      question: "How can I register and login?",
      answer:
        "You can register by providing your details in the registration form. Login is secured through OTP sent to your registered contact number."
    },
    {
      question: "What devices can I use to access the platform?",
      answer:
        "The platform is a mobile-based application compatible with most smartphones and tablets."
    }
  ],
  hi: [
    {
      question: "किसान सेवक क्या है?",
      answer:
        "किसान सेवक एक AI संचालित प्लेटफ़ॉर्म है जो किसानों को व्यक्तिगत फसल सिफारिशें, फसल पूर्वानुमान, पौधों की बीमारी का पता लगाने के लिए इमेज रिकग्निशन, सामुदायिक मंच, और बाजार अंतर्दृष्टि प्रदान करता है।"
    },
    {
      question: "फसल सिफारिश प्रणाली कैसे काम करती है?",
      answer:
        "यह सैटेलाइट और IoT सेंसर से वास्तविक समय की मिट्टी की जानकारी, स्थानीय मौसम पूर्वानुमान और फसल चक्र इतिहास का उपयोग करके आपके क्षेत्र के लिए उपयुक्त फसलें सुझाती है।"
    },
    {
      question: "क्या मैं प्लेटफ़ॉर्म ऑफ़लाइन उपयोग कर सकता हूँ?",
      answer:
        "हाँ, यह प्लेटफ़ॉर्म कम कनेक्टिविटी वाले क्षेत्रों में किसानों की सहायता के लिए ऑफ़लाइन संचालन का समर्थन करता है।"
    },
    {
      question: "कौन-कौन सी भाषाएं समर्थित हैं?",
      answer:
        "प्लेटफ़ॉर्म बहुभाषी इंटरफ़ेस प्रदान करता है जो हिंदी और अंग्रेज़ी सहित स्थानीय भाषाओं का समर्थन करता है।"
    },
    {
      question: "पौधे की बीमारी कैसे पता लगाई जाती है?",
      answer:
        "आप अपने पौधों की तस्वीरें अपलोड कर सकते हैं और हमारे AI आधारित इमेज रिकग्निशन सिस्टम द्वारा बीमारियों का जल्दी पता लगाया जाता है।"
    },
    {
      question: "सामुदायिक मंच क्या है?",
      answer:
        "यह एक ऐसा मंच है जहाँ किसान अपने अनुभव, ज्ञान और सुझाव साझा करते हैं, जिससे आपसी सीखने और समर्थन को बढ़ावा मिलता है।"
    },
    {
      question: "बाजार अंतर्दृष्टि किसानों की कैसे मदद करती है?",
      answer:
        "यह वास्तविक समय में बाजार मांग और मूल्य रुझान प्रदान करती है, जिससे किसान बेहतर आय के लिए जब और कहाँ बेचें इसका निर्णय ले सकें।"
    },
    {
      question: "क्या मेरा डेटा सुरक्षित और निजी रहेगा?",
      answer:
        "हाँ, हम आपकी डेटा गोपनीयता और सुरक्षा को प्राथमिकता देते हैं और सर्वोत्तम मानकों का पालन करते हैं।"
    },
    {
      question: "मैं कैसे पंजीकरण और लॉगिन कर सकता हूँ?",
      answer:
        "आप पंजीकरण फॉर्म भर कर पंजीकरण कर सकते हैं। लॉगिन OTP से सुरक्षित है जो आपके पंजीकृत संपर्क नंबर पर भेजा जाता है।"
    },
    {
      question: "मैं कौन से डिवाइस पर यह प्लेटफ़ॉर्म उपयोग कर सकता हूँ?",
      answer:
        "यह प्लेटफ़ॉर्म एक मोबाइल-आधारित एप्लिकेशन है जो अधिकांश स्मार्टफोन और टैबलेट के साथ संगत है।"
    }
  ]
};

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`faq-item ${isOpen ? "open" : ""}`} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') setIsOpen(!isOpen); }}>
      <button className="faq-question-btn" aria-expanded={isOpen}>
        <FaQuestionCircle style={{ marginRight: "8px", verticalAlign: "middle" }} />
        {question}
        <span
          style={{ float: "right", marginRight: "8px", cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
          aria-label={isOpen ? "Collapse answer" : "Expand answer"}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.stopPropagation();
              setIsOpen(!isOpen);
            }
          }}
        >
          {isOpen ? <FaAngleUp /> : <FaAngleDown />}
        </span>
      </button>
      <div className="faq-answer-wrapper">
        <p className="faq-answer">{answer}</p>
      </div>
    </div>
  );
}

function FAQ({ lang = "en" }) {
  const faqsList = faqs[lang] || faqs.en;

  return (
    <div className="page-container">
      <div className="faq-container">
        <h1 className="faq-title">{lang === "hi" ? "अत्यधिक पूछे जाने वाले प्रश्न (FAQ)" : "Frequently Asked Questions (FAQ)"}</h1>
        {faqsList.map((faq, idx) => (
          <FAQItem key={idx} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
}

export default FAQ;
