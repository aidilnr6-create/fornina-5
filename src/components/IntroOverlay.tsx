import { GIFT_CONFIG } from '../config/gift';

interface IntroOverlayProps {
  visible: boolean;
  onStart: () => void;
}

export function IntroOverlay({ visible, onStart }: IntroOverlayProps) {
  if (!visible) return null;

  return (
    <section className="intro-overlay" aria-label="Pembuka hadiah untuk Nina">
      <div className="intro-content">
        <p className="intro-dedication">{GIFT_CONFIG.dedication}</p>
        <h2 className="intro-title">{GIFT_CONFIG.introSubtitle}</h2>
        <button type="button" className="intro-cta" onClick={onStart}>
          {GIFT_CONFIG.introCta}
        </button>
      </div>
    </section>
  );
}
