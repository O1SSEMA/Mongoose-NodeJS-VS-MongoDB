const Person = require('../models/person');

// Créer une personne
exports.createPerson = (data, callback) => {
  const personne = new Person(data);
  personne.save(callback);
};

// Créer plusieurs personnes
exports.createManyPeople = (arrayOfPeople, callback) => {
  Person.create(arrayOfPeople, callback);
};

// Trouver par nom
exports.findByName = (name, callback) => {
  Person.find({ name }, callback);
};

// Trouver par aliment préféré
exports.findOneByFood = (food, callback) => {
  Person.findOne({ favoriteFoods: food }, callback);
};

// Trouver par ID
exports.findById = (id, callback) => {
  Person.findById(id, callback);
};

// Mise à jour classique : Find → Edit → Save
exports.addFoodById = (id, food, callback) => {
  Person.findById(id, (err, person) => {
    if (err) return callback(err);
    if (!person) return callback(new Error('Person not found'));
    person.favoriteFoods.push(food);
    person.save(callback);
  });
};

// Mise à jour avec findOneAndUpdate
exports.updateAgeByName = (name, age, callback) => {
  Person.findOneAndUpdate({ name }, { age }, { new: true }, callback);
};

// Supprimer par ID
exports.removeById = (id, callback) => {
  Person.findByIdAndRemove(id, callback);
};

// Supprimer plusieurs personnes par nom
exports.removeManyByName = (name, callback) => {
  Person.remove({ name }, callback);
};

// Chaîner les requêtes
exports.queryChain = (callback) => {
  Person.find({ favoriteFoods: 'Burrito' })
    .sort({ name: 1 })
    .limit(2)
    .select('-age')
    .exec(callback);
};
