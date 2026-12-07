import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { palette } from "@/config/brand";

/**
 * "Anatomy of Quiet" — abstract, non-product brand sculpture.
 * An obsidian monolith sliced into five slabs, with champagne seams, a
 * burgundy core and two halo rings. `setProgress(p)` drives a scroll-linked
 * explode → reveal → reassemble sequence.
 *
 * If the legal gate for product visualization is open AND an approved GLB URL
 * is configured, `productModelUrl` is loaded instead; meshes named `part_*`
 * explode along `userData.explode` ([x,y,z]).
 */

export type SculptureOptions = {
  mobile: boolean;
  reduced: boolean;
  labels: HTMLElement[];
  productModelUrl?: string | null;
};

export type SculptureController = {
  setProgress: (p: number) => void;
  setActive: (active: boolean) => void;
  resize: () => void;
  dispose: () => void;
};

const ss = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function createSculpture(canvas: HTMLCanvasElement, opts: SculptureOptions): SculptureController {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !opts.mobile,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.mobile ? 1 : 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.35, 8.2);

  // ---------- lights ----------
  scene.add(new THREE.AmbientLight(palette.ivory, 0.08));
  const key = new THREE.DirectionalLight(palette.ivory, 1.6);
  key.position.set(-3, 4, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(palette.champagne, 2.2);
  rim.position.set(4, 2, -4);
  scene.add(rim);
  const under = new THREE.PointLight(palette.burgundy, 18, 12, 1.6);
  under.position.set(0, -2.6, 1.5);
  scene.add(under);

  const root = new THREE.Group();
  scene.add(root);

  // ---------- materials ----------
  const obsidian = new THREE.MeshPhysicalMaterial({
    color: palette.midnight,
    metalness: 0.25,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
  });
  const wineGlass = new THREE.MeshPhysicalMaterial({
    color: palette.maroon,
    metalness: 0.1,
    roughness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    sheen: 0.6,
    sheenColor: new THREE.Color(palette.burgundy),
  });
  const champagne = new THREE.MeshStandardMaterial({
    color: palette.champagne,
    metalness: 1,
    roughness: 0.28,
    transparent: true,
  });
  const coreMat = new THREE.MeshStandardMaterial({
    color: palette.wine,
    emissive: new THREE.Color(palette.burgundy),
    emissiveIntensity: 0.2,
    roughness: 0.35,
    metalness: 0.2,
  });

  // ---------- abstract sculpture ----------
  const SLABS = 6;
  const slabH = 0.4;
  const slabs: THREE.Mesh[] = [];
  const seams: THREE.Mesh[] = [];
  const geoSlab = new RoundedBoxGeometry(1.6, slabH - 0.02, 1.6, opts.mobile ? 2 : 4, 0.05);
  const geoSeam = new THREE.BoxGeometry(1.5, 0.008, 1.5);
  for (let i = 0; i < SLABS; i++) {
    const m = new THREE.Mesh(geoSlab, i === 3 ? wineGlass : obsidian);
    m.position.y = (i - (SLABS - 1) / 2) * slabH;
    slabs.push(m);
    root.add(m);
    if (i < SLABS - 1) {
      const s = new THREE.Mesh(geoSeam, champagne);
      s.position.y = m.position.y + slabH / 2;
      seams.push(s);
      root.add(s);
    }
  }

  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, opts.mobile ? 2 : 4), coreMat);
  root.add(core);
  const coreLight = new THREE.PointLight(palette.burgundy, 0, 5, 2);
  root.add(coreLight);

  const halos: THREE.Mesh[] = [];
  const geoHalo = new THREE.TorusGeometry(1.45, 0.007, 8, opts.mobile ? 96 : 200);
  for (let i = 0; i < 2; i++) {
    const h = new THREE.Mesh(geoHalo, champagne);
    h.rotation.x = Math.PI / 2 + (i ? 0.35 : -0.25);
    h.rotation.y = i ? 0.4 : -0.2;
    halos.push(h);
    root.add(h);
  }

  // soft floor glow
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 128;
  const gctx = glowCanvas.getContext("2d")!;
  const grad = gctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(118,30,50,0.55)");
  grad.addColorStop(1, "rgba(118,30,50,0)");
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, 128, 128);
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 6),
    new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.9;
  scene.add(floor);

  // ---------- optional approved product model (legal-gated) ----------
  let productParts: { obj: THREE.Object3D; base: THREE.Vector3; dir: THREE.Vector3 }[] | null = null;
  if (opts.productModelUrl) {
    import("three/addons/loaders/GLTFLoader.js").then(({ GLTFLoader }) => {
      new GLTFLoader().load(opts.productModelUrl!, (gltf) => {
        root.clear();
        root.add(gltf.scene);
        productParts = [];
        gltf.scene.traverse((o) => {
          if (o.name.startsWith("part_")) {
            const d = (o.userData.explode as number[] | undefined) ?? [0, 0, 0];
            productParts!.push({ obj: o, base: o.position.clone(), dir: new THREE.Vector3(...d) });
          }
        });
        render(performance.now());
      });
    });
  }

  // ---------- state ----------
  let baseZ = 8.2;
  let progress = 0;
  let smooth = 0;
  let active = false;
  let raf = 0;
  const haloAnchor = new THREE.Object3D();
  haloAnchor.position.set(1.45, 0, 0);
  halos[0].add(haloAnchor);
  const anchorTargets = [slabs[SLABS - 1], core, haloAnchor, slabs[0]];
  const v = new THREE.Vector3();

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the sculpture framed on narrow screens.
    baseZ = w / h < 0.8 ? 10.5 : 8.2;
    camera.position.z = baseZ;
    camera.updateProjectionMatrix();
  };

  const apply = (p: number, time: number) => {
    const e = ss(0.08, 0.42, p) * (1 - ss(0.74, 0.94, p));
    const idle = opts.reduced ? 0 : time * 0.00012;

    if (productParts) {
      productParts.forEach(({ obj, base, dir }) => obj.position.copy(base).addScaledVector(dir, e));
    } else {
      slabs.forEach((m, i) => {
        const c = i - (SLABS - 1) / 2;
        // the two centre slabs part furthest, opening a chamber for the core
        m.position.y = c * slabH + c * 0.36 * e + Math.sign(c) * 0.32 * e;
        m.position.x = (i % 2 ? 1 : -1) * 0.14 * e;
        m.rotation.y = c * 0.34 * e;
      });
      seams.forEach((s, i) => {
        const below = slabs[i].position.y;
        const above = slabs[i + 1].position.y;
        s.position.y = (below + above) / 2;
        s.rotation.y = (slabs[i].rotation.y + slabs[i + 1].rotation.y) / 2;
        const k = 0.4 + 0.75 * e;
        s.scale.set(k, 1, k);
      });
      (champagne as THREE.MeshStandardMaterial).opacity = 0.25 + 0.5 * e;
      coreMat.emissiveIntensity = 0.1 + 1.1 * e;
      coreLight.intensity = 4 * e;
      core.scale.setScalar(0.55 + 0.45 * e);
      core.rotation.y = time * 0.0004;
      halos.forEach((h, i) => {
        const k = 1 + 0.55 * e;
        h.scale.set(k, k, k);
        h.rotation.z = (i ? -1 : 1) * (idle * 3 + e * 0.8);
      });
    }

    root.rotation.y = -0.6 + p * Math.PI * 0.9 + idle;
    root.rotation.x = 0.08 * Math.sin(time * 0.0003);
    root.position.y = opts.reduced ? 0 : Math.sin(time * 0.0007) * 0.04;
    camera.position.z = baseZ + 2.4 * e;
    camera.position.y = 0.35 + 0.2 * e;
    camera.lookAt(0, 0, 0);

    // HTML labels follow their parts
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    opts.labels.forEach((el, i) => {
      const target = anchorTargets[i];
      if (!target) return;
      target.getWorldPosition(v);
      v.project(camera);
      // keep the whole label (hairline + word) inside the canvas on narrow screens
      const x = Math.max(8, Math.min((v.x * 0.5 + 0.5) * w, w - el.offsetWidth - 8));
      const y = (-v.y * 0.5 + 0.5) * h;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      el.style.opacity = String(ss(0.18, 0.4, p) * (1 - ss(0.7, 0.82, p)));
    });
  };

  const render = (time: number) => {
    apply(smooth, time);
    renderer.render(scene, camera);
  };

  const loop = (time: number) => {
    raf = requestAnimationFrame(loop);
    smooth += (progress - smooth) * 0.12;
    render(time);
  };

  resize();
  window.addEventListener("resize", resize);

  return {
    setProgress(p) {
      progress = p;
      if (opts.reduced || !active) {
        smooth = p;
        render(performance.now());
      }
    },
    setActive(next) {
      if (next === active) return;
      active = next;
      cancelAnimationFrame(raf);
      if (active && !opts.reduced) raf = requestAnimationFrame(loop);
    },
    resize,
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => m.dispose());
        }
      });
      glowTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
