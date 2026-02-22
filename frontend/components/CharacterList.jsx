import { useEffect, useState } from "react";
import axios from "axios";
import CharacterRow from "./CharacterRow";

export default function CharacterList() {
    const [characters, setCharacters] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:3001/api/characters")
            .then(res => setCharacters(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            {characters.map(char => (
                <CharacterRow key={char._id} character={char} />
            ))}
        </div>
    );
}