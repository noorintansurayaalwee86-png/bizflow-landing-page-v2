import {
  Expand,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { DEMO_CONTENT, type DemoVideoItem } from '../data/siteContent';
import { Reveal } from './Reveal';

interface WebKitVideoElement extends HTMLVideoElement {
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
  webkitRequestFullscreen?: () => Promise<void> | void;
}

interface WebKitDocument extends Document {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
}

export function DemoSection() {
  const videoRefs = useRef<Record<string, WebKitVideoElement | null>>({});
  const containerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const expandedVideoRef = useRef<WebKitVideoElement | null>(null);
  const expandedCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const [playingMap, setPlayingMap] = useState<Record<string, boolean>>({});
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});
  const [fullscreenId, setFullscreenId] = useState<string | null>(null);
  const [expandedVideo, setExpandedVideo] = useState<{
    item: DemoVideoItem;
    startTime: number;
    autoPlay: boolean;
  } | null>(null);

  const pauseOtherVideos = useCallback((activeId: string) => {
    for (const [id, el] of Object.entries(videoRefs.current)) {
      if (id !== activeId && el && !el.paused) {
        el.pause();
      }
    }
  }, []);

  const handleTogglePlay = (id: string) => {
    const el = videoRefs.current[id];
    if (!el) return;
    if (el.paused) {
      pauseOtherVideos(id);
      void el.play();
    } else {
      el.pause();
    }
  };

  const handleToggleMute = (id: string) => {
    const el = videoRefs.current[id];
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setMutedMap((prev) => ({ ...prev, [id]: nextMuted }));
  };

  const handleOpenExpanded = (video: DemoVideoItem) => {
    const inlineEl = videoRefs.current[video.id];
    const startTime = inlineEl ? inlineEl.currentTime : 0;
    const wasPlaying = inlineEl ? !inlineEl.paused : false;
    pauseOtherVideos('__expanded__');
    if (inlineEl && !inlineEl.paused) {
      inlineEl.pause();
    }
    setExpandedVideo({ item: video, startTime, autoPlay: wasPlaying });
  };

  const handleCloseExpanded = useCallback(() => {
    if (expandedVideo && expandedVideoRef.current) {
      const inlineEl = videoRefs.current[expandedVideo.item.id];
      if (inlineEl) {
        inlineEl.currentTime = expandedVideoRef.current.currentTime;
      }
      expandedVideoRef.current.pause();
    }
    setExpandedVideo(null);
  }, [expandedVideo]);

  const handleToggleFullscreen = async (video: DemoVideoItem) => {
    const doc = document as WebKitDocument;
    const videoEl = videoRefs.current[video.id];
    const wrapperEl = containerRefs.current[video.id];
    if (!videoEl || !wrapperEl) return;

    const currentFs = document.fullscreenElement || doc.webkitFullscreenElement;
    if (currentFs) {
      try {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      } catch {
        setFullscreenId(null);
      }
      return;
    }

    try {
      if (wrapperEl.requestFullscreen) {
        await wrapperEl.requestFullscreen();
        setFullscreenId(video.id);
        return;
      }
      const webkitWrapper = wrapperEl as HTMLDivElement & {
        webkitRequestFullscreen?: () => Promise<void> | void;
      };
      if (webkitWrapper.webkitRequestFullscreen) {
        await webkitWrapper.webkitRequestFullscreen();
        setFullscreenId(video.id);
        return;
      }
      if (videoEl.webkitEnterFullscreen) {
        videoEl.webkitEnterFullscreen();
        setFullscreenId(video.id);
        return;
      }
    } catch {
      // Fallback to expanded modal view if native fullscreen is blocked (e.g. iframe policy)
    }

    handleOpenExpanded(video);
  };

  useEffect(() => {
    const doc = document as WebKitDocument;
    const syncFullscreen = () => {
      const activeFs = document.fullscreenElement || doc.webkitFullscreenElement;
      if (!activeFs) {
        setFullscreenId(null);
        return;
      }
      const matched = Object.entries(containerRefs.current).find(
        ([, el]) => el === activeFs,
      );
      setFullscreenId(matched ? matched[0] : null);
    };

    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
    };
  }, []);

  useEffect(() => {
    if (!expandedVideo) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCloseExpanded();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    expandedCloseBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [expandedVideo, handleCloseExpanded]);

  return (
    <section className="dark demo" id="demo">
      <div className="wrap">
        <Reveal className="head center" staggerIndex={0}>
          <span className="eyebrow">{DEMO_CONTENT.eyebrow}</span>
          <h2>{DEMO_CONTENT.heading}</h2>
          <p className="lead">{DEMO_CONTENT.lead}</p>
        </Reveal>

        <div className="demo-grid">
          {DEMO_CONTENT.videos.map((video: DemoVideoItem, idx: number) => {
            const hasEmbed = Boolean(video.embedUrl);
            const hasPlayableVideo = Boolean(video.videoUrl) && !failedMap[video.id];
            const isPlaying = Boolean(playingMap[video.id]);
            const isMuted = Boolean(mutedMap[video.id]);
            const isFs = fullscreenId === video.id;

            return (
              <Reveal
                key={video.id}
                as="article"
                className={`demo-card${video.isUltimate ? ' is-ultimate' : ''}`}
                staggerIndex={idx}
              >
                <div className="demo-card-head">
                  <span className={`demo-badge${video.isUltimate ? ' is-ultimate' : ''}`}>
                    {video.badge}
                  </span>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </div>

                {hasEmbed ? (
                  <div className="demo-player-wrap">
                    <div className="demo-media">
                      <iframe
                        src={video.embedUrl}
                        title={`Video demo ${video.title}`}
                        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ) : hasPlayableVideo ? (
                  <div
                    ref={(el) => {
                      containerRefs.current[video.id] = el;
                    }}
                    className={`demo-player-wrap${isFs ? ' is-fullscreen' : ''}`}
                  >
                    <div className="demo-media">
                      <video
                        ref={(el) => {
                          videoRefs.current[video.id] = el;
                        }}
                        src={video.videoUrl}
                        poster={video.posterSrc}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={`Video demo ${video.title}`}
                        onPlay={() => {
                          pauseOtherVideos(video.id);
                          setPlayingMap((prev) => ({ ...prev, [video.id]: true }));
                        }}
                        onPause={() =>
                          setPlayingMap((prev) => ({ ...prev, [video.id]: false }))
                        }
                        onEnded={() =>
                          setPlayingMap((prev) => ({ ...prev, [video.id]: false }))
                        }
                        onVolumeChange={(e) => {
                          const target = e.currentTarget;
                          setMutedMap((prev) => ({
                            ...prev,
                            [video.id]: target.muted || target.volume === 0,
                          }));
                        }}
                        onError={() =>
                          setFailedMap((prev) => ({ ...prev, [video.id]: true }))
                        }
                      />

                      {isFs ? (
                        <button
                          type="button"
                          className="demo-fs-exit"
                          onClick={() => void handleToggleFullscreen(video)}
                          aria-label={`Keluar skrin penuh ${video.title}`}
                        >
                          <X size={18} aria-hidden="true" />
                          Keluar Skrin Penuh
                        </button>
                      ) : null}
                    </div>

                    <div className="demo-controls">
                      <button
                        type="button"
                        className="demo-ctrl-btn"
                        onClick={() => handleTogglePlay(video.id)}
                        aria-label={
                          isPlaying
                            ? `Jeda video ${video.title}`
                            : `Mainkan video ${video.title}`
                        }
                      >
                        {isPlaying ? (
                          <>
                            <Pause size={15} aria-hidden="true" />
                            Jeda
                          </>
                        ) : (
                          <>
                            <Play size={15} aria-hidden="true" />
                            Mainkan
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        className="demo-ctrl-btn is-subtle"
                        onClick={() => handleToggleMute(video.id)}
                        aria-label={
                          isMuted
                            ? `Buka bunyi video ${video.title}`
                            : `Senyapkan video ${video.title}`
                        }
                      >
                        {isMuted ? (
                          <>
                            <VolumeX size={15} aria-hidden="true" />
                            Bunyi Mati
                          </>
                        ) : (
                          <>
                            <Volume2 size={15} aria-hidden="true" />
                            Bunyi Hidup
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        className="demo-ctrl-btn is-subtle"
                        onClick={() => handleOpenExpanded(video)}
                        aria-label={`Besarkan paparan video ${video.title}`}
                      >
                        <Expand size={15} aria-hidden="true" />
                        Besarkan
                      </button>

                      <button
                        type="button"
                        className="demo-ctrl-btn is-subtle"
                        onClick={() => void handleToggleFullscreen(video)}
                        aria-label={
                          isFs
                            ? `Keluar skrin penuh ${video.title}`
                            : `Skrin penuh ${video.title}`
                        }
                      >
                        {isFs ? (
                          <>
                            <Minimize2 size={15} aria-hidden="true" />
                            Keluar Skrin Penuh
                          </>
                        ) : (
                          <>
                            <Maximize2 size={15} aria-hidden="true" />
                            Skrin Penuh
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className={`ph demo-ph${video.isUltimate ? ' is-ultimate' : ''}`}>
                    <div className="play" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M6 4l14 8-14 8z" />
                      </svg>
                    </div>
                    <b>{video.placeholderLabel}</b>
                    <span>{video.placeholderNote}</span>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>

      {expandedVideo ? (
        <div
          className="lb-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Video demo ${expandedVideo.item.title}`}
          onClick={handleCloseExpanded}
        >
          <button
            ref={expandedCloseBtnRef}
            type="button"
            className="lb-close-top"
            aria-label="Tutup paparan video dibesarkan"
            onClick={(e) => {
              e.stopPropagation();
              handleCloseExpanded();
            }}
          >
            <X size={22} strokeWidth={2.25} aria-hidden="true" />
          </button>

          <div className="demo-modal-inner" onClick={(e) => e.stopPropagation()}>
            <div className="demo-modal-media">
              <video
                ref={expandedVideoRef}
                src={expandedVideo.item.videoUrl}
                poster={expandedVideo.item.posterSrc}
                controls
                playsInline
                autoPlay={expandedVideo.autoPlay}
                onLoadedMetadata={(e) => {
                  if (expandedVideo.startTime > 0) {
                    e.currentTarget.currentTime = expandedVideo.startTime;
                  }
                }}
              />
            </div>

            <div className="lb-bar">
              <p className="lb-caption">
                {expandedVideo.item.title} — {expandedVideo.item.badge}
              </p>
              <div className="lb-actions">
                <button
                  type="button"
                  className="lb-btn"
                  onClick={() => {
                    const el = expandedVideoRef.current;
                    if (!el) return;
                    if (el.requestFullscreen) {
                      void el.requestFullscreen();
                    } else if (el.webkitEnterFullscreen) {
                      el.webkitEnterFullscreen();
                    }
                  }}
                >
                  <Maximize2 size={15} aria-hidden="true" />
                  Skrin Penuh
                </button>
                <button
                  type="button"
                  className="lb-btn lb-btn-close"
                  onClick={handleCloseExpanded}
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
