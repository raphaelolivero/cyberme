import { useEffect, useRef, useState } from 'react';
import { AvatarScene } from './AvatarScene';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { MatrixDefinition } from '../matrices/types';

interface GateScreenProps {
  matrix: MatrixDefinition;
  phase: 'gate' | 'booting';
  solvedIds: number[];
  onEnter: () => void;
  onDossier: () => void;
  onBooted: () => void;
}

export function GateScreen({ matrix, phase, solvedIds, onEnter, onDossier, onBooted }: GateScreenProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [visibleLines, setVisibleLines] = useState(0);
  const onBootedRef = useRef(onBooted);
  onBootedRef.current = onBooted;

  const { sectors, subject } = matrix;
  const solvedCount = solvedIds.length;
  const total = sectors.length;
  const bootLines = [
    '> mounting /dev/matrix ................ ok',
    `> locating ${subject.id} ................ ${subject.shortName}`,
    `> restoring containment ............... ${total - solvedCount} sectors sealed`,
    '> waking prisoner ..................... done',
  ];

  useEffect(() => {
    if (phase !== 'booting') {
      setVisibleLines(0);
      return;
    }

    setVisibleLines(0);
    let timeoutId = 0;

    if (reducedMotion) {
      setVisibleLines(bootLines.length);
      timeoutId = window.setTimeout(() => onBootedRef.current(), 550);
      return () => window.clearTimeout(timeoutId);
    }

    let count = 0;
    const intervalId = window.setInterval(() => {
      count += 1;
      setVisibleLines(count);
      if (count >= bootLines.length) {
        window.clearInterval(intervalId);
        timeoutId = window.setTimeout(() => onBootedRef.current(), 520);
      }
    }, 250);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, reducedMotion]);

  const primaryLabel =
    solvedCount === total
      ? `ENTER THE GRID · ${total}/${total}`
      : solvedCount > 0
        ? `RESUME ESCAPE · ${solvedCount}/${total}`
        : 'JACK IN';

  const currentLevel = Math.min(solvedCount + 1, total);
  const booting = phase === 'booting';
  const containmentPct = Math.max(0, Math.round(100 - (solvedCount / total) * 100));

  return (
    <section className={`gate ${booting ? 'is-booting' : ''}`} aria-label={`Enter the ${matrix.matrixLabel}`}>
      <header className="gate-top">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            {matrix.brandMark}
          </span>
          <span className="brand-text">
            <b>{matrix.brandName}</b>
            <i>://</i>MATRIX
          </span>
        </div>
        <div className="gate-status">
          <span className="status-dot" aria-hidden="true" />
          {subject.id.toUpperCase()} · {solvedCount === total ? 'OUT OF BOUNDS' : 'CONTAINED'}
        </div>
      </header>

      <div className="gate-body">
        <div className="gate-copy">
          <p className="eyebrow">A CYBER REALITY // PORTFOLIO</p>
          <h1 className="gate-title" aria-label="Trapped in the 2D Matrix.">
            <span className="title-line">TRAPPED</span>
            <span className="title-line">
              IN THE <span className="title-2d">2D</span>
            </span>
            <span className="title-line">
              <span className="glitch title-outline" data-text="MATRIX.">
                MATRIX.
              </span>
            </span>
          </h1>

          <p className="gate-sub">
            I&apos;m <strong>{subject.shortName}</strong>. {matrix.gate.intro}
          </p>
          <p className="gate-desc">{matrix.gate.description}</p>

          {booting ? (
            <div className="boot-sequence" role="status" aria-live="polite">
              {bootLines.slice(0, visibleLines).map((bootLine) => (
                <div className="boot-line" key={bootLine}>
                  {bootLine}
                </div>
              ))}
              {visibleLines >= bootLines.length && <span className="boot-cursor" aria-hidden="true" />}
            </div>
          ) : (
            <div className="gate-actions">
              <button type="button" className="btn btn-primary btn-lg" onClick={onEnter}>
                {primaryLabel}
                <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="btn btn-ghost btn-lg" onClick={onDossier}>
                OPEN DOSSIER
              </button>
            </div>
          )}
        </div>

        <div className="gate-visual">
          <div className="scene-frame gate-scene">
            <AvatarScene
              levelId={currentLevel}
              solved={false}
              freedom={solvedCount === total}
              subjectName={subject.shortName}
              avatar={matrix.avatar}
            />
            <div className="scene-overlay scene-top-left">
              <span className="rec-dot" aria-hidden="true" />
              LIVE · CELL BLOCK D
            </div>
            <div className="scene-overlay scene-top-right">CAM_02D</div>
            <div className="scene-overlay scene-bottom-left">
              {subject.code} // {solvedCount === total ? 'OUT OF BOUNDS' : 'CONTAINED'}
            </div>
            <div className="scene-overlay scene-bottom-right">12 FPS</div>
            <div className="scene-glitch" aria-hidden="true" />
          </div>

          <div className="gate-visual-foot">
            <div className="gate-shards" aria-label={`${solvedCount} of ${total} shards recovered`}>
              {sectors.map((sector) => (
                <span key={sector.id} className={solvedIds.includes(sector.id) ? 'is-done' : ''}>
                  0{sector.id}
                </span>
              ))}
            </div>
            <span className="gate-footnote">CONTAINMENT {containmentPct}%</span>
          </div>
        </div>
      </div>

      <footer className="gate-foot">
        <span>{total} SECTORS</span>
        <span>~15 MIN ESCAPE</span>
        <span>WEBGL + REACT</span>
        <span>NO LOGIN</span>
      </footer>
    </section>
  );
}
