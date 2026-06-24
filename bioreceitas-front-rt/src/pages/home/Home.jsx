import styles from './Home.module.css';
import { FaLeaf, FaSeedling, FaShieldAlt } from 'react-icons/fa';

function Home() {
    return (
        <div className={styles.container}>
            <header className={styles.hero}>
                <h1 className={styles.heroTitle}>BioReceitas</h1>
                <p className={styles.heroSubtitle}>
                    Sustentabilidade e tecnologia campo a fora
                </p>
            </header>

            <section className={styles.infoSection}>
                <h2>O que são Bioinsumos?</h2>
                <p>
                    Bioinsumos são produtos agrícolas de origem natural, utilizados para combater insetos e plantas espontâneas. Eles minimizam o uso de produtos prejudiciais ao meio ambiente e são permitidos na agricultura agroecológica.
                </p>
                <p>
                    No sistema <strong>BioReceitas</strong>, você organiza esse conhecimento para fortalecer sua plantação de forma sustentável e segura.
                </p>
            </section>

            <div className={styles.featuresGrid}>
                <div className={styles.featureCard}>
                    <FaLeaf className={styles.featureIcon} />
                    <h3>Agroecologia</h3>
                    <p>Práticas permitidas e incentivadas na agricultura orgânica.</p>
                </div>
                <div className={styles.featureCard}>
                    <FaShieldAlt className={styles.featureIcon} />
                    <h3>Proteção Natural</h3>
                    <p>Combate eficiente de pragas sem agredir o meio ambiente.</p>
                </div>
                <div className={styles.featureCard}>
                    <FaSeedling className={styles.featureIcon} />
                    <h3>Solo Saudável</h3>
                    <p>Nutrição profunda que respeita o ciclo natural da terra.</p>
                </div>
            </div>
        </div>
    );
}

export default Home;
