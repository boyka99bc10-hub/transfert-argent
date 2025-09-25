import axios from "axios";

const API_URL = "http://localhost:8080/api";

// ----- UTILISATEURS -----
export const getUtilisateurs = () => axios.get(`${API_URL}/utilisateurs`);
export const getUtilisateurById = (id) => axios.get(`${API_URL}/utilisateurs/${id}`);
export const createUtilisateur = (user) => axios.post(`${API_URL}/utilisateurs`, user);
export const updateUtilisateur = (id, user) => axios.put(`${API_URL}/utilisateurs/${id}`, user);
export const deleteUtilisateur = (id) => axios.delete(`${API_URL}/utilisateurs/${id}`);

// ----- TRANSACTIONS -----
export const getTransactions = () => axios.get(`${API_URL}/transactions`);
export const getTransactionById = (id) => axios.get(`${API_URL}/transactions/${id}`);
export const createTransaction = (transaction) => axios.post(`${API_URL}/transactions`, transaction);
export const updateTransaction = (id, transaction) => axios.put(`${API_URL}/transactions/${id}`, transaction);
export const deleteTransaction = (id) => axios.delete(`${API_URL}/transactions/${id}`);

// ----- COMPTES -----
export const getComptes = () => axios.get(`${API_URL}/comptes`);
export const getCompteById = (id) => axios.get(`${API_URL}/comptes/${id}`);
export const createCompte = (compte) => axios.post(`${API_URL}/comptes`, compte);
export const updateCompte = (id, compte) => axios.put(`${API_URL}/comptes/${id}`, compte);
export const deleteCompte = (id) => axios.delete(`${API_URL}/comptes/${id}`);

// ----- OPERATIONS SUR COMPTE (dépôt / retrait / transfert) -----

// Dépôt
export const depotCompte = (id, montant) =>
  axios.post(`${API_URL}/comptes/${id}/depot`, { montant });

// Retrait
export const retraitCompte = (id, montant) =>
  axios.post(`${API_URL}/comptes/${id}/retrait`, { montant });

// Transfert d'argent
export const transfert = (sourceId, destId, montant) =>
  axios.post(`${API_URL}/comptes/transfert`, { sourceId, destId, montant });
