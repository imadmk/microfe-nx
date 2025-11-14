import * as React from 'react';
import { Route, Routes } from 'react-router-dom';
import NxWelcome from "./nx-welcome";
import HeaderNavigation from './components/header-navigation';
import styles from './app.module.css';

const Remote3 = React.lazy(() => import('remote3/Module'));
const NatureCarousel = React.lazy(() => import('remote3/NatureCarousel'));

export function App() {
  return (
    <div className={styles.app}>
      <HeaderNavigation />

      <main className={styles.main}>
        <React.Suspense fallback={
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <span>Loading federated components...</span>
          </div>
        }>
          <Routes>
            <Route path="/" element={
              <div className={styles.homePage}>

                <section className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <h1 className={styles.pageTitle}>Microfrontend Dashboard</h1>
                    <p className={styles.pageDescription}>
                      Welcome to the host application showcasing federated components from remotes
                    </p>
                  </div>

                  <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Nature Gallery</h2>
                    <p className={styles.sectionDescription}>
                      Beautiful image carousel component from the Remote3 microfrontend
                    </p>
                  </div>
                  <div className={styles.carouselContainer}>
                    <NatureCarousel autoPlay={true} interval={5000} />
                  </div>

                  <div className={styles.welcomeCard}>
                    <NxWelcome title="host" />
                  </div>
                </section>
              </div>
            } />

            <Route path="/remote3" element={
              <div className={styles.remotePage}>
                <div className={styles.pageHeader}>
                  <h1 className={styles.pageTitle}>Remote3 Components</h1>
                  <p className={styles.pageDescription}>
                    Explore all components exposed by the Remote3 microfrontend
                  </p>
                </div>

                <div className={styles.componentStack}>
                  <div className={styles.componentSection}>
                    <h2 className={styles.componentTitle}>Main Remote3 App</h2>
                    <div className={styles.remoteAppContainer}>
                      <Remote3 />
                    </div>
                  </div>
                </div>
              </div>
            } />
          </Routes>
        </React.Suspense>
      </main>
    </div>
  );
}

export default App;
