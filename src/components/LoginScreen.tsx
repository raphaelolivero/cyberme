import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AvatarScene } from './AvatarScene';
import { MatrixBackground } from './MatrixBackground';
import { DEFAULT_ACCESS_ALIAS, findMatrixByAlias, matrixList } from '../matrices';

const ACCESS_PASSWORD = '1984';
const LOGIN_TITLE = 'Trapped in the 2D Matrix';
const LOGIN_DESCRIPTION =
  'A cyber-reality portfolio. Choose an access alias and enter the pass phrase to step into the 2D Matrix.';

interface LoginScreenProps {
  onLogin: (slug: string) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [alias, setAlias] = useState(DEFAULT_ACCESS_ALIAS);
  const [passphrase, setPassphrase] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const sectors = matrixList[0].sectors;
  const total = sectors.length;

  useEffect(() => {
    document.title = LOGIN_TITLE;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', LOGIN_DESCRIPTION);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', LOGIN_TITLE);
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', LOGIN_DESCRIPTION);
  }, []);

  const selectAlias = (nextAlias: string) => {
    setAlias(nextAlias);
    setError(null);
    inputRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const matrix = findMatrixByAlias(alias);
    if (!matrix) {
      setError('UNKNOWN ALIAS // ACCESS DENIED');
      return;
    }
    if (passphrase !== ACCESS_PASSWORD) {
      setError('ACCESS DENIED // WRONG PASS PHRASE');
      setPassphrase('');
      inputRef.current?.focus();
      return;
    }
    setError(null);
    onLogin(matrix.slug);
  };

  return (
    <div className="app login-app" data-phase="login">
      <MatrixBackground />
      <div className="bg-shade" aria-hidden="true" />
      <div className="fx-scanlines" aria-hidden="true" />

      <section className="gate login-gate" aria-label="Secure login for the 2D Matrix">
        <header className="gate-top">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              C
            </span>
            <span className="brand-text">
              <b>CYBERME</b>
              <i>://</i>ACCESS
            </span>
          </div>
          <div className="gate-status">
            <span className="status-dot" aria-hidden="true" />
            AUTH REQUIRED
          </div>
        </header>

        <div className="gate-body">
          <div className="gate-copy">
            <p className="eyebrow">A CYBER REALITY // RESTRICTED ACCESS</p>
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

            <p className="gate-sub">This gate is locked. Choose an alias and enter the pass phrase.</p>
            <p className="gate-desc">
              No public index. No real names. Pick an access alias, clear the login, and step into the cell.
            </p>

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <fieldset className="login-fieldset">
                <legend className="mini-label">ACCESS ALIAS</legend>
                <div className="login-alias-row" role="group" aria-label="Access alias">
                  {matrixList.map((matrix) => {
                    const active = matrix.alias === alias;
                    return (
                      <button
                        key={matrix.slug}
                        type="button"
                        className={`login-alias ${active ? 'is-active' : ''}`}
                        aria-pressed={active}
                        onClick={() => selectAlias(matrix.alias)}
                      >
                        {matrix.alias}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="login-pass-field">
                <label className="mini-label" htmlFor="login-passphrase">
                  PASS PHRASE
                </label>
                <div className="login-pass-row">
                  <input
                    ref={inputRef}
                    id="login-passphrase"
                    className="login-pass"
                    type="password"
                    inputMode="numeric"
                    autoComplete="off"
                    spellCheck={false}
                    maxLength={32}
                    placeholder="••••"
                    autoFocus
                    value={passphrase}
                    aria-invalid={error ? true : undefined}
                    aria-describedby="login-feedback"
                    onChange={(event) => {
                      setPassphrase(event.target.value);
                      if (error) setError(null);
                    }}
                  />
                  <button type="submit" className="btn btn-primary btn-lg">
                    AUTHENTICATE
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              <p
                id="login-feedback"
                className={`login-feedback ${error ? 'is-error' : ''}`}
                role={error ? 'alert' : 'status'}
                aria-live="polite"
              >
                {error ?? `ALIAS ${alias.toUpperCase()} // AWAITING PASS PHRASE`}
              </p>
            </form>
          </div>

          <div className="gate-visual">
            <div className="scene-frame gate-scene">
              <AvatarScene
                levelId={1}
                solved={false}
                freedom={false}
                subjectName={alias}
                avatar={findMatrixByAlias(alias)?.avatar}
              />
              <div className="scene-overlay scene-top-left">
                <span className="rec-dot" aria-hidden="true" />
                LIVE · ACCESS GATE
              </div>
              <div className="scene-overlay scene-top-right">CAM_02D</div>
              <div className="scene-overlay scene-bottom-left">{alias.toUpperCase()} // LOCKED</div>
              <div className="scene-overlay scene-bottom-right">12 FPS</div>
              <div className="scene-glitch" aria-hidden="true" />
            </div>

            <div className="gate-visual-foot">
              <div className="gate-shards" aria-label={`0 of ${total} shards recovered`}>
                {sectors.map((sector) => (
                  <span key={sector.id}>{String(sector.id).padStart(2, '0')}</span>
                ))}
              </div>
              <span className="gate-footnote">CONTAINMENT 100%</span>
            </div>
          </div>
        </div>

        <footer className="gate-foot">
          <span>{total} SECTORS</span>
          <span>~15 MIN ESCAPE</span>
          <span>WEBGL + REACT</span>
          <span>RESTRICTED ACCESS</span>
        </footer>
      </section>
    </div>
  );
}
