const express = require("express");
const router = express.Router();
const Character = require("../models/Character");

// Obtener todos los personajes
router.get("/", async (req, res) => {
    try {
        const characters = await Character.find();
        res.json(characters);
    } catch (error) {
        res.status(500).json({ error: "Error obteniendo personajes" });
    }
});

// Crear personaje
router.post("/", async (req, res) => {
  try {
    const newCharacter = new Character(req.body);
    await newCharacter.save();
    res.status(201).json(newCharacter);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;