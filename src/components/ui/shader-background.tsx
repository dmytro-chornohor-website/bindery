"use client";

// Animated page background: the "Mesh drift" shader from the 21st.dev Shader Builder
// (owner's reference), recoloured to the Bindery canvas palette. One WebGL canvas, no dependencies.
// The CSS gradient on <body> stays underneath as the fallback when WebGL is unavailable.

import { useEffect, useRef } from "react";
import { shaderPalette } from "@/design/tokens";

const VERT = `attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`;

const FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec3 u_colors[8];
uniform vec4 u_scene;      // resolution.xy, time, colour count
uniform vec4 u_shape;      // scale, intensity, paramA, warp
uniform vec4 u_surface;    // detail, contrast, brightness, saturation
uniform vec4 u_finish;     // hue, vignette, blur, grain
uniform vec4 u_transform;  // seed, rotation, drift, OKLab toggle
uniform vec4 u_space;      // offset.xy, pointer.xy
uniform vec4 u_cursor;     // presence, effect, strength, radius

#define u_resolution u_scene.xy
#define u_time u_scene.z
#define u_colorCount u_scene.w
#define u_scale u_shape.x
#define u_intensity u_shape.y
#define u_warp u_shape.w
#define u_detail u_surface.x
#define u_contrast u_surface.y
#define u_brightness u_surface.z
#define u_saturation u_surface.w
#define u_vignette u_finish.y
#define u_grain u_finish.w
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define u_seed u_transform.x
#else
#define u_seed mod(u_transform.x, 31.0)
#endif
#define u_rotate u_transform.y
#define u_drift u_transform.z
#define u_offset u_space.xy
#define u_mouse u_space.zw
#define u_cursorPresence u_cursor.x
#define u_cursorStrength u_cursor.z
#define u_cursorRadius u_cursor.w

float hash21(vec2 p) {
#ifndef GL_FRAGMENT_PRECISION_HIGH
  p = mod(p, 31.0);
#endif
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float grainHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    a *= 0.5;
  }
  return v;
}

// Colour blobs drift on slow orbits; each pixel is a weighted mix of the nearby blobs.
vec3 shade(vec2 p, float t) {
  vec3 acc = u_colors[0] * 0.15;
  float total = 0.15;
  for (int i = 0; i < 8; i++) {
    if (float(i) >= u_colorCount) break;
    float fi = float(i);
    vec2 c = vec2(sin(t * (0.21 + fi * 0.071) + fi * 2.4 + u_seed),
                  cos(t * (0.17 + fi * 0.093) + fi * 1.7)) * (0.45 + u_intensity * 0.35);
    float w = exp(-dot(p - c, p - c) * 6.0);
    acc += u_colors[i] * w;
    total += w;
  }
  return acc / total;
}

void main() {
  vec2 screenUv = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  float cursorMask = 0.0;
  if (u_cursorPresence > 0.001) {
    vec2 cursor = (0.5 * u_mouse * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    cursorMask = u_cursorPresence * (1.0 - smoothstep(0.0, u_cursorRadius, length(p - cursor)));
  }
  p *= u_scale;
  float cr = cos(u_rotate), sr = sin(u_rotate);
  p = mat2(cr, -sr, sr, cr) * p;
  p += u_offset;
  p += u_drift * vec2(sin(u_time * 0.31), cos(u_time * 0.23));
  p += u_warp * (vec2(fbm(p * u_detail + u_seed), fbm(p * u_detail + vec2(5.2, 1.3))) - 0.5);

  vec3 col = shade(p, u_time);
  col = (col - 0.5) * u_contrast + 0.5;
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(luma), col, u_saturation);
  col += u_brightness;
  col *= 1.0 - u_vignette * smoothstep(0.35, 1.0, length(screenUv - 0.5) * 1.41421356);
  // Soft light that follows the pointer.
  col += (vec3(0.18) + col * 0.12) * cursorMask * u_cursorStrength;
  col += (grainHash(gl_FragCoord.xy + vec2(u_seed * 17.0, u_seed * 31.0)) - 0.5) * u_grain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];

// Bindery canvas palette: cream base, then peach, sky, lilac and butter blobs.
const COLORS = shaderPalette.map(hex);

const S = {
  scale: 1.02,
  intensity: 0.59,
  warp: 0.09,
  detail: 2.304,
  contrast: 1.12,
  brightness: 0.02,
  saturation: 1.15,
  vignette: 0,
  grain: 0.035,
  seed: 115,
  rotate: 4.2761,
  offsetX: 0.24,
  offsetY: -0.12,
  drift: 0.136,
  cursorStrength: 0.5,
  cursorRadius: 0.7,
  timeScale: -0.309,
};

/** A soft background needs few pixels: render small and let the browser upscale it. */
const PIXEL_BUDGET = 900_000;
const FRAME_MS = 1000 / 30;

// The context is released one tick after unmount, so an immediate remount (React dev
// double-mount, fast refresh) cancels the release and reuses a live context.
const pendingRelease = new WeakMap<HTMLCanvasElement, number>();

export function ShaderBackground({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    window.clearTimeout(pendingRelease.get(canvas));
    pendingRelease.delete(canvas);
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;

    // Each create* call returns null once the context is lost: then the CSS gradient stays.
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram();
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!program || !vs || !fs) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return; // keep the CSS gradient
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uScene = u("u_scene");
    const uSpace = u("u_space");
    const uCursor = u("u_cursor");
    const colors = new Float32Array(24);
    colors.set(COLORS.flat());
    gl.uniform3fv(u("u_colors"), colors);
    gl.uniform4f(u("u_shape"), S.scale, S.intensity, 0, S.warp);
    gl.uniform4f(u("u_surface"), S.detail, S.contrast, S.brightness, S.saturation);
    gl.uniform4f(u("u_finish"), 0, S.vignette, 0, S.grain);
    gl.uniform4f(u("u_transform"), S.seed, S.rotate, S.drift, 1);

    // Full motion only on a wide screen with a mouse; phones, tablets and reduced motion get one still frame.
    const fullQuery = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let animate = fullQuery.matches;
    const start = performance.now();
    let raf = 0;
    let last = 0;
    let visible = document.visibilityState === "visible";
    let mouse = { x: 0, y: 0, tx: 0, ty: 0, p: 0, tp: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth * dpr;
      const h = canvas.clientHeight * dpr;
      const k = Math.min(1, Math.sqrt(PIXEL_BUDGET / Math.max(1, w * h)));
      const width = Math.max(1, Math.round(w * k));
      const height = Math.max(1, Math.round(h * k));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const draw = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      const follow = 1 - Math.exp(-8 * dt);
      mouse.x += (mouse.tx - mouse.x) * follow;
      mouse.y += (mouse.ty - mouse.y) * follow;
      mouse.p += (mouse.tp - mouse.p) * follow;
      resize();
      const t = animate ? ((now - start) / 1000) * S.timeScale : 0;
      gl.uniform4f(uScene, canvas.width, canvas.height, t, COLORS.length);
      gl.uniform4f(uSpace, S.offsetX, S.offsetY, mouse.x, mouse.y);
      gl.uniform4f(uCursor, animate ? mouse.p : 0, 4, S.cursorStrength, S.cursorRadius);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || !animate) return;
      raf = requestAnimationFrame(loop);
      if (now - last >= FRAME_MS) draw(now);
    };
    const kick = () => {
      if (animate && visible && !raf) raf = requestAnimationFrame(loop);
    };
    const still = () => {
      last = 0;
      draw(performance.now());
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
      if (mouse.tp === 0 && mouse.p < 0.01) mouse = { ...mouse, x: mouse.tx, y: mouse.ty };
      mouse.tp = 1;
    };
    const onLeave = () => {
      mouse.tp = 0;
    };
    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      if (!visible) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else kick();
    };
    const onMode = () => {
      animate = fullQuery.matches;
      if (animate) kick();
      else still();
    };
    const onResize = () => {
      if (!animate) still();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    fullQuery.addEventListener("change", onMode);

    still();
    canvas.style.opacity = "1";
    kick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      fullQuery.removeEventListener("change", onMode);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      const timer = window.setTimeout(() => {
        if (pendingRelease.get(canvas) !== timer) return;
        pendingRelease.delete(canvas);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      }, 0);
      pendingRelease.set(canvas, timer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      style={{ opacity: 0, transition: "opacity 600ms var(--ease-out)" }}
    />
  );
}
