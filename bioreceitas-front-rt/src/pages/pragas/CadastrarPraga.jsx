import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Pragas.module.css';
import Swal from 'sweetalert2';
import { FaPlusCircle } from 'react-icons/fa';

function CadastrarPraga() {
    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [nomeCientifico, setNomeCientifico] = useState('');
    const [tipo, setTipo] = useState('');

    const handleSalvarPraga = async (event) => {
        event.preventDefault();

        // Validação com SweetAlert2
        if (!nome.trim() || !tipo.trim()) {
            await Swal.fire({
                icon: 'error',
                title: 'Campos obrigatórios',
                text: "Por favor, preencha o 'Nome' e o 'Tipo' da praga.",
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        const novaPragaDTO = { nome, nomeCientifico, tipo };

        try {
            await api.post('/pragas', novaPragaDTO);

            await Swal.fire({
                icon: 'success',
                title: 'Sucesso!',
                text: 'Praga cadastrada com sucesso.',
                confirmButtonColor: '#2e7d32',
                timer: 2000,
                showConfirmButton: false
            });

            navigate('/pragas');
        } catch (error) {
            console.error("Erro ao salvar praga:", error);

            await Swal.fire({
                icon: 'error',
                title: 'Ops...',
                text: 'Houve um erro ao tentar salvar a praga. Tente novamente mais tarde.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.formContainer}>
            <button
                onClick={() => navigate('/pragas')}
                className={styles.btnVoltarLink}>
                ⬅ Voltar para a listagem
            </button>

            <section className={styles.formCard}>
                <h2 className={styles.formTitle} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaPlusCircle /> Cadastrar Nova Praga
                </h2>

                <form onSubmit={handleSalvarPraga}>
                    <div className={styles.formGroup}>
                        <label>Nome *</label>
                        <input
                            type="text"
                            placeholder="Ex: Lagarta do Cartucho"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Nome Científico (Opcional)</label>
                        <input
                            type="text"
                            placeholder="Ex: Spodoptera frugiperda"
                            value={nomeCientifico}
                            onChange={(e) => setNomeCientifico(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Tipo *</label>
                        <input
                            type="text"
                            placeholder="Ex: Inseto"
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <button type="submit" className={styles.btnSalvarForm}>
                        Salvar Praga
                    </button>
                </form>
            </section>
        </div>
    );
}

export default CadastrarPraga;