// src/TransactionsList.jsx
import React, { useEffect, useState } from "react";
import { getTransactions, deleteTransaction } from "./api";

function TransactionsList() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    getTransactions()
      .then((res) => setTransactions(res.data))
      .catch(() => alert("❌ Erreur lors du chargement des transactions"));
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous supprimer cette transaction ?")) {
      deleteTransaction(id).then(() => {
        setTransactions(transactions.filter((t) => t.id !== id));
      });
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold text-orange-600 mb-6 text-center">
        💸 Historique des Transactions
      </h1>
      <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-orange-600 text-white text-left">
              <th className="p-3">ID</th>
              <th className="p-3">Expéditeur</th>
              <th className="p-3">Destinataire</th>
              <th className="p-3">Montant</th>
              <th className="p-3">Date</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, i) => (
              <tr
                key={t.id}
                className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                <td className="p-3">{t.id}</td>
                <td className="p-3">{t.from?.numeroCompte || "—"}</td>
                <td className="p-3">{t.to?.numeroCompte || "—"}</td>
                <td className="p-3">{t.montant} CFA</td>
                <td className="p-3">{new Date(t.date).toLocaleString()}</td>
                <td className="p-3">
                  <button
                    onClick={() => handleDelete(t.id)}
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

export default TransactionsList;
