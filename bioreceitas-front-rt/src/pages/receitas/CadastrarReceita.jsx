import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './CadastrarReceita.module.css';
import { useAuth } from '../../contexts/AuthContext';

import Swal from 'sweetalert2';
import {
    FaArrowLeft, FaLeaf, FaPlus, FaFlask, FaTrash,
    FaBug, FaVirus, FaClipboardList, FaInfoCircle, FaSearch, FaSave, FaClock
} from 'react-icons/fa';

function CadastrarReceita() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState('');
    const [modoPreparo, setModoPreparo] = useState('');
    const [modoAplicacao, setModoAplicacao] = useState('');
    const [intervaloAplicacao, setIntervaloAplicacao] = useState('');
    const [observacoes, setObservacoes] = useState('');
    const [statusReceita] = useState('APROVADA');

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
        const carregarDadosDoSistema = async () => {
            try {
                const [culturasRes, pragasRes, doencasRes, bioinsumosRes] = await Promise.all([
                    api.get('/culturas'),
                    api.get('/pragas'),
                    api.get('/doencas'),
                    api.get('/bioinsumos')
                ]);
                setListaCulturas(culturasRes.data);
                setListaPragas(pragasRes.data);
                setListaDoencas(doencasRes.data);
                setListaBioinsumos(bioinsumosRes.data);
            } catch (error) {
                console.error("Erro ao carregar dados auxiliares:", error);
            }
        };
        carregarDadosDoSistema().catch(console.error);
    }, []);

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

        const bioinsumoInfo = listaBioinsumos.find(
            b => String(b.id) === String(bioinsumoSelecionado)
        );

        if (bioinsumoInfo) {
            setBioinsumosAdicionados([...bioinsumosAdicionados, {
                idBioinsumo: bioinsumoInfo.id,
                nomeBioinsumo: bioinsumoInfo.nome,
                quantidade: Number(quantidade),
                unidade
            }]);
            setBioinsumoSelecionado('');
            setQuantidade('');
        }
    };

    const handleCheckboxChange = (id, estado, setEstado) => {
        estado.includes(id)
            ? setEstado(estado.filter(item => item !== id))
            : setEstado([...estado, id]);
    };

    const handleSalvarReceita = async (event) => {
        event.preventDefault();

        if (!nome.trim()) {
            await Swal.fire({ icon: 'error', title: 'Campo Obrigatório', text: 'O nome da receita é obrigatório.', confirmButtonColor: '#2e7d32' });
            return;
        }
        if (!descricao.trim()) {
            await Swal.fire({ icon: 'warning', title: 'Campo Obrigatório', text: 'Por favor, insira uma descrição.', confirmButtonColor: '#2e7d32' });
            return;
        }
        if (idsCulturas.length === 0) {
            await Swal.fire({ icon: 'error', title: 'Cultura Obrigatória', text: 'Selecione pelo menos uma cultura.', confirmButtonColor: '#2e7d32' });
            return;
        }
        /*if (bioinsumosAdicionados.length === 0) {
            await Swal.fire({ icon: 'error', title: 'Faltam Ingredientes', text: 'Adicione pelo menos um ingrediente.', confirmButtonColor: '#2e7d32' });
            return;
        } */
        if (!modoPreparo.trim()) { // ADICIONADO AGORA
            await Swal.fire({ icon: 'warning', title: 'Campo Obrigatório', text: 'Informe o modo de preparo da receita.', confirmButtonColor: '#2e7d32' });
            return;
        }
        if (!modoAplicacao.trim()) {
            await Swal.fire({ icon: 'warning', title: 'Campo Obrigatório', text: 'Informe o modo de aplicação.', confirmButtonColor: '#2e7d32' });
            return;
        }
        if (!intervaloAplicacao.trim()) {
            await Swal.fire({ icon: 'error', title: 'Intervalo Obrigatório', text: 'Informe o intervalo entre as aplicações.', confirmButtonColor: '#2e7d32' });
            return;
        }

        const receitaDTO = {
            nome, descricao, modoPreparo, modoAplicacao, intervaloAplicacao, observacoes, statusReceita,
            usuarioId: user?.id,
            idsCulturas, idsPragas, idsDoencas,
            bioinsumos: bioinsumosAdicionados.map(b => ({
                idBioinsumo: b.idBioinsumo,
                quantidade: b.quantidade,
                unidade: b.unidade
            }))
        };

        try {
            await api.post('/receitas', receitaDTO);
            await Swal.fire({
                icon: 'success',
                title: 'Sucesso!',
                text: 'Sua receita foi salva com sucesso.',
                timer: 2000,
                showConfirmButton: false
            });
            navigate('/receitas');
        } catch (error) {
            console.error("Erro ao salvar receita:", error);
            await Swal.fire({
                icon: 'error',
                title: 'Erro no Servidor',
                text: 'Não foi possível salvar a receita.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.topBar}>
                <button onClick={() => navigate('/receitas')} className={styles.btnBack}>
                    <FaArrowLeft /> Voltar para Receitas
                </button>
                <div className={styles.pageTitle}>
                    <FaClipboardList className={styles.titleIcon} />
                    <h1>Cadastrar Nova Receita</h1>
                </div>
            </div>

            <form onSubmit={handleSalvarReceita} className={styles.mainForm}>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <FaInfoCircle /> <h3>Identificação da Receita</h3>
                    </div>
                    <div className={styles.cardBody}>
                        <div className={styles.formGroup}>
                            <label>Nome da Receita <span className={styles.required}>*</span></label>
                            <input
                                type="text"
                                placeholder="Ex: Calda Bordalesa"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}/>
                        </div>
                        <div className={styles.formGroup}>
                            <label>Descrição Geral <span className={styles.required}>*</span></label>
                            <textarea
                                placeholder="Descrição breve sobre a finalidade da receita..."
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                                style={{ height: '80px' }}/>
                        </div>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <FaLeaf /> <h3>Alvos e Indicações</h3>
                    </div>
                    <div className={styles.cardBody}>
                        <div className={styles.selectionSection}>
                            <div className={styles.selectionHeader}>
                                <label>Culturas Indicadas <span className={styles.required}>*</span> ({idsCulturas.length})</label>
                                <div className={styles.searchBox}>
                                    <FaSearch />
                                    <input
                                        type="text"
                                        placeholder="Filtrar culturas..."
                                        value={buscaCultura}
                                        onChange={(e) => setBuscaCultura(e.target.value)}/>
                                </div>
                            </div>
                            <div className={styles.scrollContainer}>
                                <div className={styles.chipGrid}>
                                    {filtrarItens(listaCulturas, buscaCultura).map(c => (
                                        <button
                                            key={c.id}
                                            type="button"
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
                                    <label><FaBug /> Pragas Alvo</label>
                                    <div className={styles.searchBox}>
                                        <FaSearch />
                                        <input
                                            type="text"
                                            placeholder="Buscar..."
                                            value={buscaPraga}
                                            onChange={(e) => setBuscaPraga(e.target.value)}/>
                                    </div>
                                </div>
                                <div className={styles.scrollContainerSmall}>
                                    <div className={styles.chipGrid}>
                                        {filtrarItens(listaPragas, buscaPraga).map(p => (
                                            <button
                                                key={p.id}
                                                type="button"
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
                                    <label><FaVirus /> Doenças Alvo</label>
                                    <div className={styles.searchBox}>
                                        <FaSearch />
                                        <input
                                            type="text"
                                            placeholder="Buscar..."
                                            value={buscaDoenca}
                                            onChange={(e) => setBuscaDoenca(e.target.value)}/>
                                    </div>
                                </div>
                                <div className={styles.scrollContainerSmall}>
                                    <div className={styles.chipGrid}>
                                        {filtrarItens(listaDoencas, buscaDoenca).map(d => (
                                            <button
                                                key={d.id}
                                                type="button"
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
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <FaFlask /> <h3>Composição da Receita</h3>
                    </div>
                    <div className={styles.cardBody}>
                        <div className={styles.ingredientEntry}>
                            <div className={styles.entryRow}>
                                <div className={styles.entryField} style={{ flex: 3 }}>
                                    <label>Ingrediente</label>
                                    <select value={bioinsumoSelecionado} onChange={(e) => setBioinsumoSelecionado(e.target.value)}>
                                        <option value="">-- Selecione o Ingrediente --</option>
                                        {listaBioinsumos.map(b => (
                                            <option key={b.id} value={b.id}>{b.nome}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className={styles.entryField} style={{ flex: 1 }}>
                                    <label>Qtd.</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0.01"
                                        placeholder="0.00"
                                        value={quantidade}
                                        onChange={(e) => setQuantidade(e.target.value)}
                                    />
                                </div>
                                <div className={styles.entryField} style={{ flex: 1.5 }}>
                                    <label>Unidade</label>
                                    <select value={unidade} onChange={(e) => setUnidade(e.target.value)}>
                                        <option value="Litros">Litros</option>
                                        <option value="Gramas">Gramas</option>
                                        <option value="Quilos">Quilos</option>
                                        <option value="Colher de Sopa">Colher de Sopa</option>
                                    </select>
                                </div>
                                <button type="button" onClick={handleAdicionarIngrediente} className={styles.btnAdd}>
                                    <FaPlus /> Inserir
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
                                        <th style={{ textAlign: 'center' }}>Ação</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {bioinsumosAdicionados.map((item, index) => (
                                        <tr key={index}>
                                            <td className={styles.ingName}>{item.nomeBioinsumo}</td>
                                            <td>{item.quantidade} {item.unidade}</td>
                                            <td style={{ textAlign: 'center' }}>
                                                <button type="button" onClick={() => setBioinsumosAdicionados(bioinsumosAdicionados.filter((_, i) => i !== index))} className={styles.btnDelete}>
                                                    <FaTrash />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className={styles.emptyState}>Adicione os ingredientes necessários para a receita.</div>
                            )}
                        </div>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <FaClock /> <h3>Aplicação e Recomendações</h3>
                    </div>
                    <div className={styles.cardBody}>

                        <div className={styles.formGroup}>
                            <label>Modo de Preparo <span className={styles.required}>*</span></label>
                            <textarea
                                placeholder="Descreva o passo a passo para misturar, diluir ou fermentar os bioinsumos..."
                                value={modoPreparo}
                                onChange={(e) => setModoPreparo(e.target.value)}
                                style={{ height: '80px' }}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Modo de Aplicação <span className={styles.required}>*</span></label>
                            <textarea
                                placeholder="Descreva como aplicar a receita (ex: Pulverizar nas folhas ao entardecer)..."
                                value={modoAplicacao}
                                onChange={(e) => setModoAplicacao(e.target.value)}
                                style={{ height: '80px' }}
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Intervalo entre Aplicações <span className={styles.required}>*</span></label>
                            <input
                                type="text"
                                placeholder="Ex: A cada 15 dias ou em caso de reinfestação"
                                value={intervaloAplicacao}
                                onChange={(e) => setIntervaloAplicacao(e.target.value)}
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Observações e Restrições</label>
                            <textarea
                                placeholder="Informações extras, restrições de clima ou contraindicações..."
                                value={observacoes}
                                onChange={(e) => setObservacoes(e.target.value)}
                                style={{ height: '80px' }}
                            />
                        </div>
                    </div>
                </div>

                <div className={styles.formActions}>
                    <button type="submit" className={styles.btnSubmit}>
                        <FaSave /> Salvar Receita Completa
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CadastrarReceita;