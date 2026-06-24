import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Culturas.module.css';

import Swal from 'sweetalert2';
import { FaEdit } from 'react-icons/fa';

function EditarCultura() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [nomeCientifico, setNomeCientifico] = useState('');
    const [categoria, setCategoria] = useState('');

    useEffect(() => {
        const buscarCultura = async () => {
            try {
                const response = await api.get(`/culturas/${id}`);
                setNome(response.data.nome);
                setNomeCientifico(response.data.nomeCientifico || '');
                setCategoria(response.data.categoria);
            } catch (error) {
                console.error("Erro ao buscar detalhes da cultura:", error);

                await Swal.fire({
                    icon: 'error',
                    title: 'Cultura não encontrada',
                    text: 'Não foi possível carregar os dados desta cultura para edição.',
                    confirmButtonColor: '#2e7d32'
                });

                navigate('/culturas');
            }
        };

        buscarCultura();
    }, [id, navigate]);

    const handleAtualizarCultura = async (event) => {
        event.preventDefault();

        if (!nome.trim() || !categoria.trim()) {
            await Swal.fire({
                icon: 'warning',
                title: 'Atenção',
                text: "Os campos 'Nome' e 'Categoria' são obrigatórios!",
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        const culturaAtualizadaDTO = { nome, nomeCientifico, categoria };

        try {
            await api.put(`/culturas/${id}`, culturaAtualizadaDTO);

            await Swal.fire({
                icon: 'success',
                title: 'Atualizado!',
                text: 'Cultura atualizada com sucesso!',
                confirmButtonColor: '#2e7d32',
                timer: 2000,
                showConfirmButton: false
            });

            navigate('/culturas');
        } catch (error) {
            console.error("Erro ao atualizar cultura:", error);

            await Swal.fire({
                icon: 'error',
                title: 'Erro na atualização',
                text: 'Verifique a conexão com o servidor ou a estrutura da API.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.formContainer}>
            <button
                onClick={() => navigate('/culturas')}
                className={styles.btnVoltarLink}>
                ⬅ Cancelar e Voltar
            </button>

            <section className={styles.formCard}>
                <h2 className={styles.formTitle} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaEdit /> Editar Cultura
                </h2>

                <form onSubmit={handleAtualizarCultura}>
                    <div className={styles.formGroup}>
                        <label>Nome *</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Nome Científico (Opcional)</label>
                        <input
                            type="text"
                            value={nomeCientifico}
                            onChange={(e) => setNomeCientifico(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Categoria *</label>
                        <input
                            type="text"
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <button type="submit" className={styles.btnSalvarForm}>
                        Salvar Alterações
                    </button>
                </form>
            </section>
        </div>
    );
}

export default EditarCultura;