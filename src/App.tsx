import { useMemo, useState } from 'react';
import { ArrowUp, Lock } from 'lucide-react';
import { getMediaById, relationshipData } from './data/relationshipData';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import { useInView } from './hooks/useInView';
import { useScrollProgress } from './hooks/useScrollProgress';
import type { MediaAsset } from './types/content';
import { BackToTop } from './components/layout/BackToTop';
import { ReadingProgress } from './components/layout/ReadingProgress';
import { SiteHeader } from './components/layout/SiteHeader';
import { LetterEnvelope } from './components/letter/LetterEnvelope';
import { LetterPaper } from './components/letter/LetterPaper';
import { LightboxModal } from './components/media/LightboxModal';
import { PhotoCard } from './components/media/PhotoCard';
import { VideoPlayerCard } from './components/media/VideoPlayerCard';
import { TimelineEntry } from './components/scrapbook/TimelineEntry';
import { ActionButton } from './components/ui/ActionButton';
import { HairlineRule } from './components/ui/HairlineRule';
import { SectionTransition } from './components/ui/SectionTransition';
import styles from './App.module.css';

export function App() {
  const { meta, opening, story, memories, teto, letter, media } = relationshipData;

  useDocumentTitle(`${meta.siteTitle} — ${meta.monogram}`);

  const [letterOpened, setLetterOpened] = useState(!meta.enableLetterSeal);
  const [lightboxItems, setLightboxItems] = useState<MediaAsset[]>(media);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const coverMedia = getMediaById(opening.coverMediaId);

  const galleryMemories = useMemo(
    () =>
      memories.mediaIds
        .map((id) => getMediaById(id))
        .filter((item): item is MediaAsset => item !== undefined),
    [memories.mediaIds]
  );

  const tetoVideos = useMemo(
    () =>
      teto.videoIds
        .map((id) => getMediaById(id))
        .filter((item): item is MediaAsset => item !== undefined),
    [teto.videoIds]
  );

  const videoAssets = useMemo(
    () => media.filter((item) => item.kind === 'video' && !teto.videoIds.includes(item.id)),
    [media, teto.videoIds]
  );

  const allPhotos = useMemo(
    () => media.filter((item) => item.kind === 'photo'),
    [media]
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openLightbox = (item: MediaAsset, pool: MediaAsset[] = allPhotos) => {
    const idx = pool.findIndex((m) => m.id === item.id);
    if (idx >= 0) {
      setLightboxItems(pool);
      setLightboxIndex(idx);
    } else {
      setLightboxItems([item]);
      setLightboxIndex(0);
    }
  };

  // Scroll-linked parallax refs for each colored section band
  const openingParallax = useScrollProgress<HTMLElement>();
  const storyParallax = useScrollProgress<HTMLElement>();
  const memoriesParallax = useScrollProgress<HTMLElement>();
  const videosParallax = useScrollProgress<HTMLElement>();
  const tetoParallax = useScrollProgress<HTMLElement>();
  const letterParallax = useScrollProgress<HTMLElement>();

  // Scroll-reveal triggers for full section contents
  const openingReveal = useInView<HTMLDivElement>();
  const storyReveal = useInView<HTMLDivElement>();
  const textBlocksReveal = useInView<HTMLDivElement>();
  const memoriesReveal = useInView<HTMLDivElement>();
  const videosReveal = useInView<HTMLDivElement>();
  const tetoReveal = useInView<HTMLDivElement>();
  const letterReveal = useInView<HTMLDivElement>();

  return (
    <div className={styles.app}>
      <ReadingProgress />
      <SiteHeader onBrandClick={() => scrollToSection('opening')} />

      <main>
        {/* 1. OPENING — "You and Me this year" */}
        <section
          id="opening"
          ref={openingParallax}
          className={`${styles.opening} ${styles.animatedBand} no-print`}
        >
          <span className={styles.parallaxOrb} aria-hidden="true" />
          <div className={`container ${styles.bandContent}`}>
            <div
              ref={openingReveal.ref}
              className={`${styles.coverFrame} reveal-group ${
                openingReveal.isVisible ? 'is-visible' : ''
              }`}
            >
              <div className={styles.coverInner}>
                <div className={styles.coverCopy}>
                  <h1 className={styles.heroTitle}>{opening.title}</h1>
                  <p className={styles.heroSubtitle}>{opening.subtitle}</p>
                  <div className={styles.heroActions}>
                    <ActionButton variant="primary" onClick={() => scrollToSection('story')}>
                      {opening.enterButtonLabel}
                    </ActionButton>
                  </div>
                </div>

                {coverMedia && (
                  <div className={styles.coverVisual}>
                    <PhotoCard item={coverMedia} onSelect={(m) => openLightbox(m)} />
                  </div>
                )}
              </div>

              {opening.dedicationLine && (
                <p className={styles.dedicationLine}>{opening.dedicationLine}</p>
              )}
            </div>
          </div>
        </section>

        <SectionTransition variant="blushToCream" />

        {/* 2. OUR STORY — Timeline + OBL Days + What we have overcome */}
        <section
          id="story"
          ref={storyParallax}
          className={`${styles.storySection} ${styles.animatedBand} no-print`}
        >
          <span className={styles.parallaxOrb} aria-hidden="true" />
          <div className={`container ${styles.bandContent}`}>
            <div
              ref={storyReveal.ref}
              className={`${styles.storyLayout} reveal-group ${
                storyReveal.isVisible ? 'is-visible' : ''
              }`}
            >
              <h2 className={styles.storyHeading}>{story.title}</h2>
              <ol className={styles.timeline}>
                {story.timeline.map((entry) => (
                  <TimelineEntry
                    key={entry.id}
                    entry={entry}
                    media={getMediaById(entry.mediaId)}
                    onSelectMedia={(m) => openLightbox(m)}
                  />
                ))}
              </ol>
            </div>

            <div className={styles.storyDivider}>
              <HairlineRule variant="ornament" />
            </div>

            <div ref={textBlocksReveal.ref} className={styles.textBlocks}>
              {story.textBlocks.map((block) => (
                <article
                  key={block.id}
                  className={`${styles.textBlock} ${
                    block.align === 'right'
                      ? `${styles.alignRight} reveal-right`
                      : `${styles.alignLeft} reveal-left`
                  } ${textBlocksReveal.isVisible ? 'is-visible' : ''}`}
                >
                  <h3 className={styles.textBlockTitle}>{block.title}</h3>
                  {block.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx} className={styles.textBlockBody}>
                      {paragraph}
                    </p>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>

        <SectionTransition variant="creamToBlush" />

        {/* 3. OUR MEMORIES — 6-photo balanced grid */}
        <section
          id="memories"
          ref={memoriesParallax}
          className={`${styles.memoriesSection} ${styles.animatedBand} no-print`}
        >
          <span className={styles.parallaxOrb} aria-hidden="true" />
          <div
            ref={memoriesReveal.ref}
            className={`container ${styles.bandContent} ${styles.sectionInner} reveal-group ${
              memoriesReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <div className={styles.memoriesHeader}>
              <h2 className={styles.sectionTitle}>{memories.title}</h2>
              {memories.subtitle && <p className={styles.sectionSubtitle}>{memories.subtitle}</p>}
            </div>

            <div
              className={`${styles.memoriesGrid} reveal-items ${
                memoriesReveal.isVisible ? 'is-visible' : ''
              }`}
            >
              {galleryMemories.map((item) => (
                <div
                  key={item.id}
                  className={
                    item.presentation === 'spread' ? styles.spreadSpan : styles.standardSpan
                  }
                >
                  <PhotoCard
                    item={item}
                    onSelect={(m) => openLightbox(m, galleryMemories)}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <SectionTransition variant="blushToCinema" />

        {/* 4. VIDEOS — Dark Burgundy Screening Room */}
        <section
          id="videos"
          ref={videosParallax}
          className={`${styles.videosSection} ${styles.animatedBand} no-print`}
        >
          <span className={styles.parallaxOrb} aria-hidden="true" />
          <div
            ref={videosReveal.ref}
            className={`container ${styles.bandContent} ${styles.videosInner} reveal-group ${
              videosReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <h2 className={styles.videosTitle}>You &amp; Animals are my favourite genre</h2>
            <div
              className={`${styles.videoGrid} reveal-items ${
                videosReveal.isVisible ? 'is-visible' : ''
              }`}
            >
              {videoAssets.map((video) => (
                <VideoPlayerCard key={video.id} item={video} />
              ))}
            </div>
          </div>
        </section>

        <SectionTransition variant="cinemaToCream" />

        {/* 5. TETO — Warm Cream Screening Corner (6 videos) */}
        <section
          id="teto"
          ref={tetoParallax}
          className={`${styles.tetoSection} ${styles.animatedBand} no-print`}
        >
          <span className={styles.parallaxOrb} aria-hidden="true" />
          <div
            ref={tetoReveal.ref}
            className={`container ${styles.bandContent} ${styles.tetoInner} reveal-group ${
              tetoReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <div className={styles.tetoHeader}>
              <h2 className={styles.tetoTitle}>{teto.title}</h2>
              <p className={styles.tetoSubtitle}>{teto.subtitle}</p>
            </div>
            <div
              className={`${styles.tetoGrid} reveal-items ${
                tetoReveal.isVisible ? 'is-visible' : ''
              }`}
            >
              {tetoVideos.map((video) => (
                <VideoPlayerCard key={video.id} item={video} />
              ))}
            </div>
          </div>
        </section>

        <SectionTransition variant="creamToBlushSoft" />

        {/* 6. A LETTER FOR YOU — Blush Stationery Band */}
        <section
          id="letter"
          ref={letterParallax}
          className={`${styles.letterSection} ${styles.animatedBand}`}
        >
          <span className={styles.parallaxOrb} aria-hidden="true" />
          <div
            ref={letterReveal.ref}
            className={`container ${styles.bandContent} reveal-group ${
              letterReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <div className={`${styles.letterHead} no-print`}>
              <h2 className={styles.letterTitle}>{letter.title}</h2>
              {letterOpened && meta.enableLetterSeal && (
                <div className={styles.letterActions}>
                  <ActionButton variant="ghost" onClick={() => setLetterOpened(false)}>
                    <Lock size={14} strokeWidth={1.5} /> Seal Again
                  </ActionButton>
                </div>
              )}
            </div>

            {!letterOpened ? (
              <LetterEnvelope
                title={letter.envelopeTitle}
                monogram={meta.monogram}
                buttonLabel={letter.envelopeButtonLabel}
                onOpen={() => setLetterOpened(true)}
              />
            ) : (
              <LetterPaper
                letter={letter}
                monogram={meta.monogram}
                onSelectMedia={(m) => openLightbox(m)}
              />
            )}
          </div>
        </section>
      </main>

      <footer className={`${styles.footer} no-print`}>
        <div className={`container ${styles.footerInner}`}>
          <span className={styles.footerBrand}>{meta.monogram}</span>
          <p className={styles.footerNote}>{meta.footerNote}</p>
          <button
            type="button"
            className={styles.footerTopBtn}
            onClick={() => scrollToSection('opening')}
          >
            Back to top <ArrowUp size={13} strokeWidth={1.6} />
          </button>
        </div>
      </footer>

      <BackToTop />

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
