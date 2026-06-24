import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/home/Home.jsx';
import Navbar from './components/navbar/Navbar';

import AuthProvider from './contexts/AuthContext.jsx';
import { Login } from './pages/login/Login.jsx';
import {Dashboard} from "./pages/dashboard/Dashboard.jsx";

// Culturas
import Culturas from './pages/culturas/Culturas.jsx';
import CadastrarCultura from './pages/culturas/CadastrarCultura.jsx';
import EditarCultura from './pages/culturas/EditarCultura.jsx';

// Pragas
import Pragas from './pages/pragas/Pragas.jsx';
import CadastrarPraga from './pages/pragas/CadastrarPraga.jsx';
import EditarPraga from './pages/pragas/EditarPraga.jsx';

// Bioinsumos
import Bioinsumos from './pages/bioinsumos/Bioinsumos.jsx';
import CadastrarBioinsumo from './pages/bioinsumos/CadastrarBioinsumo.jsx';
import EditarBioinsumo from './pages/bioinsumos/EditarBioinsumo.jsx';

// Doenças
import Doencas from './pages/doencas/Doencas.jsx';
import CadastrarDoenca from './pages/doencas/CadastrarDoenca.jsx';
import EditarDoenca from './pages/doencas/EditarDoenca.jsx';

// Receitas
import Receitas from './pages/receitas/Receitas.jsx';
import CadastrarReceita from './pages/receitas/CadastrarReceita.jsx';
import EditarReceita from './pages/receitas/EditarReceita.jsx';
import DetalhesReceita from './pages/receitas/DetalhesReceita.jsx';

import Usuarios from './pages/usuarios/Usuarios.jsx';
import CadastrarUsuario from "./pages/usuarios/CadastrarUsuario.jsx";
import EditarUsuario from "./pages/usuarios/EditarUsuario.jsx";
import MinhaConta from "./pages/usuarios/MinhaConta.jsx";

import './App.css';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Navbar />
                <main style={{ padding: '20px' }}>
                    <Routes>
                        <Route path="/" element={<Home />} />

                        <Route path="/login" element={<Login />} />

                        <Route path="/dashboard" element={<Dashboard />} />

                        {/* Rotas de Culturas */}
                        <Route path="/culturas" element={<Culturas />} />
                        <Route path="/culturas/novo" element={<CadastrarCultura />} />
                        <Route path="/culturas/editar/:id" element={<EditarCultura />} />

                        {/* Rotas de Pragas */}
                        <Route path="/pragas" element={<Pragas />} />
                        <Route path="/pragas/novo" element={<CadastrarPraga />} />
                        <Route path="/pragas/editar/:id" element={<EditarPraga />} />

                        {/* Rotas de Bioinsumos */}
                        <Route path="/bioinsumos" element={<Bioinsumos />} />
                        <Route path="/bioinsumos/novo" element={<CadastrarBioinsumo />} />
                        <Route path="/bioinsumos/editar/:id" element={<EditarBioinsumo />} />

                        {/* Rotas de Doenças */}
                        <Route path="/doencas" element={<Doencas />} />
                        <Route path="/doencas/novo" element={<CadastrarDoenca />} />
                        <Route path="/doencas/editar/:id" element={<EditarDoenca />} />

                        {/* Rotas do Módulo de Receitas */}
                        <Route path="/receitas" element={<Receitas />} />
                        <Route path="/receitas/novo" element={<CadastrarReceita />} />
                        <Route path="/receitas/editar/:id" element={<EditarReceita />} />
                        <Route path="/receitas/detalhes/:id" element={<DetalhesReceita />} />

                        <Route path="/usuarios" element={<Usuarios />} />
                        {<Route path="/usuarios/novo" element={<CadastrarUsuario />} />}
                        {<Route path="/usuarios/editar/:id" element={<EditarUsuario />} />}
                        <Route path="/minha-conta" element={<MinhaConta />} />

                    </Routes>
                </main>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;