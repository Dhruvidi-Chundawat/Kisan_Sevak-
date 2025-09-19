import React, { useState } from 'react';

function MarketPlace({ lang }) {
  const [activeTab, setActiveTab] = useState('buy');
  const [products] = useState([
    {
      id: 1,
      name: lang === 'en' ? 'Organic Rice' : 'जैविक चावल',
      price: '₹45/kg',
      seller: lang === 'en' ? 'Ramesh Farm' : 'रमेश फार्म',
      location: 'Punjab',
      quality: 'Premium',
      stock: '500 kg',
      image: '🌾',
      rating: 4.8
    },
    {
      id: 2,
      name: lang === 'en' ? 'Fresh Wheat' : 'ताजा गेहूं',
      price: '₹28/kg',
      seller: lang === 'en' ? 'Singh Agro' : 'सिंह एग्रो',
      location: 'Haryana',
      quality: 'Grade A',
      stock: '1200 kg',
      image: '🌽',
      rating: 4.6
    },
    {
      id: 3,
      name: lang === 'en' ? 'Organic Fertilizer' : 'जैविक उर्वरक',
      price: '₹350/bag',
      seller: lang === 'en' ? 'GreenGrow Co.' : 'ग्रीनग्रो कंपनी',
      location: 'Maharashtra',
      quality: 'Certified',
      stock: '50 bags',
      image: '🌱',
      rating: 4.9
    }
  ]);

  const [sellForm, setSellForm] = useState({
    productName: '',
    price: '',
    quantity: '',
    quality: '',
    description: ''
  });

  const texts = {
    en: {
      title: "Marketplace",
      subtitle: "Buy and sell agricultural products directly with other farmers",
      buy: "Buy Products",
      sell: "Sell Products",
      search: "Search products...",
      price: "Price",
      seller: "Seller",
      location: "Location",
      quality: "Quality",
      stock: "Stock Available",
      rating: "Rating",
      contact: "Contact Seller",
      productName: "Product Name",
      quantity: "Quantity",
      description: "Description",
      listProduct: "List Product",
      category: "Category",
      crops: "Crops",
      equipment: "Equipment",
      fertilizers: "Fertilizers",
      seeds: "Seeds"
    },
    hi: {
      title: "बाज़ार",
      subtitle: "अन्य किसानों के साथ सीधे कृषि उत्पादों को खरीदें और बेचें",
      buy: "उत्पाद खरीदें",
      sell: "उत्पाद बेचें",
      search: "उत्पाद खोजें...",
      price: "कीमत",
      seller: "विक्रेता",
      location: "स्थान",
      quality: "गुणवत्ता",
      stock: "स्टॉक उपलब्ध",
      rating: "रेटिंग",
      contact: "विक्रेता से संपर्क करें",
      productName: "उत्पाद का नाम",
      quantity: "मात्रा",
      description: "विवरण",
      listProduct: "उत्पाद सूचीबद्ध करें",
      category: "श्रेणी",
      crops: "फसलें",
      equipment: "उपकरण",
      fertilizers: "उर्वरक",
      seeds: "बीज"
    }
  };

  const t = texts[lang];

  const handleSellFormChange = (field, value) => {
    setSellForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleListProduct = () => {
    if (!sellForm.productName || !sellForm.price || !sellForm.quantity) {
      alert(lang === 'en' ? 'Please fill all required fields' : 'कृपया सभी आवश्यक फ़ील्ड भरें');
      return;
    }
    
    alert(lang === 'en' ? 'Product listed successfully!' : 'उत्पाद सफलतापूर्वक सूचीबद्ध!');
    setSellForm({
      productName: '',
      price: '',
      quantity: '',
      quality: '',
      description: ''
    });
  };

  return (
    <div className="feature-page">
      <div className="feature-header">
        <h2>{t.title}</h2>
        <p>{t.subtitle}</p>
      </div>

      <div className="marketplace-content">
        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button 
            className={`tab-btn ${activeTab === 'buy' ? 'active' : ''}`}
            onClick={() => setActiveTab('buy')}
          >
            🛒 {t.buy}
          </button>
          <button 
            className={`tab-btn ${activeTab === 'sell' ? 'active' : ''}`}
            onClick={() => setActiveTab('sell')}
          >
            💰 {t.sell}
          </button>
        </div>

        {activeTab === 'buy' ? (
          /* Buy Products Section */
          <div className="buy-section">
            <div className="search-filters">
              <div className="search-bar">
                <input 
                  type="text" 
                  placeholder={t.search}
                  className="search-input"
                />
                <button className="search-btn">🔍</button>
              </div>
              
              <div className="filter-tabs">
                <button className="filter-btn active">{t.crops}</button>
                <button className="filter-btn">{t.equipment}</button>
                <button className="filter-btn">{t.fertilizers}</button>
                <button className="filter-btn">{t.seeds}</button>
              </div>
            </div>

            <div className="products-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <span className="product-emoji">{product.image}</span>
                  </div>
                  
                  <div className="product-details">
                    <h4 className="product-name">{product.name}</h4>
                    <div className="product-price">{product.price}</div>
                    
                    <div className="product-info">
                      <div className="info-row">
                        <span className="info-label">{t.seller}:</span>
                        <span className="info-value">{product.seller}</span>
                      </div>
                      <div className="info-row">
                        <span className="info-label">{t.location}:</span>
                        <span className="info-value">{product.location}</span>
                      </div>
                      <div className="info-row">
                        <span className="info-label">{t.quality}:</span>
                        <span className="info-value">{product.quality}</span>
                      </div>
                      <div className="info-row">
                        <span className="info-label">{t.stock}:</span>
                        <span className="info-value">{product.stock}</span>
                      </div>
                    </div>

                    <div className="product-rating">
                      ⭐ {product.rating} ({lang === 'en' ? '127 reviews' : '127 समीक्षाएं'})
                    </div>

                    <button className="contact-btn">
                      📞 {t.contact}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Sell Products Section */
          <div className="sell-section">
            <div className="sell-form">
              <h3>{t.listProduct}</h3>
              
              <div className="form-grid">
                <div className="input-group">
                  <label>{t.productName} *</label>
                  <input
                    type="text"
                    value={sellForm.productName}
                    onChange={(e) => handleSellFormChange('productName', e.target.value)}
                    placeholder={lang === 'en' ? 'e.g., Organic Rice' : 'जैसे, जैविक चावल'}
                  />
                </div>

                <div className="input-group">
                  <label>{t.category}</label>
                  <select>
                    <option value="crops">{t.crops}</option>
                    <option value="equipment">{t.equipment}</option>
                    <option value="fertilizers">{t.fertilizers}</option>
                    <option value="seeds">{t.seeds}</option>
                  </select>
                </div>

                <div className="input-group">
                  <label>{t.price} *</label>
                  <input
                    type="text"
                    value={sellForm.price}
                    onChange={(e) => handleSellFormChange('price', e.target.value)}
                    placeholder={lang === 'en' ? '₹45/kg' : '₹45/किग्रा'}
                  />
                </div>

                <div className="input-group">
                  <label>{t.quantity} *</label>
                  <input
                    type="text"
                    value={sellForm.quantity}
                    onChange={(e) => handleSellFormChange('quantity', e.target.value)}
                    placeholder={lang === 'en' ? '500 kg' : '500 किग्रा'}
                  />
                </div>

                <div className="input-group">
                  <label>{t.quality}</label>
                  <input
                    type="text"
                    value={sellForm.quality}
                    onChange={(e) => handleSellFormChange('quality', e.target.value)}
                    placeholder={lang === 'en' ? 'Grade A' : 'ग्रेड ए'}
                  />
                </div>

                <div className="input-group full-width">
                  <label>{t.description}</label>
                  <textarea
                    value={sellForm.description}
                    onChange={(e) => handleSellFormChange('description', e.target.value)}
                    placeholder={lang === 'en' ? 'Product description...' : 'उत्पाद का विवरण...'}
                    rows="4"
                  />
                </div>
              </div>

              <button className="list-product-btn" onClick={handleListProduct}>
                📋 {t.listProduct}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MarketPlace;
