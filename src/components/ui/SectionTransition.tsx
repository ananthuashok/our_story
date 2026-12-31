import { useInView } from '../../hooks/useInView';
import styles from './SectionTransition.module.css';

type TransitionVariant =
  | 'blushToCream'
  | 'creamToBlush'
  | 'blushToCinema'
  | 'cinemaToCream'
  | 'creamToBlushSoft';

interface SectionTransitionProps {
  variant: TransitionVariant;
}

export function SectionTransition({ variant }: SectionTransitionProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>({
    threshold: 0.05,
    rootMargin: '0px 0px 40px 0px',
  });

  return (
    <div
      ref={ref}
      className={`${styles.seam} ${styles[variant]} ${isVisible ? styles.active : ''} no-print`}
      aria-hidden="true"
    >
      <span className={styles.glow} />
      <span className={styles.line} />
      <span className={styles.diamond} />
    </div>
  );
}
