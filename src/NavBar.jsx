// src/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Titre */}
        <Link to="/" className="text-xl font-bold tracking-wide hover:text-yellow-300">
          💸 Transfert Argent
        </Link>

        {/* Menu */}
        <div className="space-x-6 hidden md:flex">
          <Link to="/utilisateurs" className="hover:text-yellow-300">
            👥 Utilisateurs
          </Link>
          <Link to="/comptes" className="hover:text-yellow-300">
            💳 Comptes
          </Link>
          <Link to="/transactions" className="hover:text-yellow-300">
            📑 Transactions
          </Link>
          <Link to="/transfert" className="hover:text-yellow-300">
            🔄 Transfert
          </Link>
        </div>

        {/* Bouton mobile */}
        <button className="md:hidden text-white focus:outline-none">
          ☰
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
