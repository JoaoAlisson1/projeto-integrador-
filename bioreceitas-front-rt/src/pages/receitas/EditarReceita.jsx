import {useState, useEffect} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import api from '../../services/api.js';
import styles from './EditarReceita.module.css';

import Swal from 'sweetalert2';
import {
    FaArrowLeft, FaSave, FaFlask, FaPlus, FaTrash,
    FaLeaf, FaBug, FaVirus, FaInfoCircle, FaClock, FaSearch
} from 'react-icons/fa';
import {MdOutlineModeEditOutline} from 'react-icons/md';
import { useAuth } from '../../contexts/AuthContext';

function EditarReceita() {
    const {id} = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState('');
    const [modoPreparo, setModoPreparo] = useState('');
    const [modoAplicacao, setModoAplicacao] = useState('');
    const [intervaloAplicacao, setIntervaloAplicacao] = useState('');
    const [observacoes, setObservacoes] = useState('');
    const [statusReceita, setStatusReceita] = useState('PENDENTE');

    const [listaCulturas, setListaCulturas] = useState([]);
    const [listaPragas, setListaPragas] = useState([]);
    const [listaDoencas, setListaDoencas] = useState([]);
    const [listaBioinsumos, setListaBioinsumos] = useState([]);

    const [idsCulturas, setIdsCulturas] = useState([]);
    const [idsPragas, setIdsPragas] = useState([]);
    const [idsDoencas, setIdsDoencas] = useState([]);

    const [buscaCultura, setBuscaCultura] = useState('');
    const [buscaPraga, setBuscaPraga] = useState('');
    const [buscaDoenca, setBuscaDoenca] = useState('');

    const [bioinsumoSelecionado, setBioinsumoSelecionado] = useState('');
    const [quantidade, setQuantidade] = useState('');
    const [unidade, setUnidade] = useState('Litros');
    const [bioinsumosAdicionados, setBioinsumosAdicionados] = useState([]);

    useEffect(() => {
        const carregarTodosOsDados = async () => {
            try {
                const [culturasRes, pragasRes, doencasRes, bioinsumosRes, receitaRes] = await Promise.all([
                    api.get('/culturas'),
                    api.get('/pragas'),
                    api.get('/doencas'),
                    api.get('/bioinsumos'),
                    api.get(`/receitas/${id}`)
                ]);

                setListaCulturas(culturasRes.data);
                setListaPragas(pragasRes.data);
                setListaDoencas(doencasRes.data);
                setListaBioinsumos(bioinsumosRes.data);

                const rec = receitaRes.data;
                setNome(rec.nome || '');
                setDescricao(rec.descricao || '');
                setModoPreparo(rec.modoPreparo || '');
                setModoAplicacao(rec.modoAplicacao || '');
                setIntervaloAplicacao(rec.intervaloAplicacao || '');
                setObservacoes(rec.observacoes || '');
                setStatusReceita(rec.statusReceita || 'PENDENTE');

                setIdsCulturas(rec.culturas ? rec.culturas.map(c => c.id) : []);
                setIdsPragas(rec.pragas ? rec.pragas.map(p => p.id) : []);
                setIdsDoencas(rec.doencas ? rec.doencas.map(d => d.id) : []);

                if (rec.bioinsumos) {
                    setBioinsumosAdicionados(rec.bioinsumos.map(b => ({
                        idBioinsumo: b.idBioinsumo,
                        nomeBioinsumo: b.nomeBioinsumo,
                        quantidade: b.quantidade,
                        unidade: b.unidade
                    })));
                }

            } catch (error) {
                console.error("Erro ao carregar dados:", error);
                await Swal.fire({
                    icon: 'error',
                    title: 'Erro de Carregamento',
                    text: 'Não foi possível encontrar os dados da receita.',
                    confirmButtonColor: '#2e7d32'
                });
                navigate('/receitas');
            }
        };
        carregarTodosOsDados();
    }, [id, navigate]);

    const filtrarItens = (lista, termo) => {
        return lista.filter(item =>
            item.nome.toLowerCase().includes(termo.toLowerCase())
        );
    };

    const handleAdicionarIngrediente = async (e) => {
        e.preventDefault();
        if (!bioinsumoSelecionado || !quantidade || Number(quantidade) <= 0) {
            await Swal.fire({
                icon: 'warning',
                title: 'Atenção',
                text: 'Selecione um bioinsumo e informe uma quantidade válida!',
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        const bioinsumoInfo = listaBioinsumos.find(b => String(b.id) === String(bioinsumoSelecionado));

        setBioinsumosAdicionados([...bioinsumosAdicionados, {
            idBioinsumo: bioinsumoInfo.id,
            nomeBioinsumo: bioinsumoInfo?.nome || '',
            quantidade: Number(quantidade),
            unidade
        }]);
        setBioinsumoSelecionado('');
        setQuantidade('');
    };

    const handleCheckboxChange = (id, estado, setEstado) => {
        estado.includes(id)
            ? setEstado(estado.filter(item => item !== id))
            : setEstado([...estado, id]);
    };

    const handleAtualizarReceita = async (event) => {
        event.preventDefault();

        if (!nome.trim()) {
            return Swal.fire({
                icon: 'error',
                title: 'Campo Obrigatório',
                text: 'O nome da receita é obrigatório.',
                confirmButtonColor: '#2e7d32'
            });
        }
        if (!descricao.trim()) {
            return Swal.fire({
                icon: 'warning',
                title: 'Campo Obrigatório',
                text: 'Por favor, insira uma descrição.',
                confirmButtonColor: '#2e7d32'
            });
        }
        if (!modoPreparo.trim()) {
            return Swal.fire({
                icon: 'warning',
                title: 'Campo Obrigatório',
                text: 'Informe o modo de preparo da receita.',
                confirmButtonColor: '#2e7d32'
            });
        }
        if (idsCulturas.length === 0) {
            return Swal.fire({
                icon: 'error',
                title: 'Cultura Obrigatória',
                text: 'Selecione pelo menos uma cultura.',
                confirmButtonColor: '#2e7d32'
            });
        }
        if (bioinsumosAdicionados.length === 0) {
            return Swal.fire({
                icon: 'error',
                title: 'Faltam Ingredientes',
                text: 'Adicione pelo menos um ingrediente.',
                confirmButtonColor: '#2e7d32'
            });
        }
        if (!modoAplicacao.trim()) {
            return Swal.fire({
                icon: 'warning',
                title: 'Campo Obrigatório',
                text: 'Informe o modo de aplicação.',
                confirmButtonColor: '#2e7d32'
            });
        }
        if (!intervaloAplicacao.trim()) {
            return Swal.fire({
                icon: 'error',
                title: 'Intervalo Obrigatório',
                text: 'Informe o intervalo entre as aplicações.',
                confirmButtonColor: '#2e7d32'
            });
        }

        const DTO = {
            nome, descricao, modoPreparo, modoAplicacao, intervaloAplicacao, observacoes, statusReceita, usuarioId: user?.id,
            idsCulturas, idsPragas, idsDoencas,
            bioinsumos: bioinsumosAdicionados.map(b => ({
                idBioinsumo: b.idBioinsumo, quantidade: b.quantidade, unidade: b.unidade
            }))
        };

        try {
            await api.put(`/receitas/${id}`, DTO);
            await Swal.fire({
                icon: 'success',
                title: 'Atualizado!',
                text: 'As alterações foram salvas com sucesso.',
                timer: 2000,
                showConfirmButton: false
            });
            navigate(`/receitas/detalhes/${id}`);
        } catch (error) {
            console.error("Erro ao salvar:", error);
            await Swal.fire({
                icon: 'error',
                title: 'Erro ao Salvar',
                text: 'Não foi possível atualizar a receita.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.topBar}>
                <button onClick={() => navigate(-1)} className={styles.btnBack}>
                    <FaArrowLeft/> Voltar
                </button>
                <div className={styles.pageTitle}>
                    <MdOutlineModeEditOutline className={styles.titleIcon}/>
                    <h1>Editar Receita</h1>
                </div>
            </div>

            <form onSubmit={handleAtualizarReceita} className={styles.mainForm}>
                <section className={styles.card}>
                    <div className={styles.cardHeader}><FaInfoCircle/> <h3>Informações Gerais</h3></div>
                    <div className={styles.cardBody}>
                        <div className={styles.formGroup}>
                            <label>Nome da Receita <span className={styles.required}>*</span></label>
                            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)}/>
                        </div>
                        <div className={styles.formGroup}>
                            <label>Descrição e Finalidade <span className={styles.required}>*</span></label>
                            <textarea
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                                placeholder="Descrição detalhada..."
                                style={{height: '80px'}}
                            />
                        </div>
                    </div>
                </section>

                <section className={styles.card}>
                    <div className={styles.cardHeader}><FaLeaf/> <h3>Alvos e Indicações</h3></div>
                    <div className={styles.cardBody}>
                        <div className={styles.selectionSection}>
                            <div className={styles.selectionHeader}>
                                <label>Culturas Indicadas <span
                                    className={styles.required}>*</span> ({idsCulturas.length})</label>
                                <div className={styles.searchBox}>
                                    <FaSearch/>
                                    <input type="text" placeholder="Buscar cultura..." value={buscaCultura}
                                           onChange={(e) => setBuscaCultura(e.target.value)}/>
                                </div>
                            </div>
                            <div className={styles.scrollContainer}>
                                <div className={styles.chipGrid}>
                                    {filtrarItens(listaCulturas, buscaCultura).map(c => (
                                        <button key={c.id} type="button"
                                                className={idsCulturas.includes(c.id) ? styles.chipActive : styles.chip}
                                                onClick={() => handleCheckboxChange(c.id, idsCulturas, setIdsCulturas)}>
                                            {c.nome}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className={styles.grid2Col}>
                            <div className={styles.selectionSection}>
                                <div className={styles.selectionHeader}>
                                    <label><FaBug/> Pragas Alvo</label>
                                    <div className={styles.searchBox}><FaSearch/><input type="text"
                                                                                        placeholder="Filtrar..."
                                                                                        value={buscaPraga}
                                                                                        onChange={(e) => setBuscaPraga(e.target.value)}/>
                                    </div>
                                </div>
                                <div className={styles.scrollContainerSmall}>
                                    <div className={styles.chipGrid}>
                                        {filtrarItens(listaPragas, buscaPraga).map(p => (
                                            <button key={p.id} type="button"
                                                    className={idsPragas.includes(p.id) ? styles.chipActive : styles.chip}
                                                    onClick={() => handleCheckboxChange(p.id, idsPragas, setIdsPragas)}>
                                                {p.nome}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className={styles.selectionSection}>
                                <div className={styles.selectionHeader}>
                                    <label><FaVirus/> Doenças Alvo</label>
                                    <div className={styles.searchBox}><FaSearch/><input type="text"
                                                                                        placeholder="Filtrar..."
                                                                                        value={buscaDoenca}
                                                                                        onChange={(e) => setBuscaDoenca(e.target.value)}/>
                                    </div>
                                </div>
                                <div className={styles.scrollContainerSmall}>
                                    <div className={styles.chipGrid}>
                                        {filtrarItens(listaDoencas, buscaDoenca).map(d => (
                                            <button key={d.id} type="button"
                                                    className={idsDoencas.includes(d.id) ? styles.chipActive : styles.chip}
                                                    onClick={() => handleCheckboxChange(d.id, idsDoencas, setIdsDoencas)}>
                                                {d.nome}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.card}>
                    <div className={styles.cardHeader}><FaFlask/> <h3>Composição</h3></div>
                    <div className={styles.cardBody}>
                        <div className={styles.ingredientEntry}>
                            <div className={styles.entryRow}>
                                <div className={styles.entryField} style={{flex: 3}}>
                                    <label>Ingrediente</label>
                                    <select value={bioinsumoSelecionado}
                                            onChange={(e) => setBioinsumoSelecionado(e.target.value)}>
                                        <option value="">Selecionar...</option>
                                        {listaBioinsumos.map(b => <option key={b.id} value={b.id}>{b.nome}</option>)}
                                    </select>
                                </div>
                                <div className={styles.entryField} style={{flex: 1}}>
                                    <label>Qtd.</label>
                                    <input type="number" step="0.01" min="0.01" value={quantidade}
                                           onChange={(e) => setQuantidade(e.target.value)} placeholder="0.00"/>
                                </div>
                                <div className={styles.entryField} style={{flex: 1.5}}>
                                    <label>Unidade</label>
                                    <select value={unidade} onChange={(e) => setUnidade(e.target.value)}>
                                        <option value="Litros">Litros</option>
                                        <option value="Gramas">Gramas</option>
                                        <option value="Quilos">Quilos</option>
                                        <option value="Colher de Sopa">Colher de Sopa</option>
                                    </select>
                                </div>
                                <button type="button" onClick={handleAdicionarIngrediente} className={styles.btnAdd}>
                                    <FaPlus/> Inserir
                                </button>
                            </div>
                        </div>
                        <div className={styles.ingredientsList}>
                            {bioinsumosAdicionados.length > 0 ? (
                                <table className={styles.table}>
                                    <thead>
                                    <tr>
                                        <th>Ingrediente</th>
                                        <th>Quantidade</th>
                                        <th style={{textAlign: 'center'}}>Ação</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {bioinsumosAdicionados.map((item, index) => (
                                        <tr key={index}>
                                            <td className={styles.ingName}>{item.nomeBioinsumo}</td>
                                            <td>{item.quantidade} {item.unidade}</td>
                                            <td style={{textAlign: 'center'}}>
                                                <button type="button"
                                                        onClick={() => setBioinsumosAdicionados(bioinsumosAdicionados.filter((_, i) => i !== index))}
                                                        className={styles.btnDelete}><FaTrash/></button>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            ) : <div className={styles.emptyState}>Nenhum ingrediente adicionado.</div>}
                        </div>
                    </div>
                </section>

                <section className={styles.card}>
                    <div className={styles.cardHeader}><FaClock/> <h3>Aplicação e Detalhes</h3></div>
                    <div className={styles.cardBody}>

                        <div className={styles.formGroup}>
                            <label>Modo de Preparo <span className={styles.required}>*</span></label>
                            <textarea
                                value={modoPreparo}
                                onChange={(e) => setModoPreparo(e.target.value)}
                                placeholder="Descreva o passo a passo para misturar, diluir ou fermentar os bioinsumos..."
                                style={{height: '80px'}}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Modo de Aplicação <span className={styles.required}>*</span></label>
                            <textarea
                                value={modoAplicacao}
                                onChange={(e) => setModoAplicacao(e.target.value)}
                                placeholder="Descreva o modo de aplicação..."
                                style={{height: '80px'}}
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Intervalo entre Aplicações<span className={styles.required}>*</span></label>
                            <input type="text" value={intervaloAplicacao}
                                   onChange={(e) => setIntervaloAplicacao(e.target.value)}/>
                        </div>
                        <div className={styles.formGroup}>
                            <label>Observações</label>
                            <textarea
                                value={observacoes}
                                onChange={(e) => setObservacoes(e.target.value)}
                                placeholder="Observações adicionais..."
                                style={{height: '80px'}}
                            />
                        </div>
                    </div>
                </section>

                <div className={styles.formActions}>
                    <button type="submit" className={styles.btnSubmit}><FaSave/> Salvar Alterações</button>
                </div>
            </form>
        </div>
    );
}

export default EditarReceita;