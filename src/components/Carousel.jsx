import React, { useState, useEffect } from "react";
import q1 from "../assets/inside.jpg";
import q2 from "../assets/par.jpg";
import q3 from "../assets/watch.jpg";

const Carousel = () => {
  const cards = [
    {
      id: 1,
      img: q1,
      title: "Digital extras for your Mercedes-Benz",
      desc: "Simply book additional digital extras and experience your Mercedes-Benz in a new way.",
      btn: "Buy online now",
    },
    {
      id: 2,
      img: q2,
      title: "Maintenance and Service",
      desc: "Enjoy Peace of Mind with Mercedes-Benz Service, Maintenance and Repair.",
      btn: "Learn more",
    },
    {
      id: 3,
      img: q3,
      title: "Mercedes-Benz Collection Items",
      desc: "Discover Mercedes-Benz Collection: Superior quality, iconic design, crafted with passion.",
      btn: "Explore at an outlet near you",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const container = document.getElementById("carousel-container");

    const handleScroll = () => {
      const index = Math.round(container.scrollLeft / (container.offsetWidth / 2));
      setCurrentIndex(index);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-[90%] mx-auto py-10">
      <h2 className="text-3xl font-semibold mb-6">Service and accessories.</h2>

      {/* Scrollable container without scrollbar */}
      <div
        id="carousel-container"
        className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar"
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className="snap-start w-1/2 flex-shrink-0 px-4"
          >
            <div className="bg-white shadow-lg  overflow-hidden">
              <img
                src={card.img}
                alt={card.title}
                className="w-[6400px] h-[360px] object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{card.title}</h3>
                <p className="text-gray-600 mb-4">{card.desc}</p>
                <button className="border border-black px-4 py-2 rounded hover:bg-black hover:text-white transition">
                  {card.btn}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: cards.length - 1 }).map((_, idx) => (
          <div
            key={idx}
            className={`w-3 h-3 rounded-full ${
              idx === currentIndex ? "bg-black" : "bg-gray-300"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
