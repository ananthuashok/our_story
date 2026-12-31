import type { MediaAsset } from '../../types/content';
import { MediaFrame } from './MediaFrame';
import styles from './PhotoCard.module.css';

interface PhotoCardProps {
  item: MediaAsset;
  onSelect?: (item: MediaAsset) => void;
  className?: string;
}

export function PhotoCard({ item, onSelect, className = '' }: PhotoCardProps) {
  const presentation = item.presentation ?? 'editorial';
  const tiltStyle =
    item.tilt && presentation === 'polaroid'
      ? { transform: `rotate(${item.tilt}deg)` }
      : undefined;

  const placeholderAspect =
    presentation === 'spread'
      ? 'wide'
      : presentation === 'polaroid'
        ? 'square'
        : 'landscape';

  const hasCaptionContent = Boolean(
    (presentation === 'polaroid' && item.handwrittenNote) ||
      item.title ||
      (item.caption && presentation !== 'polaroid') ||
      item.date ||
      item.location
  );

  const cardContent = (
    <figure className={`${styles.card} ${styles[presentation]} ${className}`} style={tiltStyle}>
      {presentation === 'polaroid' && <span className={styles.tape} aria-hidden="true" />}

      {presentation === 'film' && (
        <div className={styles.filmRail} aria-hidden="true">
          <span className={styles.sprockets} />
          <span className={styles.filmCode}>{item.frameCode ?? '00A'}</span>
          <span className={styles.sprockets} />
        </div>
      )}

      <div className={styles.imageWrap}>
        <MediaFrame item={item} placeholderAspect={placeholderAspect} className={styles.media} />
      </div>

      {presentation === 'film' && (
        <div className={styles.filmRail} aria-hidden="true">
          <span className={styles.sprockets} />
          <span className={styles.filmCode}>{item.date ?? 'ARCHIVE'}</span>
          <span className={styles.sprockets} />
        </div>
      )}

      {hasCaptionContent && (
        <figcaption className={styles.captionBlock}>
          {presentation === 'polaroid' && item.handwrittenNote ? (
            <p className={styles.handwritten}>{item.handwrittenNote}</p>
          ) : (
            item.title && <p className={styles.title}>{item.title}</p>
          )}

          {item.caption && presentation !== 'polaroid' && (
            <p className={styles.caption}>{item.caption}</p>
          )}

          {(item.date || item.location) && (
            <div className={styles.metaRow}>
              {item.date && <span className={styles.dateStamp}>{item.date}</span>}
              {item.location && <span className={styles.location}>{item.location}</span>}
            </div>
          )}
        </figcaption>
      )}
    </figure>
  );

  if (!onSelect) return cardContent;

  return (
    <button
      type="button"
      className={styles.trigger}
      onClick={() => onSelect(item)}
      aria-label={`Open ${item.title ?? item.alt} in full-screen viewer`}
    >
      {cardContent}
    </button>
  );
}
