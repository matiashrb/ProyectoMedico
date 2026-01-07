import React from 'react'
import { Link } from 'react-router-dom'

    function Home() {
    return (
        <div className='min-h-screen bg-gradient-to-r from-blue-600 to-indigo-600 flex flex-col items-center justify-center text-white font-sans p-6'>
        <h1 className='text-6xl mb-4 font-bold'>Hospital Central</h1>
        <p className='text-xl mb-8'>Sistema de gestion integral</p>
        <div className='flex gap-4'>
            <Link to="/medicos" className='bg-white text-blue-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition shadow-lg'>Gestion de Medicos</Link>
            <Link to="/pacientes" className='bg-white text-blue-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition shadow-lg'>Gestion de Pacientes</Link>

            <Link to="/stranger" className='bg-red-600 text-black px-6 py-3 rounded-full font-bold hover:bg-red-700 transition shadow-lg'>Stranger Wiki</Link>
            
        </div>
        </div>
    )
    }

export default Home