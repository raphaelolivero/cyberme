import { useEffect, useRef, type MouseEvent } from 'react';
import type { MatrixDefinition } from '../matrices/types';

interface DossierProps {
  matrix: MatrixDefinition;
  open: boolean;
  solvedIds: number[];
  onClose: () => void;
}

export function Dossier({ matrix, open, solvedIds, onClose }: DossierProps) {
  const { knownFacts, pendingMemories, sectors, subject } = matrix;
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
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
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  const solvedCount = solvedIds.length;
  const allClear = solvedCount === sectors.length;
  const [firstName, ...restName] = subject.name.split(' ');
  const lastName = restName.join(' ');

  const signalFact =
    solvedCount === 0
      ? {
          headline: 'Still inside the grid',
          body: 'No sectors breached yet. The dossier is readable anyway — the escape is just for fun.',
        }
      : allClear
        ? {
            headline: 'Containment broken',
            body: `All ${sectors.length} sectors breached. The supplied file is open; selected work and the uplink are still awaiting.`,
          }
        : {
            headline: `${solvedCount} of ${sectors.length} sectors breached`,
            body: 'The grid is still holding, but the door is getting closer.',
          };

  const handleScrimClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onCloseRef.current();
  };

  return (
    <div className={`dossier-layer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="dossier-scrim" onClick={handleScrimClick} />
      <aside
        className="dossier"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
        ref={panelRef}
      >
        <div className="dossier-top">
          <span className="panel-kicker">SUBJECT FILE // {subject.fileCode}</span>
          <button ref={closeRef} type="button" className="dossier-close" onClick={() => onCloseRef.current()}>
            CLOSE <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div className="dossier-head">
          <p className="eyebrow">DOSSIER // KNOWN FRAGMENTS ONLY</p>
          <h2 id="dossier-title">
            {firstName} <span>{lastName}</span>
          </h2>
          <div className="dossier-meta">
            <span>{subject.role}</span>
            <i aria-hidden="true" />
            <span>{subject.id}</span>
            <i aria-hidden="true" />
            <span className={`inline-status ${allClear ? 'is-free' : ''}`}>
              <b aria-hidden="true" />
              {allClear ? 'OUT OF BOUNDS' : 'CONTAINED'}
            </span>
          </div>
          <p className="dossier-tagline">{allClear ? subject.taglineFree : subject.taglineContained}</p>
          <blockquote className="dossier-motto">
            <span className="mini-label">PERSONAL MOTTO</span>
            <p>{subject.motto}</p>
          </blockquote>
        </div>

        <div className="dossier-run">
          <div>
            <span className="mini-label">ESCAPE RUN</span>
            <strong>
              {solvedCount} / {sectors.length} sectors cleared
            </strong>
          </div>
          <div className="run-cells" aria-label={`${solvedCount} of ${sectors.length} sectors cleared`}>
            {sectors.map((sector) => {
              const done = solvedIds.includes(sector.id);
              return (
                <span
                  key={sector.id}
                  className={done ? 'is-done' : ''}
                  title={`Sector 0${sector.id} — ${sector.codename}`}
                >
                  {done ? '✓' : `0${sector.id}`}
                </span>
              );
            })}
          </div>
        </div>

        <section className="dossier-section" aria-labelledby="known-heading">
          <div className="section-head">
            <h3 id="known-heading">KNOWN FRAGMENTS</h3>
            <span>{knownFacts.length + 1} signals</span>
          </div>

          <div className="fact-list">
            {knownFacts.map((fact) => (
              <article className="fact-card" key={fact.index}>
                <div className="fact-index" aria-hidden="true">
                  {fact.index}
                </div>
                <div className="fact-body">
                  <span className="fact-label">{fact.label}</span>
                  <h4>{fact.headline}</h4>
                  {fact.body && <p>{fact.body}</p>}
                  {fact.bullets && (
                    <ul className="fact-bullets">
                      {fact.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {fact.tags && (
                    <div className="tag-row">
                      {fact.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}

            <article className="fact-card fact-card-signal">
              <div className="fact-index" aria-hidden="true">
                {String(knownFacts.length + 1).padStart(2, '0')}
              </div>
              <div className="fact-body">
                <span className="fact-label">CURRENT SIGNAL</span>
                <h4>{signalFact.headline}</h4>
                <p>{signalFact.body}</p>
                <div className="tag-row">
                  {sectors.map((sector) => (
                    <span key={sector.id} className={solvedIds.includes(sector.id) ? 'tag-done' : 'tag-pending'}>
                      {solvedIds.includes(sector.id) ? '✓' : '·'} 0{sector.id} {sector.codename.toLowerCase()}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="dossier-section" aria-labelledby="pending-heading">
          <div className="section-head">
            <h3 id="pending-heading">AWAITING UPLINK</h3>
            <span>not invented</span>
          </div>
          <p className="section-note">
            Only supplied or verified fragments appear above. Nothing here is guessed or padded — the remaining
            memories stay sealed until the next uplink from {subject.shortName}.
          </p>
          <div className="pending-list">
            {pendingMemories.map((memory) => (
              <div className="pending-card" key={memory.index}>
                <span className="pending-index" aria-hidden="true">
                  {memory.index}
                </span>
                <div>
                  <h4>{memory.label}</h4>
                  <p>{memory.detail}</p>
                </div>
                <span className="pending-pill">PENDING</span>
              </div>
            ))}
          </div>
        </section>

        <div className="dossier-foot">
          <span>v0.3 // MULTI-MATRIX BUILD</span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onCloseRef.current()}>
            CLOSE FILE
          </button>
        </div>
      </aside>
    </div>
  );
}
