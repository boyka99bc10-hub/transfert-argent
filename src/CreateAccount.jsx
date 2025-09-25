import React, { useState } from "react";
import { createCompte } from "./apis.js";
import { useNavigate } from "react-router-dom";

function CreateAccount() {
  const [numeroCompte, setNumeroCompte] = useState("");
  const [solde, setSolde] = useState("");
  const [ownerId, setOwnerId] = useState(""); 
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const compte = {
        numero: numeroCompte,   
        solde: solde,           
        owner: { id: ownerId }  
      };

      const response = await createCompte(compte);

      console.log("✅ Compte créé avec succès :", response.data);

      navigate("/comptes");
    } catch (error) {
      console.error("❌ Erreur lors de la création :", error);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-xl font-bold mb-4">Créer un Compte</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Numéro de Compte"
          value={numeroCompte}
          onChange={(e) => setNumeroCompte(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="number"
          placeholder="Solde initial"
          value={solde}
          onChange={(e) => setSolde(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="number"
          placeholder="ID Utilisateur"
          value={ownerId}
          onChange={(e) => setOwnerId(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Créer
        </button>
      </form>
    </div>
  );
}

export default CreateAccount;
