import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Bioinsumos.module.css';

import Swal from 'sweetalert2';
import { FaPlusCircle } from 'react-icons/fa';

function CadastrarBioinsumo() {
    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState('');
    const [tipo, setTipo] = useState('');

    const handleSalvarBioinsumo = async (event) => {
        event.preventDefault();

        if (!nome.trim() || !tipo.trim()) {
            await Swal.fire({
                icon: 'warning',
                title: 'Atenção',
                text: "Os campos 'Nome' e 'Tipo' são obrigatórios!",
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        const novoBioinsumoDTO = { nome, descricao, tipo };

        try {
            await api.post('/bioinsumos', novoBioinsumoDTO);

            await Swal.fire({
                icon: 'success',
                title: 'Salvo!',
                text: 'Ingrediente cadastrado com sucesso!',
                confirmButtonColor: '#2e7d32',
                timer: 2000,
                showConfirmButton: false
            });

            navigate('/bioinsumos');
        } catch (error) {
            console.error("Erro ao salvar ingrediente:", error);

            await Swal.fire({
                icon: 'error',
                title: 'Erro ao salvar',
                text: 'Houve um problema técnico. Tente novamente em instantes.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.formContainer}>
            <button
                onClick={() => navigate('/bioinsumos')}
                className={styles.btnVoltarLink}
            >
                ⬅ Voltar para a listagem
            </button>

            <section className={styles.formCard}>
                <h2 className={styles.formTitle} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaPlusCircle /> Cadastrar Novo Ingrediente
                </h2>

                <form onSubmit={handleSalvarBioinsumo}>
                    <div className={styles.formGroup}>
                        <label>Nome *</label>
                        <input
                            type="text"
                            placeholder="Ex: Beauveria bassiana"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Descrição (Opcional)</label>
                        <textarea
                            placeholder="Ex: Fungo entomopatógeno para controle biológico..."
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            className={styles.inputField}
                            style={{
                                height: '80px',
                                resize: 'vertical',
                                fontFamily: 'inherit'
                            }}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Tipo *</label>
                        <input
                            type="text"
                            placeholder="Ex: Defensivo, Biofertilizante"
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <button type="submit" className={styles.btnSalvarForm}>Salvar Ingrediente</button>
                </form>
            </section>
        </div>
    );
}

export default CadastrarBioinsumo;