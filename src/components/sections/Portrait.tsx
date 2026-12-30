"use client";
import { useEffect, useRef } from "react";

const FS = `precision mediump float;
uniform sampler2D t; uniform vec2 r, m; uniform float cell;
float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
void main(){
  vec2 f=vec2(gl_FragCoord.x, r.y-gl_FragCoord.y);
  vec2 d=f-m; float k=max(0.,1.-length(d)/(r.x*.22));
  f-=d*k*k*.6;
  vec2 q=floor(f/cell);
  vec4 c=texture2D(t,(q+.5)*cell/r);
  float v=step(b2(.5*q)*.25+b2(q)+.03, c.r), a=step(.5,c.a);
  gl_FragColor=vec4(vec3(v*.95)*a,a);
}`;

export function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      gl = c.getContext("webgl");
    const fallback = () => {
      c.style.background = "url(/portrait.png) bottom/contain no-repeat";
    };
    if (!gl) return fallback();
    const p = gl.createProgram()!;
    for (const [type, src] of [
      [
        gl.VERTEX_SHADER,
        "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}",
      ],
      [gl.FRAGMENT_SHADER, FS],
    ] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(p, sh);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return fallback();
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(p, n);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mx = -9999,
      my = -9999,
      frame = 0,
      start = 0;
    const draw = (now: number) => {
      start ||= now;
      const dpr = Math.min(devicePixelRatio, 2),
        w = c.clientWidth * dpr,
        h = c.clientHeight * dpr;
      if (c.width !== Math.round(w)) {
        c.width = w;
        c.height = h;
        gl.viewport(0, 0, c.width, c.height);
      }
      const t = still ? 1 : Math.min(1, (now - start) / 1400);
      gl.uniform2f(u("r"), c.width, c.height);
      gl.uniform2f(u("m"), mx * dpr, my * dpr);
      gl.uniform1f(u("cell"), Math.round(dpr * (1.5 + 22 * (1 - t) ** 3)));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = t < 1 ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      wake();
    };
    img.src = "/portrait.png";
    const move = (e: PointerEvent) => {
      if (still) return;
      const b = c.getBoundingClientRect();
      mx = e.clientX - b.left;
      my = e.clientY - b.top;
      wake();
    };
    addEventListener("pointermove", move);
    addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      img.onload = null;
      removeEventListener("pointermove", move);
      removeEventListener("resize", wake);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className="portrait hidden md:block"
      role="img"
      aria-label="Dithered portrait of Franco"
    />
  );
}
