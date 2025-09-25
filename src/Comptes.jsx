// src/Comptes.jsx
import React, { useEffect, useState } from "react";
import { getComptes, deleteCompte } from "./api";
import { useNavigate } from "react-router-dom";

function Comptes() {
  const [comptes, setComptes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    chargerComptes();
  }, []);

  const chargerComptes = () => {
    getComptes()
      .then((res) => setComptes(res.data))
      .catch(() => alert("❌ Erreur lors du chargement des comptes"));
  };

  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous supprimer ce compte ?")) {
      deleteCompte(id)
        .then(() => {
          setComptes(comptes.filter((c) => c.id !== id));
          alert("✅ Compte supprimé avec succès !");
        })
        .catch(() => alert("❌ Erreur lors de la suppression"));
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold text-green-600 text-center mb-6">
        📋 Liste des Comptes
      </h1>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => navigate("/create-compte")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          ➕ Nouveau Compte
        </button>
      </div>

      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-green-600 text-white">
              <th className="p-3">ID</th>
              <th className="p-3">N° Compte</th>
              <th className="p-3">Solde</th>
              <th className="p-3">Propriétaire</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {comptes.length > 0 ? (
              comptes.map((c) => (
                <tr
                  key={c.id}
                  className="bg-white border-b hover:bg-gray-50 text-center"
                >
                  <td className="p-3">{c.id}</td>
                  <td className="p-3">{c.numeroCompte}</td>
                  <td className="p-3">{c.solde} CFA</td>
                  <td className="p-3">{c.owner?.nom || "N/A"}</td>
                  <td className="p-3 flex gap-2 justify-center">
                    <button
                      onClick={() => navigate(`/edit-compte/${c.id}`)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      ✏️ Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(c.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      🗑️ Supprimer
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-3 text-center text-gray-500">
                  Aucun compte trouvé.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Comptes;
