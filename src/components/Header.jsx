import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { useGlobal } from "../GlobalContext";
import { FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { BiUser } from "react-icons/bi";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faYoutube,
  faFacebookF,
  faTwitter,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";

const colors = {
  primary: "bg-blue-600",
  onPrimary: "text-white",
  background: "bg-white",
  onBackground: "text-gray-900",
  active: "border-b-2 border-yellow-400",
};

const Header = () => {
  const { logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { currUser } = useGlobal();

  const allLinks = [
    { to: "/", label: "Home", roles: ["it_manager", "director", "customer"] },
    { to: "/add-staff", label: "Add Staff", roles: ["director"] },
    { to: "/register-client", label: "Register Client", roles: ["it_manager"] },
    { to: "/chosen-clients", label: "Chosen Clients", roles: ["director", "customer"] },
    { to: "/about", label: "About", roles: ["it_manager", "director", "customer"] },
  ];

  const navLinks = currUser ? allLinks.filter((link) => link.roles.includes(currUser.role)) : [];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* ✅ Top Info Bar Fixed */}
      <div className="bg-gradient-to-r from-blue-700 via-green-600 to-yellow-500 text-white text-sm flex justify-between items-center px-4 py-2 flex-wrap rounded-b-md shadow-md z-50">
        <span className="font-semibold tracking-wide">
          Welcome to Frankly Jobs Limited Company
        </span>
        <div className="flex items-center gap-3 ml-auto">
        {[
              { icon: faYoutube, link: "https://www.youtube.com/@YourChannel" },
              { icon: faFacebookF, link: "https://facebook.com/YourPage" },
              { icon: faTwitter, link: "https://twitter.com/YourProfile" },
              { icon: faInstagram, link: "https://instagram.com/YourProfile" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform duration-300"
              >
                <FontAwesomeIcon icon={item.icon} />
              </a>
          ))}

         <span className="flex items-center gap-1 ml-4">
          
          <a
            href="tel:+257 76861458"
            className="hover:underline"
          ><FontAwesomeIcon icon={faPhone} />
            <span className="hidden md:inline ">+257 76861458</span>
          </a>
      </span>

             <span className="flex items-center gap-1 ml-4"> 
              <a
                href="mailto:franklyjobslc2025@gmail.com"
                className="hover:underline"
              >
              <FontAwesomeIcon icon={faEnvelope} />
               <span className="hidden md:inline ">franklyjobslc2025@gmail.com</span>
              </a>
            </span>

        </div>
      </div>

      {/* ✅ News / Announcements Bar Fixed Below Top Info */}
      <div className="bg-yellow-300 text-black text-sm py-1 px-4 overflow-hidden relative z-50">
        <div
          className="whitespace-nowrap font-light text-center animate-marquee font-medium"
        >
          🔔 New Job Openings Available! Apply Now! &nbsp; | &nbsp;
          🔔 Office we are  here everytime giving workers&nbsp; | &nbsp;
          🔔 Follow us on Social Media
        </div>
      </div>

      {/* ✅ Main Navigation Bar Fixed Below News */}
      <div className={`${colors.primary} ${colors.onPrimary} shadow-md z-50`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo + Brand */}
            <div className="flex items-center gap-3">
              <img
                src="/static/images/logo.jpeg"
                alt="Logo"
                className="w-12 h-12 rounded-full object-cover shadow-lg transition-transform duration-300 hover:scale-105"
              />
              <span className="hidden md:inline text-xl font-bold tracking-wide text-yellow-300">
                Frankly Jobs Limited Company
              </span>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex gap-6 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`pb-1 border-b-2 ${
                    location.pathname === link.to
                      ? "border-yellow-400 font-semibold"
                      : "border-transparent hover:border-yellow-300 transition-all duration-300"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/profile">
                <BiUser className="text-xl hover:text-yellow-400 transition-colors" />
              </Link>
              <button
                onClick={logout}
                className="ml-4 text-xl hover:text-red-400 transition-colors"
              >
                <FiLogOut />
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile OffCanvas Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-64 ${colors.background} ${colors.onBackground} shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } rounded-r-lg`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <div className="flex items-center gap-2">
            <img
              src="/static/images/logo.jpeg"
              alt="Logo"
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>
          <button onClick={() => setMenuOpen(false)} className="text-2xl">
            <FiX />
          </button>
        </div>
        <nav className="flex flex-col gap-4 p-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`pb-1 border-b-2 ${
                location.pathname === link.to
                  ? "border-blue-600 font-medium"
                  : "border-transparent hover:border-gray-300 transition-all duration-300"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-2 mt-4">
            <Link to="/profile" on>
              <BiUser className="text-xl inline hover:text-yellow-400 transition-colors" />
              <span>{currUser?.full_name}</span>
            </Link>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 mt-6 text-red-600 font-semibold"
          >
            <FiLogOut /> Logout
          </button>
        </nav>
      </div>

      {/* Background overlay for mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;
