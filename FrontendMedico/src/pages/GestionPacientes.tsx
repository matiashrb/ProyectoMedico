import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

    interface Medico {
        id:number;
        nombre:string;
    }

    interface Paciente {
        id:number;
        nombre:string;
        obraSocial:string;
    }


    export default function GestionPacientes() {
        //javascript
        const [medicos, setMedicos] = useState<Medico[]>([]);
        const [pacientes, setPacientes] = useState<Paciente[]>([]);
        const [medicoSeleccionado, setMedicoSeleccionado] = useState<number>(0);
        const [nuevoNombre, setNuevoNombre] = useState<string>('');
        const [nuevaObra, setNuevaObra] = useState<string>('');


        useEffect(() => {
            fetch('https://localhost:7060/api/Medico') //CAMBIAR
            .then(response => response.json())
            .then(data => setMedicos(data))
        }, []);

        useEffect(() => {
            const fetchPacientes = async () => {
                if (medicoSeleccionado > 0) {
                    try {
                        const response = await fetch(`https://localhost:7060/api/Paciente/por-medico/${medicoSeleccionado}`);
                        if (response.ok) {
                            const data = await response.json();
                            setPacientes(data);
                        } else {
                            console.error('Error al obtener los pacientes');
                        }
                    } catch (error) {
                        console.error('Error de red:', error);
                    }
                } else {
                    setPacientes([]);
                }
            }
            fetchPacientes();
        }, [medicoSeleccionado]);


    const guardarPaciente = async (e:React.FormEvent) => {

        e.preventDefault();
        // Logica para guardar el paciente
        const nuevoPaciente = {
            nombre: nuevoNombre,
            obraSocial: nuevaObra,
            medicoId: medicoSeleccionado
        };

        fetch('https://localhost:7060/api/Paciente', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(nuevoPaciente)
        })
        .then(response => {
            if (response.ok) {
                // Refrescar la lista de pacientes
                alert ('Paciente guardado con exito');
                setNuevoNombre('');
                setNuevaObra('');
                

                    
            } else {
                throw new Error('Error al guardar el paciente');
            }
        })
        .catch(error => console.error('Error:', error));
    }
    return (
        <div className='p-10 min-h-screen bg-gray-100'>
            <Link to="/" className='text-blue-600 hover:underline mb-4 inline-block'>&larr; Volver al Inicio</Link> 
            <h1 className='text-3xl font-bold mb-6 text-blue-700 '>Gestion de Pacientes</h1>

            <div className='bg-white p-6 rounded shadow mb-8'>
                <label className='block font-bold mb-2'>Seleccionar Medico:</label>
                <select className='w-full p-2 border rounded'
                onChange={(e) => setMedicoSeleccionado(Number(e.target.value))}>
                
                <option value=''>-- Seleccione un Medico --</option>
                {medicos.map((medico) => (
                    <option key={medico.id} value={medico.id}>
                        {medico.nombre}
                    </option>
                ))}
                </select>
            </div>

            {medicoSeleccionado > 0 && (
                <div className='bg-white p-6 rounded shadow'>
                    <h2 className='text-xl font-bold mb-4'>Pacientes del Doctor</h2>
                    
                    {pacientes.length === 0 ? (
                        <p className="text-gray-500 italic">No hay pacientes registrados</p>
                    ) : (
                        <ul className='space-y-2'>
                        {pacientes.map((paciente) => (
                            <li key={paciente.id} className='border-b pb-2 hover:bg-gray-50'>
                                <span className='font-semibold text-blue-900'>{paciente.nombre}</span> 
                                <span className='text-gray-500'> - {paciente.obraSocial}</span>
                            </li>
                        ))}
                        </ul>
                    )}

                </div>
            )}

            <div className='p-6 '>
                <h1 className='text-3xl font-bold mb-6 text-blue-700 '>Cargar Pacientes</h1>
                <form className='bg-white p-6 rounded shadow space-y-4' onSubmit={guardarPaciente}>
                    <div>
                        <label className='block font-bold mb-2'>Nombre del Paciente:</label>
                        <input type="text" value={nuevoNombre} onChange={(e) => setNuevoNombre(e.target.value)} className='w-full p-2 border rounded' />
                    </div>
                    <div>
                        <label className='block font-bold mb-2'>Obra Social:</label>
                        <input type="text" value={nuevaObra} onChange={(e) => setNuevaObra(e.target.value)} className='w-full p-2 border rounded' />
                    </div>
                    <div>
                        <label className='block font-bold mb-2'>Medico Asignado:</label>
                        <select className='w-full p-2 border rounded'>
                            <option value=''>-- Seleccione un Medico --</option>
                            {medicos.map((medico) => (
                                <option key={medico.id} value={medico.id}>
                                    {medico.nombre}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button type="submit" className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition'>
                        Agregar Paciente
                    </button>
                </form>
            </div>
        </div>

        

    )
    
}