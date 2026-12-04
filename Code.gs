// Reçoit les réponses du formulaire du site et les ajoute dans l'onglet "Réponses".
const COLONNES = ['envoye_le', 'noms', 'telephone', 'presence', 'hebergement', 'navette', 'allergie', 'allergies', 'mot'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // évite que deux réponses simultanées s'écrasent
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('Réponses') || ss.insertSheet('Réponses');
    if (sheet.getLastRow() === 0) sheet.appendRow(COLONNES);
    const p = e.parameter;
    // le préfixe ' garde tout en texte : le 0 des téléphones est conservé et aucune formule n'est exécutée
    sheet.appendRow(COLONNES.map(c => p[c] ? "'" + p[c] : ''));
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
