import { Fragment, useEffect, useState } from 'react';
import type { MatrixDefinition } from '../matrices/types';
import { sfxClick } from '../audio';

interface TopBarProps {
  matrix: MatrixDefinition;
  currentId: number;
  solvedIds: number[];
  soundOn: boolean;
  onSelectSector: (id: number) => void;
  onDossier: () => void;
  onToggleSound: () => void;
  onReset: () => void;
}

export function TopBar({
  matrix,
  currentId,
  solvedIds,
  soundOn,
  onSelectSector,
  onDossier,
  onToggleSound,
  onReset,
}: TopBarProps) {
  const { sectors } = matrix;
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!confirmReset) return;
    const timer = window.setTimeout(() => setConfirmReset(false), 3200);
    return () => window.clearTimeout(timer);
  }, [confirmReset]);

  const handleReset = () => {
    if (confirmReset) {
      setConfirmReset(false);
      onReset();
      return;
    }
    sfxClick();
    setConfirmReset(true);
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            {matrix.brandMark}
          </span>
          <span className="brand-text">
            <b>{matrix.brandName}</b>
            <i>://</i>
            <span>CONTAINMENT</span>
          </span>
        </div>

        <nav className="steps" aria-label="Sector progress">
          {sectors.map((sector, index) => {
            const isSolved = solvedIds.includes(sector.id);
            const isCurrent = sector.id === currentId;
            const isAvailable = isSolved || isCurrent;
            const state = isSolved ? 'solved' : isCurrent ? 'current' : 'locked';

            return (
              <Fragment key={sector.id}>
                {index > 0 && (
                  <span
                    className={`step-link ${solvedIds.includes(sectors[index - 1].id) ? 'is-done' : ''}`}
                    aria-hidden="true"
                  />
                )}
                <button
                  type="button"
                  className={`step step-${state}`}
                  disabled={!isAvailable}
                  onClick={() => {
                    sfxClick();
                    onSelectSector(sector.id);
                  }}
                  aria-label={`Sector 0${sector.id} — ${sector.codename}${
                    isSolved ? ', cleared' : isCurrent ? ', active' : ', locked'
                  }`}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  <span className="step-num">{isSolved ? '✓' : `0${sector.id}`}</span>
                  <span className="step-name">{sector.codename}</span>
                </button>
              </Fragment>
            );
          })}
        </nav>

        <div className="top-actions">
          <button type="button" className="top-btn top-btn-primary" onClick={onDossier}>
            <span className="long">DOSSIER</span>
            <span className="short">FILE</span>
          </button>
          <button
            type="button"
            className={`top-btn sound-btn ${soundOn ? 'is-on' : ''}`}
            onClick={onToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
          >
            <span className="eq" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="long">SFX {soundOn ? 'ON' : 'OFF'}</span>
            <span className="short">{soundOn ? 'ON' : 'OFF'}</span>
          </button>
          <button
            type="button"
            className={`top-btn top-btn-danger ${confirmReset ? 'is-confirming' : ''}`}
            onClick={handleReset}
            aria-label={confirmReset ? 'Confirm reset of escape progress' : 'Reset escape progress'}
          >
            {confirmReset ? (
              'SURE?'
            ) : (
              <>
                <span className="long">RESET</span>
                <span className="short">RST</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
