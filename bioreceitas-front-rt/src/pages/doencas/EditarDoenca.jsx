import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Doencas.module.css';

import Swal from 'sweetalert2';
import { FaEdit } from 'react-icons/fa';

function EditarDoenca() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [agenteCausal, setAgenteCausal] = useState('');
    const [descricao, setDescricao] = useState('');

    useEffect(() => {
        const buscarDoenca = async () => {
            try {
                const response = await api.get(`/doencas/${id}`);
                setNome(response.data.nome);
                setAgenteCausal(response.data.agenteCausal);
                setDescricao(response.data.descricao || '');
            } catch (error) {
                console.error("Erro ao buscar doença:", error);

                await Swal.fire({
                    icon: 'error',
                    title: 'Doença não encontrada',
                    text: 'Não foi possível carregar os dados desta doença.',
                    confirmButtonColor: '#2e7d32'
                });

                navigate('/doencas');
            }
        };
        buscarDoenca();
    }, [id, navigate]);

    const handleAtualizarDoenca = async (event) => {
        event.preventDefault();

        if (!nome.trim() || !agenteCausal.trim()) {
            await Swal.fire({
                icon: 'warning',
                title: 'Atenção',
                text: "Os campos 'Nome' e 'Agente Causal' são obrigatórios!",
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        try {
            await api.put(`/doencas/${id}`, { nome, agenteCausal, descricao });

            await Swal.fire({
                icon: 'success',
                title: 'Atualizado!',
                text: 'Os dados da doença foram salvos com sucesso.',
                confirmButtonColor: '#2e7d32',
                timer: 2000,
                showConfirmButton: false
            });

            navigate('/doencas');
        } catch (error) {
            console.error("Erro ao atualizar doença:", error);

            await Swal.fire({
                icon: 'error',
                title: 'Erro na atualização',
                text: 'Não foi possível salvar as alterações. Tente novamente.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.formContainer}>
            <button
                onClick={() => navigate('/doencas')}
                className={styles.btnVoltarLink}>
                ⬅ Cancelar e Voltar
            </button>

            <section className={styles.formCard}>
                <h2 className={styles.formTitle} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaEdit /> Editar Doença
                </h2>

                <form onSubmit={handleAtualizarDoenca}>
                    <div className={styles.formGroup}>
                        <label>Nome *</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Agente Causal *</label>
                        <input
                            type="text"
                            value={agenteCausal}
                            onChange={(e) => setAgenteCausal(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Descrição</label>
                        <textarea
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            className={styles.inputField}
                            style={{
                                height: '100px',
                                resize: 'vertical',
                                fontFamily: 'inherit'
                            }}/>
                    </div>

                    <button type="submit" className={styles.btnSalvarForm}>
                        Salvar Alterações
                    </button>
                </form>
            </section>
        </div>
    );
}

export default EditarDoenca;