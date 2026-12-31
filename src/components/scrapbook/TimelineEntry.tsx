import { useInView } from '../../hooks/useInView';
import type { MediaAsset, TimelineEntryData } from '../../types/content';
import { MediaFrame } from '../media/MediaFrame';
import styles from './TimelineEntry.module.css';

interface TimelineEntryProps {
  entry: TimelineEntryData;
  media?: MediaAsset;
  onSelectMedia?: (media: MediaAsset) => void;
}

export function TimelineEntry({ entry, media, onSelectMedia }: TimelineEntryProps) {
  const { ref, isVisible } = useInView<HTMLLIElement>();

  return (
    <li
      ref={ref}
      className={`${styles.entry} reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className={styles.dateCol}>
        <span className={styles.dateStamp}>{entry.date}</span>
      </div>

      <div className={styles.markerCol} aria-hidden="true">
        <span className={styles.dot} />
      </div>

      <div className={styles.bodyCol}>
        {entry.title && <h3 className={styles.title}>{entry.title}</h3>}
        <p className={styles.description}>{entry.description}</p>
        {media && (
          <button
            type="button"
            className={styles.photoBtn}
            onClick={() => onSelectMedia?.(media)}
            aria-label={`Open photo for ${entry.title || entry.date}`}
          >
            <MediaFrame item={media} placeholderAspect="landscape" className={styles.thumb} />
          </button>
        )}
      </div>
    </li>
  );
}
