import styles from '../app/app.module.css';
import RemoteButton from './remote-button';
import NatureCarousel from './nature-carousel';
import ProductGrid from './product-grid';

export function Home() {
  return (
    <div>
      <main className={styles.main}>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <span role="img" aria-label="shopping">🛍️</span> Product Showcase
            </h2>
            <p className={styles.sectionDescription}>
              Discover our curated collection of premium products
            </p>
          </div>
          <ProductGrid />
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <span role="img" aria-label="artist palette">🎨</span> Button Showcase
            </h2>
            <p className={styles.sectionDescription}>
              Comprehensive collection of button variants and interactive states
            </p>
          </div>
          <RemoteButton title="Interactive Button Gallery" />
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <span role="img" aria-label="nature">🌿</span> Nature Carousel
            </h2>
            <p className={styles.sectionDescription}>
              Beautiful image carousel with auto-play and navigation controls
            </p>
          </div>
          <NatureCarousel autoPlay={true} interval={4000} />
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <span role="img" aria-label="tools">🔧</span> Technical Details
            </h2>
            <p className={styles.sectionDescription}>
              Module federation configuration and component architecture
            </p>
          </div>

          <div className={styles.techGrid}>
            <div className={styles.techCard}>
              <h3><span role="img" aria-label="building">🏗️</span> Architecture</h3>
              <ul>
                <li>Nx Monorepo</li>
                <li>Module Federation</li>
                <li>React + TypeScript</li>
                <li>CSS Modules</li>
              </ul>
            </div>

            <div className={styles.techCard}>
              <h3><span role="img" aria-label="package">📦</span> Exposed Components</h3>
              <ul>
                <li><code>./Module</code> - Main App</li>
                <li><code>./RemoteButton</code> - Button Showcase</li>
                <li><code>./NatureCarousel</code> - Image Carousel</li>
              </ul>
            </div>

            <div className={styles.techCard}>
              <h3><span role="img" aria-label="sparkles">✨</span> Features</h3>
              <ul>
                <li>Federated Types</li>
                <li>Hot Module Reload</li>
                <li>Responsive Design</li>
                <li>Accessibility Ready</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;