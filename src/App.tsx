import { Fragment, useCallback, useEffect, useState } from 'react';
import { Dossier } from './components/Dossier';
import { ExitReport } from './components/ExitReport';
import { GateScreen } from './components/GateScreen';
import { LoginScreen } from './components/LoginScreen';
import { MatrixBackground } from './components/MatrixBackground';
import { AvatarScene } from './components/AvatarScene';
import { Terminal } from './components/Terminal';
import { TopBar } from './components/TopBar';
import { findMatrixByAlias, getMatrixBySlug } from './matrices';
import type { MatrixDefinition } from './matrices/types';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { setAudioEnabled, sfxClick } from './audio';

type Phase = 'gate' | 'booting' | 'grid';

interface SavedState {
  solved: number[];
  current: number;
  sound: boolean;
}

function loadState(matrix: MatrixDefinition): SavedState {
  const fallback: SavedState = { solved: [], current: 1, sound: false };
  const total = matrix.sectors.length;

  try {
    const raw = window.localStorage.getItem(matrix.storageKey);
    if (!raw) return fallback;

    const parsed = JSON.parse(raw) as Partial<SavedState>;
    const solved = Array.isArray(parsed.solved)
      ? Array.from(
          new Set(
            parsed.solved.filter(
              (id): id is number => Number.isInteger(id) && id >= 1 && id <= total,
            ),
          ),
        ).sort((a, b) => a - b)
      : [];

    let current =
      typeof parsed.current === 'number' && Number.isInteger(parsed.current) && parsed.current >= 1 && parsed.current <= total
        ? parsed.current
        : 1;

    const firstUnsolved = matrix.sectors.find((sector) => !solved.includes(sector.id));
    if (firstUnsolved && !solved.includes(current) && current > firstUnsolved.id) {
      current = firstUnsolved.id;
    }

    return { solved, current, sound: Boolean(parsed.sound) };
  } catch {
    return fallback;
  }
}

function matrixFromQuery(): MatrixDefinition | null {
  const params = new URLSearchParams(window.location.search);
  return findMatrixByAlias(params.get('matrix') ?? undefined);
}

function renderInline(text: string) {
  return text.split(/(`[^`]+`)/g).map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export default function App() {
  const [directSlug, setDirectSlug] = useState<string | null>(() => matrixFromQuery()?.slug ?? null);
  const [unlockedSlug, setUnlockedSlug] = useState<string | null>(null);

  useEffect(() => {
    const handleLocationChange = () => {
      setDirectSlug(matrixFromQuery()?.slug ?? null);
      setUnlockedSlug(null);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const activeSlug = directSlug ?? unlockedSlug;
  if (!activeSlug) return <LoginScreen onLogin={setUnlockedSlug} />;

  const matrix = getMatrixBySlug(activeSlug);
  return <MatrixApp key={matrix.slug} matrix={matrix} />;
}

function MatrixApp({ matrix }: { matrix: MatrixDefinition }) {
  const { sectors, subject } = matrix;
  const TOTAL = sectors.length;
  const [saved] = useState<SavedState>(() => loadState(matrix));
  const [solvedIds, setSolvedIds] = useState<number[]>(saved.solved);
  const [currentId, setCurrentId] = useState<number>(saved.current);
  const [soundOn, setSoundOn] = useState<boolean>(saved.sound);
  const [phase, setPhase] = useState<Phase>('gate');
  const [dossierOpen, setDossierOpen] = useState(false);
  const [exitOpen, setExitOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const currentLevel = sectors.find((sector) => sector.id === currentId) ?? sectors[0];
  const isCurrentSolved = solvedIds.includes(currentId);
  const freedom = solvedIds.length === TOTAL;
  const containmentPct = Math.max(0, Math.round(100 - (solvedIds.length / TOTAL) * 100));

  useEffect(() => {
    try {
      window.localStorage.setItem(
        matrix.storageKey,
        JSON.stringify({ solved: solvedIds, current: currentId, sound: soundOn }),
      );
    } catch {
      // Storage can be unavailable in private or embedded contexts; the run still works in memory.
    }
  }, [matrix.storageKey, solvedIds, currentId, soundOn]);

  useEffect(() => {
    setAudioEnabled(soundOn);
  }, [soundOn]);

  useEffect(() => {
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', matrix.metaDescription);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', matrix.documentTitle);
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', matrix.gate.description);
  }, [matrix]);

  useEffect(() => {
    if (phase !== 'grid') {
      document.title = matrix.documentTitle;
      return;
    }
    document.title = `Sector 0${currentLevel.id} · ${currentLevel.codename} // ${matrix.matrixLabel}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [phase, currentLevel.id, currentLevel.codename, matrix.documentTitle, matrix.matrixLabel]);

  const handleEnter = () => {
    sfxClick();
    setPhase('booting');
  };

  const handleBooted = useCallback(() => {
    setPhase('grid');
  }, []);

  const handleSolve = (id: number) => {
    setSolvedIds((previous) => (previous.includes(id) ? previous : [...previous, id].sort((a, b) => a - b)));
  };

  const handleNext = () => {
    if (currentId >= TOTAL) {
      setExitOpen(true);
      return;
    }
    setCurrentId(currentId + 1);
  };

  const handleSelectSector = (id: number) => {
    setCurrentId(id);
  };

  const handleDossier = () => setDossierOpen(true);
  const handleCloseDossier = () => setDossierOpen(false);

  const handleToggleSound = () => {
    const next = !soundOn;
    setAudioEnabled(next);
    setSoundOn(next);
    if (next) sfxClick();
  };

  const handleReset = () => {
    setSolvedIds([]);
    setCurrentId(1);
    setExitOpen(false);
    setPhase('booting');
  };

  const lastRecovered =
    sectors
      .filter((sector) => solvedIds.includes(sector.id) && sector.id !== currentId)
      .sort((a, b) => b.id - a.id)[0] ?? null;

  const shardSector = isCurrentSolved ? currentLevel : lastRecovered;
  const shard = shardSector?.fragment ?? null;

  return (
    <div className={`app ${freedom ? 'is-free' : ''}`} data-phase={phase} data-matrix={matrix.slug}>
      <MatrixBackground />
      <div className="bg-shade" aria-hidden="true" />
      <div className="fx-scanlines" aria-hidden="true" />

      {phase === 'grid' && (
        <TopBar
          matrix={matrix}
          currentId={currentId}
          solvedIds={solvedIds}
          soundOn={soundOn}
          onSelectSector={handleSelectSector}
          onDossier={handleDossier}
          onToggleSound={handleToggleSound}
          onReset={handleReset}
        />
      )}

      {phase === 'grid' ? (
        <main className="playfield">
          <section className="panel scene-panel" aria-label="Containment feed">
            <div className="panel-head">
              <span className="panel-kicker">
                <span className={`rec-dot ${freedom ? 'is-free' : ''}`} aria-hidden="true" />
                CONTAINMENT FEED
              </span>
              <span className="panel-meta">CAM_02D · {subject.code}</span>
            </div>

            <div className="scene-wrap">
              <div className={`scene-frame ${freedom ? 'is-free' : ''} ${isCurrentSolved ? 'is-pulse' : ''}`}>
                <AvatarScene
                  levelId={currentId}
                  solved={isCurrentSolved}
                  freedom={freedom}
                  subjectName={subject.shortName}
                  avatar={matrix.avatar}
                />
                <div className="scene-overlay scene-top-left">
                  <span className="rec-dot" aria-hidden="true" />
                  LIVE · CELL BLOCK D
                </div>
                <div className="scene-overlay scene-top-right">CAM_02D</div>
                <div className="scene-overlay scene-bottom-left">
                  DOOR: {freedom ? 'OPEN' : isCurrentSolved ? 'UNLOCKING' : 'SEALED'}
                </div>
                <div className="scene-overlay scene-bottom-right">12 FPS</div>
                <div className="scene-glitch" aria-hidden="true" />
              </div>
            </div>

            <div className="fragment-slot">
              {shard && shardSector ? (
                <div className="fragment-card">
                  <div className="fragment-top">
                    <span>
                      {shard.label} // {shard.kicker}
                    </span>
                    <span className="shard-status">
                      {isCurrentSolved ? 'RECOVERED' : 'LAST RECOVERED'}
                    </span>
                  </div>
                  <h3>{shard.headline}</h3>
                  <p>{shard.body}</p>
                  <div className="tag-row">
                    {shard.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="fragment-card fragment-locked">
                  <div className="fragment-top">
                    <span>MEMORY FRAGMENT // 0{currentLevel.id}</span>
                    <span className="shard-status">ENCRYPTED</span>
                  </div>
                  <h3>
                    <span className="lock-badge" aria-hidden="true">
                      ///
                    </span>
                    {currentLevel.fragment.kicker}
                  </h3>
                  <p>Clear sector 0{currentLevel.id} to decrypt this memory fragment.</p>
                  <div className="skeleton-lines" aria-hidden="true">
                    <i />
                    <i />
                  </div>
                </div>
              )}
            </div>

            <div className="scene-stats">
              <div className="stat-meter">
                <div className="stat-head">
                  <span>CONTAINMENT</span>
                  <b>{containmentPct}%</b>
                </div>
                <div
                  className="meter"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={containmentPct}
                  aria-label="Containment level"
                >
                  <span style={{ width: `${containmentPct}%` }} />
                </div>
              </div>
              <div className="stat-count">
                <span>SHARDS</span>
                <b>
                  {solvedIds.length}
                  <i>/{TOTAL}</i>
                </b>
              </div>
            </div>
          </section>

          <section className="panel terminal-panel" aria-labelledby="sector-title">
            <div className="sector-head">
              <div>
                <div className="sector-kicker">
                  <span>
                    SECTOR 0{currentLevel.id} / 0{TOTAL}
                  </span>
                  <i aria-hidden="true" />
                  {currentLevel.vector}
                </div>
                <h2 id="sector-title">
                  {currentLevel.codename}
                  <span>{currentLevel.title}</span>
                </h2>
              </div>
              <span className={`status-pill ${isCurrentSolved ? 'is-cleared' : ''}`}>
                {isCurrentSolved ? 'CLEARED' : 'ACTIVE'}
              </span>
            </div>

            <div className="brief">
              <p className="brief-summary">{renderInline(currentLevel.summary)}</p>
              <div className="objective">
                <span>OBJECTIVE</span>
                <p>{currentLevel.objective}</p>
              </div>
            </div>

            <Terminal
              key={currentId}
              matrix={matrix}
              level={currentLevel}
              solved={isCurrentSolved}
              isLast={currentId === TOTAL}
              reducedMotion={reducedMotion}
              onSolve={handleSolve}
              onNext={handleNext}
              onDossier={handleDossier}
            />
          </section>
        </main>
      ) : (
        <GateScreen
          matrix={matrix}
          phase={phase}
          solvedIds={solvedIds}
          onEnter={handleEnter}
          onDossier={handleDossier}
          onBooted={handleBooted}
        />
      )}

      <Dossier matrix={matrix} open={dossierOpen} solvedIds={solvedIds} onClose={handleCloseDossier} />
      <ExitReport matrix={matrix} open={exitOpen} onClose={() => setExitOpen(false)} onDossier={handleDossier} />
    </div>
  );
}
