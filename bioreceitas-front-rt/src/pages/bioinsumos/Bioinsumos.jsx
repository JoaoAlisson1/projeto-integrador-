import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Bioinsumos.module.css';

import Swal from 'sweetalert2';
import { FaEdit, FaTrashAlt, FaPlus } from 'react-icons/fa';
import { HiSearch } from 'react-icons/hi';

// o hook de autenticação
import { useAuth } from '../../contexts/AuthContext';

function Bioinsumos() {
    const [bioinsumos, setBioinsumos] = useState([]);
    const [busca, setBusca] = useState('');
    const navigate = useNavigate();

    //Extraindo a propriedade signed do contexto global
    const { signed } = useAuth();

    const carregarBioinsumos = async () => {
        try {
            const response = await api.get('/bioinsumos');
            setBioinsumos(response.data);
        } catch (error) {
            console.error("Erro ao buscar ingredientes:", error);
            await Swal.fire({
                icon: 'error',
                title: 'Erro!',
                text: 'Não foi possível carregar os ingredientes.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    useEffect(() => {
        carregarBioinsumos();
    }, []);

    const handleExcluirBioinsumo = async (id, nome) => {
        const resultado = await Swal.fire({
            title: 'Tem certeza?',
            text: `O ingrediente "${nome}" será removido permanentemente.`,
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
                await api.delete(`/bioinsumos/${id}`);

                await Swal.fire({
                    title: 'Excluído!',
                    text: 'Ingrediente removido com sucesso.',
                    icon: 'success',
                    confirmButtonColor: '#2e7d32',
                    timer: 2000,
                    showConfirmButton: false
                });

                await carregarBioinsumos();
            } catch (error) {
                console.error("Erro ao excluir ingrediente:", error);
                await Swal.fire({
                    title: 'Erro ao excluir',
                    text: 'Verifique se este ingrediente não está vinculado a uma receita.',
                    icon: 'error',
                    confirmButtonColor: '#2e7d32'
                });
            }
        }
    };

    const bioinsumosFiltrados = bioinsumos.filter((bioinsumo) =>
        bioinsumo.nome.toLowerCase().includes(busca.toLowerCase())
    )
        .sort((a, b) => a.nome.localeCompare(b.nome));

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Ingredientes Cadastrados</h2>

                {/* O botão "Novo Bioinsumo" só renderiza se o usuário estiver logado */}
                {signed && (
                    <button
                        onClick={() => navigate('/bioinsumos/novo')}
                        className={styles.btnNovo}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <FaPlus /> Novo Ingrediente
                    </button>
                )}
            </div>

            <hr className={styles.divider} />

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <HiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Pesquisar ingrediente por nome..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        className={styles.searchInput}/>
                </div>
            </div>

            <section>
                {bioinsumosFiltrados.length === 0 ? (
                    <p className={styles.noData}>
                        {bioinsumos.length === 0
                            ? "Nenhum ingrediente cadastrado até o momento."
                            : "Nenhum ingrediente encontrado para esta pesquisa."}
                    </p>
                ) : (
                    <table className={styles.table}>
                        <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Descrição</th>
                            <th>Tipo</th>
                            {/*  O cabeçalho da coluna de ações só aparece se estiver logado */}
                            {signed && <th className={styles.acoesCell}>Ações</th>}
                        </tr>
                        </thead>
                        <tbody>
                        {bioinsumosFiltrados.map((bioinsumo) => (
                            <tr key={bioinsumo.id}>
                                <td className={styles.nomeBioinsumo}>{bioinsumo.nome}</td>
                                <td className={styles.descricaoBioinsumo}>
                                    {bioinsumo.descricao || 'Sem descrição'}
                                </td>
                                <td>
                                    <span className={styles.badgeTipo}>
                                        {bioinsumo.tipo}
                                    </span>
                                </td>

                                {/*Os botões de Editar e Excluir só aparecem se estiver logado */}
                                {signed && (
                                    <td className={styles.acoesCell}>
                                        <div className={styles.acoesContainer}>
                                            <button
                                                onClick={() => navigate(`/bioinsumos/editar/${bioinsumo.id}`)}
                                                className={styles.btnEditar}
                                                title="Editar">
                                                <FaEdit /> Editar
                                            </button>
                                            <button
                                                onClick={() => handleExcluirBioinsumo(bioinsumo.id, bioinsumo.nome)}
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

export default Bioinsumos;