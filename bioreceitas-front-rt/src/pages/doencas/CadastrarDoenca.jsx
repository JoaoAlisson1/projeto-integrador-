import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Doencas.module.css';

import Swal from 'sweetalert2';
import { FaPlusCircle } from 'react-icons/fa';

function CadastrarDoenca() {
    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [agenteCausal, setAgenteCausal] = useState('');
    const [descricao, setDescricao] = useState('');

    const handleSalvarDoenca = async (event) => {
        event.preventDefault();

        if (!nome.trim() || !agenteCausal.trim()) {
            await Swal.fire({
                icon: 'warning',
                title: 'Campos obrigatórios',
                text: "Por favor, informe o 'Nome' e o 'Agente Causal' da doença.",
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        const novaDoencaDTO = { nome, agenteCausal, descricao };

        try {
            await api.post('/doencas', novaDoencaDTO);

            await Swal.fire({
                icon: 'success',
                title: 'Salvo!',
                text: 'Doença cadastrada com sucesso!',
                confirmButtonColor: '#2e7d32',
                timer: 2000,
                showConfirmButton: false
            });

            navigate('/doencas');
        } catch (error) {
            console.error("Erro ao salvar doença:", error);

            await Swal.fire({
                icon: 'error',
                title: 'Ops...',
                text: 'Houve um erro ao salvar a doença. Verifique a conexão com o servidor.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.formContainer}>
            <button
                onClick={() => navigate('/doencas')}
                className={styles.btnVoltarLink}>
                ⬅ Voltar para a listagem
            </button>

            <section className={styles.formCard}>
                <h2 className={styles.formTitle} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaPlusCircle /> Cadastrar Nova Doença
                </h2>

                <form onSubmit={handleSalvarDoenca}>
                    <div className={styles.formGroup}>
                        <label>Nome *</label>
                        <input
                            type="text"
                            placeholder="Ex: Ferrugem Asiática"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Agente Causal *</label>
                        <input
                            type="text"
                            placeholder="Ex: Fungo, Bactéria"
                            value={agenteCausal}
                            onChange={(e) => setAgenteCausal(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Descrição (Opcional)</label>
                        <textarea
                            placeholder="Ex: Provoca lesões amareladas e queda precoce das folhas..."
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
                        Salvar Doença
                    </button>
                </form>
            </section>
        </div>
    );
}

export default CadastrarDoenca;