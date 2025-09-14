// ==============================
// server.js - Point d'entrée
// ==============================

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

// Import des routes
const personRoutes = require('./routes/personRoutes');

const app = express();
app.use(express.json());

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connexion à MongoDB réussie !'))
.catch(err => console.error('Erreur de connexion :', err));

// Utilisation des routes
app.use('/api/persons', personRoutes);

// Lancer le serveur
app.listen(3000, () => console.log('Server running on port 3000'));
