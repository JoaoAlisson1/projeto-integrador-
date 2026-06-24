import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Receitas.module.css';

import {
    FaPlus,
    FaFilter,
    FaSeedling,
    FaBug,
    FaVirus,
    FaTrash,
    FaChevronDown,
    FaChevronUp,
    FaFileAlt,
    FaFlask
} from 'react-icons/fa';
import { HiSearch } from 'react-icons/hi';

import { useAuth } from '../../contexts/AuthContext';

function Receitas() {
    const navigate = useNavigate();
    const { signed } = useAuth();

    const [receitas, setReceitas] = useState([]);
    const [listaCulturas, setListaCulturas] = useState([]);
    const [listaPragas, setListaPragas] = useState([]);
    const [listaDoencas, setListaDoencas] = useState([]);

    const [pesquisa, setPesquisa] = useState('');
    const [culturasSelecionadas, setCulturasSelecionadas] = useState([]);
    const [pragasSelecionadas, setPragasSelecionadas] = useState([]);
    const [doencasSelecionadas, setDoencasSelecionadas] = useState([]);

    const [sanfonaCulturas, setSanfonaCulturas] = useState(true);
    const [sanfonaPragas, setSanfonaPragas] = useState(false);
    const [sanfonaDoencas, setSanfonaDoencas] = useState(false);

    useEffect(() => {
        const carregarDados = async () => {
            try {
                const [r, c, p, d] = await Promise.all([
                    api.get('/receitas'),
                    api.get('/culturas'),
                    api.get('/pragas'),
                    api.get('/doencas')
                ]);
                setReceitas(r.data);
                setListaCulturas(c.data);
                setListaPragas(p.data);
                setListaDoencas(d.data);
            } catch (err) {
                console.error("Erro ao buscar dados do servidor:", err);
            }
        };
        carregarDados();
    }, []);

    const handleFiltro = (id, lista, setLista) => {
        if (lista.includes(id)) {
            setLista(lista.filter(i => i !== id));
        } else {
            setLista([...lista, id]);
        }
    };

    const receitasFiltradas = receitas.filter(r => {
        const texto = r.nome.toLowerCase().includes(pesquisa.toLowerCase());
        const cult = culturasSelecionadas.length === 0 ||
            r.culturas?.some(c => culturasSelecionadas.includes(c.id));
        const prag = pragasSelecionadas.length === 0 ||
            r.pragas?.some(p => pragasSelecionadas.includes(p.id));
        const doen = doencasSelecionadas.length === 0 ||
            r.doencas?.some(d => doencasSelecionadas.includes(d.id));

        return texto && cult && prag && doen;
    });

    return (
        <div className={styles.container}>
            <header className={styles.headerTitle}>
                <h1>Receitas de Bioinsumos</h1>
                <p>Encontre soluções naturais para sua produção agroecológica</p>
            </header>

            <div className={styles.topBar}>
                <div className={styles.searchWrapper}>
                    <HiSearch className={styles.searchIcon}/>
                    <input
                        type="text"
                        placeholder="Buscar por nome da receita..."
                        className={styles.searchInput}
                        value={pesquisa}
                        onChange={(e) => setPesquisa(e.target.value)}
                    />
                </div>

                {/* O botão "Nova Receita" aparece somente se estiver logado */}
                {signed && (
                    <button className={styles.btnNovaReceita} onClick={() => navigate('/receitas/novo')}>
                        <FaPlus/> Nova Receita
                    </button>
                )}
            </div>

            <div className={styles.mainLayout}>
                <aside className={styles.sidebar}>
                    <h3 className={styles.sidebarTitle}><FaFilter/> Filtros</h3>

                    <div className={styles.accordionItem}>
                        <div className={styles.accordionHeader} onClick={() => setSanfonaCulturas(!sanfonaCulturas)}>
                            <h4><FaSeedling/> Culturas</h4>
                            {sanfonaCulturas ? <FaChevronUp/> : <FaChevronDown/>}
                        </div>
                        {sanfonaCulturas && (
                            <div className={styles.accordionContent}>
                                {listaCulturas.map(c => (
                                    <label key={c.id} className={styles.checkboxLabel}>
                                        <input
                                            type="checkbox"
                                            checked={culturasSelecionadas.includes(c.id)}
                                            onChange={() => handleFiltro(c.id, culturasSelecionadas, setCulturasSelecionadas)}
                                        /> {c.nome}
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className={styles.accordionItem}>
                        <div className={styles.accordionHeader} onClick={() => setSanfonaPragas(!sanfonaPragas)}>
                            <h4><FaBug/> Pragas</h4>
                            {sanfonaPragas ? <FaChevronUp/> : <FaChevronDown/>}
                        </div>
                        {sanfonaPragas && (
                            <div className={styles.accordionContent}>
                                {listaPragas.map(p => (
                                    <label key={p.id} className={styles.checkboxLabel}>
                                        <input
                                            type="checkbox"
                                            checked={pragasSelecionadas.includes(p.id)}
                                            onChange={() => handleFiltro(p.id, pragasSelecionadas, setPragasSelecionadas)}
                                        /> {p.nome}
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className={styles.accordionItem}>
                        <div className={styles.accordionHeader} onClick={() => setSanfonaDoencas(!sanfonaDoencas)}>
                            <h4><FaVirus/> Doenças</h4>
                            {sanfonaDoencas ? <FaChevronUp/> : <FaChevronDown/>}
                        </div>
                        {sanfonaDoencas && (
                            <div className={styles.accordionContent}>
                                {listaDoencas.map(d => (
                                    <label key={d.id} className={styles.checkboxLabel}>
                                        <input
                                            type="checkbox"
                                            checked={doencasSelecionadas.includes(d.id)}
                                            onChange={() => handleFiltro(d.id, doencasSelecionadas, setDoencasSelecionadas)}
                                        /> {d.nome}
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>

                    <button className={styles.btnClearFilters} onClick={() => {
                        setCulturasSelecionadas([]);
                        setPragasSelecionadas([]);
                        setDoencasSelecionadas([]);
                        setPesquisa('');
                    }}>
                        <FaTrash/> Limpar Filtros
                    </button>
                </aside>

                <main className={styles.receitasGrid}>
                    {receitasFiltradas.length === 0 ? (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px 40px', color: '#999', fontSize: '15px' }}>
                            Nenhuma receita encontrada.
                        </div>
                    ) : (
                        receitasFiltradas.map(r => (
                            <div key={r.id} className={styles.card}>
                                <h3 className={styles.cardTitle}>
                                    <FaFileAlt/>
                                    <span>{r.nome}</span>
                                </h3>

                                <div className={styles.cardIcon}>
                                    <FaFlask/>
                                </div>

                                <p className={styles.indicacaoTexto}>Indicado para:</p>

                                <div className={styles.badgeList}>
                                    {r.culturas && r.culturas.length > 0 ? (
                                        r.culturas.slice(0, 2).map(c => (
                                            <span key={c.id} className={styles.badge}>{c.nome}</span>
                                        ))
                                    ) : (
                                        <span style={{fontSize: '11px', color: '#999'}}>Geral</span>
                                    )}
                                    {r.culturas?.length > 2 && (
                                        <span className={styles.badge} style={{backgroundColor: 'transparent', border: 'none'}}>
                                            +{r.culturas.length - 2}
                                        </span>
                                    )}
                                </div>

                                <button
                                    className={styles.btnDetalhes}
                                    onClick={() => navigate(`/receitas/detalhes/${r.id}`)}
                                >
                                    Ver detalhes
                                </button>
                            </div>
                        ))
                    )}
                </main>
            </div>
        </div>
    );
}

export default Receitas;