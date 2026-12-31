import { useEffect, useState } from 'react';
import { relationshipData } from '../../data/relationshipData';
import styles from './SiteHeader.module.css';

interface SiteHeaderProps {
  onBrandClick: () => void;
}

export function SiteHeader({ onBrandClick }: SiteHeaderProps) {
  const { meta } = relationshipData;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''} no-print`}>
      <div className={`container ${styles.inner}`}>
        <button
          type="button"
          className={styles.brand}
          onClick={onBrandClick}
          aria-label="Scroll to top"
        >
          <span className={styles.monogram}>{meta.monogram}</span>
        </button>
      </div>
    </header>
  );
}
