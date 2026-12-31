import { useState } from 'react';
import { Film, Image as ImageIcon } from 'lucide-react';
import type { MediaAsset } from '../../types/content';
import { mediaUrl } from '../../utils/mediaUrl';
import styles from './MediaFrame.module.css';

interface MediaFrameProps {
  item: MediaAsset;
  placeholderAspect?: 'portrait' | 'landscape' | 'square' | 'wide';
  preserveAspect?: boolean;
  className?: string;
  eager?: boolean;
}

export function MediaFrame({
  item,
  placeholderAspect = 'landscape',
  preserveAspect = true,
  className = '',
  eager = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const src = item.kind === 'video' && item.poster ? mediaUrl(item.poster) : mediaUrl(item.src);
  const showPlaceholder = failed || (item.kind === 'video' && !item.poster);
  const useFixedBox = showPlaceholder || !preserveAspect || !loaded;

  const PlaceholderIcon = item.kind === 'video' ? Film : ImageIcon;

  return (
    <div
      className={`${styles.frame} ${
        useFixedBox ? styles[placeholderAspect] : styles.natural
      } ${className}`}
    >
      {showPlaceholder ? (
        <div className={styles.placeholder}>
          <PlaceholderIcon size={22} strokeWidth={1.2} className={styles.icon} />
          <span className={styles.label}>
            {item.kind === 'video' ? 'Video clip' : 'Photograph'}
          </span>
          <code className={styles.path}>public/{item.src}</code>
        </div>
      ) : (
        <img
          src={src}
          alt={item.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={loaded && preserveAspect ? styles.mediaNatural : styles.mediaCover}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
