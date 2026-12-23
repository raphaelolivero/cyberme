import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { getCommandNames, isCorrectFlag, runSectorCommand } from '../game/engine';
import type { LogLine, Sector } from '../game/types';
import type { MatrixDefinition } from '../matrices/types';
import { sfxClick, sfxError, sfxSuccess } from '../audio';

interface TerminalProps {
  matrix: MatrixDefinition;
  level: Sector;
  solved: boolean;
  isLast: boolean;
  reducedMotion: boolean;
  onSolve: (levelId: number) => void;
  onNext: () => void;
  onDossier: () => void;
}

function initialLines(level: Sector, solved: boolean): LogLine[] {
  return solved ? [...level.intro, ...level.solvedLog] : [...level.intro];
}

export function Terminal({
  matrix,
  level,
  solved,
  isLast,
  reducedMotion,
  onSolve,
  onNext,
  onDossier,
}: TerminalProps) {
  const [lines, setLines] = useState<LogLine[]>(() => initialLines(level, solved));
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [hintIndex, setHintIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const logRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = logRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [lines, reducedMotion]);

  useEffect(() => {
    if (solved) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [solved]);

  const append = (newLines: LogLine[]) => {
    if (newLines.length === 0) return;
    setLines((previous) => [...previous, ...newLines]);
  };

  const revealHint = () => {
    if (hintIndex >= level.hints.length) {
      append([{ text: 'HINTS // no more nudges. you have everything you need.', tone: 'dim' }]);
      return;
    }

    const hint = level.hints[hintIndex];
    setHintIndex((value) => value + 1);
    append([{ text: `HINT ${hintIndex + 1}/${level.hints.length} // ${hint}`, tone: 'warn' }]);
    sfxClick();
  };

  const submitFlag = (flagInput: string) => {
    if (!flagInput) {
      append([{ text: 'usage: submit <flag>', tone: 'warn' }]);
      sfxError();
      return;
    }

    if (isCorrectFlag(level, flagInput)) {
      const tail: LogLine[] = isLast
        ? [
            { text: 'FLAG ACCEPTED // every shard recovered', tone: 'ok' },
            { text: 'the cell door is open. there is no firewall left to stop you.', tone: 'dim' },
          ]
        : [
            { text: `FLAG ACCEPTED // ${level.flag.toLowerCase()}`, tone: 'ok' },
            { text: `sector 0${level.id + 1} is now reachable.`, tone: 'dim' },
          ];

      append([...level.solvedLog, ...tail]);
      onSolve(level.id);
      sfxSuccess();
      return;
    }

    const guidance =
      level.puzzle.type === 'base64-identity'
        ? `flags wrap the decoded name in the matrix prefix: ${matrix.flagPrefix}{...}. type 'hint' for a nudge.`
        : `if you're close, copy the exact string printed by the tool — flags look like ${matrix.flagPrefix}{...}. type 'hint' for a nudge.`;

    append([
      {
        text: `ACCESS DENIED // '${flagInput}' is not this sector's flag.`,
        tone: 'err',
      },
      {
        text: guidance,
        tone: 'dim',
      },
    ]);
    sfxError();
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const command = trimmed.split(/\s+/)[0].toLowerCase();
    const rest = trimmed.slice(command.length).trim();

    if (command === 'clear') {
      setLines([]);
      return;
    }

    if (command === 'dossier') {
      append([{ text: 'opening subject dossier...', tone: 'dim' }]);
      onDossier();
      sfxClick();
      return;
    }

    if (command === 'hint') {
      revealHint();
      return;
    }

    if (command === 'submit') {
      submitFlag(rest);
      return;
    }

    if (new RegExp(`^${matrix.flagPrefix}\\{[^}]+\\}$`, 'i').test(trimmed)) {
      append([{ text: `that looks like a flag. wrap it in a command: submit ${trimmed}`, tone: 'warn' }]);
      sfxError();
      return;
    }

    const result = runSectorCommand(matrix, level, trimmed);
    append(result.lines);

    if (result.lines.some((entry) => entry.tone === 'err')) sfxError();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (solved) return;

    const raw = input.trim();
    if (!raw) return;

    setHistory((previous) => [...previous, raw]);
    setHistoryIndex(-1);
    setInput('');

    if (raw.split(/\s+/)[0].toLowerCase() === 'clear') {
      setLines([]);
      return;
    }

    append([{ text: `${matrix.subject.shellUser}@grid:~$ ${raw}`, tone: 'input' }]);
    runCommand(raw);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      if (history.length === 0) return;
      event.preventDefault();
      const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
      return;
    }

    if (event.key === 'ArrowDown') {
      if (historyIndex === -1) return;
      event.preventDefault();
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
      return;
    }

    if (event.key === 'Tab') {
      const value = input.trimStart();
      if (!value || value.includes(' ')) return;

      const matches = getCommandNames(level).filter((name) => name.startsWith(value.toLowerCase()));
      if (matches.length === 0) return;

      event.preventDefault();
      if (matches.length === 1) {
        setInput(`${matches[0]} `);
        return;
      }

      let prefix = matches[0];
      for (const match of matches) {
        while (!match.startsWith(prefix)) prefix = prefix.slice(0, -1);
      }
      setInput(prefix);
    }
  };

  return (
    <div className="terminal-shell">
      <div
        className="terminal-window"
        onClick={() => {
          if (!solved) inputRef.current?.focus();
        }}
      >
        <div className="terminal-bar">
          <span className="term-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="term-title">
            {matrix.subject.shellUser}@containment-grid: ~/sector-0{level.id}
          </span>
          <button
            type="button"
            className="term-clear"
            onClick={(event) => {
              event.stopPropagation();
              setLines([]);
            }}
          >
            CLEAR
          </button>
        </div>

        <div className="terminal-log" ref={logRef} role="log" aria-live="polite" aria-label="Terminal output">
          {lines.map((entry, index) => (
            <div key={`${index}-${entry.tone ?? 'out'}`} className={`log-line tone-${entry.tone ?? 'out'}`}>
              {entry.text || '\u00a0'}
            </div>
          ))}
        </div>

        {solved ? (
          <div className="solved-bar">
            <div className="solved-note">
              <span className="solved-check" aria-hidden="true">
                ✓
              </span>
              <div>
                <strong>SECTOR CLEARED</strong>
                <small>
                  {level.fragment.label} recovered · {isLast ? 'exit unlocked' : `sector 0${level.id + 1} unlocked`}
                </small>
              </div>
            </div>
            <button type="button" className="btn btn-primary" onClick={onNext}>
              {isLast ? 'OPEN EXIT REPORT' : `ENTER SECTOR 0${level.id + 1}`}
              <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : (
          <form className="term-input-row" onSubmit={handleSubmit}>
            <label className="term-prompt" htmlFor="terminal-input">
              {matrix.subject.shellUser}@grid:~$
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              className="term-input"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type a command…"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              aria-label="Terminal command"
            />
            <button
              type="button"
              className="hint-btn"
              onClick={revealHint}
              aria-label="Reveal next hint"
            >
              HINT {hintIndex > 0 ? `${hintIndex}/${level.hints.length}` : ''}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
