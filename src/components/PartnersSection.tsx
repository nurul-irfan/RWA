import React from "react";
import { motion } from "framer-motion";

const PartnersSection = () => {
  // Update these paths to match your actual filenames in the /public folder
  const partners = [
    { name: "Arbitrum", logo: "/partner/arbitrum.svg" },
    { name: "Circle", logo: "/partner/circle.svg" },
    { name: "Plume", logo: "/partner/plume.svg" },
    { name: "Socket", logo: "/partner/socket.svg" },
    { name: "Camelot", logo: "/partner/camelot.svg" },
  ];

  // We double the array to create a seamless infinite loop
  const scrollPartners = [...partners, ...partners];

  return (
    <section className="py-16  border-y border-white/5 overflow-hidden">
      {/* <div className="container mx-auto px-4 mb-10">
        <h3 className="text-center font-display font-bold text-sm tracking-[0.2em] text-gray-400 uppercase">
          Our Partners
        </h3>
      </div> */}

      {/* Slider Container */}
      <div className="relative flex overflow-hidden">
        <motion.div
          className="flex flex-nowrap gap-12 lg:gap-24 items-center"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {scrollPartners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center min-w-[150px] lg:min-w-[200px] grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
            >
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                className="h-12 lg:h-14 w-auto object-contain"
              />
              {/* Optional: Add text if your SVGs are icon-only */}
              {/* <span className="ml-3 text-white font-semibold text-lg uppercase tracking-wider">{partner.name}</span> */}
            </div>
          ))}
        </motion.div>

        {/* Gradient Overlays for Fade Effect */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#05070A] to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#05070A] to-transparent"></div>
      </div>
    </section>
  );
};

export default PartnersSection;
