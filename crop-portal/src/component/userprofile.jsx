import React, { useState } from 'react';
import profileAvatar from '../assets/login avatar.jpg';

function UserProfile({ userInfo, lang }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedInfo, setEditedInfo] = useState(userInfo);

  const texts = {
    en: {
      title: "User Profile",
      personalInfo: "Personal Information",
      name: "Full Name",
      email: "Email",
      phone: "Phone",
      address: "Address",
      farmInfo: "Farm Information",
      farmSize: "Farm Size",
      cropTypes: "Crop Types",
      experience: "Farming Experience",
      edit: "Edit Profile",
      save: "Save Changes",
      cancel: "Cancel"
    },
    hi: {
      title: "उपयोगकर्ता प्रोफ़ाइल",
      personalInfo: "व्यक्तिगत जानकारी",
      name: "पूरा नाम",
      email: "ईमेल",
      phone: "फ़ोन",
      address: "पता",
      farmInfo: "खेत की जानकारी",
      farmSize: "खेत का आकार",
      cropTypes: "फसल के प्रकार",
      experience: "खेती का अनुभव",
      edit: "प्रोफ़ाइल संपादित करें",
      save: "परिवर्तन सहेजें",
      cancel: "रद्द करें"
    }
  };

  const t = texts[lang];

  const handleSave = () => {
    localStorage.setItem('userData', JSON.stringify(editedInfo));
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditedInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img src={profileAvatar} alt="Profile" className="profile-image" />
        <div className="profile-info">
          <h2>{t.title}</h2>
          <p className="profile-subtitle">{editedInfo.name}</p>
        </div>
        <button 
          className="edit-btn"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? t.cancel : t.edit}
        </button>
      </div>

      <div className="profile-sections">
        {/* Personal Information */}
        <div className="profile-section">
          <h3>{t.personalInfo}</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>{t.name}</label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedInfo.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="edit-input"
                />
              ) : (
                <span>{editedInfo.name}</span>
              )}
            </div>

            <div className="info-item">
              <label>{t.email}</label>
              {isEditing ? (
                <input
                  type="email"
                  value={editedInfo.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="edit-input"
                />
              ) : (
                <span>{editedInfo.email}</span>
              )}
            </div>

            <div className="info-item">
              <label>{t.phone}</label>
              {isEditing ? (
                <input
                  type="tel"
                  value={editedInfo.phone || ''}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="edit-input"
                />
              ) : (
                <span>{editedInfo.phone || 'Not provided'}</span>
              )}
            </div>

            <div className="info-item">
              <label>{t.address}</label>
              {isEditing ? (
                <textarea
                  value={editedInfo.address || ''}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="edit-input"
                />
              ) : (
                <span>{editedInfo.address || 'Not provided'}</span>
              )}
            </div>
          </div>
        </div>

        {/* Farm Information */}
        <div className="profile-section">
          <h3>{t.farmInfo}</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>{t.farmSize}</label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedInfo.farmSize || ''}
                  onChange={(e) => handleInputChange('farmSize', e.target.value)}
                  className="edit-input"
                  placeholder="e.g., 5 acres"
                />
              ) : (
                <span>{editedInfo.farmSize || 'Not provided'}</span>
              )}
            </div>

            <div className="info-item">
              <label>{t.cropTypes}</label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedInfo.cropTypes || ''}
                  onChange={(e) => handleInputChange('cropTypes', e.target.value)}
                  className="edit-input"
                  placeholder="e.g., Wheat, Rice, Maize"
                />
              ) : (
                <span>{editedInfo.cropTypes || 'Not provided'}</span>
              )}
            </div>

            <div className="info-item">
              <label>{t.experience}</label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedInfo.experience || ''}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  className="edit-input"
                  placeholder="e.g., 10 years"
                />
              ) : (
                <span>{editedInfo.experience || 'Not provided'}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {isEditing && (
        <div className="profile-actions">
          <button className="save-btn" onClick={handleSave}>
            {t.save}
          </button>
          <button className="cancel-btn" onClick={() => setIsEditing(false)}>
            {t.cancel}
          </button>
        </div>
      )}
    </div>
  );
}

export default UserProfile;
