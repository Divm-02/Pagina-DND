import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-screen bg-[#1b1410] text-yellow-200 flex items-center justify-center">
      <div className="flex flex-col items-center space-y-8">

        <h1 className="text-5xl font-bold tracking-widest text-amber-400">
          StuffleSentting's
        </h1>

        <button
          onClick={() => navigate("/personajes")}
          className="w-80 h-16 bg-[#5a1f1f] hover:bg-[#7a2c2c]
                     border-2 border-amber-600
                     shadow-lg shadow-black/60
                     rounded-md text-xl font-bold transition duration-300"
        >
          Personajes
        </button>

      </div>
    </div>
  );
}

export default Home;