//Afficher le repertoire courant et le nom du fichier exercuté
const path = require('path');
console.log('Repertoire courant :', __dirname);
console.log('Nom du fichier executé :', path.basename(__filename));

//Affiche les informations du systeme 
// importer le module fs et os
const fs = require('fs');
const os = require('os');

// préparer le résumé des informations système
const resume = `
=== Rapport Système ===
Nom de l'OS : ${os.type()}
Architecture : ${os.arch()}
Mémoire totale : ${(os.totalmem() / (1024 * 1024)).toFixed(2)} MB
Mémoire libre : ${(os.freemem() / (1024 * 1024)).toFixed(2)} MB
`;

// écrire ce résumé dans rapport.txt
fs.writeFile('rapport.txt', resume, (err) => {
    if (err) {
        console.error(' Erreur lors de l\'écriture :', err);
        return;
    }

    console.log('✅ Fichier rapport.txt créé avec succès.');

    // lire le contenu du fichier rapport.txt
    fs.readFile('rapport.txt', 'utf8', (err, data) => {
        if (err) {
            console.error('Erreur lors de la lecture :', err);
            return;
        }

        // afficher son contenu
        console.log(' Contenu de rapport.txt :\n' + data);
    });
});
