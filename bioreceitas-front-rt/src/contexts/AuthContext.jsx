import { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext({});

export function useAuth() {
    return useContext(AuthContext);
}

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storageUser = localStorage.getItem('@BioReceitas:user');

        if (storageUser) {
            setUser(JSON.parse(storageUser));
        }

        setLoading(false);
    }, []);

    const login = async (email, senha) => {
        try {
            const response = await api.post('/auth/login', { email, senha });
            const loggedUser = response.data;

            setUser(loggedUser);
            localStorage.setItem('@BioReceitas:user', JSON.stringify(loggedUser));

            return { success: true };
        } catch (error) {
            console.error("Erro no login:", error);
            return {
                success: false,
                message: error.response?.data?.message || "E-mail ou senha incorretos."
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('@BioReceitas:user');
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                signed: !!user,
                user,
                loading,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}