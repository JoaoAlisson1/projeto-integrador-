import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Bioinsumos.module.css';

import Swal from 'sweetalert2';
import { FaEdit } from 'react-icons/fa';

function EditarBioinsumo() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState('');
    const [tipo, setTipo] = useState('');

    useEffect(() => {
        const buscarBioinsumo = async () => {
            try {
                const response = await api.get(`/bioinsumos/${id}`);
                setNome(response.data.nome);
                setDescricao(response.data.descricao || '');
                setTipo(response.data.tipo);
            } catch (error) {
                console.error("Erro ao buscar bioinsumo:", error);

                await Swal.fire({
                    icon: 'error',
                    title: 'Bioinsumo não encontrado',
                    text: 'Não foi possível carregar os dados para edição.',
                    confirmButtonColor: '#2e7d32'
                });

                navigate('/bioinsumos');
            }
        };
        buscarBioinsumo();
    }, [id, navigate]);

    const handleAtualizarBioinsumo = async (event) => {
        event.preventDefault();

        // Validação com SweetAlert2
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
            await api.put(`/bioinsumos/${id}`, { nome, descricao, tipo });

            await Swal.fire({
                icon: 'success',
                title: 'Atualizado!',
                text: 'Bioinsumo atualizado com sucesso.',
                confirmButtonColor: '#2e7d32',
                timer: 2000,
                showConfirmButton: false
            });

            navigate('/bioinsumos');
        } catch (error) {
            console.error("Erro ao atualizar bioinsumo:", error);

            await Swal.fire({
                icon: 'error',
                title: 'Erro na atualização',
                text: 'Houve um problema ao salvar as alterações.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.formContainer}>
            <button
                onClick={() => navigate('/bioinsumos')}
                className={styles.btnVoltarLink}>
                ⬅ Cancelar e Voltar
            </button>

            <section className={styles.formCard}>
                <h2 className={styles.formTitle} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaEdit /> Editar Bioinsumo
                </h2>

                <form onSubmit={handleAtualizarBioinsumo}>
                    <div className={styles.formGroup}>
                        <label>Nome *</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Descrição</label>
                        <textarea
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
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                            className={styles.inputField}/>
                    </div>

                    <button type="submit" className={styles.btnSalvarForm}>Salvar Alterações</button>
                </form>
            </section>
        </div>
    );
}

export default EditarBioinsumo;