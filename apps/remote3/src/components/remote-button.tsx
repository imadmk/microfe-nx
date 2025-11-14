import { useState } from 'react';
import styles from './remote-button.module.css';

interface ButtonShowcaseProps {
  title?: string;
}

export default function RemoteButton({ title = "Button Showcase" }: ButtonShowcaseProps) {
  const [clickCount, setClickCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isToggled, setIsToggled] = useState(false);

  const handleAsyncAction = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    setClickCount(prev => prev + 1);
  };

  const handleToggle = () => {
    setIsToggled(!isToggled);
  };

  const handleCounter = () => {
    setClickCount(prev => prev + 1);
  };

  return (
    <div className={styles.showcase}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <span className={styles.subtitle}>From Remote3 Microfrontend</span>
      </div>

      {/* Primary Buttons */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Primary Buttons</h3>
        <div className={styles.buttonGrid}>
          <button className={`${styles.button} ${styles.primary}`}>
            Primary Action
          </button>
          <button className={`${styles.button} ${styles.primaryOutline}`}>
            Primary Outline
          </button>
          <button className={`${styles.button} ${styles.primary}`} disabled>
            Disabled Primary
          </button>
        </div>
      </section>

      {/* Secondary Buttons */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Secondary Buttons</h3>
        <div className={styles.buttonGrid}>
          <button className={`${styles.button} ${styles.secondary}`}>
            Secondary
          </button>
          <button className={`${styles.button} ${styles.ghost}`}>
            Ghost Button
          </button>
          <button className={`${styles.button} ${styles.link}`}>
            Link Style
          </button>
        </div>
      </section>

      {/* Status Buttons */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Status Buttons</h3>
        <div className={styles.buttonGrid}>
          <button className={`${styles.button} ${styles.success}`}>
            <span role="img" aria-label="checkmark">✓</span> Success
          </button>
          <button className={`${styles.button} ${styles.warning}`}>
            <span role="img" aria-label="warning">⚠</span> Warning
          </button>
          <button className={`${styles.button} ${styles.danger}`}>
            <span role="img" aria-label="cross">✗</span> Danger
          </button>
          <button className={`${styles.button} ${styles.info}`}>
            <span role="img" aria-label="information">ℹ</span> Info
          </button>
        </div>
      </section>

      {/* Size Variants */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Size Variants</h3>
        <div className={styles.buttonGrid}>
          <button className={`${styles.button} ${styles.primary} ${styles.small}`}>
            Small
          </button>
          <button className={`${styles.button} ${styles.primary} ${styles.medium}`}>
            Medium
          </button>
          <button className={`${styles.button} ${styles.primary} ${styles.large}`}>
            Large
          </button>
        </div>
      </section>

      {/* Interactive Buttons */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Interactive Buttons</h3>
        <div className={styles.buttonGrid}>
          <button
            className={`${styles.button} ${styles.counter}`}
            onClick={handleCounter}
          >
            Clicked {clickCount} times
          </button>

          <button
            className={`${styles.button} ${styles.toggle} ${isToggled ? styles.toggled : ''}`}
            onClick={handleToggle}
          >
            {isToggled ? (
              <><span role="img" aria-label="unlocked">🔓</span> Unlocked</>
            ) : (
              <><span role="img" aria-label="locked">🔒</span> Locked</>
            )}
          </button>          <button
            className={`${styles.button} ${styles.async} ${isLoading ? styles.loading : ''}`}
            onClick={handleAsyncAction}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className={styles.spinner}></span>
                Loading...
              </>
            ) : (
              'Async Action'
            )}
          </button>
        </div>
      </section>

      {/* Icon Buttons */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Icon Buttons</h3>
        <div className={styles.buttonGrid}>
          <button className={`${styles.button} ${styles.icon} ${styles.primary}`}>
            <span role="img" aria-label="folder">📁</span> Folder
          </button>
          <button className={`${styles.button} ${styles.icon} ${styles.secondary}`}>
            <span role="img" aria-label="search">🔍</span> Search
          </button>
          <button className={`${styles.button} ${styles.icon} ${styles.success}`}>
            <span role="img" aria-label="save">💾</span> Save
          </button>
          <button className={`${styles.button} ${styles.iconOnly} ${styles.danger}`}>
            <span role="img" aria-label="delete">🗑️</span>
          </button>
        </div>
      </section>

      {/* Special Effects */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Special Effects</h3>
        <div className={styles.buttonGrid}>
          <button className={`${styles.button} ${styles.gradient}`}>
            Gradient
          </button>
          <button className={`${styles.button} ${styles.neon}`}>
            Neon Glow
          </button>
          <button className={`${styles.button} ${styles.glassmorphism}`}>
            Glass Effect
          </button>
          <button className={`${styles.button} ${styles.neumorphism}`}>
            Neumorphism
          </button>
        </div>
      </section>
    </div>
  );
}