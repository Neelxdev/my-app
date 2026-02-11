"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function SlidingCard() {
  const cards = [
    {
      title: "Card 1",
      description: "This is first card",
      image: "/card1.jpg",
    },
    {
      title: "Card 2",
      description: "This is second card",
      image: "/card2.jpg",
    },
    {
      title: "Card 3",
      description: "This is third card",
      image: "/card3.jpg",
    },
  ];

  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null);

  // Start Auto Slide
  const startAutoSlide = () => {
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % cards.length);
    }, 3000);
  };

  // Stop Auto Slide
  const stopAutoSlide = () => {
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  return (
    <div className="second-card">
      <div>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, provident!</p>
      </div>
    <div className="card2">

      {/* Slider Container */}
      <div
        className="slider-container"
        onMouseEnter={stopAutoSlide}
        onMouseLeave={startAutoSlide}
      >
        {/* Sliding Wrapper */}
        <div
          className="sliding-wrapper"
          style={{ transform: `translateX(-${index * 100}%)` }}
          >
          {cards.map((card, i) => (
            <div key={i} className="card2-components">
              <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
                <div className="card2-img">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover"
                    />
                </div>

                <div className="card2-text">
                  <h2>{card.title}</h2>
                  <p>
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="dot-indicator">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`card2-button ${
              index === i ? "bg-blue" : "bg-gray"
            }`}
          ></button>
        ))}
      </div>
    </div>
            </div>
  );
}
