import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


interface Character {
    uuid: string;       // HawAPI usa 'uuid' en vez de '_id'
    first_name: string; // Tienen nombre y apellido separados
    last_name: string;
    nicknames: string;
    thumbnail: string;  // La foto viene en 'thumbnail'
    gender: string;
    birth_date: string;
}

function StrangerWiki() {
    const [personajes, setPersonajes] = useState<Character[]>([]);
    const [cargando, setCargando] = useState<boolean>(true);

    useEffect(() => {
        fetchPersonajes();
    }, []);


const fetchPersonajes = async () => {
    try {
        const response = await fetch("https://hawapi.theproject.id/api/v1/characters")
        if (response.ok) {
            const data = await response.json();
            console.log("Datos API" + data);
            setPersonajes(data);
            setCargando(false);
        }
    } catch (error) {
        console.error("Error fetching characters:", error);
    }   
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white p-10 font-sans">
            
            <Link to="/" className="text-red-500 hover:text-red-400 mb-6 block font-bold">
        &larr; Volver al Home
            </Link>
            
            <h1 className="text-5xl font-extrabold text-red-600 mb-8 text-center" style={{ fontFamily: 'serif' }}>STRANGER THINGS</h1>

            {cargando ? (
                <div className="flex justify-center items-center h-screen">
                    <div className="text-white text-xl">Cargando personajes...</div>
                </div>
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
                {personajes.map((personaje) => (
                    <div key={personaje.uuid} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        {personaje.thumbnail ? (
                            <img src={personaje.thumbnail} alt={personaje.first_name} className="w-full h-64 object-cover" />
                        ) : (
                            <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
                                <span className="text-gray-500">No Image</span>
                            </div>
                        )}
                        <div className="p-4">
                            <h2 className="text-xl font-bold mb-2">{personaje.first_name}</h2>
                            {personaje.gender && (
                                <p className="text-gray-600">Birthday: {personaje.birth_date}</p>
                            )}
                        </div> 
                    </div>
                ))}
                
            </div> )}

        </div>


    )}

    export default StrangerWiki;