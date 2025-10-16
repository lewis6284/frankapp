import React, { useEffect } from "react";
import { FaBullhorn, FaLightbulb, FaLaptop, FaMapMarkedAlt, FaBeer, FaRocket, FaFlag, FaBullseye, FaHandshake, FaCheck } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "./Footer";

  const missionPoints = [
    "Support and accompany young people and women who wish to take advantage of opportunities abroad.",
    "Act as an intermediary between Burundians seeking jobs and foreigners seeking labor.",
    "Reduce the unemployment rate in Burundi.",
  ];

  const visionPoints = [
    "Contribute significantly to Vision 2040 (Emerging Burundi) and Vision 2060 (Developed Burundi).",
    "Establish provincial branches to facilitate job seekers.",
    "Place the workforce in other countries.",
    "Contribute to the empowerment of youth and women.",
  ];

const objectives = [
  "Build global job partnerships.",
  "Offer skills training and workshops.",
  "Ensure safe and fair recruitment.",
  "Create digital job-matching tools.",
];


const values = [
  "Integrity — fair and transparent.",
  "Commitment — fighting unemployment.",
  "Innovation — modern solutions.",
  "Solidarity — working together.",
  "Excellence — quality service.",
];


const HomeInfo = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, offset: 100 });
  }, []);

  return (
    <>
    <section className="bg-gradient-to-br from-green-50 via-white to-green-100 py-16 px-6 sm:px-10 lg:px-24">
      <h2
        className="text-4xl font-extrabold text-center text-green-700 mb-12 animate-gradient-move"
        data-aos="fade-up"
      >
        📌 Guiding Pillars
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Bloc 1 */}
        <div
          className="flex flex-col items-start bg-white border-l-8 border-yellow-300 shadow-xl rounded-2xl p-8 hover:scale-105 transition-transform duration-300"
          data-aos="fade-right"
        >
          <FaFlag className="text-yellow-300 text-4xl mb-4 animate-bounce-slow" />
          <h3 className="text-2xl font-bold mb-3 text-gray-800">Our Mission</h3>
          <ul>

          {missionPoints.map((m,idx) =>
            <li key={idx} className="text-gray-600 text-lg">
              <FaCheck className="text-yellow-300 mr-2 inline" />
               {m}
            </li>
          )}
          </ul>
        </div>

        {/* Bloc 2 */}
        <div
          className="flex flex-col items-start bg-white border-l-8 border-yellow-300 shadow-xl rounded-2xl p-8 hover:scale-105 transition-transform duration-300"
          data-aos="fade-left"
        >
          <FaLightbulb className="text-yellow-300 text-4xl mb-4 animate-bounce-slow" />
          <h3 className="text-2xl font-bold mb-3 text-gray-800">Our Vision</h3>
          <ul>
          {visionPoints.map((v,idx) =>
            <li key={idx} className="text-gray-600 text-lg">
              <FaCheck className="text-yellow-300 mr-2 inline" />
               {v}
            </li>
          )}
          </ul>
        </div>

        {/* Bloc 3 */}
        <div
          className="flex flex-col items-start bg-white border-l-8 border-yellow-300 shadow-xl rounded-2xl p-8 hover:scale-105 transition-transform duration-300"
          data-aos="fade-right"
        >
          <FaBullseye className="text-yellow-300 text-4xl mb-4 animate-bounce-slow" />
          <h3 className="text-2xl font-bold mb-3 text-gray-800">Our Objectives</h3>
          <ul>
          {objectives.map((v,idx) =>
            <li key={idx} className="text-gray-600 text-lg">
              <FaCheck className="text-yellow-300 mr-2 inline " />
               {v}
            </li>
          )}
          </ul>
        </div>

        {/* Bloc 4 */}
        <div
          className="flex flex-col items-start bg-white border-l-8 border-yellow-300 shadow-xl rounded-2xl p-8 hover:scale-105 transition-transform duration-300"
          data-aos="fade-left"
        >
          <FaHandshake className="text-yellow-300 text-4xl mb-4 animate-bounce-slow" />
          <h3 className="text-2xl font-bold mb-3 text-gray-800">Our Values</h3>
          <ul>
          {values.map((v,idx) =>
            <li key={idx} className="text-gray-600 text-lg">
              <FaCheck className="text-yellow-300 mr-2 inline" />
               {v}
            </li>
          )}
          </ul>
        </div>
      </div>

      {/* Call to action */}
      <div className="mt-16 text-center" data-aos="zoom-in">
        <a
          href="/"
          className="inline-block bg-gradient-to-r from-yellow-300 to-green-500 hover:from-green-700 hover:to-yellow-300 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-transform duration-300"
        >
          Start now
        </a>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          .animate-bounce-slow {
            animation: bounce-slow 1.5s infinite;
          }

          @keyframes gradient-move {
            0% { background-position: 0% 50%; }
            100% { background-position: 100% 50%; }
          }
          .animate-gradient-move {
            background: linear-gradient(90deg, #22c55e, rgb(41, 5, 139), rgb(238, 10, 48), #22c55e);
            background-size: 200% 200%;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: gradient-move 0.5s ease-in-out infinite alternate;
          }
        `}
      </style>
    </section>
    <Footer/>
    </>
  );
};

export default HomeInfo;
