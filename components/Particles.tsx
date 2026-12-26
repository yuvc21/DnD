'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const W = 240, N = W * 250;

function sample(src: CanvasImageSource, w: number, h: number) {
  const H = Math.round(N / W), c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  const k = Math.min(W / w, H / h);
  g.drawImage(src, (W - w * k) / 2, (H - h * k) / 2, w * k, h * k);
  const d = g.getImageData(0, 0, W, H).data;
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const [r, gr, b, a] = d.slice(i * 4, i * 4 + 4);
    const lum = (r + gr + b) / 765;
    const show = a > 40 && lum > 0.06;
    pos.set([((i % W) - W / 2) / 26, (H / 2 - Math.floor(i / W)) / 26, show ? lum * 0.4 : -40], i * 3);
    col.set([r / 255, gr / 255, b / 255], i * 3);
  }
  return { pos, col };
}

const load = (url: string) => new Promise<HTMLImageElement | null>((res) => {
  const i = new Image();
  i.onload = () => res(i);
  i.onerror = () => res(null);
  i.src = url;
});

export default function Particles({ images, bg }: { images: string[]; bg: string }) {
  const host = useRef<HTMLDivElement>(null);
  const key = images.join();
  useEffect(() => {
    let frame = 0, dead = false;
    const el = host.current!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let gl: THREE.WebGLRenderer;
    try { gl = new THREE.WebGLRenderer({ alpha: true }); } catch { return; }
    gl.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    el.appendChild(gl.domElement);
    const panes: HTMLDivElement[] = [];
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    cam.position.z = 14;
    const mouse = new THREE.Vector2();
    const move = (e: PointerEvent) => mouse.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);
    addEventListener('pointermove', move);

    Promise.all(key.split(',').map(load)).then((found) => {
      if (dead) return;
      const shapes = found.flatMap((i) => (i ? [sample(i, i.width, i.height)] : []));
      if (!shapes.length) return;
      for (const img of found) {
        if (!img) continue;
        // translucent glossy card holding the frosted picture
        const card = document.createElement('div');
        const solid = !img.src.includes('logo');
        card.style.cssText = 'position:absolute;opacity:0;overflow:hidden;border-radius:36px;';
        if (solid) {
          // edges and corners fade into the background
          const fade = 'linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent),' +
            'linear-gradient(transparent,#000 7%,#000 93%,transparent)';
          card.style.maskImage = fade;
          card.style.maskComposite = 'intersect';
          card.style.backdropFilter = 'blur(26px)';
        }
        img.style.cssText = 'display:block;width:100%;height:100%;filter:blur(8px) sepia(.35) saturate(1.15) brightness(.85);' +
          (solid ? 'transform:scale(1.04);opacity:.72' : '');
        const gloss = document.createElement('div');
        if (solid) gloss.style.cssText = 'position:absolute;inset:0;background:' +
          'linear-gradient(115deg,transparent 30%,rgba(255,236,210,.18) 42%,transparent 58%),' +
          'linear-gradient(160deg,rgba(24,30,52,.55),rgba(24,30,52,.1) 50%,rgba(214,106,44,.35))';
        card.append(img, gloss);
        el.appendChild(card);
        panes.push(card);
      }
      const geo = new THREE.BufferGeometry();
      const attr = (name: string) => {
        const a = new THREE.BufferAttribute(new Float32Array(N * 3), 3);
        geo.setAttribute(name, a);
        return a;
      };
      const pa = attr('position'), pb = attr('to'), ca = attr('ca'), cb = attr('cb');
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { m: { value: 0 }, t: { value: 0 }, s: { value: 1 } },
        vertexShader: `attribute vec3 to, ca, cb; uniform float m, t, s; varying vec3 c;
          void main(){ vec3 p = mix(position, to, m);
            float n = fract(sin(dot(position.xy, vec2(12.9,78.2))) * 43758.5);
            float burst = sin(m * 3.14159);
            p += vec3(sin(n*40.+t)*.5, -(1. + n*5.), sin(n*23.)) * burst;
            p.z += sin(t*1.5 + p.x*.8 + p.y) * .02;
            c = mix(ca, cb, m); vec4 mv = modelViewMatrix * vec4(p,1.);
            gl_Position = projectionMatrix * mv; gl_PointSize = s / -mv.z; }`,
        fragmentShader: `varying vec3 c; void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard;
          gl_FragColor = vec4(c * 1.15, smoothstep(.5, .1, d) * .8); }`,
      });
      const points = new THREE.Points(geo, mat);
      points.frustumCulled = false;
      points.scale.setScalar(0.75);
      scene.add(points);
      let seg = -1;
      const tick = (ms: number) => {
        const w = el.clientWidth, h = el.clientHeight;
        gl.setSize(w, h);
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
        mat.uniforms.s.value = h * gl.getPixelRatio() * 0.1;
        const max = document.getElementById('story')!.offsetHeight - innerHeight;
        el.style.setProperty('--out', String(THREE.MathUtils.clamp((scrollY - max) / (innerHeight * 0.6), 0, 1)));
        const p = max > 0 ? Math.min(scrollY / max, 1) * (shapes.length - 1) : 0;
        const i = Math.max(0, Math.min(Math.floor(p), shapes.length - 2));
        if (i !== seg) {
          seg = i;
          const from = shapes[i], next = shapes[i + 1] ?? from;
          pa.array.set(from.pos); pb.array.set(next.pos); ca.array.set(from.col); cb.array.set(next.col);
          for (const a of [pa, pb, ca, cb]) a.needsUpdate = true;
        }
        mat.uniforms.m.value = THREE.MathUtils.smoothstep(p - i, 0.2, 0.85);
        mat.uniforms.t.value = still ? 0 : ms / 1000;
        const m = mat.uniforms.m.value;
        const side = w > 768 ? 1 : 0;
        points.position.x = 4.6 * side;
        points.rotation.y = still ? 0 : mouse.x * 0.5 * Math.sin(m * Math.PI);
        points.rotation.x = still ? 0 : mouse.y * 0.3 * Math.sin(m * Math.PI);
        let shown = 0;
        panes.forEach((card, k) => {
          const o = k === i ? Math.max(0, 1 - m * 3) : k === i + 1 ? Math.max(0, m * 3 - 2) : 0;
          shown = Math.max(shown, o);
          // the card takes the picture's own proportions
          const img = card.firstChild as HTMLImageElement;
          const fit = Math.min((h * 0.6) / img.naturalWidth, (h * 0.78) / img.naturalHeight,
            (w * 0.9) / img.naturalWidth);
          const bw = img.naturalWidth * fit, bh = img.naturalHeight * fit;
          Object.assign(card.style, {
            opacity: `calc(${o} * (1 - var(--out, 0)))`, width: `${bw}px`, height: `${bh}px`,
            left: `${w / 2 + h * 0.4 * side - bw / 2}px`, top: `${(h - bh) / 2}px`,
            transform: `translateY(${(k === i ? m : m - 1) * h * 0.5}px)`,
          });
        });
        gl.domElement.style.opacity = `calc(${1 - shown} * (1 - var(--out, 0)))`;
        gl.render(scene, cam);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    return () => {
      dead = true;
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', move);
      gl.dispose();
      gl.domElement.remove();
      panes.forEach((card) => card.remove());
    };
  }, [key]);
  return (
    <div ref={host} aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" style={{ background: bg }}>
    </div>
  );
}
