import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './CadastrarUsuario.module.css';

import Swal from 'sweetalert2';
import { FaUser, FaEnvelope, FaLock, FaUserShield, FaArrowLeft, FaSave } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';

function EditarUsuario() {
    const { id } = useParams(); // Captura o UUID vindo da URL da rota
    const navigate = useNavigate();
    const { user, signed } = useAuth();
    const isAdmin = signed && user?.tipoUsuario === 'ADMIN';

    // Estados do formulário
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [tipoUsuario, setTipoUsuario] = useState('ESPECIALISTA');
    const [carregando, setCarregando] = useState(true);

    // 1. Busca os dados atuais do usuário para preencher o formulário
    useEffect(() => {
        const buscarUsuario = async () => {
            if (!isAdmin) return;

            try {
                // Bate no método public UsuarioResponseDTO buscarPorUuid(UUID uuid)
                const response = await api.get(`/usuarios/${id}`);
                const dadosUsuario = response.data;

                setNome(dadosUsuario.nome);
                setEmail(dadosUsuario.email);
                setTipoUsuario(dadosUsuario.tipoUsuario);
                // A senha normalmente não retorna por segurança no DTO,
                // então deixamos o campo em branco para o admin preencher se quiser alterar.
                setSenha('');
            } catch (error) {
                console.error("Erro ao buscar dados do usuário:", error);
                await Swal.fire({
                    icon: 'error',
                    title: 'Erro!',
                    text: 'Não foi possível carregar os dados deste usuário.',
                    confirmButtonColor: '#2e7d32'
                });
                navigate('/usuarios');
            } finally {
                setCarregando(false);
            }
        };

        buscarUsuario();
    }, [id, isAdmin, navigate]);

    // Bloqueio de segurança para não-admins
    if (!isAdmin) {
        return (
            <div style={{ textAlign: 'center', padding: '60px 20px', fontFamily: 'sans-serif' }}>
                <h2 style={{ color: '#e53935' }}>Acesso Negado</h2>
                <p>Você não tem permissão para editar usuários.</p>
                <button onClick={() => navigate('/dashboard')} style={{
                    marginTop: '20px', padding: '10px 20px', backgroundColor: '#2e7d32', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold'
                }}>
                    <FaArrowLeft /> Voltar para o Dashboard
                </button>
            </div>
        );
    }

    if (carregando) {
        return (
            <div style={{ textAlign: 'center', padding: '40px', fontFamily: 'sans-serif', color: '#666' }}>
                <p>Carregando dados do usuário...</p>
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validações básicas de campos vazios
        if (!nome.trim() || !email.trim() || !senha.trim()) {
            await Swal.fire({
                icon: 'error',
                title: 'Campos Incompletos',
                text: 'Por favor, preencha todos os campos, incluindo a senha para confirmação.',
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        // Validação de confirmação de senha
        if (senha !== confirmarSenha) {
            await Swal.fire({
                icon: 'error',
                title: 'Senhas Diferentes',
                text: 'A senha e a confirmação de senha não coincidem.',
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        try {
            // Objeto estruturado conforme o seu UsuarioRequestDTO do back
            const usuarioAtualizado = {
                nome: nome.trim(),
                email: email.trim(),
                senha: senha,
                tipoUsuario: tipoUsuario
            };

            // 🟢 Bate com o seu método: public UsuarioResponseDTO atualizarUsuario(UUID uuid, UsuarioRequestDTO dto)
            await api.put(`/usuarios/${id}`, usuarioAtualizado);

            await Swal.fire({
                icon: 'success',
                title: 'Atualizado!',
                text: `Os dados do usuário "${nome}" foram salvos com sucesso.`,
                confirmButtonColor: '#2e7d32',
                timer: 2000,
                showConfirmButton: false
            });

            navigate('/usuarios');

        } catch (error) {
            console.error("Erro ao atualizar usuário:", error);
            const mensagemErro = error.response?.data?.message || "Ocorreu um erro ao tentar atualizar o usuário.";

            await Swal.fire({
                icon: 'error',
                title: 'Erro na Atualização',
                text: mensagemErro,
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <button onClick={() => navigate('/usuarios')} className={styles.btnBack}>
                    <FaArrowLeft /> Voltar
                </button>
                <h2 className={styles.title}>Editar Usuário</h2>
            </div>

            <hr className={styles.divider} />

            <form onSubmit={handleSubmit} className={styles.formCard}>

                {/* Campo: Nome */}
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Nome Completo *</label>
                    <div className={styles.inputWrapper}>
                        <FaUser className={styles.inputIcon} />
                        <input
                            type="text"
                            placeholder="Ex: João Silva"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>
                </div>

                {/* Campo: E-mail */}
                <div className={styles.inputGroup}>
                    <label className={styles.label}>E-mail de Acesso *</label>
                    <div className={styles.inputWrapper}>
                        <FaEnvelope className={styles.inputIcon} />
                        <input
                            type="email"
                            placeholder="Ex: joao@bioreceitas.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>
                </div>

                {/* Campo: Nível de Permissão */}
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Nível de Permissão *</label>
                    <div className={styles.inputWrapper}>
                        <FaUserShield className={styles.inputIcon} />
                        <select
                            value={tipoUsuario}
                            onChange={(e) => setTipoUsuario(e.target.value)}
                            className={styles.select}
                        >
                            <option value="ESPECIALISTA">Especialista (Cadastro de Receitas)</option>
                            <option value="ADMIN">Administrador (Controle Total)</option>
                        </select>
                    </div>
                </div>

                {/* Campo: Senha */}
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Nova Senha ou Senha Atual *</label>
                    <div className={styles.inputWrapper}>
                        <FaLock className={styles.inputIcon} />
                        <input
                            type="password"
                            placeholder="Digite a senha para confirmar as alterações"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>
                </div>

                {/* Campo: Confirmar Senha */}
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Confirmar Senha *</label>
                    <div className={styles.inputWrapper}>
                        <FaLock className={styles.inputIcon} />
                        <input
                            type="password"
                            placeholder="Repita a senha digitada acima"
                            value={confirmarSenha}
                            onChange={(e) => setConfirmarSenha(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>
                </div>

                <button type="submit" className={styles.btnSubmit}>
                    <FaSave /> Atualizar Dados
                </button>
            </form>
        </div>
    );
}

export default EditarUsuario;