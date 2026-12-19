import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioManager } from './audio/AudioManager';
import { HudControls } from './components/HudControls';
import { IntroOverlay } from './components/IntroOverlay';
import { LoveNoteCard } from './components/LoveNoteCard';
import { GIFT_CONFIG } from './config/gift';
import { FlowerSceneController, type ScenePhase } from './scene/FlowerSceneController';

export function App() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<FlowerSceneController | null>(null);
  const audioRef = useRef<AudioManager | null>(null);

  const [phase, setPhase] = useState<ScenePhase>('intro');
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [noteVisible, setNoteVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [sceneError, setSceneError] = useState<string | null>(null);

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    const audio = new AudioManager((state) => {
      setAudioPlaying(state.playing);
    });
    audioRef.current = audio;

    try {
      const controller = new FlowerSceneController(container, (nextPhase) => {
        setPhase(nextPhase);
        if (nextPhase === 'heart') {
          setNoteVisible(true);
        } else {
          setNoteVisible(false);
        }
      });
      controllerRef.current = controller;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Browser tidak mendukung WebGL2.';
      setSceneError(msg);
    }

    return () => {
      controllerRef.current?.dispose();
      controllerRef.current = null;
      audioRef.current?.dispose();
      audioRef.current = null;
    };
  }, []);

  // Keep the 3D scene in sync with the pause toggle
  useEffect(() => {
    controllerRef.current?.setPaused(paused);
  }, [paused]);

  // Any explicit act change resumes playback so the transition never appears stuck
  const resumeMotion = useCallback(() => {
    setPaused(false);
    controllerRef.current?.setPaused(false);
  }, []);

  const handleStart = useCallback(() => {
    resumeMotion();
    void audioRef.current?.start();
    controllerRef.current?.startExperience();
  }, [resumeMotion]);

  const handleBloomToHeart = useCallback(() => {
    resumeMotion();
    controllerRef.current?.triggerBloomToHeart();
  }, [resumeMotion]);

  const handleSelectBouquet = useCallback(() => {
    resumeMotion();
    controllerRef.current?.goToBouquet();
  }, [resumeMotion]);

  const handleSelectGarden = useCallback(() => {
    resumeMotion();
    controllerRef.current?.goToGarden();
  }, [resumeMotion]);

  const handleSelectHeart = useCallback(() => {
    resumeMotion();
    controllerRef.current?.goToHeart();
  }, [resumeMotion]);

  const handleTogglePause = useCallback(() => {
    setPaused((prev) => !prev);
  }, []);

  const handleToggleAudio = useCallback(() => {
    audioRef.current?.toggleMute();
  }, []);

  const handleToggleNote = useCallback(() => {
    setNoteVisible((prev) => !prev);
  }, []);

  return (
    <div className="app-shell" data-phase={phase}>
      <h1 className="sr-only">Buket bunga digital untuk Nina</h1>

      <main className="stage-main">
        <div
          ref={stageRef}
          className="flower-stage"
          role="img"
          aria-label="Buket bunga 3D interaktif untuk Nina"
        />

        {sceneError ? (
          <section className="error-fallback" role="alert">
            <p className="intro-dedication">{GIFT_CONFIG.dedication}</p>
            <h2 className="intro-title">{GIFT_CONFIG.heartMessage.headline}</h2>
            <p className="love-note-body">{GIFT_CONFIG.heartMessage.body}</p>
            <p className="error-detail">Tampilan 3D tidak dapat dimuat di perangkat ini ({sceneError}).</p>
          </section>
        ) : (
          <>
            <IntroOverlay visible={phase === 'intro'} onStart={handleStart} />

            <LoveNoteCard
              visible={phase === 'heart' && noteVisible}
              onClose={() => setNoteVisible(false)}
            />
          </>
        )}
      </main>

      {!sceneError && (
        <HudControls
          phase={phase}
          audioPlaying={audioPlaying}
          noteVisible={noteVisible}
          paused={paused}
          onBloomToHeart={handleBloomToHeart}
          onSelectBouquet={handleSelectBouquet}
          onSelectGarden={handleSelectGarden}
          onSelectHeart={handleSelectHeart}
          onTogglePause={handleTogglePause}
          onToggleAudio={handleToggleAudio}
          onToggleNote={handleToggleNote}
        />
      )}
    </div>
  );
}
export default App;
