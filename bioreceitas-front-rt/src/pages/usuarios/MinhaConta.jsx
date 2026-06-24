import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import styles from './CadastrarUsuario.module.css';

import Swal from 'sweetalert2';
import { FaUser, FaEnvelope, FaLock, FaArrowLeft, FaSave } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';

function MinhaConta() {
    const navigate = useNavigate();
    const { user, signed } = useAuth();

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');

    useEffect(() => {
        if (signed && user) {
            setNome(user.nome);
            setEmail(user.email);
        }
    }, [user, signed]);

    if (!signed) {
        return <p style={{ textAlign: 'center', padding: '40px' }}>Você precisa estar logado.</p>;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!nome.trim() || !email.trim() || !senha.trim()) {
            await Swal.fire({
                icon: 'error',
                title: 'Campos Incompletos',
                text: 'Por favor, preencha todos os campos para confirmar as alterações.',
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        if (senha !== confirmarSenha) {
            await Swal.fire({
                icon: 'error',
                title: 'Senhas Diferentes',
                text: 'A nova senha e a confirmação não coincidem.',
                confirmButtonColor: '#2e7d32'
            });
            return;
        }

        try {
            const dadosAtualizados = {
                nome: nome.trim(),
                email: email.trim(),
                senha: senha,
                tipoUsuario: user.tipoUsuario
            };

            await api.put(`/usuarios/${user.id}`, dadosAtualizados);

            await Swal.fire({
                icon: 'success',
                title: 'Perfil Atualizado!',
                text: 'Seus dados e sua senha foram alterados com sucesso.',
                confirmButtonColor: '#2e7d32',
                timer: 2000,
                showConfirmButton: false
            });

            navigate('/dashboard');

        } catch (error) {
            console.error("Erro ao atualizar conta:", error);
            await Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: error.response?.data?.message || 'Não foi possível atualizar seus dados.',
                confirmButtonColor: '#2e7d32'
            });
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <button onClick={() => navigate('/dashboard')} className={styles.btnBack}>
                    <FaArrowLeft /> Voltar
                </button>
                <h2 className={styles.title}>Minha Conta / Alterar Senha</h2>
            </div>

            <hr className={styles.divider} />

            <form onSubmit={handleSubmit} className={styles.formCard}>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Seu Nome</label>
                    <div className={styles.inputWrapper}>
                        <FaUser className={styles.inputIcon} />
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>
                </div>

                <div className={styles.inputGroup}>
                    <label className={styles.label}>Seu E-mail</label>
                    <div className={styles.inputWrapper}>
                        <FaEnvelope className={styles.inputIcon} />
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>
                </div>

                <div className={styles.inputGroup}>
                    <label className={styles.label}>Nova Senha</label>
                    <div className={styles.inputWrapper}>
                        <FaLock className={styles.inputIcon} />
                        <input
                            type="password"
                            placeholder="Digite sua nova senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>
                </div>

                <div className={styles.inputGroup}>
                    <label className={styles.label}>Confirmar Nova Senha</label>
                    <div className={styles.inputWrapper}>
                        <FaLock className={styles.inputIcon} />
                        <input
                            type="password"
                            placeholder="Repita a nova senha"
                            value={confirmarSenha}
                            onChange={(e) => setConfirmarSenha(e.target.value)}
                            className={styles.input}
                            required
                        />
                    </div>
                </div>

                <button type="submit" className={styles.btnSubmit} style={{ backgroundColor: '#f57c00' }}>
                    <FaSave /> Atualizar Dados e Senha
                </button>
            </form>
        </div>
    );
}

export default MinhaConta;