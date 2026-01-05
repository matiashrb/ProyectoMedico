
    import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
    import '../App.css'


    //typescript

    interface Medico {
    id?: number; // El ID es opcional en el formulario
    nombre: string;
    apellido: string;
    especialidad: string;
    email: string;
    }

    // estado inicial del formulario
    const medicoInicial = {
    nombre: "",
    apellido: "",
    especialidad: "",
    email: ""
    }

    function GestionMedicos() {
    // Estado para la lista de médicos
    const [medicos, setMedicos] = useState<Medico[]>([])
    // Ahora el formulario puede tener ID si estamos editando
    const [formulario, setFormulario] = useState<Medico>(medicoInicial)
    
    // Estado extra para saber si estamos en "Modo Edición" (visual)
    const [editando, setEditando] = useState(false)

    useEffect(() => {
        obtenerMedicos()
    }, [])

    const obtenerMedicos = async () => {
        try {
        const response = await fetch('https://localhost:7060/api/Medico')
        if (response.ok) {
            const data = await response.json()
            setMedicos(data)
        }
        } catch (error) {
        console.error("Error:", error)
        }
    }

    const manejarInput = (e: ChangeEvent<HTMLInputElement>) => {
        const variable = e.target.name // Nombre del campo que se está cambiando
        const dato = e.target.value // Valor nuevo del input
        setFormulario({ ...formulario, [variable]: dato }) // Copiamos el formulario y actualizamos el campo cambiado que es [name] o sea formulario.name 
    }

    // --- LÓGICA UNIFICADA: CREAR O EDITAR ---
    const guardarMedico = async (e: FormEvent) => {
        e.preventDefault()

        // SI TIENE ID -> ES UNA EDICIÓN (PUT)
        if (editando && formulario.id) {
        try {
            const response = await fetch(`https://localhost:7060/api/Medico/${formulario.id}`, {
            method: "PUT",
            headers: { "Content-Type": "GestionMedicoslication/json" },
            body: JSON.stringify(formulario)
            })

            if (response.ok) {
            alert("¡Médico actualizado!")
            setFormulario(medicoInicial)
            setEditando(false) // Salimos del modo edición
            obtenerMedicos()
            } else {
            alert("Error al actualizar")
            }
        } catch (error) {
            console.error("Error:", error)
        }
        } 
        // SI NO TIENE ID -> ES UNO NUEVO (POST)
        else {
        try {
            const response = await fetch('https://localhost:7060/api/Medico', {
            method: "POST",
            headers: { "Content-Type": "GestionMedicoslication/json" },
            body: JSON.stringify(formulario)
            })

            if (response.ok) {
            alert("¡Médico creado!")
            setFormulario(medicoInicial)
            obtenerMedicos()
            } else {
            alert("Error al guardar")
            }
        } catch (error) {
            console.error("Error:", error)
        }
        }
    }

    // Función para llenar el formulario con datos existentes
    const cargarParaEditar = (medico: Medico) => {
        setFormulario(medico) // Llenamos los inputs
        setEditando(true)     // Activamos editar
    }

    const cancelarEdicion = () => {
        setFormulario(medicoInicial)
        setEditando(false)
    }

    const eliminarMedico = async (id: number) => {
        if (!window.confirm("¿Seguro?")) return;
        try {
        const response = await fetch(`https://localhost:7060/api/Medico/${id}`, { method: "DELETE" })
        if (response.ok) setMedicos(medicos.filter(m => m.id !== id))
        } catch (error) { console.error(error) }
    }

    return (
        <div className="min-h-screen bg-gray-100 p-10 font-sans">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-blue-600 tracking-tight">Sistema de Salud</h1>
            </div>

            {/* FORMULARIO */}
            <div className={`shadow-md rounded-lg p-6 mb-8 border-l-4 ${editando ? 'bg-yellow-50 border-yellow-400' : 'bg-white border-blue-500'}`}>
            <h2 className="text-xl font-bold text-gray-700 mb-4 border-b pb-2">
                {editando ? "✏️ Editando Médico" : "➕ Nuevo Médico"}
            </h2>
            
            <form onSubmit={guardarMedico} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                <label className="block text-gray-600 text-sm font-bold mb-1">Nombre</label>
                <input type="text" name="nombre" value={formulario.nombre} onChange={manejarInput} className="w-full border border-gray-300 p-2 rounded" required />
                </div>
                <div>
                <label className="block text-gray-600 text-sm font-bold mb-1">Apellido</label>
                <input type="text" name="apellido" value={formulario.apellido} onChange={manejarInput} className="w-full border border-gray-300 p-2 rounded" required />
                </div>
                <div>
                <label className="block text-gray-600 text-sm font-bold mb-1">Especialidad</label>
                <input type="text" name="especialidad" value={formulario.especialidad} onChange={manejarInput} className="w-full border border-gray-300 p-2 rounded" required />
                </div>
                <div>
                <label className="block text-gray-600 text-sm font-bold mb-1">Email</label>
                <input type="email" name="email" value={formulario.email} onChange={manejarInput} className="w-full border border-gray-300 p-2 rounded" required />
                </div>
                
                {/* BOTONES */}
                <div className="md:col-span-2 mt-2 flex gap-2">
                <button 
                    type="submit" 
                    className={`flex-1 font-bold py-2 px-4 rounded text-white transition duration-200 ${editando ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                >
                    {editando ? "Actualizar Datos" : "Guardar Médico"}
                </button>
                
                {/* Botón cancelar solo aparece si estamos editando */}
                {editando && (
                    <button 
                    type="button" 
                    onClick={cancelarEdicion}
                    className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded"
                    >
                    Cancelar
                    </button>
                )}
                </div>
            </form>
            </div>

            {/* TABLA */}
            <div className="bg-white shadow-xl rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
                <thead className="bg-gray-800 text-white">
                <tr>
                    <th className="py-3 px-6">ID</th>
                    <th className="py-3 px-6">Profesional</th>
                    <th className="py-3 px-6">Especialidad</th>
                    <th className="py-3 px-6">Contacto</th>
                    <th className="py-3 px-6 text-center">Acciones</th>
                </tr>
                </thead>
                <tbody className="text-gray-600 text-sm font-light">
                {medicos.map((medico) => (
                    <tr key={medico.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-6 font-bold text-blue-500">{medico.id}</td>
                    <td className="py-3 px-6">{medico.nombre} {medico.apellido}</td>
                    <td className="py-3 px-6">
                        <span className="bg-blue-100 text-blue-600 py-1 px-3 rounded-full text-xs font-semibold">{medico.especialidad}</span>
                    </td>
                    <td className="py-3 px-6">{medico.email}</td>
                    <td className="py-3 px-6 text-center flex justify-center gap-2">
                        {/* BOTÓN EDITAR */}
                        <button 
                        onClick={() => cargarParaEditar(medico)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-1 px-3 rounded text-xs"
                        >
                        Editar
                        </button>
                        {/* BOTÓN ELIMINAR */}
                        <button 
                        onClick={() => eliminarMedico(medico.id!)}
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-xs"
                        >
                        X
                        </button>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        </div>
        </div>
    )
    }

    export default GestionMedicos
