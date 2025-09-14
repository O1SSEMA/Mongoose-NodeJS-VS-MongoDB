const express = require('express');
const router = express.Router();
const personController = require('../controllers/personController');

// Créer une personne
router.post('/', (req, res) => {
  personController.createPerson(req.body, (err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
});

// Créer plusieurs personnes
router.post('/many', (req, res) => {
  personController.createManyPeople(req.body, (err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
});

// Trouver par nom
router.get('/name/:name', (req, res) => {
  personController.findByName(req.params.name, (err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
});

// Trouver par aliment
router.get('/food/:food', (req, res) => {
  personController.findOneByFood(req.params.food, (err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
});

// Mise à jour âge par nom
router.put('/update/:name', (req, res) => {
  const age = req.body.age;
  personController.updateAgeByName(req.params.name, age, (err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
});

// Ajouter un aliment par ID
router.put('/addfood/:id', (req, res) => {
  const food = req.body.food;
  personController.addFoodById(req.params.id, food, (err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
});

// Supprimer par ID
router.delete('/:id', (req, res) => {
  personController.removeById(req.params.id, (err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
});

// Supprimer plusieurs personnes
router.delete('/remove/:name', (req, res) => {
  personController.removeManyByName(req.params.name, (err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
});

// Chaîner les requêtes
router.get('/chain', (req, res) => {
  personController.queryChain((err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
});

module.exports = router;
