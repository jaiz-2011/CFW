import React, { useState, useEffect, useRef } from 'react';
import './Styles/Testimonials.css';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const autoPlayRef = useRef();

  // Sample testimonial data with image placeholders
  const testimonials = [
    {
      id: 1,
      name: "Deepak Garg",
      position: "Nurting Assistant",
      content: "Before working with them, our online presence was almost non-existent—just 700 reach monthly. Their timely, high-quality content and sharp strategy gave us 5M+ reach and steady leads. Super easy team to work with—reliable, responsive, and result-driven.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      name: "Richa Singla",
      position: "Nurting Assistant",
      content: "We struggled with poor video quality and zero engagement—until ClickFox stepped in. Their creative input, consistency, and performance-driven content brought in massive reach and regular leads. They just get the brand and always deliver right on time.",
      image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 3,
      name: "Deepika Jain",
      position: "Marketing Director",
      content: "Competitors were growing faster while our content sat idle. Thanks to their high-performing short-form strategy, our engagement shot up and our brand finally started to look the part. Best part? Zero chasing. Everything just flows.",
      image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 4,
      name: "Sarah Johnson",
      position: "Product Manager",
      content: "The team understood our vision perfectly and executed it flawlessly. Couldn't be happier with the results!",
      image: "https://images.unsplash.com/photo-1593104547489-5cfb3839a3b5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80"
    }
  ];

  // Group testimonials into pairs
  const testimonialPairs = [];
  for (let i = 0; i < testimonials.length; i += 2) {
    testimonialPairs.push(testimonials.slice(i, i + 2));
  }

  // Handle next button click
  const nextTestimonial = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonialPairs.length - 1 ? 0 : prevIndex + 1
    );
  };

  // Handle previous button click
  const prevTestimonial = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonialPairs.length - 1 : prevIndex - 1
    );
  };

  // Auto-rotate testimonials
  useEffect(() => {
    const handleAutoPlay = () => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonialPairs.length - 1 ? 0 : prevIndex + 1
      );
    };

    if (isAutoPlay) {
      autoPlayRef.current = setInterval(handleAutoPlay, 3000);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlay, testimonialPairs.length]);

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h5>TESTIMONIALS</h5>
          <h2>What Our Awesome Customers Say</h2>
          <p>The along-established fact that a reader will be distracted the readable content of page when looking at layout the point of using lorem ipsum</p>
        </div>

        <div className="testimonials-carousel-wrapper">
          <div className="testimonials-carousel">
            <div className="carousel-container">
              <div 
                className="carousel-track"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {testimonialPairs.map((pair, index) => (
                  <div key={index} className="testimonial-pair">
                    {pair.map((testimonial) => (
                      <div key={testimonial.id} className="testimonial-card">
                        <div className="testimonial-content">
                          <p>"{testimonial.content}"</p>
                        </div>
                        <div className="testimonial-author">
                          <div className="author-image">
                            <img src={testimonial.image} alt={testimonial.name} />
                          </div>
                          <div className="author-info">
                            <h4>{testimonial.name}</h4>
                            <span>{testimonial.position}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="carousel-controls">
              <button className="control-btn prev" onClick={prevTestimonial}>
                &#8249;
              </button>
              <div className="carousel-dots">
                {testimonialPairs.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${currentIndex === index ? 'active' : ''}`}
                    onClick={() => {
                      setCurrentIndex(index);
                      setIsAutoPlay(false);
                    }}
                  />
                ))}
              </div>
              <button className="control-btn next" onClick={nextTestimonial}>
                &#8250;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;