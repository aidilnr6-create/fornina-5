import { useEffect } from 'react';
import { GIFT_CONFIG } from '../config/gift';

interface LoveNoteCardProps {
  visible: boolean;
  onClose: () => void;
}

export function LoveNoteCard({ visible, onClose }: LoveNoteCardProps) {
  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <aside className="love-note" role="region" aria-label="Pesan untuk Nina">
      <div className="love-note-header">
        <p className="love-note-eyebrow">{GIFT_CONFIG.heartMessage.eyebrow}</p>
        <button
          type="button"
          className="love-note-close"
          onClick={onClose}
          aria-label="Sembunyikan pesan"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <h2 className="love-note-headline">{GIFT_CONFIG.heartMessage.headline}</h2>
      <p className="love-note-body">{GIFT_CONFIG.heartMessage.body}</p>
    </aside>
  );
}
