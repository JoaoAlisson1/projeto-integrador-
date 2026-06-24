import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import styles from './Dashboard.module.css';

import {
    FaBook,
    FaSeedling,
    FaFlask,
    FaBug,
    FaUsers,
    FaSignOutAlt,
    FaArrowRight,
    FaPlus,
    FaCheckCircle
} from 'react-icons/fa';

export function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [metricas, setMetricas] = useState({
        receitas: 0,
        culturas: 0,
        bioinsumos: 0,
        pragas: 0,
        doencas: 0,
        usuarios: 0
    });

    // Carrega a contagem de registros de cada endpoint da API
    useEffect(() => {
        const carregarMetricas = async () => {
            try {
                const [r, c, b, p, d] = await Promise.all([
                    api.get('/receitas'),
                    api.get('/culturas'),
                    api.get('/bioinsumos'),
                    api.get('/pragas'),
                    api.get('/doencas')
                ]);

                let totalUsuarios = 0;
                if (user?.tipoUsuario === 'ADMIN') {
                    const u = await api.get('/usuarios');
                    totalUsuarios = u.data.length;
                }

                setMetricas({
                    receitas: r.data.length,
                    culturas: c.data.length,
                    bioinsumos: b.data.length,
                    pragas: p.data.length,
                    doencas: d.data.length,
                    usuarios: totalUsuarios
                });
            } catch (err) {
                console.error("Erro ao carregar métricas do painel:", err);
            }
        };

        carregarMetricas();
    }, [user?.tipoUsuario]);

    const handleLogout = () => {
        logout();
        navigate('/'); // Ao sair, manda para a Home pública
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.headerContent}>
                    <h2>Painel de Gerenciamento</h2>
                    <p>
                        Olá, <strong>{user?.nome}</strong>! Você está logado como:{' '}
                        <span className={styles.userType}>{user?.tipoUsuario}</span>
                    </p>
                    <div className={styles.userModeInfo}>
                        <FaCheckCircle />
                        {user?.tipoUsuario === 'ADMIN'
                            ? 'Modo Administrador: Controle total de dados, parâmetros e acessos liberado.'
                            : 'Modo Especialista: Você pode cadastrar e revisar receitas, culturas e insumos.'}
                    </div>
                </div>
                <button className={styles.logoutBtn} onClick={handleLogout}>
                    <FaSignOutAlt /> Sair do Sistema
                </button>
            </div>

            {/* SEÇÃO 1: CARDS DE MÉTRICAS ATIVAS */}
            <div className={styles.metricsGrid}>
                <div className={styles.metricCard}>
                    <div className={styles.metricIcon}>
                        <FaBook />
                    </div>
                    <h4 className={styles.metricTitle}>Receitas</h4>
                    <p className={styles.metricNumber}>{metricas.receitas}</p>
                </div>
                <div className={styles.metricCard}>
                    <div className={styles.metricIcon}>
                        <FaSeedling />
                    </div>
                    <h4 className={styles.metricTitle}>Culturas</h4>
                    <p className={styles.metricNumber}>{metricas.culturas}</p>
                </div>
                <div className={styles.metricCard}>
                    <div className={styles.metricIcon}>
                        <FaFlask />
                    </div>
                    <h4 className={styles.metricTitle}>Ingredientes</h4>
                    <p className={styles.metricNumber}>{metricas.bioinsumos}</p>
                </div>
                <div className={styles.metricCard}>
                    <div className={styles.metricIcon}>
                        <FaBug />
                    </div>
                    <h4 className={styles.metricTitle}>Alvos Cadastrados</h4>
                    <p className={styles.metricNumber}>{metricas.pragas + metricas.doencas}</p>
                </div>
            </div>

            {/* SEÇÃO 2: GRID DOS MÓDULOS DE GERENCIAMENTO */}
            <div className={styles.modulesGrid}>

                {/* Card de Receitas */}
                <div className={styles.card}>
                    <div>
                        <h3 className={styles.cardTitle}>
                            <FaBook className={styles.cardTitleIcon} /> Módulo Receitas
                        </h3>
                        <p className={styles.cardText}>Gerencie, edite e cadastre novas receitas bioativas no banco de dados.</p>
                    </div>
                    <div className={styles.btnGroup}>
                        <Link to="/receitas" className={styles.link}>
                            Ver Lista <FaArrowRight className={styles.linkIcon} />
                        </Link>
                        <Link to="/receitas/novo" className={styles.linkSecondary}>
                            <FaPlus className={styles.linkIcon} /> Criar
                        </Link>
                    </div>
                </div>

                {/* Card de Culturas */}
                <div className={styles.card}>
                    <div>
                        <h3 className={styles.cardTitle}>
                            <FaSeedling className={styles.cardTitleIcon} /> Módulo Culturas
                        </h3>
                        <p className={styles.cardText}>Adicione novas culturas agrícolas ou modifique as existentes.</p>
                    </div>
                    <div className={styles.btnGroup}>
                        <Link to="/culturas" className={styles.link}>
                            Ver Lista <FaArrowRight className={styles.linkIcon} />
                        </Link>
                        <Link to="/culturas/novo" className={styles.linkSecondary}>
                            <FaPlus className={styles.linkIcon} /> Criar
                        </Link>
                    </div>
                </div>

                {/* Card de Bioinsumos */}
                <div className={styles.card}>
                    <div>
                        <h3 className={styles.cardTitle}>
                            <FaFlask className={styles.cardTitleIcon} /> Módulo Ingredientes
                        </h3>
                        <p className={styles.cardText}>Controle o catálogo de ingredientes e suas propriedades.</p>
                    </div>
                    <div className={styles.btnGroup}>
                        <Link to="/bioinsumos" className={styles.link}>
                            Ver Lista <FaArrowRight className={styles.linkIcon} />
                        </Link>
                        <Link to="/bioinsumos/novo" className={styles.linkSecondary}>
                            <FaPlus className={styles.linkIcon} /> Criar
                        </Link>
                    </div>
                </div>

                {/* Card de Pragas e Doenças */}
                <div className={styles.card}>
                    <div>
                        <h3 className={styles.cardTitle}>
                            <FaBug className={styles.cardTitleIcon} /> Pragas e Doenças
                        </h3>
                        <p className={styles.cardText}>Edite e atualize as informações sobre ameaças, patógenos e tratamentos.</p>
                    </div>
                    <div className={styles.btnGroup}>
                        <Link to="/pragas" className={styles.link}>
                            Pragas <FaArrowRight className={styles.linkIcon} />
                        </Link>
                        <Link to="/doencas" className={styles.link}>
                            Doenças <FaArrowRight className={styles.linkIcon} />
                        </Link>
                    </div>
                </div>

                {/* Card de Controle de Usuários - EXCLUSIVO PARA ADMIN */}
                {user?.tipoUsuario === 'ADMIN' && (
                    <div className={`${styles.card} ${styles.cardAdmin}`}>
                        <div>
                            <h3 className={`${styles.cardTitle} ${styles.cardTitleAdmin}`}>
                                <FaUsers className={styles.cardTitleIcon} /> Controle de Usuários
                            </h3>
                            <p className={styles.cardText}>Área restrita para cadastrar novos técnicos, editar permissões ou remover contas.</p>
                        </div>
                        <div className={styles.btnGroup}>
                            <Link to="/usuarios" className={`${styles.link} ${styles.linkAdmin}`}>
                                Gerenciar ({metricas.usuarios}) <FaArrowRight className={styles.linkIcon} />
                            </Link>
                            <Link to="/usuarios/novo" className={`${styles.linkSecondary} ${styles.linkSecondaryAdmin}`}>
                                <FaPlus className={styles.linkIcon} /> Criar
                            </Link>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}