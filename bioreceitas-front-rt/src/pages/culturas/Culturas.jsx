import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Culturas.module.css';

import Swal from 'sweetalert2';
import { FaEdit, FaTrashAlt, FaPlus } from 'react-icons/fa';
import { HiSearch } from 'react-icons/hi';

import { useAuth } from '../../contexts/AuthContext';

function Culturas() {
    const [culturas, setCulturas] = useState([]);
    const [busca, setBusca] = useState('');
    const navigate = useNavigate();

    // Extrai a propriedade signed (true se logado, false se deslogado)
    const { signed } = useAuth();

    useEffect(() => {
        const carregarCulturas = async () => {
            try {
                const response = await api.get('/culturas');
                setCulturas(response.data);
            } catch (error) {
                console.error("Erro ao buscar culturas:", error);
                await Swal.fire({
                    icon: 'error',
                    title: 'Erro de conexão',
                    text: 'Não foi possível carregar as culturas cadastradas.',
                    confirmButtonColor: '#2e7d32'
                });
            }
        };

        carregarCulturas();
    }, []);

    const handleExcluirCultura = async (id, nome) => {
        const resultado = await Swal.fire({
            title: 'Tem certeza?',
            text: `A cultura "${nome}" será removida permanentemente.`,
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
                await api.delete(`/culturas/${id}`);

                await Swal.fire({
                    title: 'Excluída!',
                    text: 'Cultura removida com sucesso.',
                    icon: 'success',
                    confirmButtonColor: '#2e7d32',
                    timer: 2000,
                    showConfirmButton: false
                });

                const response = await api.get('/culturas');
                setCulturas(response.data);

            } catch (error) {
                console.error("Erro ao excluir cultura:", error);
                await Swal.fire({
                    title: 'Não foi possível excluir',
                    text: 'Verifique se esta cultura não está vinculada a nenhuma receita ou praga.',
                    icon: 'error',
                    confirmButtonColor: '#2e7d32'
                });
            }
        }
    };

    const culturasFiltradas = culturas.filter((cultura) =>
        cultura.nome.toLowerCase().includes(busca.toLowerCase())
    )
        .sort((a, b) => a.nome.localeCompare(b.nome));

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Culturas Cadastradas</h2>

                {/*O botão "Nova Cultura" só renderiza se o usuário estiver logado */}
                {signed && (
                    <button
                        onClick={() => navigate('/culturas/novo')}
                        className={styles.btnNovo}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
                        <FaPlus /> Nova Cultura
                    </button>
                )}
            </div>

            <hr className={styles.divider} />

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <HiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Pesquisar cultura por nome..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <section>
                {culturasFiltradas.length === 0 ? (
                    <p className={styles.noData}>
                        {culturas.length === 0
                            ? "Nenhuma cultura cadastrada até o momento."
                            : "Nenhuma cultura encontrada para esta pesquisa."}
                    </p>
                ) : (
                    <table className={styles.table}>
                        <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Nome Científico</th>
                            <th>Categoria</th>
                            {/* O cabeçalho da coluna de ações só aparece se estiver logado */}
                            {signed && <th className={styles.acoesCell}>Ações</th>}
                        </tr>
                        </thead>
                        <tbody>
                        {culturasFiltradas.map((cultura) => (
                            <tr key={cultura.id}>
                                <td className={styles.nomeCultura}>{cultura.nome}</td>
                                <td className={styles.nomeCientifico}>
                                    {cultura.nomeCientifico || 'Não informado'}
                                </td>
                                <td>
                                    <span className={styles.badgeCategoria}>{cultura.categoria}</span>
                                </td>

                                {signed && (
                                    <td className={styles.acoesCell}>
                                        <div className={styles.acoesContainer}>
                                            <button
                                                onClick={() => navigate(`/culturas/editar/${cultura.id}`)}
                                                className={styles.btnEditar}
                                                title="Editar">
                                                <FaEdit /> Editar
                                            </button>
                                            <button
                                                onClick={() => handleExcluirCultura(cultura.id, cultura.nome)}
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

export default Culturas;