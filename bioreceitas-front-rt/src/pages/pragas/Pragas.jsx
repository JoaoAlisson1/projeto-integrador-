import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Pragas.module.css';

import Swal from 'sweetalert2';
import { FaEdit, FaTrashAlt, FaPlus } from 'react-icons/fa';
import { HiSearch } from 'react-icons/hi';

import { useAuth } from '../../contexts/AuthContext';

function Pragas() {
    const [pragas, setPragas] = useState([]);
    const [busca, setBusca] = useState('');
    const navigate = useNavigate();

    const { signed } = useAuth();

    const carregarPragas = async () => {
        try {
            const response = await api.get('/pragas');
            setPragas(response.data);
        } catch (error) {
            console.error("Erro ao buscar pragas:", error);
            await Swal.fire({
                icon: 'error',
                title: 'Erro de Conexão',
                text: 'Não foi possível carregar a lista de pragas.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    useEffect(() => {
        carregarPragas();
    }, []);

    const handleExcluirPraga = async (id, nome) => {
        const resultado = await Swal.fire({
            title: 'Tem certeza?',
            text: `A praga "${nome}" será removida permanentemente do sistema.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#2e7d32',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sim, excluir!',
            cancelButtonText: 'Cancelar',
            reverseButtons: true
        });

        if (resultado.isConfirmed) {
            try {
                await api.delete(`/pragas/${id}`);

                await Swal.fire({
                    title: 'Excluído!',
                    text: 'A praga foi removida com sucesso.',
                    icon: 'success',
                    confirmButtonColor: '#2e7d32',
                    timer: 2000,
                    showConfirmButton: false
                });

                await carregarPragas();
            } catch (error) {
                console.error("Erro ao excluir praga:", error);
                await Swal.fire({
                    title: 'Não foi possível excluir',
                    text: 'Esta praga pode estar vinculada a uma receita existente.',
                    icon: 'error',
                    confirmButtonColor: '#2e7d32'
                });
            }
        }
    };

    const pragasFiltradas = pragas.filter((praga) =>
        praga.nome.toLowerCase().includes(busca.toLowerCase())
    )
        .sort((a, b) => a.nome.localeCompare(b.nome));

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Pragas Cadastradas</h2>
                {signed && (
                    <button
                        onClick={() => navigate('/pragas/novo')}
                        className={styles.btnNovo}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
                        <FaPlus /> Nova Praga
                    </button>
                )}
            </div>

            <hr className={styles.divider} />

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <HiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Pesquisar praga por nome..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <section>
                {pragasFiltradas.length === 0 ? (
                    <p className={styles.noData}>
                        {pragas.length === 0
                            ? "Nenhuma praga cadastrada até o momento."
                            : "Nenhuma praga encontrada para esta pesquisa."}
                    </p>
                ) : (
                    <table className={styles.table}>
                        <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Nome Científico</th>
                            <th>Tipo</th>
                            {signed && <th className={styles.acoesCell}>Ações</th>}
                        </tr>
                        </thead>
                        <tbody>
                        {pragasFiltradas.map((praga) => (
                            <tr key={praga.id}>
                                <td className={styles.nomePraga}>{praga.nome}</td>
                                <td className={styles.nomeCientifico}>
                                    {praga.nomeCientifico || 'Não informado'}
                                </td>
                                <td>
                                    <span className={styles.badgeTipo}>
                                        {praga.tipo}
                                    </span>
                                </td>
                                {signed && (
                                    <td className={styles.acoesCell}>
                                        <div className={styles.acoesContainer}>
                                            <button
                                                onClick={() => navigate(`/pragas/editar/${praga.id}`)}
                                                className={styles.btnEditar}
                                                title="Editar"
                                            >
                                                <FaEdit /> Editar
                                            </button>
                                            <button
                                                onClick={() => handleExcluirPraga(praga.id, praga.nome)}
                                                className={styles.btnExcluir}
                                                title="Excluir"
                                            >
                                                <FaTrashAlt /> Excluir
                                            </button>
                                        </div>
                                    </td>
                                )}
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </section>
        </div>
    );
}

export default Pragas;