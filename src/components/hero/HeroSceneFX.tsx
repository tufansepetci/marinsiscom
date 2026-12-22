"use client";

import React, { useEffect, useRef } from "react";

interface HeroSceneFXProps {
  imageSrc: string;
  mode?: "ocean" | "radar" | "horizon";
}

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uResolution;
uniform vec2 uImageSize;
uniform vec2 uMouse;
uniform float uTime;
uniform float uMode; // 0 = ocean, 1 = radar, 2 = horizon

vec2 coverUv(vec2 uv, vec2 res, vec2 imgSize) {
  float screenRatio = res.x / max(res.y, 1.0);
  float imageRatio = imgSize.x / max(imgSize.y, 1.0);
  vec2 scale = vec2(1.0);
  if (screenRatio > imageRatio) {
    scale.y = imageRatio / screenRatio;
  } else {
    scale.x = screenRatio / imageRatio;
  }
  return (uv - 0.5) * scale + 0.5;
}

float organicGlint(vec2 uv, float t) {
  float a = sin(uv.x * 38.0 + t * 1.15 + cos(uv.y * 22.0 - t * 0.7));
  float b = cos(uv.y * 46.0 - t * 0.95 + sin(uv.x * 29.0 + t * 0.8));
  float c = sin((uv.x * 19.0 - uv.y * 31.0) + t * 0.65);
  return pow(max(0.0, a * b * (0.5 + 0.5 * c)), 6.0);
}

void main() {
  vec2 baseUv = vec2(vUv.x, 1.0 - vUv.y);
  vec2 uv = coverUv(baseUv, uResolution, uImageSize);

  // Subtle clamped mouse parallax (+/- 0.008)
  vec2 parallax = clamp(uMouse, -1.0, 1.0) * 0.008;
  uv = clamp(uv + parallax, 0.002, 0.998);

  // Mask: lower 38% is water/foreground, upper stays rigid
  float waterMask = smoothstep(0.58, 0.86, baseUv.y);

  vec2 sampleUv = uv;
  if (uMode < 0.5) {
    // Dual-phase gentle sea flow on lower water region only
    float p1 = fract(uTime * 0.07);
    float p2 = fract(uTime * 0.07 + 0.5);
    float blend = abs(2.0 * p1 - 1.0);
    vec2 flow = vec2(
      sin(uv.y * 28.0 + uTime * 0.9) * 0.0022,
      cos(uv.x * 22.0 + uTime * 0.7) * 0.0014
    ) * waterMask;
    vec4 c1 = texture2D(uTex, clamp(uv + flow * p1, 0.002, 0.998));
    vec4 c2 = texture2D(uTex, clamp(uv + flow * p2, 0.002, 0.998));
    vec3 col = mix(c1.rgb, c2.rgb, blend);

    // Organic non-linear water shimmer
    float glint = organicGlint(uv * vec2(1.4, 1.0), uTime) * waterMask * 0.24;
    col += vec3(0.85, 0.94, 1.0) * glint;

    gl_FragColor = vec4(col, 1.0);
    return;
  }

  vec3 col = texture2D(uTex, sampleUv).rgb;

  if (uMode > 0.5 && uMode < 1.5) {
    // Subtle maritime radar light sweep across dark glass
    vec2 centered = baseUv - vec2(0.72, 0.45);
    float angle = atan(centered.y, centered.x);
    float sweep = fract((angle / 6.2831853) - uTime * 0.14);
    float beam = pow(max(0.0, 1.0 - sweep * 4.5), 3.0) * smoothstep(0.65, 0.05, length(centered));
    col += vec3(0.05, 0.65, 0.92) * beam * 0.14;
  } else {
    // Soft horizon atmospheric luminance pulse
    float horizonGlow = exp(-pow((baseUv.y - 0.35) * 4.2, 2.0)) * (0.04 + 0.03 * sin(uTime * 0.8));
    col += vec3(0.93, 0.25, 0.26) * horizonGlow;
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

export function HeroSceneFX({ imageSrc, mode = "ocean" }: HeroSceneFXProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, "aPos");
    const uResolution = gl.getUniformLocation(prog, "uResolution");
    const uImageSize = gl.getUniformLocation(prog, "uImageSize");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMode = gl.getUniformLocation(prog, "uMode");

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let imgW = 1920;
    let imgH = 1080;
    let ready = false;
    let disposed = false;
    let rafId = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (disposed) return;
      imgW = img.naturalWidth || 1920;
      imgH = img.naturalHeight || 1080;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      ready = true;
    };
    img.src = imageSrc;

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      mouse.ty = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const start = performance.now();
    const modeVal = mode === "radar" ? 1.0 : mode === "horizon" ? 2.0 : 0.0;

    const render = (now: number) => {
      if (disposed) return;
      if (ready) {
        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;
        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform2f(uImageSize, imgW, imgH);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.uniform1f(uTime, (now - start) / 1000);
        gl.uniform1f(uMode, modeVal);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [imageSrc, mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
