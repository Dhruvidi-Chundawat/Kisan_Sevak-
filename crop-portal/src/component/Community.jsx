import React, { useState } from 'react';
import profileAvatar from '../assets/login avatar.jpg';

function Community({ lang }) {
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: lang === 'en' ? 'Raj Patel' : 'राज पटेल',
      avatar: profileAvatar,
      time: '2 hours ago',
      content: lang === 'en' 
        ? 'Great harvest this season! My wheat crop yielded 4.2 tons per hectare. Thanks to the crop prediction feature!' 
        : 'इस सीजन में शानदार फसल! मेरी गेहूं की फसल ने 4.2 टन प्रति हेक्टेयर उत्पादन दिया। फसल भविष्यवाणी सुविधा का धन्यवाद!',
      likes: 24,
      comments: 8,
      image: null
    },
    {
      id: 2,
      author: lang === 'en' ? 'Sunita Sharma' : 'सुनीता शर्मा',
      avatar: profileAvatar,
      time: '5 hours ago',
      content: lang === 'en'
        ? 'Can anyone suggest the best organic fertilizer for tomatoes? Looking for chemical-free options.'
        : 'क्या कोई टमाटर के लिए सबसे अच्छे जैविक उर्वरक का सुझाव दे सकता है? रासायनिक-मुक्त विकल्प खोज रहा हूं।',
      likes: 15,
      comments: 12,
      image: null
    },
    {
      id: 3,
      author: lang === 'en' ? 'Amit Kumar' : 'अमित कुमार',
      avatar: profileAvatar,
      time: '1 day ago',
      content: lang === 'en'
        ? 'Weather forecast helped me save my rice crop from heavy rains. Covered them just in time!'
        : 'मौसम पूर्वानुमान ने मेरी चावल की फसल को भारी बारिश से बचाने में मदद की। समय पर उन्हें ढक लिया!',
      likes: 42,
      comments: 18,
      image: null
    }
  ]);

  const [newPost, setNewPost] = useState('');

  const texts = {
    en: {
      title: "Farmer Community",
      subtitle: "Connect with fellow farmers, share experiences, and learn together",
      writePost: "Share your farming experience...",
      post: "Post",
      likes: "Likes",
      comments: "Comments",
      like: "Like",
      comment: "Comment",
      share: "Share",
      noContent: "Please write something to share"
    },
    hi: {
      title: "किसान समुदाय",
      subtitle: "साथी किसानों से जुड़ें, अनुभव साझा करें, और एक साथ सीखें",
      writePost: "अपना खेती का अनुभव साझा करें...",
      post: "पोस्ट करें",
      likes: "पसंद",
      comments: "टिप्पणियां",
      like: "पसंद",
      comment: "टिप्पणी",
      share: "साझा करें",
      noContent: "साझा करने के लिए कृपया कुछ लिखें"
    }
  };

  const t = texts[lang];

  const handlePostSubmit = () => {
    if (!newPost.trim()) {
      alert(t.noContent);
      return;
    }

    const post = {
      id: Date.now(),
      author: lang === 'en' ? 'You' : 'आप',
      avatar: profileAvatar,
      time: 'Just now',
      content: newPost,
      likes: 0,
      comments: 0,
      image: null
    };

    setPosts([post, ...posts]);
    setNewPost('');
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
  };

  return (
    <div className="feature-page">
      <div className="feature-header">
        <h2>{t.title}</h2>
        <p>{t.subtitle}</p>
      </div>

      <div className="community-content">
        {/* Post Creation */}
        <div className="create-post">
          <div className="post-input-area">
            <img src={profileAvatar} alt="Your Avatar" className="post-avatar" />
            <textarea
              placeholder={t.writePost}
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="post-textarea"
              rows="3"
            />
          </div>
          <div className="post-actions">
            <button className="post-btn" onClick={handlePostSubmit}>
              {t.post}
            </button>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="posts-feed">
          {posts.map((post) => (
            <div key={post.id} className="post-card">
              <div className="post-header">
                <img src={post.avatar} alt={post.author} className="post-avatar" />
                <div className="post-info">
                  <h4 className="post-author">{post.author}</h4>
                  <span className="post-time">{post.time}</span>
                </div>
              </div>

              <div className="post-content">
                <p>{post.content}</p>
                {post.image && (
                  <img src={post.image} alt="Post" className="post-image" />
                )}
              </div>

              <div className="post-stats">
                <span>{post.likes} {t.likes}</span>
                <span>{post.comments} {t.comments}</span>
              </div>

              <div className="post-actions-bar">
                <button 
                  className="action-btn like-btn" 
                  onClick={() => handleLike(post.id)}
                >
                  👍 {t.like}
                </button>
                <button className="action-btn comment-btn">
                  💬 {t.comment}
                </button>
                <button className="action-btn share-btn">
                  📤 {t.share}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Community;
