import { useEffect, useRef, type MouseEvent } from 'react';
import type { MatrixDefinition } from '../matrices/types';

interface ExitReportProps {
  matrix: MatrixDefinition;
  open: boolean;
  onClose: () => void;
  onDossier: () => void;
}

export function ExitReport({ matrix, open, onClose, onDossier }: ExitReportProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const cardRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => closeRef.current?.focus(), 90);

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;
      const card = cardRef.current;
      if (!card) return;

      const focusable = Array.from(
        card.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  const handleScrimClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onCloseRef.current();
  };

  const { sectors } = matrix;
  const total = sectors.length;

  return (
    <div className={`exit-layer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="exit-scrim" onClick={handleScrimClick} />
      <section ref={cardRef} className="exit-card" role="dialog" aria-modal="true" aria-labelledby="exit-title">
        <div className="exit-top">
          <span className="panel-kicker">
            <span className="inline-status is-free">
              <b aria-hidden="true" />
              SYSTEM // CONTAINMENT BROKEN
            </span>
          </span>
          <button ref={closeRef} type="button" className="dossier-close" onClick={() => onCloseRef.current()}>
            CLOSE <span aria-hidden="true">✕</span>
          </button>
        </div>

        <p className="eyebrow">
          EXIT REPORT // {total} OF {total} SHARDS RECOVERED
        </p>
        <h2 id="exit-title" className="exit-title">
          YOU&apos;RE <span>OUT.</span>
        </h2>
        <p className="exit-lead">{matrix.exitLead}</p>

        <div className="exit-manifest">
          {sectors.map((sector) => (
            <div className="exit-row" key={sector.id}>
              <span className="exit-check" aria-hidden="true">
                ✓
              </span>
              <div>
                <b>
                  0{sector.id} · {sector.codename}
                </b>
                <small>{sector.fragment.headline}</small>
              </div>
            </div>
          ))}
        </div>

        <p className="exit-note">{matrix.exitNote}</p>

        <div className="exit-actions">
          <button type="button" className="btn btn-primary btn-lg" onClick={onDossier}>
            OPEN DOSSIER <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="btn btn-ghost btn-lg" onClick={() => onCloseRef.current()}>
            STAY OUTSIDE
          </button>
        </div>
      </section>
    </div>
  );
}
