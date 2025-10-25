import React, { useState } from 'react';
import img1 from '../assets/h1.png';
import img2 from '../assets/AMG.svg';
import img3 from '../assets/MAYBACH.svg';
import img4 from '../assets/g1.jpg';
import img5 from '../assets/g2.jpg';
import img6 from '../assets/gg1.jpg';
import img7 from '../assets/gg2.jpg';
import img8 from '../assets/gg3.jpg';
import cr1 from '../assets/cf1.png';
import crr1 from '../assets/cr1.png';
import cr2 from '../assets/cf2.png';
import crr2 from '../assets/cr2.png';
import cr3 from '../assets/cf3.png';
import cs3 from '../assets/cs3.png';

const Landing = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const vehicles = [
    { title: "Limousine", frontImg: cr1, sideImg: crr1 },
    { title: "SUV Range", frontImg: cr2, sideImg: crr2 },
    { title: "Cabriolets / Roadsters", frontImg: cr3, sideImg: cs3 },
  ];

  const car = [
    {
      title: "The new GLA",
      subtitle: "Dynamic all the way.",
      image: img6,
      buttons: ["Find available cars", "Learn more"],
    },
    {
      title: "GLS 450d 4MATIC AMG Line",
      subtitle: "Committed to greatness.",
      image: img7,
      buttons: ["Learn more"],
    },
    {
      title: "Browse & Buy your Mercedes-Benz",
      subtitle: "Explore our Online Store.",
      image: img8,
      buttons: ["Find available cars"],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[700px] bg-black text-white overflow-hidden">
        <img src={img1} alt="Mercedes-Benz Dream Days" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-60"></div>
        <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-20">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Dream Days by <br /> Mercedes-Benz
          </h1>
          <p className="text-lg md:text-xl mb-6 leading-relaxed">
            This festive season, drive home the Mercedes-Benz of your <br /> dreams.
          </p>
          <button className="bg-blue-600 text-white px-4 py-2 w-[300px] rounded">Learn more</button>
        </div>
      </section>

      {/* Brand Tabs */}
      <section className="sticky top-0 z-50 w-full flex justify-center -mt-8">
        <div className="flex border-b-2 border-gray-200">
          <div className="bg-black text-white px-5 py-4">Mercedes-Benz</div>
          <div className="bg-white px-4 py-2 border-l border-gray-300 flex items-center">
            <img src={img2} alt="AMG" className="h-4" />
          </div>
          <div className="bg-white px-4 py-2 border-l border-gray-300 flex items-center">
            <img src={img3} alt="Maybach" className="h-4" />
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="py-12 px-12 bg-white">
        <h1 className="text-4xl text-[#333333] mb-10">Our Recommendations.</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
         <div className="shadow-lg rounded-md overflow-hidden">
  <img
    src={img4}
    alt="Mercedes-AMG GT 63"
    className="w-full h-[430px] object-cover hover:scale-[1.01] transition-transform duration-300"
  />
  <div className="bg-black text-white px-10 py-10">
    <h2 className="text-2xl font-bold">Mercedes-AMG GT 63</h2>
    <p className="text-lg">SO THRILLING. SO AMG.</p>
    <button className="mt-2 px-8 py-2.5 bg-blue-600 text-white rounded hover:bg-white hover:text-blue-600 transition-colors duration-300">
      Learn more
    </button>
  </div>
</div>
          <div className="shadow-lg rounded-md overflow-hidden">
            <img src={img5} alt="Mercedes-Benz GLE LWB"
    className="w-full h-[430px] object-cover hover:scale-[1.01] transition-transform duration-300"
            />
            <div className="bg-black text-white px-10 py-10">
              <h2 className="text-2xl font-bold">The new GLE LWB</h2>
              <p className="text-lg">Know your way</p>
              <div className="flex gap-2 mt-2">
                <button className="px-4 py-2 bg-blue-600 hover:cursor-pointer text-white rounded hover:bg-blue-700 transition ">
                  Find available cars
                </button>
                <p className="p-2 underline decoration-white underline-offset-4 cursor-pointer">Learn more</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* car row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-16 py-12 bg-gray-100">
        {car.map((model, idx) => (
          <div key={idx} className="bg-white shadow-md rounded overflow-hidden">
            <img src={model.image} alt={model.title} 
             className="w-full h-[430px] object-cover hover:scale-[1.01] transition-transform duration-300"
         />
            <div className="p-4 bg-black text-white">
              <h3 className="text-2xl font-semibold">{model.title}</h3>
              <p className="text-sm">{model.subtitle}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {model.buttons.map((btn, i) => (
                  <button
                    key={i}
                    className={`px-4 py-2 rounded hover:cursor-pointer hover:scale-[1.01] ${
                      btn.includes("Find") ? "bg-blue-600 text-white" : "bg-black text-white"
                    }`}
                  >
                    {btn}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="py-12 px-8 bg-gray-50  m-auto w-[98%]">
        <h1 className="text-2xl md:text-4xl font-bold mb-4">
          The perfect blend of luxury, sportiness and <br /> performance: Discover our latest models
        </h1>
        <div className="flex gap-4 flex-wrap mt-4">
          <button className="border border-black text-black px-6 py-2">Discover all models</button>
          <button className="border border-black text-black px-6 py-2">Discover electric models</button>
        </div>
      </section>

      {/* Vehicle Cards with Hover */}
      <section className="px-6 py-12 bg-white w-[97%] m-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {vehicles.map((vehicle, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-center gap-6 bg-gray-50 p-4 rounded shadow-sm transition-transform duration-300 hover:scale-[1.02]"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="md:w-[52%] w-full px-3 py-4 text-left">
                <p>Discover the models</p>
                <h2 className="text-lg font-semibold mb-3">{vehicle.title}</h2>
              </div>
              <div className="md:w-[48%] w-full">
                <img
                  src={hoveredIndex === index ? vehicle.sideImg : vehicle.frontImg}
                  alt={vehicle.title}
                  className="w-full h-auto rounded-md transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Landing;