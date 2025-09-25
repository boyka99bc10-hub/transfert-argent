// src/Transfer.jsx
import React, { useState } from "react";
import { transfert } from "./api";

function Transfer() {
  const [fromId, setFromId] = useState("");
  const [toId, setToId] = useState("");
  const [montant, setMontant] = useState(0);

  const handleTransfer = (e) => {
    e.preventDefault();
    transfert(fromId, toId, montant)
      .then(() => {
        alert("✅ Transfert effectué avec succès !");
        setFromId("");
        setToId("");
        setMontant(0);
      })
      .catch(() => {
        alert("❌ Erreur lors du transfert");
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Transfert d’argent
        </h2>
        <form
          onSubmit={handleTransfer}
          className="space-y-4"
        >
          <div>
            <label className="block font-medium text-gray-700">
              ID compte source :
            </label>
            <input
              type="number"
              value={fromId}
              onChange={(e) => setFromId(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-gray-700">
              ID compte destination :
            </label>
            <input
              type="number"
              value={toId}
              onChange={(e) => setToId(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-gray-700">
              Montant :
            </label>
            <input
              type="number"
              value={montant}
              onChange={(e) => setMontant(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            🚀 Transférer
          </button>
        </form>
      </div>
    </div>
  );
}

export default Transfer;
