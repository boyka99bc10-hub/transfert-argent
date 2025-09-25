// src/AccountsList.jsx
import React, { useEffect, useState } from "react";
import { getComptes } from "./apis"; // ton API
import { useNavigate } from "react-router-dom";



function AccountsList() {
  const [comptes, setComptes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getComptes().then((res) => setComptes(res.data));
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Liste des Comptes</h2>
        <button
          onClick={() => navigate("/comptes/create")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          ➕ Créer un compte
        </button>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Nom</th>
            <th className="p-2 border">Solde</th>
          </tr>
        </thead>
        <tbody>
          {comptes.map((compte) => (
            <tr key={compte.id} className="hover:bg-gray-100">
              <td className="p-2 border">{compte.id}</td>
              <td className="p-2 border">{compte.nom}</td>
              <td className="p-2 border">{compte.solde} CFA</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AccountsList;
