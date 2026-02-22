import { useState } from "react";
import axios from "axios";

export default function CreateCharacter({ onCreated }) {
    const [form, setForm] = useState({
        name: "",
        class: "",
        mission: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await axios.post(
            "http://localhost:3001/api/characters",
            form
        );
        onCreated(res.data);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <input
                placeholder="Nombre"
                onChange={e => setForm({ ...form, name: e.target.value })}
            />
            <input
                placeholder="Clase"
                onChange={e => setForm({ ...form, class: e.target.value })}
            />
            <input
                placeholder="Misión"
                onChange={e => setForm({ ...form, mission: e.target.value })}
            />
            <button type="submit">Crear</button>
        </form>
    );
}