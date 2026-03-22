const express = require('express');
const router = express.Router();
const UserManager = require('../managers/UserManager');

const userManager = new UserManager();

router.get('/', async (req, res) => {
  try {
    const users = await userManager.getUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener usuarios'
    });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        error: 'Nombre y email son obligatorios'
      });
    }

    const newUser = await userManager.addUser({ name, email });

    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({
      error: 'Error al crear usuario'
    });
  }
});

module.exports = router;