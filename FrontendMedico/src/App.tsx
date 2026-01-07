import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import GestionMedicos from './pages/GestionMedicos'
import StrangerWiki from './pages/StrangerWiki'
import GestionPacientes from './pages/GestionPacientes'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/medicos' element={<GestionMedicos />} />
        <Route path='/stranger' element={<StrangerWiki />} />
        <Route path='/pacientes' element={<GestionPacientes />} />
        <Route path="*" element={<h1>404 - Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App