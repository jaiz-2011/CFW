import './Styles/CaseStudy.css' 
import React, { useState } from 'react';

const CaseStudy = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const caseStudies = [
    {
      id: 1,
      title: "Content Strategy",
      category: "Story-led calendar + hooks for virality",
      description: "We build a content game plan that tells your brand story while aligning with trends, search intent, and algorithmic signals. Think of it as a viral calendar where every post has a purpose.",
      tags: ["Social", "Audio Advances", "Advance"],
      color: "#f6782c"
    },
    {
      id: 2,
      title: "Short & Long-Form Content",
      category: "Content Strategy",
      description: "We create scroll-stopping content with high-retention edits—blending storytelling, slick transitions, and crisp pacing to turn raw footage into brand-defining videos across Instagram, YouTube, and TikTok.",
      tags: ["Strategy", "Planning", "Content"],
      color: "#f6782c"
    },
    {
      id: 3,
      title: "Performance Marketing",
      category: "Content Creation",
      description: "From awareness to action, we build tailored ad funnels that leverage each platform’s strengths (Meta, YouTube, Google, etc.) to drive measurable growth and ROI.",
      tags: ["Blogs", "Videos", "Social Media"],
      color: "#f6782c"
    },
    {
      id: 4,
      title: "Community & ORM",
      category: "Digital Advertising",
      description: "We manage your brand voice across DMs, comments, and reviews—building trust, nurturing loyal followers, and turning casual viewers into superfans with timely, thoughtful responses.",
      tags: ["PPC", "ROI", "Analytics"],
      color: "#f6782c"
    }
  ];

  return (
    <section className="case-studies">
      <div className="cs-container">
        <div className="CSsection-header">
          <h5>SERVICES</h5>
          <h2>Building Your Social Media <br/>For The Scroll Era</h2>
        </div>
        
        <div className="carousel-container">
          <div className="carousel">
            {caseStudies.map((study, index) => (
              <div 
                key={study.id}
                className={`carousel-item ${index === 0 ? 'expanded' : 'collapsed'} ${index === activeIndex ? 'active' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(0)}
                style={index !== 0 ? {backgroundColor: study.color} : {}}
              >
                <div className="item-number">0{study.id}</div>
                
                <div className="vertical-title">
                  <span className='vt-head'>{study.category}</span>
                </div>
                
                <div className="item-content">
                  <h3 className="item-title">{study.title}</h3>
                  <p className="item-description">{study.description}</p>
                  
                  <div className="item-tags">
                    {study.tags.map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                  
                  <button className="read-more-btn">Read More</button>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;