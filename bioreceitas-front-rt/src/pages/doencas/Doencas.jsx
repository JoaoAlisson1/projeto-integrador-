import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Doencas.module.css';

import Swal from 'sweetalert2';
import { FaEdit, FaTrashAlt, FaPlus } from 'react-icons/fa';
import { HiSearch } from 'react-icons/hi';

import { useAuth } from '../../contexts/AuthContext';

function Doencas() {
    const [doencas, setDoencas] = useState([]);
    const [busca, setBusca] = useState('');
    const navigate = useNavigate();

    const { signed } = useAuth();

    const carregarDoencas = async () => {
        try {
            const response = await api.get('/doencas');
            setDoencas(response.data);
        } catch (error) {
            console.error("Erro ao buscar doenças:", error);
            await Swal.fire({
                icon: 'error',
                title: 'Erro!',
                text: 'Não foi possível carregar la lista de doenças.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    useEffect(() => {
        carregarDoencas();
    }, []);

    const handleExcluirDoenca = async (id, nome) => {
        const resultado = await Swal.fire({
            title: 'Tem certeza?',
            text: `A doença "${nome}" será removida permanentemente.`,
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
                await api.delete(`/doencas/${id}`);

                await Swal.fire({
                    title: 'Excluída!',
                    text: 'A doença foi removida com sucesso.',
                    icon: 'success',
                    confirmButtonColor: '#2e7d32',
                    timer: 2000,
                    showConfirmButton: false
                });

                await carregarDoencas();
            } catch (error) {
                console.error("Erro ao excluir doença:", error);
                await Swal.fire({
                    title: 'Erro ao excluir',
                    text: 'Não foi possível remover a doença. Verifique se há vínculos ativos.',
                    icon: 'error',
                    confirmButtonColor: '#2e7d32'
                });
            }
        }
    };

    const doencasFiltradas = doencas.filter((doenca) =>
        doenca.nome.toLowerCase().includes(busca.toLowerCase())
    )
        .sort((a, b) => a.nome.localeCompare(b.nome));

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Doenças Cadastradas</h2>
                {signed && (
                    <button
                        onClick={() => navigate('/doencas/novo')}
                        className={styles.btnNovo}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <FaPlus /> Nova Doença
                    </button>
                )}
            </div>

            <hr className={styles.divider} />

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <HiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Pesquisar doença por nome..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        className={styles.searchInput}/>
                </div>
            </div>

            <section>
                {doencasFiltradas.length === 0 ? (
                    <p className={styles.noData}>
                        {doencas.length === 0 ? "Nenhuma doença cadastrada." : "Nenhuma doença encontrada."}
                    </p>
                ) : (
                    <table className={styles.table}>
                        <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Agente Causal</th>
                            <th>Descrição</th>
                            {signed && <th className={styles.acoesCell}>Ações</th>}
                        </tr>
                        </thead>
                        <tbody>
                        {doencasFiltradas.map((doenca) => (
                            <tr key={doenca.id}>
                                <td className={styles.nomeDoenca}>{doenca.nome}</td>
                                <td>
                                    <span className={styles.badgeAgente}>{doenca.agenteCausal}</span>
                                </td>
                                <td className={styles.descricao}>{doenca.descricao || 'Sem descrição'}</td>
                                {signed && (
                                    <td className={styles.acoesCell}>
                                        <div className={styles.acoesContainer}>
                                            <button
                                                onClick={() => navigate(`/doencas/editar/${doenca.id}`)}
                                                className={styles.btnEditar}
                                                title="Editar">
                                                <FaEdit /> Editar
                                            </button>
                                            <button
                                                onClick={() => handleExcluirDoenca(doenca.id, doenca.nome)}
                                                className={styles.btnExcluir}
                                                title="Excluir">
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

export default Doencas;