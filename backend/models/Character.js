import mongoose from "mongoose";

const characterSchema = new mongoose.Schema({
  name: { type: String, required: true },
  class: { type: String, required: true },

  bodyPoints: { type: Number, required: true },
  mindPoints: { type: Number, required: true },

  attackDice: { type: Number, required: true },
  defenseDice: { type: Number, required: true },

  gold: { type: Number, default: 0 },

  equipment: {
    head: String,
    rightHand: String,
    leftHand: String,
    back: String,
    arms: String,
    armor: String,
    legs: String
  },

  inventory: [String], // objetos
  potions: [String]    // pociones
});

export default mongoose.model("Character", characterSchema);