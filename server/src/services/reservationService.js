// PROVISOIRE : Ismail remplace le contenu de ces fonctions (mêmes noms, mêmes paramètres).
// `conn` est la connexion de la transaction en cours : l'utiliser pour toutes les requêtes,
// sans faire de commit ni de rollback.

// Nombre d'exemplaires mis de côté (statut 'prete') pour d'AUTRES utilisateurs.
export async function countHeldForOthers(conn, bookId, userId) {
  return 0;
}

// L'utilisateur vient d'emprunter : passer sa réservation 'prete' éventuelle à 'honoree'.
export async function markHonored(conn, bookId, userId) {}

// Un exemplaire vient d'être rendu : servir le premier de la file.
export async function onBookReturned(conn, bookId) {}