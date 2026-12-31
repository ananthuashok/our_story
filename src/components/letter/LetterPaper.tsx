import { getMediaById } from '../../data/relationshipData';
import type { MediaAsset, RelationshipArchiveData } from '../../types/content';
import { MediaFrame } from '../media/MediaFrame';
import { HairlineRule } from '../ui/HairlineRule';
import { WaxSeal } from '../ui/WaxSeal';
import styles from './LetterPaper.module.css';

interface LetterPaperProps {
  letter: RelationshipArchiveData['letter'];
  monogram: string;
  onSelectMedia?: (media: MediaAsset) => void;
}

export function LetterPaper({ letter, monogram, onSelectMedia }: LetterPaperProps) {
  let firstParagraphSeen = false;
  const hasHeader = Boolean(letter.locationStamp || letter.dateStamp);
  const hasSignOff = Boolean(letter.closing || letter.signature);

  return (
    <article className={`${styles.sheet} print-letter-sheet`}>
      <div className={styles.innerBorder}>
        {hasHeader && (
          <header className={styles.header}>
            {letter.locationStamp && <span className={styles.stamp}>{letter.locationStamp}</span>}
            {letter.dateStamp && <span className={styles.stamp}>{letter.dateStamp}</span>}
          </header>
        )}

        {letter.salutation && <p className={styles.salutation}>{letter.salutation}</p>}

        <div className={styles.body}>
          {letter.blocks.map((block, index) => {
            if (block.type === 'break') {
              return (
                <div key={index} className={styles.breakWrap}>
                  <HairlineRule variant="ornament" />
                </div>
              );
            }

            if (block.type === 'photo') {
              const media = getMediaById(block.mediaId);
              if (!media) return null;
              return (
                <figure key={index} className={styles.photoFigure}>
                  <button
                    type="button"
                    className={styles.photoBtn}
                    onClick={() => onSelectMedia?.(media)}
                    aria-label={`View ${media.title ?? media.alt}`}
                  >
                    <MediaFrame item={media} placeholderAspect="landscape" />
                  </button>
                  {block.caption && (
                    <figcaption className={styles.photoCaption}>{block.caption}</figcaption>
                  )}
                </figure>
              );
            }

            if (!block.text) return null;
            const isFirst = !firstParagraphSeen;
            firstParagraphSeen = true;
            const shouldDropCap = isFirst && /^[A-Za-zÀ-ÿ]/.test(block.text.trim());

            return (
              <p
                key={index}
                className={`${styles.paragraph} ${shouldDropCap ? styles.dropCap : ''}`}
              >
                {block.text}
              </p>
            );
          })}
        </div>

        <footer
          className={styles.signatureBlock}
          style={!hasSignOff ? { justifyContent: 'center' } : undefined}
        >
          {hasSignOff && (
            <div className={styles.signOff}>
              {letter.closing && <p className={styles.closing}>{letter.closing}</p>}
              {letter.signature && <p className={styles.signature}>{letter.signature}</p>}
            </div>
          )}
          <WaxSeal label={monogram} size="sm" />
        </footer>

        <div className={styles.endRule} aria-hidden="true" />
      </div>
    </article>
  );
}
