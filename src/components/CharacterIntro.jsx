import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { VarnitGuideRig } from './VarnitGuideRig';
import { DetailModal } from './DetailModal';

/**
 * True Continuous Side-Scrolling Open-World Portfolio Engine
 *
 * Instead of swapping static images, all 6 painted landmark scenes sit
 * side-by-side along one continuous cobblestone road. As Varnit walks from
 * Stop 01 (About Me) → Stop 02 (Institution) → Stop 03 (Projects/GitHub) →
 * Stop 04 (Skills) → Stop 05 (Experience) → Stop 06 (Connect), a smooth
 * 60fps requestAnimationFrame camera glides down the road with multi-layer
 * parallax (painted panorama, wooden fences, stone path, mile signposts,
 * foreground grass, sakura petals & golden sunbeams).
 *
 * Clicking any chapter card, preview button, or roadside signpost opens the
 * interactive cascading DetailModal (e.g., falling GitHub project cards!).
 */
export function CharacterIntro({ profile, chapters, onExitToGlobe }) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isWalking, setIsWalking] = useState(false);
  const [walkDir, setWalkDir] = useState(1);
  const [autoPlay, setAutoPlay] = useState(true);
  const [voiceOn, setVoiceOn] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [openDeckId, setOpenDeckId] = useState(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });

  const chapter = chapters[chapterIndex];
  const openChapter = chapters.find((c) => c.id === openDeckId) || null;

  // Refs for jitter-free 60fps camera tracking (zero React re-renders per frame!)
  const currentPosRef = useRef(0);
  const targetPosRef = useRef(0);
  const isWalkingRef = useRef(false);
  const panoramaRef = useRef(null);
  const fenceRef = useRef(null);
  const roadRef = useRef(null);
  const signsRef = useRef(null);
  const fgGrassRef = useRef(null);
  const skyMotesRef = useRef(null);
  const minimapFillRef = useRef(null);
  const minimapPinRef = useRef(null);

  // Update camera target whenever chapter changes
  useEffect(() => {
    const prevTarget = targetPosRef.current;
    targetPosRef.current = chapterIndex;
    if (chapterIndex !== prevTarget) {
      setWalkDir(chapterIndex > prevTarget ? 1 : -1);
    }
  }, [chapterIndex]);

  // Continuous 60fps parallax scrolling engine
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const diff = targetPosRef.current - currentPosRef.current;
      // Calm, natural strolling speed — takes ~2.8s per chapter so the open world glides gently!
      const maxSpeed = 0.36; // chapters per second
      const easedStep = diff * (1 - Math.exp(-1.7 * dt));
      const step = Math.abs(easedStep) > maxSpeed * dt ? Math.sign(diff) * maxSpeed * dt : easedStep;
      currentPosRef.current += step;

      if (Math.abs(targetPosRef.current - currentPosRef.current) < 0.003) {
        currentPosRef.current = targetPosRef.current;
      }

      const pos = currentPosRef.current;
      const walkingNow = Math.abs(targetPosRef.current - pos) > 0.012;
      if (walkingNow !== isWalkingRef.current) {
        isWalkingRef.current = walkingNow;
        setIsWalking(walkingNow);
      }

      // Compute exact pixel/viewport shifts for true multi-layer parallax
      const vw = window.innerWidth;
      const roadPx = pos * vw * 0.96;

      if (panoramaRef.current) {
        // Painted landmarks glide smoothly behind Varnit (1 viewport per landmark)
        panoramaRef.current.style.transform = `translate3d(${-pos * 100}vw, 0, 0)`;
      }
      if (fenceRef.current) {
        fenceRef.current.style.backgroundPositionX = `${-roadPx * 0.88}px`;
      }
      if (roadRef.current) {
        // Exact 1.0x road speed directly beneath Varnit's sneakers!
        roadRef.current.style.backgroundPositionX = `${-roadPx}px`;
      }
      if (signsRef.current) {
        signsRef.current.style.transform = `translate3d(${-pos * 100}vw, 0, 0)`;
      }
      if (fgGrassRef.current) {
        fgGrassRef.current.style.backgroundPositionX = `${-roadPx * 1.24}px`;
      }
      if (skyMotesRef.current) {
        skyMotesRef.current.style.transform = `translate3d(${-pos * 65}px, 0, 0)`;
      }

      // Update compact road minimap directly on GPU without re-rendering React
      const pct = `${(pos / Math.max(1, chapters.length - 1)) * 100}%`;
      if (minimapFillRef.current) {
        minimapFillRef.current.style.width = pct;
      }
      if (minimapPinRef.current) {
        minimapPinRef.current.style.left = pct;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [chapters.length]);

  // Pre-seed drifting sakura petals & golden sunlit pollen
  const petals = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 4) % 98}%`,
        top: `${(i * 11 + 5) % 80}%`,
        size: 6 + (i % 4) * 3,
        delay: `${(i * 0.55) % 7}s`,
        duration: `${6 + (i % 5) * 1.6}s`,
        isSakura: i % 3 === 0,
      })),
    []
  );

  // Subtle live cursor gaze + gentle vertical breathing feel
  useEffect(() => {
    const onMove = (e) => {
      setGaze({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Keyboard navigation (← / → arrows) when modal is closed
  useEffect(() => {
    if (openDeckId) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        setChapterIndex((prev) => Math.min(chapters.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setChapterIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openDeckId, chapters.length]);

  // Optional spoken narration
  useEffect(() => {
    if (!voiceOn || isWalking || openDeckId || !chapter) {
      window.speechSynthesis?.cancel();
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(chapter.dialogue);
      utter.rate = 0.96;
      window.speechSynthesis.speak(utter);
    }
    return () => window.speechSynthesis?.cancel();
  }, [voiceOn, isWalking, openDeckId, chapter]);

  // Typewriter narration synced with Varnit's lip-sync mouth
  useEffect(() => {
    if (isWalking || !chapter) {
      setDisplayedText('');
      setIsTyping(false);
      return;
    }
    let i = 0;
    const text = chapter.dialogue;
    setDisplayedText('');
    setIsTyping(true);
    const timer = setInterval(() => {
      i++;
      setDisplayedText(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(timer);
        setIsTyping(false);
      }
    }, 20);
    return () => clearInterval(timer);
  }, [isWalking, chapter]);

  // Auto-advance down the road when modal is closed
  useEffect(() => {
    if (!autoPlay || isWalking || isTyping || openDeckId) return;
    if (chapterIndex >= chapters.length - 1) return;
    const nextTimer = setTimeout(() => {
      setChapterIndex((prev) => prev + 1);
    }, 5600);
    return () => clearTimeout(nextTimer);
  }, [autoPlay, isWalking, isTyping, openDeckId, chapterIndex, chapters.length]);

  const handleNext = () => {
    if (isTyping) {
      setDisplayedText(chapter.dialogue);
      setIsTyping(false);
      return;
    }
    if (chapterIndex < chapters.length - 1) {
      setChapterIndex((prev) => prev + 1);
    } else {
      setOpenDeckId(chapter.id);
    }
  };

  const handlePrev = () => {
    if (chapterIndex > 0) {
      setChapterIndex((prev) => prev - 1);
    }
  };

  const handleOpenDeck = (id) => {
    setAutoPlay(false);
    setOpenDeckId(id);
  };

  return (
    <div className={`road-world ${isWalking ? 'is-walking' : 'is-stopped'}`}>
      {/* LAYER 1: Continuous Side-Scrolling Painted Landmark Panorama */}
      <div className="panorama-viewport" aria-hidden="true">
        <div
          ref={panoramaRef}
          className="panorama-strip"
          style={{ width: `${chapters.length * 100}vw` }}
        >
          {chapters.map((c) => (
            <div key={c.id} className="panorama-panel">
              <img src={c.bg} alt="" className="panorama-img" />
              <div className="panorama-blend-seam" />
            </div>
          ))}
        </div>
        <div className="world-bg-sunbeam" />
      </div>

      {/* LAYER 2: Drifting Sakura Petals & Sunlit Pollen Motes */}
      <div ref={skyMotesRef} className="world-motes-parallax" aria-hidden="true">
        {petals.map((p) => (
          <span
            key={p.id}
            className={p.isSakura ? 'world-petal' : 'world-mote'}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.isSakura ? p.size * 0.72 : p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* LAYER 3: Scrolling Wooden Countryside Fence (0.88x Parallax) */}
      <div ref={fenceRef} className="road-fence-layer" aria-hidden="true" />

      {/* LAYER 4: Continuous Scrolling Cobblestone Road Under Varnit's Feet (1.0x!) */}
      <div ref={roadRef} className="road-surface-layer" aria-hidden="true" />

      {/* LAYER 5: Interactive Roadside Wooden Mile Signposts (Click to Open Cards!) */}
      <div
        ref={signsRef}
        className="road-signs-strip"
        style={{ width: `${chapters.length * 100}vw` }}
      >
        {chapters.map((c, idx) => (
          <div key={c.id} className="road-sign-slot">
            <button
              className="road-signpost"
              onClick={() => {
                setChapterIndex(idx);
                handleOpenDeck(c.id);
              }}
              title={`Open ${c.label} cards`}
            >
              <div className="sign-board" style={{ borderColor: '#231c18' }}>
                <span className="sign-dot" style={{ backgroundColor: c.color }} />
                <span>{c.badge} {c.signText}</span>
              </div>
              <div className="sign-post-wood" />
            </button>
          </div>
        ))}
      </div>

      {/* Varnit Physically Walking Right On The Cobblestone Road (Full Shoes Visible!) */}
      <div className="road-actor-anchor">
        <VarnitGuideRig
          isWalking={isWalking}
          isTalking={isTyping && !openDeckId}
          isPresenting={!isWalking && !openDeckId}
          direction={walkDir}
          gaze={gaze}
        />
      </div>

      {/* LAYER 6: Foreground Grass & Wildflowers (1.24x Parallax Depth!) */}
      <div ref={fgGrassRef} className="road-fg-grass" aria-hidden="true" />

      {/* TOP NAVIGATION HUD */}
      <header className="world-hud-top">
        <div className="world-brand">
          <div className="world-brand-name">{profile.name}</div>
          <div className="world-brand-role">{profile.title}</div>
        </div>

        <nav className="world-chapter-nav" aria-label="Road chapters">
          {chapters.map((c, idx) => (
            <button
              key={c.id}
              className={`chapter-pill ${idx === chapterIndex ? 'active' : ''}`}
              onClick={() => setChapterIndex(idx)}
            >
              <span className="chapter-dot" style={{ backgroundColor: c.color }} />
              <span>{c.label}</span>
            </button>
          ))}
        </nav>

        <div className="world-controls">
          <button
            className={`hud-btn ${voiceOn ? 'btn-auto-on' : ''}`}
            onClick={() => setVoiceOn((v) => !v)}
            title="Toggle spoken guide voice"
          >
            {voiceOn ? <Volume2 size={14} strokeWidth={2.8} /> : <VolumeX size={14} strokeWidth={2.8} />}
            {voiceOn ? 'Voice: ON' : 'Voice'}
          </button>
          <button
            className={`hud-btn ${autoPlay ? 'btn-auto-on' : ''}`}
            onClick={() => setAutoPlay((v) => !v)}
          >
            {autoPlay ? <Pause size={14} strokeWidth={2.8} /> : <Play size={14} strokeWidth={2.8} />}
            {autoPlay ? 'Auto: ON' : 'Auto: OFF'}
          </button>
          <button className="hud-btn" onClick={onExitToGlobe}>
            <RotateCcw size={14} strokeWidth={2.8} />
            Globe
          </button>
        </div>
      </header>

      {/* Compact Road Progress Minimap */}
      <div className="road-minimap" aria-hidden="true">
        <div className="road-minimap-track">
          <div ref={minimapFillRef} className="road-minimap-fill" style={{ width: '0%' }} />
          <div ref={minimapPinRef} className="road-minimap-pin" style={{ left: '0%' }} />
        </div>
      </div>

      {/* CLICKABLE FLOATING PREVIEW CARD (Opens Cascading Card Deck!) */}
      {!isWalking && !openDeckId && (
        <aside
          className="stop-card clickable-card"
          key={chapter.id}
          onClick={() => handleOpenDeck(chapter.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleOpenDeck(chapter.id)}
        >
          <div className="stop-card-top-row">
            <div className="stop-card-tag" style={{ backgroundColor: chapter.color }}>
              <span>{chapter.badge}</span>
              <span>•</span>
              <span>{chapter.label.toUpperCase()}</span>
            </div>
            <span className="stop-card-hint">Click to Expand</span>
          </div>

          <div className="stop-card-hindi">
            {chapter.hindi} • {chapter.landmark}
          </div>

          <ul className="stop-card-list">
            {chapter.highlights.map((item, i) => (
              <li
                key={i}
                style={{ animationDelay: `${0.08 + i * 0.09}s` }}
                className="stop-card-item-anim"
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Compact GitHub Contribution Heatmap Preview right on the Projects card */}
          {chapter.id === 'projects' && (
            <div className="mini-gh-heatmap" aria-hidden="true">
              <div className="mini-gh-meta">
                <span>main • activity preview</span>
                <span className="mini-gh-dot-label">● Active</span>
              </div>
              <div className="mini-gh-grid">
                {[0, 2, 3, 1, 4, 2, 3, 0, 2, 4, 3, 2, 1, 3, 2, 4, 4, 2, 0, 3, 2, 1, 3, 4, 2, 1, 2, 3].map(
                  (lvl, i) => (
                    <span key={i} className={`gh-cell lvl-${lvl}`} />
                  )
                )}
              </div>
            </div>
          )}

          <button
            className="stop-card-cta"
            style={{ backgroundColor: chapter.color }}
            onClick={(e) => {
              e.stopPropagation();
              handleOpenDeck(chapter.id);
            }}
          >
            <Layers size={16} strokeWidth={2.6} />
            {chapter.ctaLabel}
          </button>
        </aside>
      )}

      {/* SLEEK COMPACT BOTTOM DIALOGUE BAR (Leaves Full Road & Varnit's Shoes Visible!) */}
      <div className="dialogue-dock">
        <div className="dialogue-speaker">{profile.name.toUpperCase()}</div>
        <div className="dialogue-box compact">
          <div className="dialogue-left">
            <p className="dialogue-text">
              {isWalking
                ? `Walking to ${chapter.landmark} (${chapter.label})...`
                : displayedText}
            </p>
            {autoPlay && !isWalking && !isTyping && !openDeckId && chapterIndex < chapters.length - 1 && (
              <div className="dialogue-timer-track">
                <div className="dialogue-timer-fill" key={`timer-${chapterIndex}`} />
              </div>
            )}
          </div>

          <div className="dialogue-actions">
            <button
              className="dialogue-arrow-btn"
              onClick={handlePrev}
              disabled={chapterIndex === 0}
              aria-label="Walk back"
            >
              <ChevronLeft size={20} strokeWidth={3} />
            </button>
            <button
              className="dialogue-next-btn"
              onClick={handleNext}
              aria-label={chapterIndex < chapters.length - 1 ? 'Walk forward' : 'Open contact cards'}
            >
              <ChevronRight size={22} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>

      {/* CASCADING INTERACTIVE CARD DECK MODAL (Falling GitHub Project Cards, etc.!) */}
      <DetailModal
        chapter={openChapter}
        chapters={chapters}
        onClose={() => setOpenDeckId(null)}
        onNavigateChapter={(id) => {
          const nextIdx = chapters.findIndex((c) => c.id === id);
          if (nextIdx !== -1) setChapterIndex(nextIdx);
          setOpenDeckId(id);
        }}
      />
    </div>
  );
}
