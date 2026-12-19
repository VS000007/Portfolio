import React, { useEffect, useRef, useState } from 'react';
import { PROFILE, STORY_CHAPTERS } from './data/portfolioData';
import { PlanetScene } from './scene/PlanetScene';
import { CharacterIntro } from './components/CharacterIntro';
import { sound } from './audio/SoundManager';

export default function App() {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);

  // Two clean stages:
  // 'title'   -> Self-rotating cel-shaded globe with bold Hindi "नमस्ते" + golden BEGIN
  // 'journey' -> Animated scrolling open-world guided by Varnit's anime character
  const [stage, setStage] = useState('title');

  useEffect(() => {
    if (!containerRef.current) return;

    const planet = new PlanetScene(containerRef.current, STORY_CHAPTERS, {});
    sceneRef.current = planet;

    return () => {
      planet.dispose();
      sceneRef.current = null;
    };
  }, []);

  // The globe is fully covered during the journey, so don't render it then
  useEffect(() => {
    if (stage === 'journey') {
      sceneRef.current?.pause();
    } else {
      sceneRef.current?.resume();
    }
  }, [stage]);

  const handleBegin = () => {
    sound.start(); // browsers only allow sound after a click
    setStage('journey');
  };

  const handleExitToGlobe = () => {
    setStage('title');
  };

  return (
    <>
      {/* Continuously Self-Rotating 3D Cel-Shaded Globe */}
      <div ref={containerRef} className="canvas-wrap" />

      {/* Opening Screen — Pure Self-Rotating Globe + Hindi "नमस्ते" + Golden BEGIN */}
      {stage === 'title' && (
        <main className="hero-overlay">
          <div className="hero-sub-badge">
            <span className="hero-dot" />
            <span>
              {PROFILE.name} • {PROFILE.title}
            </span>
          </div>

          <div className="namaste-stage">
            <h1 className="namaste-title">{PROFILE.greeting}</h1>
          </div>

          <div className="hero-cta-wrap">
            <button className="btn-begin" onClick={handleBegin}>
              BEGIN
            </button>
          </div>
        </main>
      )}

      {/* Animated Scrolling Open-World Character Journey */}
      {stage === 'journey' && (
        <CharacterIntro
          profile={PROFILE}
          chapters={STORY_CHAPTERS}
          onExitToGlobe={handleExitToGlobe}
        />
      )}
    </>
  );
}
