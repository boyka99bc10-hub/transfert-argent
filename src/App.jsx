// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./NavBar";
import UsersList from "./UsersList";
import AccountsList from "./AccountsList";
import TransactionsList from "./TransactionsList";
import CreateAccount from "./CreateAccount";
import Transfer from "./Transfer";

// petit composant d'accueil
const Home = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Bienvenue chez KA Transfert d'Argent</h2>
    <p className="text-gray-600">
      Utilise le menu pour naviguer entre Utilisateurs, Comptes et Transactions.
    </p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <div className="App" style={{ padding: 20 }}>
        <NavBar />
        <Routes>
          {/* Page d'accueil */}
          <Route path="/" element={<Home />} />

          {/* Utilisateurs */}
          <Route path="/utilisateurs" element={<UsersList />} />

          {/* Comptes */}
          <Route path="/comptes" element={<AccountsList />} />
          <Route path="/comptes/create" element={<CreateAccount />} />

          {/* Transactions */}
          <Route path="/transactions" element={<TransactionsList />} />

          {/* Transferts */}
          <Route path="/transfert" element={<Transfer />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
