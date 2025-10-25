import React from "react";
import { ShoppingCart, MapPin, Car, Calculator } from "lucide-react";
import { FaArrowUp } from "react-icons/fa";

import v1 from "../assets/v1.mp4";
import f from "../assets/f1.jpg";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const services = [
    {
      icon: <ShoppingCart className="w-10 h-10 mx-auto text-gray-800" />,
      title: "Mercedes-Benz Store",
      desc: "Discover your new Mercedes.",
    },
    {
      icon: <MapPin className="w-10 h-10 mx-auto text-gray-800" />,
      title: "Dealer locator",
      desc: "Find a Mercedes-Benz dealer.",
    },
    {
      icon: <Car className="w-10 h-10 mx-auto text-gray-800" />,
      title: "Configurator",
      desc: "Configure your vehicle now.",
    },
    {
      icon: <Calculator className="w-10 h-10 mx-auto text-gray-800" />,
      title: "Finance & Insurance",
      desc: "Find the right financial product for you.",
    },
  ];

  const footerLinks = [
    {
      title: "Popular Models",
      links: ["Electric Cars", "SUV", "Coupés & Roadsters", "Coupe", "Plug-in Hybrid"],
    },
    {
      title: "Buy a Vehicle",
      links: ["Find a new car", "Configure your car", "All brochures", "Model overview", "Corporate Program"],
    },
    {
      title: "Shopping Guide",
      links: ["Book a test drive", "Nearest Showroom", "Finance", "Mercedes-Benz Collection"],
    },
    {
      title: "Owners",
      links: [
        "Book a service appointment",
        "Owner's Manuals",
        "Service warranty terms and conditions",
        "Grievance Redressal Mechanism",
        "FAQ",
      ],
    },
    {
      title: "Technology",
      links: ["Electric mobility", "Mercedes me", "Connect services"],
    },
    {
      title: "Discover Mercedes",
      links: [
        "Contact",
        "Secretaria Compliance Disclosure",
        "Press Release",
        "Careers",
        "Privacy",
        "Fair practice code",
        "Corporate Governance Policy (MBFS)",
        "Omnibus scheme for NBFS",
      ],
    },
  ];

  const socialPlatforms = ["Facebook", "Twitter", "Instagram", "YouTube", "LinkedIn"];

  return (
    <>
      {/* Brand Story */}
      <section className="px-8 py-16 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 space-y-6 p-10">
          <h1 className="text-4xl text-[#333333]">DEFINING CLASS since 1886.</h1>
          <p className="text-md leading-relaxed">
            A lot has changed since the invention of the automobile in 1886. With each decade, we have been able to
            further develop the technology that began with us—and still do today. This is how a car became more than a
            car.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3">Learn more</button>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0">
          <video src={v1} className="w-full h-auto rounded-md" controls />
        </div>
      </section>

      {/* History Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16">
        <div className="md:w-1/2">
          <img src={f} alt="Mercedes-Benz 300SL" className="w-full h-auto rounded-md" />
        </div>
        <div className="md:w-1/2 space-y-6 mt-10 md:mt-0 px-6">
          <h2 className="text-3xl text-[#333333]">History and Brand World</h2>
          <p className="text-lg">
            The Mercedes star is more than just a logo. Mercedes-Benz stands for exciting experiences based on timeless
            design, cutting-edge technology and attention to detail.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3">Learn more</button>
        </div>
      </section>

      {/* Service Cards */}
      <section className="bg-gray-100 px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {services.map((item, idx) => (
          <div
            key={idx}
            className="relative border p-6 h-[300px] flex flex-col justify-center items-center transition group hover:shadow-[0_8px_16px_rgba(128,128,128,0.3)]"
          >
            <div className="mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-600 transition-all duration-500 group-hover:w-full" />
          </div>
        ))}
      </section>

      {/* Scroll to Top */}
      <section className="bg-black w-full h-[100px] flex flex-col items-center justify-end pr-8">
        <button
          onClick={scrollToTop}
          className="bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition duration-300"
          aria-label="Scroll to top"
        >
          <FaArrowUp className="w-5 h-5" />
        </button>
        <p className="text-white">Up</p>
      </section>

      {/* Footer Sitemap */}
      <footer className="bg-black text-white px-8 py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-sm">
        {footerLinks.map((section, idx) => (
          <div key={idx}>
            <h4 className="font-bold text-lg mb-3">{section.title}</h4>
            <ul className="space-y-4">
              {section.links.map((link, i) => (
                <li key={i} className="text-gray-400 group cursor-pointer">
                  <span className="relative block w-fit after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 group-hover:after:w-full">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </footer>

      {/* Bottom Bar */}
      <hr className="border-gray-700" />
      <section className="bg-black text-white px-8 py-6 flex flex-col md:flex-row justify-between items-center text-xs">
        <p>
          © 2023. Mercedes-Benz India Pvt. Ltd. All Rights Reserved | Cookies | Data protection | Legal notices
        </p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          {socialPlatforms.map((platform, idx) => (
            <span key={idx} className="hover:text-blue-400 cursor-pointer" aria-label={platform}>
              {platform}
            </span>
          ))}
        </div>
      </section>
    </>
  );
};

export default Footer;