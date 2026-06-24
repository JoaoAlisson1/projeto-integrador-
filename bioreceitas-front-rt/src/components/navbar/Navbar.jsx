import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import styles from './Navbar.module.css';
import {
    FaHome, FaSeedling, FaBug, FaFlask, FaVirus,
    FaClipboardList, FaUserCircle, FaSignOutAlt, FaTachometerAlt
} from 'react-icons/fa';

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { signed, user, logout } = useAuth();

    const getLinkClass = (path) => {
        const isActive = path === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(path);
        return isActive ? styles.navLinkActive : styles.navLink;
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className={styles.navbarContainer}>
            <div className={styles.logo} onClick={() => navigate('/')}>
                <span className={styles.logoBio}>Bio</span>
                <span className={styles.logoReceitas}>Receitas</span>
            </div>

            <div className={styles.linksWrapper}>
                <Link to="/" className={getLinkClass('/')}>
                    <FaHome /> <span>Home</span>
                </Link>

                <Link to="/culturas" className={getLinkClass('/culturas')}>
                    <FaSeedling /> <span>Culturas</span>
                </Link>

                <Link to="/pragas" className={getLinkClass('/pragas')}>
                    <FaBug /> <span>Pragas</span>
                </Link>

                <Link to="/bioinsumos" className={getLinkClass('/bioinsumos')}>
                    <FaFlask /> <span>Ingredientes</span>
                </Link>

                <Link to="/doencas" className={getLinkClass('/doencas')}>
                    <FaVirus /> <span>Doenças</span>
                </Link>

                <Link to="/receitas" className={getLinkClass('/receitas')}>
                    <FaClipboardList /> <span>Bioinsumos</span>
                </Link>

                {signed && (
                    <Link to="/dashboard" className={getLinkClass('/dashboard')}>
                        <FaTachometerAlt /> <span>Dashboard</span>
                    </Link>
                )}
            </div>

            <div className={styles.authWrapper}>
                {signed ? (
                    <div className={styles.userMenu}>
                        <span className={styles.welcomeText}>
                            Olá, <strong>{user?.nome?.split(' ')[0]}</strong>
                        </span>

                        <button onClick={handleLogout} className={styles.btnLogout}>
                            <FaSignOutAlt /> Sair
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className={styles.btnLogin}>
                        <FaUserCircle /> Login
                    </Link>
                )}
            </div>
        </nav>
    );
}

export default Navbar;