import { useEffect } from "react";
import { FiCheckCircle } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";
import HomeInfo from "./HomeInfo";

export const Hero = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <>
      <section
        className="relative min-h-[100vh] flex items-center bg-fixed bg-cover bg-center bg-no-repeat px-4 py-10 md:py-20"
        style={{ backgroundImage: "url('/images/global-network.jpg')" }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60 dark:bg-gray-900/70"></div>

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Text content */}
          <div className="flex-1 text-center md:text-left">
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6"
              data-aos="fade-up"
            >
              Welcome to FJLC
            </h1>
            <p
              className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto md:mx-0"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Empowering youth and women with global opportunities, skills, and connections for a brighter future.
            </p>
          </div>

          {/* Image */}
          <div
            className="flex-1 flex justify-center md:justify-end mt-10 md:mt-0"
            data-aos="zoom-in"
            data-aos-delay={200}
          >
            <div className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-xl overflow-hidden flex items-center justify-center">
              <img
                src="/static/images/logo.jpeg"
                alt="Company Logo"
                className="w-3/4 h-3/4 object-contain"
              />
            </div>
          </div>
        </div>
      </section>
      <HomeInfo />
    </>
  );
};
