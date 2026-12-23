import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const GLYPHS = Array.from('アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/\\|{}[]#$%&*+=?!');

const VERTEX_SHADER = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 uRes;
uniform vec2 uCell;
uniform float uTime;
uniform vec2 uMouse;
uniform float uGlitch;
uniform sampler2D uAtlas;

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float glyphAt(vec2 local, float id) {
  float col = mod(id, 8.0);
  float row = floor(id / 8.0);
  vec2 uv = (vec2(col, row) + local) / 8.0;
  return texture2D(uAtlas, uv).a;
}

vec3 rainLayer(vec2 g, float scale, float seed, float time, float density, float bright) {
  float col = floor(g.x);
  vec2 f = fract(g);
  vec2 local = vec2(mix(0.055, 0.945, f.x), mix(0.945, 0.055, f.y));

  float rows = (uRes.y / uCell.y) * scale;
  float rcol = col + seed * 97.0;
  float h1 = hash11(rcol * 1.37 + 3.1);
  float h2 = hash11(rcol * 2.71 + 9.4);
  float h3 = hash11(rcol * 0.73 + 17.9);

  if (h3 > density) return vec3(0.0);

  float speed = mix(5.0, 13.0, h1);
  float len = mix(7.0, 25.0, h2);
  float travel = rows + len + 30.0;
  float phase = fract(time * speed / travel + h3 * 1.618);
  float head = rows + 9.0 - phase * travel;

  float rowCenter = floor(g.y) + 0.5;
  float behind = rowCenter - head;
  if (behind < -0.7 || behind > len) return vec3(0.0);

  float trail = pow(max(0.0, 1.0 - max(behind, 0.0) / len), 1.8) * step(0.0, behind);
  float headCore = exp(-abs(behind) * 1.55);
  float glow = max(trail, headCore);

  float tick = floor(time * 1.8 + h1 * 9.0 + hash21(vec2(col, rowCenter + seed)) * 5.0);
  float id = floor(hash21(vec2(col * 0.37 + tick * 1.13, rowCenter * 1.71 + tick * 0.91 + rcol * 0.11)) * 63.99);
  float glyph = glyphAt(local, id);

  vec3 deepGreen = vec3(0.10, 0.62, 0.38);
  vec3 lime = vec3(0.66, 1.0, 0.28);
  vec3 hot = vec3(0.86, 1.0, 0.80);

  vec3 color = mix(deepGreen, lime, smoothstep(0.12, 0.82, trail));
  color = mix(color, hot, smoothstep(0.72, 1.0, headCore) * 0.9);

  return color * glyph * glow * bright;
}

void main() {
  vec2 g = gl_FragCoord.xy / uCell;

  // horizontal signal tears during glitch pulses
  float band = floor(g.y * 0.5 + uTime * 2.0);
  float bandRnd = hash11(band * 7.31 + floor(uTime * 20.0) * 1.7);
  float shift = step(0.9, bandRnd) * (hash11(band * 3.7 + floor(uTime * 20.0)) - 0.5) * 2.2 * uGlitch;
  vec2 gg = vec2(g.x + shift, g.y);

  vec3 color = vec3(0.006, 0.017, 0.012);

  // far, small, slow layer
  color += rainLayer(gg * 2.0 + vec2(0.37, 0.0), 2.0, 2.0, uTime * 0.62, 0.72, 0.24);
  // primary rain
  color += rainLayer(gg, 1.0, 1.0, uTime, 0.86, 0.64);
  // sparse fast interference layer
  color += rainLayer(gg + vec2(0.0, 3.0), 1.0, 3.0, uTime * 1.45 + 10.0, 0.52, 0.30);

  vec2 nUv = gl_FragCoord.xy / uRes;

  // vignette
  vec2 vq = (nUv - 0.5) * vec2(1.12, 1.08);
  float vig = smoothstep(0.78, 0.2, length(vq));
  color *= mix(0.3, 1.0, vig);

  // mouse spotlight
  vec2 mq = (nUv - uMouse) * vec2(uRes.x / uRes.y, 1.0);
  float md = length(mq);
  color += color * smoothstep(0.36, 0.0, md) * 1.35;

  // faint CRT scanlines
  color *= 0.93 + 0.07 * sin(gl_FragCoord.y * 1.35 - uTime * 1.1);

  // grain
  color += (hash21(gl_FragCoord.xy + fract(uTime) * 91.7) - 0.5) * 0.016;

  color = pow(max(color, 0.0), vec3(0.94));
  gl_FragColor = vec4(color, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('[matrix-bg] shader compile failed:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createGlyphAtlas(): HTMLCanvasElement {
  const size = 512;
  const cell = 64;
  const cols = 8;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  GLYPHS.slice(0, 64).forEach((glyph, index) => {
    const isLatin = /^[\x21-\x7e]$/.test(glyph);
    ctx.font = isLatin
      ? '700 45px "JetBrains Mono", "SFMono-Regular", Menlo, monospace'
      : '700 45px "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", sans-serif';
    const col = index % cols;
    const row = Math.floor(index / cols);
    ctx.fillText(glyph, col * cell + cell / 2, row * cell + cell / 2 + 2);
  });

  return canvas;
}

export function MatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });

    if (!gl) {
      canvas.dataset.state = 'fallback';
      return;
    }

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

    if (!vertexShader || !fragmentShader) {
      canvas.dataset.state = 'fallback';
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      canvas.dataset.state = 'fallback';
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('[matrix-bg] program link failed:', gl.getProgramInfoLog(program));
      canvas.dataset.state = 'fallback';
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, createGlyphAtlas());

    const uniforms = {
      res: gl.getUniformLocation(program, 'uRes'),
      cell: gl.getUniformLocation(program, 'uCell'),
      time: gl.getUniformLocation(program, 'uTime'),
      mouse: gl.getUniformLocation(program, 'uMouse'),
      glitch: gl.getUniformLocation(program, 'uGlitch'),
      atlas: gl.getUniformLocation(program, 'uAtlas'),
    };

    const mouse = { x: 0.7, y: 0.58, targetX: 0.7, targetY: 0.58 };
    let time = 11.3;
    let glitch = 0;
    let glitchUntil = 0;
    let nextGlitch = performance.now() + 2600 + Math.random() * 2800;
    let raf = 0;
    let lastFrame = performance.now();
    let lastDraw = 0;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      gl.viewport(0, 0, width, height);
      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(uniforms.atlas, 0);
      gl.uniform2f(uniforms.res, width, height);
      gl.uniform2f(uniforms.cell, 18 * dpr, 22 * dpr);
      gl.uniform1f(uniforms.time, time);
      gl.uniform2f(uniforms.mouse, mouse.x, mouse.y);
      gl.uniform1f(uniforms.glitch, glitch);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const onPointerMove = (event: PointerEvent) => {
      mouse.targetX = event.clientX / Math.max(1, window.innerWidth);
      mouse.targetY = 1 - event.clientY / Math.max(1, window.innerHeight);
      if (reducedMotion) {
        mouse.x = mouse.targetX;
        mouse.y = mouse.targetY;
      }
    };

    const onResize = () => {
      if (reducedMotion) draw();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);
    canvas.dataset.state = 'ready';

    if (reducedMotion) {
      draw();
    } else {
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);

        if (now - lastDraw < 1000 / 32) return;
        const delta = Math.min((now - lastFrame) / 1000, 0.1);
        lastFrame = now;
        lastDraw = now;

        time += delta;
        mouse.x += (mouse.targetX - mouse.x) * 0.06;
        mouse.y += (mouse.targetY - mouse.y) * 0.06;

        if (now > nextGlitch && glitch <= 0.01) {
          glitch = 1;
          glitchUntil = now + 150;
          nextGlitch = now + 3600 + Math.random() * 4200;
        }
        if (now > glitchUntil) glitch = Math.max(0, glitch - delta * 6.5);

        draw();
      };

      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      gl.deleteBuffer(buffer);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="matrix-bg" aria-hidden="true" />;
}
