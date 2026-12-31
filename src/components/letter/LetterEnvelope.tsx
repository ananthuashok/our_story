import { WaxSeal } from '../ui/WaxSeal';
import styles from './LetterEnvelope.module.css';

interface LetterEnvelopeProps {
  title: string;
  monogram: string;
  buttonLabel: string;
  onOpen: () => void;
}

export function LetterEnvelope({
  title,
  monogram,
  buttonLabel,
  onOpen,
}: LetterEnvelopeProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.envelope}>
        <div className={styles.flap} aria-hidden="true" />
        <div className={styles.innerFrame}>
          <h3 className={styles.recipient}>{title}</h3>

          <button type="button" className={styles.sealButton} onClick={onOpen}>
            <span className={styles.sealWrap}>
              <WaxSeal label={monogram} size="lg" />
            </span>
            <span className={styles.actionLabel}>{buttonLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
