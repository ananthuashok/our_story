import styles from './WaxSeal.module.css';

interface WaxSealProps {
  label?: string;
  size?: 'sm' | 'lg';
}

export function WaxSeal({ label = '&', size = 'lg' }: WaxSealProps) {
  const display = label.replace(/[\[\]]/g, '').trim() || '&';
  const shortText = display.length <= 5 ? display : '&';

  return (
    <span className={`${styles.seal} ${styles[size]}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className={styles.svg}>
        <path
          d="M50 4 C64 5, 76 11, 86 22 C95 33, 97 47, 94 61 C90 76, 80 87, 65 93 C51 98, 36 96, 23 88 C11 80, 5 66, 4 51 C4 36, 11 22, 23 13 C32 7, 40 4, 50 4 Z"
          fill="var(--color-crimson)"
        />
        <circle
          cx="50"
          cy="50"
          r="35"
          fill="none"
          stroke="#f3e4e7"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <circle
          cx="50"
          cy="50"
          r="31"
          fill="none"
          stroke="#540a16"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <text
          x="50"
          y={shortText.length > 2 ? '55' : '58'}
          textAnchor="middle"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontStyle="italic"
          fontSize={shortText.length > 2 ? '20' : '30'}
          letterSpacing="1"
          fill="#fffbfb"
        >
          {shortText}
        </text>
      </svg>
    </span>
  );
}
