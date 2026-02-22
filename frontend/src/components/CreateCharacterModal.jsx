import { useState } from "react";
import axios from "axios";

function CreateCharacterModal({ onClose, onCharacterCreated }) {

  const [formData, setFormData] = useState({
    name: "",
    class: "",
    bodyPoints: 0,
    mindPoints: 0,
    attackDice: 0,
    defenseDice: 0,
    gold: 0,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3001/api/characters",
        {
          ...formData,
          equipment: {},
          inventory: [],
          potions: []
        }
      );

      onCharacterCreated(res.data); // actualizar tabla
      onClose(); // cerrar modal
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

      <div className="bg-[#2b1d14] border-2 border-amber-600
                      rounded-md p-8 w-[600px] shadow-xl">

        <h2 className="text-2xl text-amber-400 mb-6">
          Crear Personaje
        </h2>

        <div className="grid grid-cols-2 gap-4">

          <input name="name" placeholder="Nombre"
            onChange={handleChange}
            className="p-2 bg-[#1b1410] border border-amber-600 rounded" />

          <input name="class" placeholder="Clase"
            onChange={handleChange}
            className="p-2 bg-[#1b1410] border border-amber-600 rounded" />

          <input type="number" name="bodyPoints" placeholder="Body Points"
            onChange={handleChange}
            className="p-2 bg-[#1b1410] border border-amber-600 rounded" />

          <input type="number" name="mindPoints" placeholder="Mind Points"
            onChange={handleChange}
            className="p-2 bg-[#1b1410] border border-amber-600 rounded" />

          <input type="number" name="attackDice" placeholder="Dados Ataque"
            onChange={handleChange}
            className="p-2 bg-[#1b1410] border border-amber-600 rounded" />

          <input type="number" name="defenseDice" placeholder="Dados Defensa"
            onChange={handleChange}
            className="p-2 bg-[#1b1410] border border-amber-600 rounded" />

        </div>

        <div className="flex justify-end space-x-4 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-700 rounded"
          >
            Cancelar
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-[#5a1f1f] border border-amber-600 rounded"
          >
            Guardar
          </button>
        </div>

      </div>
    </div>
  );
}

export default CreateCharacterModal;