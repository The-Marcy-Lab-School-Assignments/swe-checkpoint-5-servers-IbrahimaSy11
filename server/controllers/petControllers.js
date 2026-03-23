// TODO: Import the Pet model
const petModel = require('../models/petModel');

// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data from req.params or req.body
//   - Call the appropriate Pet model method
//   - Send the appropriate response with the correct status code

module.exports.createPet = (req, res) => {
  // Parse the name from req.body
  const { name } = req.body;
  // If name is missing, send a 400 response with an error message
  if (!name) return res.status(400).json({ message: 'Name is required' });
  // Otherwise, create the pet and send a 201 response
  const newPet = petModel.create(name);
  res.status(201).json(newPet);
};

module.exports.listPets = (req, res) => {
  // Get all pets and send them
  const pets = petModel.list();
  res.status(200).json(pets);
};

module.exports.getPet = (req, res) => {
  // Parse the id from req.params (remember to convert to a Number!)
  const id = Number(req.params.id);
  // If the pet is not found, send a 404 response with an error message
  const pet = petModel.find(id);
  if (!pet) return res.status(404).json({ message: `Pet with id ${id} not found` });
  // Otherwise, send the pet
  res.status(200).json(pet);
};

module.exports.updatePet = (req, res) => {
  // Parse the id from req.params and the name from req.body
  const id = Number(req.params.id);
  const { name } = req.body;
  // If name is missing, send a 400 response
  if (!name) return res.status(400).json({ message: 'Name is required' });
  // If the pet is not found, send a 404 response
  const updated = petModel.update(id, name);
  if (!updated) return res.status(404).json({ message: `Pet with id ${id} not found` });
  // Otherwise, send the updated pet
  res.status(200).json(updated);
};

module.exports.deletePet = (req, res) => {
  // Parse the id from req.params
  const id = Number(req.params.id);
  // If the pet is not found, send a 404 response
  const deleted = petModel.destroy(id);
  if (!deleted) return res.status(404).json({ message: `Pet with id ${id} not found` });
  // Otherwise, send the deleted pet
  res.status(200).json(deleted);
};