const Datastore = require('nedb');
const path = require('path');

const db = new Datastore({ 
  filename: path.join(__dirname, '../../data/blog.db'), 
  autoload: true 
});

// Vérifier si la base est vide pour ajouter l'article de Briand par défaut
db.count({}, (err, count) => {
  if (count === 0) {
    db.insert({
      titre: "Mon premier article de L2",
      contenu: "Bienvenue sur mon blog créé pour le TAF de l INF222.",
      auteur: "Lékane Kounlag Briand",
      categorie: "Technologie",
      tags: "dev,node",
      date: "2026-03-23"
    });
    console.log("✅ Article initial de Lékane Kounlag Briand créé !");
  }
});

module.exports = db;
