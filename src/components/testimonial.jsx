import React, { useState, useEffect } from "react";
import stories from "../DB/testimonial.json";
import left from "../assets/Arrowleft.svg";
import right from "../assets/Arrowright.svg";

export default function Testimonial() {
  const [slide, setSlide] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(2);

  // resize
  useEffect(() => {
    const handleResize = () => {
      setSlidesPerView(window.innerWidth <= 768 ? 1 : 2);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // reset index on layout change
  useEffect(() => {
    setSlide(0);
  }, [slidesPerView]);

  const totalSlides = Math.ceil(stories.length / slidesPerView);

  const handlePrev = () => {
    setSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <section className="testimonials">
        <section className="arrows">
          <button onClick={handlePrev} className="left">
            <img src={left} alt="previous" />
          </button>
          <button onClick={handleNext} className="right">
            <img src={right} alt="next" />
          </button>
        </section>

        <section className="testimonial-viewport">
          <section
            className="testimonail_content"
            style={{
              transform: `translateX(-${slide * 100}%)`,
            }}
          >
            {stories.map((story) => (
              <section className="testimonails_container" key={story.id}>
                <img src={story.img} alt="user" />
                <p>{story.quote}</p>
                <img src={story.imgStars} alt="rate" />
                <h4>{story.name}</h4>
                <p>{story.position}</p>
              </section>
            ))}
          </section>
        </section>
      </section>

      <section className="dots">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            className={`dot ${index === slide ? "active" : ""}`}
            onClick={() => setSlide(index)}
          />
        ))}
      </section>
    </>
  );
}
