import React from "react";

const Footer = () => (
  <footer className="bg-yellow-600 text-white py-8 px-4 text-center font-sans">
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center">
      {/* Section gauche */}
      <div className="mb-4 md:mb-0">
        <h2 className="text-lg font-semibold tracking-wide">Frankly Jobs Limited Company</h2>
        <p className="text-sm opacity-80 text-gray-900">
          “Connecting Talent, Creating Opportunities”
        </p>
      </div>

      {/* Section droite */}
      <div className="text-xs opacity-70 text-center md:text-right">
        <p>&copy; 2025 FJLC. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
