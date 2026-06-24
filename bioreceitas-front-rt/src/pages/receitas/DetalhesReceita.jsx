import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './DetalhesReceita.module.css';

import { useAuth } from '../../contexts/AuthContext';

import Swal from 'sweetalert2';
import {
    FaEdit, FaTrash, FaArrowLeft, FaFlask,
    FaCalendarAlt, FaInfoCircle, FaPlus, FaSeedling, FaListUl, FaBookOpen
} from 'react-icons/fa';

function DetalhesReceita() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { signed, user } = useAuth();

    const [receita, setReceita] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [mostrarTodosAlvos, setMostrarTodosAlvos] = useState(false);

    useEffect(() => {
        const buscarDetalhes = async () => {
            try {
                const response = await api.get(`/receitas/${id}`);
                setReceita(response.data);
            } catch (error) {
                console.error("Erro ao buscar detalhes da receita:", error);

                await Swal.fire({
                    icon: 'error',
                    title: 'Ops!',
                    text: 'Não conseguimos carregar os detalhes desta receita.',
                    confirmButtonColor: '#10b981'
                });

                navigate('/receitas');
            } finally {
                setCarregando(false);
            }
        };
        buscarDetalhes();
    }, [id, navigate]);

    const handleExcluir = async () => {
        const resultado = await Swal.fire({
            title: 'Tem certeza?',
            text: `A receita "${receita.nome}" será removida permanentemente do sistema.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Sim, excluir!',
            cancelButtonText: 'Cancelar',
            reverseButtons: true
        });

        if (resultado.isConfirmed) {
            try {
                await api.delete(`/receitas/${id}?usuarioId=${user?.id}`);

                await Swal.fire({
                    icon: 'success',
                    title: 'Excluída!',
                    text: 'A receita foi removida com sucesso.',
                    showConfirmButton: false,
                    timer: 1500
                });

                navigate('/receitas');
            } catch (error) {
                console.error("Erro ao excluir receita:", error);

                await Swal.fire({
                    icon: 'error',
                    title: 'Erro!',
                    text: 'Ocorreu um problema técnico ao tentar excluir a receita.',
                    confirmButtonColor: '#10b981'
                });
            }
        }
    };

    if (carregando) return (
        <div className={styles.loadingContainer}>
            <div className={styles.spinner}></div>
            <p>Carregando ficha técnica...</p>
        </div>
    );

    if (!receita) return <div className={styles.error}>Receita não encontrada.</div>;

    const tiposUnicos = receita.bioinsumos
        ? [...new Set(receita.bioinsumos.map(b => b.tipoBioinsumo).filter(Boolean))]
        : [];

    const todosAlvos = [
        ...(receita.pragas?.map(p => p.nome) || []),
        ...(receita.doencas?.map(d => d.nome) || [])
    ];

    const LIMITE_ALVOS = 3;
    const possuiMuitosAlvos = todosAlvos.length > LIMITE_ALVOS;
    const alvosVisiveis = possuiMuitosAlvos ? todosAlvos.slice(0, LIMITE_ALVOS) : todosAlvos;

    return (
        <div className={styles.container}>
            <div className={styles.topActions}>
                <button onClick={() => navigate('/receitas')} className={styles.btnBack}>
                    <FaArrowLeft /> <span>Voltar para Receitas</span>
                </button>

                {signed && (
                    <div className={styles.adminGroup}>
                        <button onClick={() => navigate(`/receitas/editar/${id}`)} className={styles.btnEdit}>
                            <FaEdit /> Editar
                        </button>
                        <button onClick={handleExcluir} className={styles.btnDelete}>
                            <FaTrash /> Excluir
                        </button>
                    </div>
                )}
            </div>

            <header className={styles.mainHeader}>
                <div className={styles.titleWrapper}>
                    <div className={styles.iconCircle}>
                        <FaFlask />
                    </div>
                    <div>
                        <h1 className={styles.title}>{receita.nome}</h1>
                        <p className={styles.subtitle}>Ficha Técnica de Bioinsumo</p>
                    </div>
                </div>
            </header>

            <div className={styles.metadataGrid}>
                <div className={styles.metaCard}>
                    <FaListUl className={styles.metaIcon} />
                    <div className={styles.metaContent}>
                        <label>Tipo de Solução</label>
                        <span>{tiposUnicos.length > 0 ? tiposUnicos.join(', ') : 'Solução Orgânica'}</span>
                    </div>
                </div>

                <div className={styles.metaCard}>
                    <FaSeedling className={styles.metaIcon} />
                    <div className={styles.metaContent}>
                        <label>Culturas Indicadas</label>
                        <span>{receita.culturas?.length > 0 ? receita.culturas.map(c => c.nome).join(', ') : 'Uso Geral'}</span>
                    </div>
                </div>

                <div className={styles.metaCard}>
                    <FaInfoCircle className={styles.metaIcon} />
                    <div className={styles.metaContent}>
                        <label>Alvos Principais</label>
                        <div className={styles.alvoWrapper}>
                            <span>{alvosVisiveis.length > 0 ? alvosVisiveis.join(', ') : 'Geral'}</span>
                            {possuiMuitosAlvos && (
                                <div className={styles.moreAlvos}>
                                    <span
                                        className={styles.badgeMore}
                                        onMouseEnter={() => setMostrarTodosAlvos(true)}
                                        onMouseLeave={() => setMostrarTodosAlvos(false)}
                                    >
                                        <FaPlus size={10} /> {todosAlvos.length - LIMITE_ALVOS}
                                    </span>
                                    {mostrarTodosAlvos && (
                                        <div className={styles.tooltip}>
                                            <ul className={styles.tooltipList}>
                                                {todosAlvos.map((alvo, idx) => <li key={idx}>{alvo}</li>)}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.contentLayout}>
                <section className={styles.cardSection}>
                    <div className={styles.sectionHeader}>
                        <FaFlask /> <h2>Composição e Ingredientes</h2>
                    </div>
                    <div className={styles.cardBody}>
                        <ul className={styles.ingredientList}>
                            {receita.bioinsumos?.map((ing, idx) => (
                                <li key={idx} className={styles.ingredientItem}>
                                    <div className={styles.bullet}></div>
                                    <span className={styles.quantity}>{ing.quantidade} {ing.unidade}</span>
                                    <span className={styles.of}>de</span>
                                    <span className={styles.name}>{ing.nomeBioinsumo}</span>
                                </li>
                            ))}
                        </ul>
                        <div className={styles.intervalBox}>
                            <FaCalendarAlt />
                            <span><strong>Intervalo de Aplicação:</strong> {receita.intervaloAplicacao || 'A definir'}</span>
                        </div>
                    </div>
                </section>

                <section className={styles.cardSection}>
                    <div className={styles.sectionHeader}>
                        <FaBookOpen /> <h2>Modo de Preparo e Uso</h2>
                    </div>
                    <div className={styles.cardBody}>
                        <div className={styles.instructionBlock}>
                            <h3><div className={styles.subBullet}></div> Modo de Preparo</h3>
                            <p>{receita.modoPreparo || 'Nenhuma instrução de preparo cadastrada.'}</p>
                        </div>

                        <div className={styles.instructionBlock}>
                            <h3><div className={styles.subBullet}></div> Modo de Aplicação</h3>
                            <p>{receita.modoAplicacao || 'Nenhuma instrução cadastrada.'}</p>
                        </div>
                        <div className={styles.instructionBlock}>
                            <h3><div className={styles.subBullet}></div> Observações Importantes</h3>
                            <p>{receita.observacoes || 'Sem observações adicionais.'}</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default DetalhesReceita;