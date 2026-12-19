import { GIFT_CONFIG } from '../config/gift';
import type { ScenePhase } from '../scene/FlowerSceneController';

interface HudControlsProps {
  phase: ScenePhase;
  audioPlaying: boolean;
  noteVisible: boolean;
  paused: boolean;
  onBloomToHeart: () => void;
  onSelectBouquet: () => void;
  onSelectGarden: () => void;
  onSelectHeart: () => void;
  onTogglePause: () => void;
  onToggleAudio: () => void;
  onToggleNote: () => void;
}

export function HudControls({
  phase,
  audioPlaying,
  noteVisible,
  paused,
  onBloomToHeart,
  onSelectBouquet,
  onSelectGarden,
  onSelectHeart,
  onTogglePause,
  onToggleAudio,
  onToggleNote,
}: HudControlsProps) {
  const inIntro = phase === 'intro';

  return (
    <>
      <header className="hud-top">
        {!inIntro && <span className="hud-dedication">{GIFT_CONFIG.dedication}</span>}
        <div className="hud-top-actions">
          {phase === 'heart' && (
            <button
              type="button"
              className="hud-icon-btn"
              onClick={onToggleNote}
              aria-pressed={noteVisible}
              aria-label={noteVisible ? 'Sembunyikan pesan' : 'Tampilkan pesan'}
            >
              {noteVisible ? 'Tutup Pesan' : 'Baca Pesan'}
            </button>
          )}
          {!inIntro && (
            <button
              type="button"
              className="hud-icon-btn"
              onClick={onToggleAudio}
              aria-pressed={audioPlaying}
              aria-label={audioPlaying ? 'Matikan musik' : 'Putar musik'}
            >
              {audioPlaying ? 'Musik: Nyala' : 'Musik: Mati'}
            </button>
          )}
          <button
            type="button"
            className="hud-icon-btn"
            onClick={onTogglePause}
            aria-pressed={paused}
            aria-label={paused ? 'Lanjutkan gerakan' : 'Jeda semua gerakan'}
          >
            {paused ? 'Lanjut Gerak' : 'Jeda Gerak'}
          </button>
        </div>
      </header>

      {!inIntro && (
      <nav className="hud-bottom" aria-label="Kontrol tampilan bunga">
        {phase === 'bouquet' && (
          <div className="hud-bouquet-bar">
            <p className="hud-hint">{GIFT_CONFIG.bouquetHint}</p>
            <button type="button" className="hud-primary-btn" onClick={onBloomToHeart}>
              Mekarkan Semua Bunga
            </button>
          </div>
        )}

        {(phase === 'garden' || phase === 'heart') && (
          <div className="hud-mode-switcher" role="group" aria-label="Pilih formasi bunga">
            <button
              type="button"
              className="hud-mode-btn"
              onClick={onSelectBouquet}
            >
              Kembali ke Buket
            </button>
            <button
              type="button"
              className={`hud-mode-btn ${phase === 'garden' ? 'is-active' : ''}`}
              aria-pressed={phase === 'garden'}
              onClick={onSelectGarden}
            >
              Taman
            </button>
            <button
              type="button"
              className={`hud-mode-btn ${phase === 'heart' ? 'is-active' : ''}`}
              aria-pressed={phase === 'heart'}
              onClick={onSelectHeart}
            >
              Love
            </button>
          </div>
          )}
        </nav>
      )}
    </>
  );
}
