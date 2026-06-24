import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './Usuarios.module.css';

import Swal from 'sweetalert2';
import { FaEdit, FaTrashAlt, FaPlus, FaUserShield, FaArrowLeft } from 'react-icons/fa';
import { HiSearch } from 'react-icons/hi';
import { useAuth } from '../../contexts/AuthContext';

function Usuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [busca, setBusca] = useState('');
    const navigate = useNavigate();

    const { user, signed } = useAuth();
    const isAdmin = signed && user?.tipoUsuario === 'ADMIN';

    // 🟢 Bate com o método: public List<UsuarioResponseDTO> listarUsuarios()
    const carregarUsuarios = async () => {
        try {
            const response = await api.get('/usuarios');
            setUsuarios(response.data);
        } catch (error) {
            console.error("Erro ao buscar usuários:", error);
            await Swal.fire({
                icon: 'error',
                title: 'Erro de Conexão',
                text: 'Não foi possível carregar a lista de usuários.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    useEffect(() => {
        if (isAdmin) {
            carregarUsuarios();
        }
    }, [isAdmin]);

    if (!isAdmin) {
        return (
            <div className={styles.containerBlock}>
                <h2>Acesso Negado</h2>
                <p>Esta área é exclusiva para administradores do sistema.</p>
                <button onClick={() => navigate('/dashboard')} className={styles.btnVoltar}>
                    <FaArrowLeft /> Voltar para o Dashboard
                </button>
            </div>
        );
    }

    // 🟢 Bate com o método: public void deletarUsuario(UUID uuid)
    const handleExcluirUsuario = async (id, nome) => {
        // Validação no front para evitar que o Admin delete a si mesmo
        if (id === user?.id) {
            await Swal.fire({
                icon: 'error',
                title: 'Ação Inválida',
                text: 'Você não pode excluir a sua própria conta logada.',
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        const resultado = await Swal.fire({
            title: 'Tem certeza?',
            text: `O usuário "${nome}" perderá todo o acesso ao sistema.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#2e7d32',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sim, excluir!',
            cancelButtonText: 'Cancelar',
            reverseButtons: true
        });

        if (resultado.isConfirmed) {
            try {
                // Ajustado para enviar apenas o ID/UUID limpo, conforme espera o seu back
                await api.delete(`/usuarios/${id}`);

                await Swal.fire({
                    title: 'Excluído!',
                    text: 'Usuário removido com sucesso.',
                    icon: 'success',
                    confirmButtonColor: '#2e7d32',
                    timer: 2000,
                    showConfirmButton: false
                });

                carregarUsuarios();
            } catch (error) {
                console.error("Erro ao excluir usuário:", error);
                await Swal.fire({
                    title: 'Erro ao excluir',
                    text: 'Não foi possível remover este usuário do banco de dados.',
                    icon: 'error',
                    confirmButtonColor: '#2e7d32'
                });
            }
        }
    };

    const usuariosFiltrados = usuarios.filter((u) =>
        u.nome.toLowerCase().includes(busca.toLowerCase()) ||
        u.email.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Gerenciamento de Usuários</h2>

                <button
                    onClick={() => navigate('/usuarios/novo')}
                    className={styles.btnNovo}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                    <FaPlus /> Novo Usuário
                </button>
            </div>

            <hr className={styles.divider} />

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <HiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Pesquisar por nome ou e-mail..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <section>
                {usuariosFiltrados.length === 0 ? (
                    <p className={styles.noData}>
                        {usuarios.length === 0
                            ? "Nenhum usuário cadastrado até o momento."
                            : "Nenhum usuário encontrado para esta pesquisa."}
                    </p>
                ) : (
                    <table className={styles.table}>
                        <thead>
                        <tr>
                            <th>Nome</th>
                            <th>E-mail</th>
                            <th>Nível de Acesso</th>
                            <th className={styles.acoesCell}>Ações</th>
                        </tr>
                        </thead>
                        <tbody>
                        {usuariosFiltrados.map((u) => (
                            // 💡 Nota: Verifique se o seu UsuarioResponseDTO entrega "id" ou "uuid".
                            // Se o JSON vier como { "uuid": "...", "nome": "..." }, altere para u.uuid aqui e nos botões.
                            <tr key={u.id}>
                                <td className={styles.nomeUsuario}>{u.nome}</td>
                                <td className={styles.emailUsuario}>{u.email}</td>
                                <td>
                                        <span className={u.tipoUsuario === 'ADMIN' ? styles.badgeAdmin : styles.badgeEspecialista}>
                                            <FaUserShield style={{ marginRight: '4px' }} /> {u.tipoUsuario}
                                        </span>
                                </td>
                                <td className={styles.acoesCell}>
                                    <div className={styles.acoesContainer}>
                                        <button
                                            onClick={() => navigate(`/usuarios/editar/${u.id}`)}
                                            className={styles.btnEditar}
                                            title="Editar"
                                        >
                                            <FaEdit /> Editar
                                        </button>
                                        <button
                                            onClick={() => handleExcluirUsuario(u.id, u.nome)}
                                            className={styles.btnExcluir}
                                            title="Excluir"
                                        >
                                            <FaTrashAlt /> Excluir
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </section>
        </div>
    );
}

export default Usuarios;