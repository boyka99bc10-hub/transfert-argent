// src/UsersList.jsx
import React, { useEffect, useState } from "react";
import { getUtilisateurs, deleteUtilisateur } from "./api";


function UsersList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUtilisateurs()
      .then((res) => setUsers(res.data))
      .catch(() => alert("❌ Erreur lors du chargement des utilisateurs"));
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) {
      deleteUtilisateur(id).then(() => {
        setUsers(users.filter((u) => u.id !== id));
      });
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold text-blue-600 mb-6 text-center">
        👥 Liste des Utilisateurs
      </h1>
      <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white text-left">
              <th className="p-3">ID</th>
              <th className="p-3">Nom</th>
              <th className="p-3">Email</th>
              <th className="p-3">Téléphone</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr
                key={u.id}
                className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                <td className="p-3">{u.id}</td>
                <td className="p-3">{u.nom}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.telephone}</td>
                <td className="p-3">
                  <button className="px-3 py-1 bg-yellow-400 text-white rounded-md mr-2 hover:bg-yellow-500">
                    ✏️ Éditer
                  </button>
                  <button
                    onClick={() => handleDelete(u.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                  >
                    🗑️ Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UsersList;
