import { Link, useLocation } from 'react-router-dom';
import styles from './header-navigation.module.css';

interface NavigationItem {
  path: string;
  label: string;
  description?: string;
}

const navigationItems: NavigationItem[] = [
  {
    path: '/',
    label: 'Home',
    description: 'Main dashboard'
  },
  {
    path: '/product',
    label: 'Remote3',
    description: 'Federated components'
  }
];

export function HeaderNavigation() {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <h1 className={styles.brandTitle}>Microfrontend Host</h1>
          <span className={styles.brandSubtitle}>Module Federation Demo</span>
        </div>

        <nav className={styles.navigation}>
          <ul className={styles.navList}>
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path} className={styles.navItem}>
                  <Link
                    to={item.path}
                    className={`${styles.navLink
                      } ${isActive ? styles.navLinkActive : ''
                      }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className={styles.navLabel}>{item.label}</span>
                    {item.description && (
                      <span className={styles.navDescription}>{item.description}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.status}>
          <div className={styles.statusIndicator}>
            <span className={styles.statusDot}></span>
            <span className={styles.statusText}>Remote3 Connected</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default HeaderNavigation;