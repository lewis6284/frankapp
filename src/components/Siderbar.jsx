import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { FiHome, FiSettings } from "react-icons/fi";
import logo from "../../public/static/images/logo.jpeg";

const SidebarItem = ({ to, icon: Icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors
        ${isActive ? "bg-indigo-100 text-indigo-700" : "hover:bg-indigo-50 text-gray-700"}`}
    >
      {Icon && <Icon size={18} />}
      <span>{label}</span>
    </Link>
  );
};

export default function Sidebar({ collapsed = false, setCollapsed = () => {}, mobileOpen = false, setMobileOpen = () => {} }) {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 bg-black/40 z-30 md:hidden" onClick={() => setMobileOpen(false)} />}

      <aside
        className={`fixed top-0 left-0 h-screen bg-white shadow-md z-40 transition-all duration-300
          ${collapsed ? "w-20" : "w-64"} ${mobileOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <img src={logo} alt="Logo" className={`${collapsed ? "w-8 h-8" : "w-16 h-16"}`} />
          <button onClick={() => setCollapsed(!collapsed)} className="hidden md:inline-block text-gray-600">
            {collapsed ? "☰" : "⬅️"}
          </button>
        </div>

        <nav className="p-4 flex flex-col gap-2">
          <SidebarItem to="/" icon={FiHome} label="Home" />
          <SidebarItem to="/settings" icon={FiSettings} label="Settings" />
        </nav>
      </aside>
    </>
  );
}
