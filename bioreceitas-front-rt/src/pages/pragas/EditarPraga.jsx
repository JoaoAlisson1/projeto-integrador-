import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Pragas.module.css';

import Swal from 'sweetalert2';
import { FaEdit } from 'react-icons/fa';

function EditarPraga() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [nomeCientifico, setNomeCientifico] = useState('');
    const [tipo, setTipo] = useState('');

    useEffect(() => {
        const buscarPraga = async () => {
            try {
                const response = await api.get(`/pragas/${id}`);
                setNome(response.data.nome);
                setNomeCientifico(response.data.nomeCientifico || '');
                setTipo(response.data.tipo);
            } catch (error) {
                console.error("Erro ao buscar praga:", error);

                // Aviso caso o ID não exista ou haja erro de conexão
                await Swal.fire({
                    icon: 'error',
                    title: 'Praga não encontrada',
                    text: 'Não foi possível carregar os dados desta praga.',
                    confirmButtonColor: '#2e7d32'
                });

                navigate('/pragas');
            }
        };
        buscarPraga();
    }, [id, navigate]);

    const handleAtualizarPraga = async (event) => {
        event.preventDefault();

        if (!nome.trim() || !tipo.trim()) {
            await Swal.fire({
                icon: 'warning',
                title: 'Campos obrigatórios',
                text: "Os campos 'Nome' e 'Tipo' não podem ficar vazios.",
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        try {
            await api.put(`/pragas/${id}`, { nome, nomeCientifico, tipo });

            await Swal.fire({
                icon: 'success',
                title: 'Atualizado!',
                text: 'Os dados da praga foram atualizados com sucesso.',
                confirmButtonColor: '#2e7d32',
                timer: 2000,
                showConfirmButton: false
            });

            navigate('/pragas');
        } catch (error) {
            console.error("Erro ao atualizar praga:", error);

            await Swal.fire({
                icon: 'error',
                title: 'Erro na atualização',
                text: 'Não foi possível salvar as alterações.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.formContainer}>
            <button
                onClick={() => navigate('/pragas')}
                className={styles.btnVoltarLink}>
                ⬅ Cancelar e Voltar
            </button>

            <section className={styles.formCard}>
                <h2 className={styles.formTitle} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaEdit /> Editar Praga
                </h2>

                <form onSubmit={handleAtualizarPraga}>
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
                            className={styles.inputField}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label>Tipo *</label>
                        <input
                            type="text"
                            placeholder="Ex: Inseto"
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                            className={styles.inputField}
                        />
                    </div>

                    <button type="submit" className={styles.btnSalvarForm}>
                        Salvar Alterações
                    </button>
                </form>
            </section>
        </div>
    );
}

export default EditarPraga;