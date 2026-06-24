import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import styles from './Login.module.css';

import {
    FaFlask,
    FaEnvelope,
    FaLock,
    FaSignInAlt,
    FaExclamationCircle,
    FaSpinner
} from 'react-icons/fa';

export function Login() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setErro('');
        setCarregando(true);

        // Validação básica de campos
        if (!email || !senha) {
            setErro('Por favor, preencha todos os campos.');
            setCarregando(false);
            return;
        }

        const resultado = await login(email, senha);

        setCarregando(false);

        if (resultado.success) {
            // Redirecionamento automático para o Dashboard
            navigate('/dashboard');
        } else {

            setErro(resultado.message);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <div className={styles.logoContainer}>
                        <FaFlask className={styles.logoIcon} />
                    </div>
                    <h2 className={styles.title}>BioReceitas</h2>
                    <p className={styles.subtitle}>
                        Entre com sua conta de Especialista ou Admin
                    </p>
                </div>

                {erro && (
                    <div className={styles.errorBox}>
                        <FaExclamationCircle className={styles.errorIcon} />
                        {erro}
                    </div>
                )}

                <form onSubmit={handleLogin} className={styles.form}>
                    {/* CAMPO DE E-MAIL */}
                    <div className={styles.inputGroup}>
                        <label htmlFor="email" className={styles.label}>
                            E-mail
                        </label>
                        <div className={styles.inputWrapper}>
                            <FaEnvelope className={styles.inputIcon} />
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={styles.input}
                                placeholder="seu@email.com"
                                disabled={carregando}
                            />
                        </div>
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="senha" className={styles.label}>
                            Senha
                        </label>
                        <div className={styles.inputWrapper}>
                            <FaLock className={styles.inputIcon} />
                            <input
                                id="senha"
                                type="password"
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                                className={styles.input}
                                placeholder="Digite sua senha"
                                disabled={carregando}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={carregando}
                        className={styles.button}
                    >
                        {carregando ? (
                            <>
                                <FaSpinner className={styles.loadingSpinner} />
                                Validando credenciais...
                            </>
                        ) : (
                            <>
                                <FaSignInAlt className={styles.buttonIcon} />
                                Entrar
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}