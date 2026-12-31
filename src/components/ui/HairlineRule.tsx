import styles from './HairlineRule.module.css';

interface HairlineRuleProps {
  variant?: 'solid' | 'ornament';
  className?: string;
}

export function HairlineRule({ variant = 'solid', className = '' }: HairlineRuleProps) {
  if (variant === 'ornament') {
    return (
      <div className={`${styles.ornament} ${className}`} aria-hidden="true">
        <span className={styles.line} />
        <span className={styles.dot} />
        <span className={styles.line} />
      </div>
    );
  }

  return <hr className={`${styles.solid} ${className}`} />;
}
