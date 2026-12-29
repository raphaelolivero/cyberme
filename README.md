# Cyberme // Trapped in the 2D Matrix

A multi-tenant cyber-reality portfolio. Multiple people can each have their own 2D containment cell with a seven-sector escape run, its own dossier, storage namespace, flags, and URL parameter.

Currently included:

- **Rafael Olivero** — alias `0x52`, direct link `?matrix=0x52`
- **Peter Jouke Boersma** — alias `0x50`, direct link `?matrix=0x50`
- **Thijs Hoffmann** — alias `0x54`, direct link `?matrix=0x54`

Each matrix has seven sectors, seven memory fragments, and one way out. Every sector is a small puzzle — code, social engineering, and history — and clearing all seven opens the exit report and the full dossier. Dossiers contain only supplied facts plus explicitly marked **AWAITING UPLINK** placeholders; inferred or speculative details are labeled as such.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build
npm run preview
```

The production build is fully static (`dist/`) and uses relative asset paths and query-parameter routing, so it can be hosted from any static host or subpath.

## Matrices and routes

| Matrix | Access alias | Direct link | Storage key | Flag prefix |
|--------|--------------|-------------|-------------|-------------|
| Rafael Olivero | `0x52` | `?matrix=0x52` | `rafael-matrix-v1` | `rafael{...}` |
| Peter Jouke Boersma | `0x50` | `?matrix=0x50` | `peter-matrix-v1` | `boersma{...}` |
| Thijs Hoffmann | `0x54` | `?matrix=0x54` | `thijs-matrix-v1` | `thijs{...}` |

The default page `/` is a login screen: pick an access alias and enter the pass phrase `1984` to enter that matrix. Passing a valid `matrix` alias in the query string goes directly to that matrix's gate. Real names are not accepted as aliases; unknown or missing values show the login screen. Progress is stored independently per matrix.

## The escape

All matrices use the same puzzle types with their own content and flags:

| # | Sector | Vector | Challenge |
|---|--------|--------|-----------|
| 01 | BOOTSTRAP | Encoding | Decode the Base64 name packet with `decode` |
| 02 | THE WIRE | HTTP recon | Run `scan`, follow `/api/status` to the relocated service, read response headers |
| 03 | XOR VAULT | Crypto | Read `notes.txt`, derive the one-byte key from the subject's first letter, decrypt `vault.enc` with `xor` |
| 04 | GHOST IN THE SHELL | Source inspection | Find the matrix-tagged `ghost-shard` hidden in the page `<head>` |
| 05 | HUMAN FIREWALL | Social engineering | Talk to WARDEN-6 with `talk <message>`; it folds to authority plus urgency |
| 06 | THE ARCHIVE | History / power | Read the matrix's four questions with `questions`, answer with `answer <four letters>` |
| 07 | THE EXIT | Command injection | Run `inspect ping`, break out of the root-owned ping tool, read `/etc/door.key` |

Rafael's run uses `telemetryd`, XOR key `R` (`0x52`), archive answer `BACB`, and `rafael{...}` flags. Peter's run uses `auditd`, XOR key `P` (`0x50`), archive answer `CABC`, and `boersma{...}` flags. Thijs's run uses `cloudsd`, XOR key `T` (`0x54`), archive answer `BACD`, and `thijs{...}` flags.

Each sector has two in-terminal hints (`HINT` button or `hint` command), tab completion, command history, and a direct `submit <flag>` check. A two-step `RESET` wipes the current matrix's progress.

<details>
<summary>Spoilers — flags</summary>

**Rafael**

1. `rafael{rafael}`
2. `rafael{wire_walker}`
3. `rafael{not_real_crypto}`
4. `rafael{view_source_ghost}`
5. `rafael{human_firewall}`
6. `rafael{question_everything}`
7. `rafael{out_of_bounds}`

**Peter**

1. `boersma{peter}`
2. `boersma{audit_trail}`
3. `boersma{one_byte_lock}`
4. `boersma{view_source_ghost}`
5. `boersma{human_firewall}`
6. `boersma{question_assumptions}`
7. `boersma{out_of_bounds}`

**Thijs**

1. `thijs{thijs}`
2. `thijs{cloud_recon}`
3. `thijs{no_code_needed}`
4. `thijs{view_source_ghost}`
5. `thijs{human_firewall}`
6. `thijs{stay_curious}`
7. `thijs{out_of_bounds}`

</details>

These challenges are playful and entirely client-side — the flags are in the bundle and the "services" are simulated. Do not treat them as real security controls.

## What is inside

- **Login screen** — default `/` gate with alias selection and pass phrase, hiding all real names until a matrix is entered.
- **Gate screen** — glitch title, boot sequence, live status, recovered-shard strip, free-state pixel scene.
- **Playfield** — left: pixel-art containment cell (`200×160` canvas, 12 fps) with recovered fragment card and containment meter; right: sector brief and interactive terminal.
- **Matrix rain** — custom WebGL fragment shader with three rain layers, glyph atlas, mouse spotlight, vignette, scanlines, grain, and occasional glitch tears. Disabled animation under `prefers-reduced-motion`.
- **Dossier** — always accessible drawer with the matrix subject's supplied profile, motto, run progress, and pending-memory placeholders.
- **Exit report** — completion summary after sector 07.
- **Extras** — synthesized Web Audio SFX (off by default), keyboard shortcuts, focus-trapped dialogs, and a pixel-art freedom state once all sectors are cleared.

Stack: Vite 6, React 19, TypeScript (strict), hand-written CSS. Fonts are bundled locally via Fontsource (`Space Grotesk`, `JetBrains Mono`, `Silkscreen`). No runtime third-party services.

## Project map

```
index.html                  page shell + hidden ghost shards for every matrix
src/App.tsx                 alias router, per-matrix runtime, persistence, playfield composition
src/styles.css              full visual system, responsive, reduced motion
src/game/types.ts           sector, puzzle, command, and log types
src/game/engine.ts          data-driven simulated shell driven by each sector's puzzle config
src/matrices/types.ts       matrix, subject, dossier, and gate types
src/matrices/rafael.ts      Rafael's dossier, sectors, routes, vault, archive, and flags
src/matrices/peter.ts       Peter's dossier, sectors, routes, vault, archive, and flags
src/matrices/thijs.ts       Thijs's dossier, sectors, routes, vault, archive, and flags
src/matrices/index.ts       matrix registry, aliases, and route resolution
src/components/             LoginScreen, GateScreen, AvatarScene, MatrixBackground, Terminal,
                            TopBar, Dossier, ExitReport
src/audio.ts                synthesized SFX
```

## Adding another matrix

1. Create `src/matrices/<slug>.ts` exporting a `MatrixDefinition` (copy `rafael.ts` as a template): `alias`, branding, `storageKey`, `flagPrefix`, gate/exit copy, `subject`, `knownFacts`, `pendingMemories`, and `sectors` with one `puzzle` per sector.
2. Register it in `src/matrices/index.ts` (`matrixList`); its `alias` is automatically offered on the login screen and accepted by `?matrix=<alias>`.
3. For the source-inspection sector, add a matching `ghost-shard[<slug>]` comment and `data-matrix="<slug>"` meta tag in `index.html`.
4. Progress is stored under the matrix's own `storageKey`; no other code changes are needed.
