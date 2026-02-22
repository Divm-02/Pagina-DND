import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CharacterRow from "../components/CharacterRow";
import CreateCharacterModal from "../components/CreateCharacterModal";

function Personajes() {
  const [characters, setCharacters] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  // 🔄 Cargar personajes al iniciar
  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/characters");
      setCharacters(res.data);
    } catch (err) {
      console.error("Error al obtener personajes:", err);
    }
  };

  return (
    <div className="bg-[#1b1410] text-yellow-200 min-h-screen p-8">

      {/* 🏰 Barra superior */}
      <div className="flex justify-between items-center mb-10">

        {/* Volver */}
        <button
          onClick={() => navigate("/")}
          className="bg-[#3e2a1c] hover:bg-[#5a3b25]
                     border-2 border-amber-600
                     shadow-lg shadow-black/60
                     rounded-md px-6 py-3
                     text-2xl transition duration-300"
        >
          ←
        </button>

        <h1 className="text-3xl text-amber-400 tracking-widest">
          Personajes
        </h1>

        {/* Crear */}
        <button
          onClick={() => setShowModal(true)}
          className="bg-[#5a1f1f] hover:bg-[#7a2c2c]
                     border-2 border-amber-600
                     shadow-lg shadow-black/60
                     rounded-md px-6 py-3
                     text-lg font-bold transition duration-300"
        >
          Crear Personaje
        </button>
      </div>

      {/* 📜 Contenedor lista */}
      <div className="bg-[#2b1d14] border-2 border-amber-600
                      shadow-xl shadow-black/60
                      rounded-md p-6">

        {/* Encabezado */}
        <div className="grid grid-cols-3 text-amber-400
                        border-b-2 border-amber-600 pb-3 mb-4
                        font-bold text-lg">
          <div>Nombre</div>
          <div>Clase</div>
          <div>Misión</div>
        </div>

        {/* Lista dinámica */}
        {characters.length === 0 ? (
          <div className="py-6 text-center text-amber-300">
            No hay personajes aún.
          </div>
        ) : (
          characters.map((char) => (
            <CharacterRow key={char._id} character={char} />
          ))
        )}

        <div className="h-32"></div>
      </div>

      {/* 🪟 Modal */}
      {showModal && (
        <CreateCharacterModal
          onClose={() => setShowModal(false)}
          onCharacterCreated={(newChar) =>
            setCharacters([...characters, newChar])
          }
        />
      )}
    </div>
  );
}

export default Personajes;