export default function CharacterRow({ character }) {
    return (
        <div className="grid grid-cols-3 border-b border-amber-800 py-3 hover:bg-[#3c281a] transition">
            <div>{character.name}</div>
            <div>{character.class}</div>
            <div>{character.mission}</div>
        </div>
    );
}