import { useState } from 'react';
import { Film } from 'lucide-react';
import type { MediaAsset } from '../../types/content';
import { mediaUrl } from '../../utils/mediaUrl';
import styles from './VideoPlayerCard.module.css';

interface VideoPlayerCardProps {
  item: MediaAsset;
}

export function VideoPlayerCard({ item }: VideoPlayerCardProps) {
  const [videoMissing, setVideoMissing] = useState(false);
  const hasMeta = Boolean(item.title || item.caption || item.duration || item.date || item.location);

  return (
    <article className={styles.card}>
      <div className={styles.playerWrap}>
        {videoMissing ? (
          <div className={styles.fallback}>
            <Film size={26} strokeWidth={1.2} className={styles.icon} />
            <span className={styles.fallbackTitle}>Add your video to play it here</span>
            <code className={styles.fallbackPath}>public/{item.src}</code>
            {item.poster && (
              <span className={styles.posterHint}>Optional poster: public/{item.poster}</span>
            )}
          </div>
        ) : (
          <video
            src={mediaUrl(item.src)}
            poster={item.poster ? mediaUrl(item.poster) : undefined}
            controls
            playsInline
            preload="metadata"
            className={styles.video}
            onError={() => setVideoMissing(true)}
          >
            Your browser does not support video playback.
          </video>
        )}
      </div>

      {hasMeta && (
        <div className={styles.meta}>
          <div className={styles.topRow}>
            {item.title && <h3 className={styles.title}>{item.title}</h3>}
            {(item.duration || item.date) && (
              <div className={styles.stamps}>
                {item.duration && <span className={styles.stamp}>{item.duration}</span>}
                {item.date && <span className={styles.stamp}>{item.date}</span>}
              </div>
            )}
          </div>
          {item.caption && <p className={styles.caption}>{item.caption}</p>}
          {item.location && <p className={styles.location}>{item.location}</p>}
        </div>
      )}
    </article>
  );
}
