import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styles from './app.module.css';
import Home from '../components/home';
import ProductDetail from '../components/product-detail';

export function App() {
  return (
    <Router>
      <div className={styles.app}>
        <header className={styles.header}>
          <h1 className={styles.title}>
            <span className={styles.titleHighlight}>Remote3</span> Microfrontend
          </h1>
          <p className={styles.subtitle}>
            A showcase of federated components built with Nx and Module Federation
          </p>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/remote3" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>

        <footer className={styles.footer}>
          <p>
            Built with <span role="img" aria-label="heart">❤️</span> using{' '}
            <a
              href="https://nx.dev"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              Nx
            </a>{' '}
            and{' '}
            <a
              href="https://module-federation.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              Module Federation
            </a>
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;


