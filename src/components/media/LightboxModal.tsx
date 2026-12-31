import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useKeyboardNav } from '../../hooks/useKeyboardNav';
import type { MediaAsset } from '../../types/content';
import { mediaUrl } from '../../utils/mediaUrl';
import styles from './LightboxModal.module.css';

interface LightboxModalProps {
  items: MediaAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const [mediaFailed, setMediaFailed] = useState(false);
  const item = activeIndex !== null ? items[activeIndex] : null;
  const isOpen = item !== null;

  useEffect(() => {
    setMediaFailed(false);
  }, [item?.id]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const handlePrev = () => {
    if (activeIndex === null || items.length < 2) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (activeIndex === null || items.length < 2) return;
    onChangeIndex((activeIndex + 1) % items.length);
  };

  useKeyboardNav({
    active: isOpen,
    onEscape: onClose,
    onPrev: handlePrev,
    onNext: handleNext,
  });

  if (!isOpen || !item || activeIndex === null) return null;

  const PlaceholderIcon = item.kind === 'video' ? Film : ImageIcon;

  return createPortal(
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={item.title ?? item.alt}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.topBar}>
        <span className={styles.counter}>
          {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          className={styles.iconBtn}
          onClick={onClose}
          aria-label="Close viewer"
        >
          <X size={20} strokeWidth={1.5} />
        </button>
      </div>

      <div className={styles.stage}>
        {items.length > 1 && (
          <button
            type="button"
            className={styles.navBtn}
            onClick={handlePrev}
            aria-label="Previous item"
          >
            <ChevronLeft size={24} strokeWidth={1.4} />
          </button>
        )}

        <div className={styles.content}>
          <div className={styles.mediaArea}>
            {mediaFailed ? (
              <div className={styles.fallback}>
                <PlaceholderIcon size={28} strokeWidth={1.2} />
                <p className={styles.fallbackTitle}>Add your file to view it here</p>
                <code className={styles.fallbackPath}>public/{item.src}</code>
              </div>
            ) : item.kind === 'video' ? (
              <video
                key={item.id}
                src={mediaUrl(item.src)}
                poster={item.poster ? mediaUrl(item.poster) : undefined}
                controls
                playsInline
                preload="metadata"
                className={styles.video}
                onError={() => setMediaFailed(true)}
              />
            ) : (
              <img
                key={item.id}
                src={mediaUrl(item.src)}
                alt={item.alt}
                className={styles.image}
                onError={() => setMediaFailed(true)}
              />
            )}
          </div>

          <div className={styles.captionPanel}>
            {(item.date || item.location) && (
              <div className={styles.metaRow}>
                {item.date && <span>{item.date}</span>}
                {item.date && item.location && <span aria-hidden="true">·</span>}
                {item.location && <span>{item.location}</span>}
              </div>
            )}
            {item.title && <h3 className={styles.title}>{item.title}</h3>}
            {item.caption && <p className={styles.caption}>{item.caption}</p>}
            {item.handwrittenNote && <p className={styles.note}>{item.handwrittenNote}</p>}
            {items.length > 1 && (
              <div className={styles.mobileControls}>
                <button type="button" className={styles.mobileBtn} onClick={handlePrev}>
                  <ChevronLeft size={16} /> Prev
                </button>
                <button type="button" className={styles.mobileBtn} onClick={handleNext}>
                  Next <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {items.length > 1 && (
          <button
            type="button"
            className={styles.navBtn}
            onClick={handleNext}
            aria-label="Next item"
          >
            <ChevronRight size={24} strokeWidth={1.4} />
          </button>
        )}
      </div>
    </div>,
    document.body
  );
}
