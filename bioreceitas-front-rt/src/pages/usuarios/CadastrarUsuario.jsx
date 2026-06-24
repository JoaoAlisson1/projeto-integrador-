import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './CadastrarUsuario.module.css'

import Swal from 'sweetalert2';
import { FaUser, FaEnvelope, FaLock, FaUserShield, FaArrowLeft, FaSave } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';

function CadastrarUsuario() {
    const navigate = useNavigate();
    const { user, signed } = useAuth();
    const isAdmin = signed && user?.tipoUsuario === 'ADMIN';

    // Estados do formulário
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [tipoUsuario, setTipoUsuario] = useState('ESPECIALISTA'); // Padrão

    // Bloqueio de segurança caso um não-admin tente acessar a rota diretamente
    if (!isAdmin) {
        return (
            <div style={{ textAlign: 'center', padding: '60px 20px', fontFamily: 'sans-serif' }}>
                <h2 style={{ color: '#e53935' }}>Acesso Negado</h2>
                <p>Você não tem permissão para cadastrar novos usuários.</p>
                <button onClick={() => navigate('/dashboard')} style={{
                    marginTop: '20px', padding: '10px 20px', backgroundColor: '#2e7d32', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold'
                }}>
                    <FaArrowLeft /> Voltar para o Dashboard
                </button>
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        //  Validações básicas de campos vazios
        if (!nome.trim() || !email.trim() || !senha.trim()) {
            await Swal.fire({
                icon: 'error',
                title: 'Campos Incompletos',
                text: 'Por favor, preencha todos os campos obrigatórios.',
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        if (senha.length < 6) {
            await Swal.fire({
                icon: 'error',
                title: 'Senha Fraca',
                text: 'A senha deve conter pelo menos 6 caracteres.',
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        //  Validação de confirmação de senha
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

            const novoUsuario = {
                nome: nome.trim(),
                email: email.trim(),
                senha: senha,
                tipoUsuario: tipoUsuario
            };

            await api.post('/usuarios', novoUsuario);

            await Swal.fire({
                icon: 'success',
                title: 'Sucesso!',
                text: `O usuário "${nome}" foi cadastrado com sucesso.`,
                confirmButtonColor: '#2e7d32',
                timer: 2000,
                showConfirmButton: false
            });

            // Retorna para a listagem de usuários
            navigate('/usuarios');

        } catch (error) {
            console.error("Erro ao cadastrar usuário:", error);

            let mensagemErro = error.response?.data?.mensagem;

            if (!mensagemErro) {
                mensagemErro = "Ocorreu um erro inesperado ao tentar salvar o usuário.";
            }

            await Swal.fire({
                icon: 'warning',
                title: 'E-mail Já Cadastrado',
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
                <h2 className={styles.title}>Cadastrar Novo Usuário</h2>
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
                    <label className={styles.label}>Senha *</label>
                    <div className={styles.inputWrapper}>
                        <FaLock className={styles.inputIcon} />
                        <input
                            type="password"
                            placeholder="Mínimo de 6 caracteres"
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
                            placeholder="Digite a senha novamente"
                            value={confirmarSenha}
                            onChange={(e) => setConfirmarSenha(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>
                </div>

                <button type="submit" className={styles.btnSubmit}>
                    <FaSave /> Salvar Usuário
                </button>
            </form>
        </div>
    );
}

export default CadastrarUsuario;