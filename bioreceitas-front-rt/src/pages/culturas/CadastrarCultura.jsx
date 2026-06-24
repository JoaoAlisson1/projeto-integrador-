import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Culturas.module.css';

import Swal from 'sweetalert2';
import { FaPlusCircle } from 'react-icons/fa';

function CadastrarCultura() {
    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [nomeCientifico, setNomeCientifico] = useState('');
    const [categoria, setCategoria] = useState('');

    const handleSalvarCultura = async (event) => {
        event.preventDefault();

        if (!nome.trim() || !categoria.trim()) {
            await Swal.fire({
                icon: 'warning',
                title: 'Campos obrigatórios',
                text: "Os campos 'Nome' e 'Categoria' são obrigatórios!",
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        const novaCulturaDTO = { nome, nomeCientifico, categoria };

        try {
            await api.post('/culturas', novaCulturaDTO);

            await Swal.fire({
                icon: 'success',
                title: 'Sucesso!',
                text: 'Cultura salva com sucesso!',
                confirmButtonColor: '#2e7d32',
                timer: 2000,
                showConfirmButton: false
            });

            navigate('/culturas');
        } catch (error) {
            console.error("Erro ao salvar cultura:", error);
            await Swal.fire({
                icon: 'error',
                title: 'Erro ao salvar',
                text: 'Não foi possível salvar os dados da cultura.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.formContainer}>
            <button
                onClick={() => navigate('/culturas')}
                className={styles.btnVoltarLink}>
                ⬅ Voltar para a listagem
            </button>

            <section className={styles.formCard}>
                <h2 className={styles.formTitle} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaPlusCircle /> Cadastrar Nova Cultura
                </h2>

                <form onSubmit={handleSalvarCultura}>
                    <div className={styles.formGroup}>
                        <label>Nome *</label>
                        <input
                            type="text"
                            placeholder="Ex: Soja"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Nome Científico (Opcional)</label>
                        <input
                            type="text"
                            placeholder="Ex: Glycine max"
                            value={nomeCientifico}
                            onChange={(e) => setNomeCientifico(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Categoria *</label>
                        <input
                            type="text"
                            placeholder="Ex: Oleaginosas"
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <button type="submit" className={styles.btnSalvarForm}>
                        Salvar Cultura
                    </button>
                </form>
            </section>
        </div>
    );
}

export default CadastrarCultura;