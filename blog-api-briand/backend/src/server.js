const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');
const articleRoutes = require('./routes/articleRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Charger la documentation Swagger
const swaggerDocument = YAML.load(path.join(__dirname, '../swagger.yaml'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Les routes de l'API
app.use('/api/articles', articleRoutes);

// Page d'accueil basique
app.get('/', (req, res) => {
  res.send('API Blog de Lékane Kounlag Briand en ligne ! Visitez /api-docs pour Swagger.');
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
  console.log(`📖 Documentation Swagger sur http://localhost:${PORT}/api-docs`);
});
