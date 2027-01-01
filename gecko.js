// Procedural crested gecko (Correlophus ciliatus): smooth bendable body, eyelash crests,
// lidless eyes with slit pupils, toe pads, granular skin. Uses the global THREE passed in.
export function makeGecko(THREE, opts = {}) {
  const V = THREE.Vector3;
  const N = 72, M = 28;              // rings along spine, vertices per ring
  const L = 4.4, Z0 = 1.45;          // total length, snout z
  const root = new THREE.Group();    // positioned at collision centre
  const SC = opts.scale || 1;
  const model = new THREE.Group(); model.position.y = -0.26 * SC; model.scale.setScalar(SC); root.add(model);

  /* ---------- skin textures ---------- */
  let sd = 9; const rnd = () => { sd = sd + 0x6D2B79F5 | 0; let t = Math.imul(sd ^ sd >>> 15, 1 | sd); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const TW = 1024, TH = 2048;
  const col = cv(TW, TH), cg = col.getContext('2d');
  const hgt = cv(TW, TH), hg = hgt.getContext('2d');
  // u: around body (0 right side, .25 top, .5 left, .75 belly). v: snout(0, top of canvas) -> tail(1)
  const base = opts.base || '#cfb084', cream = opts.cream || '#efdcb2', belly = '#eadbb0';
  const rust = opts.rust || '#a8682a', dark = opts.dark || '#2e2824';
  cg.fillStyle = base; cg.fillRect(0, 0, TW, TH);
  const top = TW * .25;
  // flanks: slightly greyer/darker than the dorsal plateau
  let gr = cg.createLinearGradient(0, 0, TW, 0);
  for (const [p, a] of [[0, .22], [.1, .12], [.17, 0], [.33, 0], [.4, .12], [.5, .22], [.6, .08], [.75, 0], [.9, .08], [1, .22]]) gr.addColorStop(p, `rgba(95,80,60,${a})`);
  cg.fillStyle = gr; cg.fillRect(0, 0, TW, TH);
  // pale belly
  gr = cg.createLinearGradient(0, 0, TW, 0);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.58, 'rgba(0,0,0,0)'); gr.addColorStop(.66, belly); gr.addColorStop(.84, belly); gr.addColorStop(.92, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  cg.fillStyle = gr; cg.fillRect(0, 0, TW, TH);
  // dorsal plateau: light cream band bordered by the crest rows
  cg.filter = 'blur(2px)'; cg.fillStyle = cream;
  cg.beginPath();
  const bw = v => TW * (v < .12 ? .11 : v < .5 ? .085 : Math.max(.02, .085 * (1 - (v - .5) * 1.6)));
  for (let y = 0; y <= TH; y += 8) cg.lineTo(top + bw(y / TH), y);
  for (let y = TH; y >= 0; y -= 8) cg.lineTo(top - bw(y / TH), y);
  cg.fill();
  // tricolour flank streaks: vertical dark + rust bars below the crest line (body only)
  cg.filter = 'blur(2.5px)';
  for (let i = 0; i < 260; i++) {
    const sideL = i % 2, v = .15 + rnd() * .42, u0 = sideL ? .5 - .09 : .09;
    const x = TW * (u0 + (rnd() - .5) * .13), y = TH * v, tall = 20 + rnd() * 60;
    cg.globalAlpha = .25 + rnd() * .4; cg.fillStyle = rnd() < .6 ? dark : rust;
    cg.save(); cg.translate(x, y); cg.rotate((rnd() - .5) * .5); cg.beginPath(); cg.ellipse(0, 0, 3 + rnd() * 6, tall, 0, 0, 7); cg.fill(); cg.restore();
  }
  // tail: dark side blotches, cream top
  for (let i = 0; i < 60; i++) { const sideL = i % 2, v = .52 + rnd() * .45, x = TW * ((sideL ? .5 : 0) + (rnd() - .5) * .12), y = TH * v; cg.globalAlpha = .3 + rnd() * .4; cg.fillStyle = rnd() < .6 ? dark : rust; cg.beginPath(); cg.ellipse(x < 0 ? x + TW : x, y, 6 + rnd() * 12, 10 + rnd() * 30, 0, 0, 7); cg.fill(); }
  // pinstripe / dorsal orange dashes on the plateau
  cg.filter = 'blur(1px)';
  for (let i = 0; i < 420; i++) { const v = .1 + rnd() * .5, y = TH * v, x = top + (rnd() - .5) * 2 * bw(v) * .95; cg.globalAlpha = .45 + rnd() * .5; cg.fillStyle = rnd() < .8 ? rust : dark; cg.beginPath(); cg.ellipse(x, y, 2 + rnd() * 7, 1.5 + rnd() * 2.5, (rnd() - .5) * .6, 0, 7); cg.fill(); }
  // crest border lines: a crisp white rim along both plateau edges
  cg.filter = 'blur(1px)'; cg.globalAlpha = .9; cg.strokeStyle = '#fbf3de'; cg.lineWidth = 6;
  for (const sg of [1, -1]) { cg.beginPath(); for (let y = TH * .02; y <= TH * .58; y += 8) cg.lineTo(top + sg * bw(y / TH), y); cg.stroke(); }
  cg.filter = 'none'; cg.globalAlpha = 1;
  // head: cream lip band, darker mask behind eye, small dark line on head top
  cg.fillStyle = 'rgba(250,236,200,.8)'; for (const u of [.94, .56]) cg.fillRect(TW * u - 22, 0, 44, TH * .13);
  cg.fillStyle = 'rgba(80,62,45,.28)'; for (const u of [.04, .46]) { cg.beginPath(); cg.ellipse(TW * u, TH * .095, 34, 70, 0, 0, 7); cg.fill(); }
  // reddish nostril tip
  cg.fillStyle = 'rgba(190,110,80,.5)'; cg.fillRect(0, 0, TW, 10);
  // granular scales: colour jitter + height map
  hg.fillStyle = '#000'; hg.fillRect(0, 0, TW, TH);
  for (let i = 0; i < 46000; i++) {
    const x = rnd() * TW, y = rnd() * TH, r = 2 + rnd() * 1.6 + (y < TH * .14 ? .4 : 0);
    const g2 = hg.createRadialGradient(x, y, 0, x, y, r); g2.addColorStop(0, 'rgba(255,255,255,.95)'); g2.addColorStop(1, 'rgba(255,255,255,0)');
    hg.fillStyle = g2; hg.fillRect(x - r, y - r, r * 2, r * 2);
    if (i % 4 === 0) { cg.fillStyle = rnd() < .5 ? 'rgba(255,250,235,.09)' : 'rgba(60,45,30,.08)'; cg.beginPath(); cg.arc(x, y, r, 0, 7); cg.fill(); }
  }
  // tubercles (larger scales) on flanks
  for (let i = 0; i < 700; i++) { const x = TW * (rnd() < .5 ? .05 + rnd() * .14 : .36 + rnd() * .14), y = TH * (.15 + rnd() * .4), r = 4 + rnd() * 3; const g2 = hg.createRadialGradient(x, y, 0, x, y, r); g2.addColorStop(0, '#fff'); g2.addColorStop(1, 'rgba(255,255,255,0)'); hg.fillStyle = g2; hg.fillRect(x - r, y - r, 2 * r, 2 * r); }
  const toNormal = (src, strength) => {
    const w = src.width, h = src.height, s = src.getContext('2d').getImageData(0, 0, w, h).data;
    const out = cv(w, h), og = out.getContext('2d'), od = og.createImageData(w, h), d = od.data;
    const H = (x, y) => s[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = (H(x - 1, y) - H(x + 1, y)) * strength, dy = (H(x, y - 1) - H(x, y + 1)) * strength;
      const l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
      d[i] = (dx / l * .5 + .5) * 255; d[i + 1] = (-dy / l * .5 + .5) * 255; d[i + 2] = (1 / l * .5 + .5) * 255; d[i + 3] = 255;
    }
    og.putImageData(od, 0, 0); return out;
  };
  const colTex = new THREE.CanvasTexture(col); colTex.colorSpace = THREE.SRGBColorSpace; colTex.anisotropy = 8;
  const nrmTex = new THREE.CanvasTexture(toNormal(hgt, 2.1)); nrmTex.anisotropy = 8;
  const skin = new THREE.MeshPhysicalMaterial({ map: colTex, normalMap: nrmTex, normalScale: new THREE.Vector2(1, 1), roughness: .62, sheen: .6, sheenColor: new THREE.Color(0xfff2dc), sheenRoughness: .5, clearcoat: .08, clearcoatRoughness: .6 });
  // limb texture (mottled)
  const lc = cv(256, 256), lg = lc.getContext('2d'); lg.fillStyle = '#bfa27a'; lg.fillRect(0, 0, 256, 256);
  lg.filter = 'blur(3px)'; for (let i = 0; i < 40; i++) { lg.fillStyle = rnd() < .5 ? `rgba(58,51,44,${.2 + rnd() * .4})` : `rgba(194,122,48,${.2 + rnd() * .35})`; lg.beginPath(); lg.ellipse(rnd() * 256, rnd() * 256, 8 + rnd() * 20, 6 + rnd() * 14, rnd() * 3, 0, 7); lg.fill(); }
  lg.filter = 'none'; for (let i = 0; i < 2500; i++) { lg.fillStyle = rnd() < .5 ? 'rgba(255,240,210,.12)' : 'rgba(40,10,0,.12)'; lg.beginPath(); lg.arc(rnd() * 256, rnd() * 256, 1 + rnd() * 1.6, 0, 7); lg.fill(); }
  const limbTex = new THREE.CanvasTexture(lc); limbTex.colorSpace = THREE.SRGBColorSpace; limbTex.wrapS = limbTex.wrapT = THREE.RepeatWrapping;
  const limbMat = new THREE.MeshPhysicalMaterial({ map: limbTex, roughness: .6, sheen: .5, sheenColor: new THREE.Color(0xffd8a8) });
  const padMat = new THREE.MeshStandardMaterial({ color: 0xb09a78, roughness: .55 }); const tipMat = new THREE.MeshPhysicalMaterial({ color: 0x4a443e, roughness: .5 });
  const creamMat = new THREE.MeshPhysicalMaterial({ color: 0xf6ecd2, roughness: .5, sheen: .6, sheenColor: new THREE.Color(0xffffff) });

  /* ---------- body profile ---------- */
  const prof = [[0, .0, .0, .0], [.004, .06, .04, .0], [.014, .1, .06, .0], [.035, .15, .085, .008], [.06, .21, .11, .018], [.09, .28, .135, .028], [.12, .34, .15, .032], [.145, .37, .155, .03], [.165, .32, .16, .02], [.19, .31, .17, .01], [.23, .37, .2, 0], [.3, .43, .22, 0], [.38, .44, .22, 0], [.45, .4, .205, 0], [.5, .3, .18, 0], [.56, .2, .15, -.01], [.68, .14, .115, -.02], [.82, .095, .08, -.03], [.94, .05, .045, -.035], [1, .015, .015, -.04]];
  const at = (s, k) => { for (let i = 1; i < prof.length; i++) if (s <= prof[i][0]) { const a = prof[i - 1], b = prof[i], t = (s - a[0]) / (b[0] - a[0]), e = t * t * (3 - 2 * t); return a[k] + (b[k] - a[k]) * e; } return prof[prof.length - 1][k]; };
  const CUT = .525;
  let tailCut = false;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(N * M * 3), uv = new Float32Array(N * M * 2), idx = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { uv[(i * M + j) * 2] = j / (M - 1); uv[(i * M + j) * 2 + 1] = 1 - Math.pow(i / (N - 1), 1.3); }
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < M - 1; j++) { const a = i * M + j, b = a + M; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const body = new THREE.Mesh(geo, skin); body.castShadow = true; body.receiveShadow = true; body.frustumCulled = false; model.add(body);
  // spine frames
  const sAt = i => Math.pow(i / (N - 1), 1.3);
  const P = [], F = [], S = [], U = [];
  for (let i = 0; i < N; i++) { P.push(new V()); F.push(new V()); S.push(new V()); U.push(new V()); }
  const Y = new V(0, 1, 0);
  const st = { phase: 0, speed: 0, t: 0, curl: 0 };
  function spine() {
    const amp = .16 * st.speed, idle = .05 * (1 - st.speed);
    for (let i = 0; i < N; i++) {
      const s = sAt(i), z = Z0 - s * L;
      const env = s < .16 ? 0 : Math.min(1, (s - .16) / .2) * (s > .5 ? 1 + (s - .5) * 1.6 : 1);
      let x = env * amp * Math.sin(s * 8 - st.phase);
      const te = Math.max(0, (s - .5) / .5);
      x += te * te * (idle * Math.sin(st.t * 1.3 + s * 4) + .25 * st.curl * Math.sin(s * 3));
      const y = at(s, 3) - te * te * te * .12 * (1 - st.speed);
      P[i].set(x, y, z);
    }
    for (let i = 0; i < N; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(N - 1, i + 1)];
      F[i].subVectors(a, b).normalize(); S[i].crossVectors(Y, F[i]).normalize(); U[i].crossVectors(F[i], S[i]).normalize();
    }
  }
  function skinUpdate() {
    for (let i = 0; i < N; i++) {
      const s = sAt(i);
      let w = at(s, 1), h = at(s, 2);
      if (tailCut && s > CUT) { const k = Math.max(0, 1 - (s - CUT) / .03); w *= k; h *= k; }
      for (let j = 0; j < M; j++) {
        const th = j / (M - 1) * Math.PI * 2, c = Math.cos(th), sn = Math.sin(th);
        const ex = s < .17 ? .32 : s < .52 ? .45 : .8;               // superellipse exponent (flat top/boxy body)
        let yy = sn > 0 ? h * Math.sign(sn) * Math.pow(Math.abs(sn), ex) : h * .8 * -Math.pow(-sn, .75);
        let xx = w * Math.sign(c) * Math.pow(Math.abs(c), sn > 0 ? ex + .1 : .8);
        if (sn > 0 && s > .02 && s < .56) {                          // raised crest ridge at plateau edge
          const edge = s < .17 ? .78 : .6, d = Math.abs(Math.abs(c) - edge);
          const bump = Math.exp(-d * d / .006) * (s < .17 ? .06 : .045) * Math.min(1, (.56 - s) * 8);
          yy += bump * 1.0; xx += Math.sign(c) * bump * .4;
        }
        const k = (i * M + j) * 3;
        pos[k] = P[i].x + S[i].x * xx + U[i].x * yy; pos[k + 1] = P[i].y + S[i].y * xx + U[i].y * yy; pos[k + 2] = P[i].z + S[i].z * xx + U[i].z * yy;
      }
    }
    // close the snout tip
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
  }
  const ringAt = s => Math.round(Math.pow(Math.max(0, s), 1 / 1.3) * (N - 1));
  const surf = (s, th, out, lift = 0) => { const i = ringAt(s), w = at(s, 1) + lift, h = at(s, 2) + lift, c = Math.cos(th), sn = Math.sin(th); const yy = sn > 0 ? h * sn : h * .72 * sn; out.copy(P[i]).addScaledVector(S[i], w * c).addScaledVector(U[i], yy); return i; };

  /* ---------- head details (rigid region) ---------- */
  spine();
  const head = new THREE.Group(); model.add(head);
  // eyes
  const ic = cv(512, 512), ig = ic.getContext('2d');
  let g3 = ig.createRadialGradient(256, 256, 30, 256, 256, 256); g3.addColorStop(0, '#d8cdb4'); g3.addColorStop(.5, '#a99a80'); g3.addColorStop(.85, '#6e6250'); g3.addColorStop(1, '#2a241c');
  ig.fillStyle = g3; ig.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) { const a = rnd() * 7, r0 = 40 + rnd() * 60, r1 = 150 + rnd() * 100; ig.strokeStyle = rnd() < .5 ? 'rgba(120,60,40,.35)' : 'rgba(250,240,220,.25)'; ig.lineWidth = 1 + rnd() * 2; ig.beginPath(); ig.moveTo(256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0); ig.lineTo(256 + Math.cos(a + .05) * r1, 256 + Math.sin(a + .05) * r1); ig.stroke(); }
  ig.fillStyle = '#080402'; ig.beginPath();
  for (let y = 20; y <= 492; y += 4) { const t = (y - 256) / 236, wdt = 14 * Math.sqrt(Math.max(0, 1 - t * t)) * (1 + .45 * Math.sin(y * .25)); ig.lineTo(256 + wdt, y); }
  for (let y = 492; y >= 20; y -= 4) { const t = (y - 256) / 236, wdt = 14 * Math.sqrt(Math.max(0, 1 - t * t)) * (1 + .45 * Math.sin(y * .25 + 1)); ig.lineTo(256 - wdt, y); }
  ig.fill();
  const irisTex = new THREE.CanvasTexture(ic); irisTex.colorSpace = THREE.SRGBColorSpace;
  const eyeMat = new THREE.MeshPhysicalMaterial({ map: irisTex, roughness: .08, clearcoat: 1, clearcoatRoughness: .02, ior: 1.4, specularIntensity: 1 });
  const eyeGeo = new THREE.SphereGeometry(.1, 32, 24);
  // map the iris to the front hemisphere: re-project uv
  { const p = eyeGeo.attributes.position, u = eyeGeo.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const r = Math.hypot(x, y) / .1, ang = Math.atan2(y, x), rr = z > 0 ? Math.asin(Math.min(1, r)) / (Math.PI / 2) * .97 : 1; u.setXY(i, .5 + Math.cos(ang) * rr * .98, .5 + Math.sin(ang) * rr * .98); } }
  const socketMat = skin;
  const eyeS = .092;
  const eyes = [];
  for (const sx of [-1, 1]) {
    const ep = new V(); const i = ringAt(eyeS); const w = at(eyeS, 1), h = at(eyeS, 2);
    ep.copy(P[i]).addScaledVector(S[i], sx * w * .72).addScaledVector(U[i], h * .38);
    const e = new THREE.Mesh(eyeGeo, eyeMat); e.position.copy(ep);
    const dir = new V(sx * .95, .22, .3).normalize(); e.lookAt(ep.clone().add(dir)); e.castShadow = true; head.add(e); eyes.push(e);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.1, .014, 10, 32), socketMat); ring.position.copy(ep).addScaledVector(dir, .045); ring.lookAt(ring.position.clone().add(dir)); head.add(ring);
    // eyelash crest: fringe of spines over the eye
    for (let k = 0; k < 11; k++) {
      const a = .35 + k / 10 * 2.0;                 // arc above and behind eye
      const right = new V().crossVectors(new V(0, 1, 0), dir).normalize(), upv = new V().crossVectors(dir, right).normalize();
      const p = ep.clone().addScaledVector(right, Math.cos(a) * .105 * -sx).addScaledVector(upv, Math.sin(a) * .1 + .02).addScaledVector(dir, .02);
      const len = .025 + Math.sin(k / 10 * Math.PI) * .04;
      const sp = new THREE.Mesh(new THREE.ConeGeometry(.011, len, 4), creamMat);
      const outv = p.clone().sub(ep).normalize().add(dir.clone().multiplyScalar(.5)).normalize();
      sp.position.copy(p).addScaledVector(outv, len / 2); sp.quaternion.setFromUnitVectors(new V(0, 1, 0), outv); head.add(sp);
    }
  }
  // nostrils, mouth line
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x2a1308, roughness: .7 });
  for (const sx of [-1, 1]) { const n = new THREE.Mesh(new THREE.SphereGeometry(.013, 8, 6), darkMat); const i = ringAt(.012); n.position.set(P[i].x + sx * .045, P[i].y + .05, P[i].z - .005); head.add(n); }
  const mouthPts = [];
  for (let k = 0; k <= 14; k++) { const s = .006 + k / 14 * .118, w = at(s, 1), h = at(s, 2), th = -.08 - k / 14 * .1, z = Z0 - s * L; mouthPts.push(new V(w * Math.cos(th) * 1.01, at(s, 3) + h * .72 * Math.sin(th), z)); }
  for (const sx of [-1, 1]) { const pts = mouthPts.map(p => new V(p.x * sx, p.y, p.z)); const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, .007, 5), darkMat); head.add(t); }
  const lipPts = mouthPts.map(p => p.clone()); lipPts.unshift(new V(P[0].x - .0, P[0].y - .01, P[0].z + .01));

  /* ---------- crest rows along head and back (instanced, follow the spine) ---------- */
  const crestGeo = new THREE.ConeGeometry(.03, 1, 3); crestGeo.scale(1, 1, .45); crestGeo.translate(0, .5, 0);
  const crestDefs = [];
  for (const sx of [-1, 1]) for (let k = 0; k < 90; k++) {
    const s = .085 + k * .0055, head = s < .17;
    const cth = head ? .78 : .6, th = Math.acos(sx * cth);           // angle where |cos| = edge
    const len = (head ? .05 + (s - .085) * .7 : s < .2 ? .08 : Math.max(.025, .08 - (s - .2) * .17)) * (.75 + (k % 2) * .45);
    if (s > .53) break; crestDefs.push({ s, th, len, sx, head });
  }
  const crest = new THREE.InstancedMesh(crestGeo, creamMat, crestDefs.length); crest.castShadow = true; crest.frustumCulled = false; model.add(crest);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new V(), pp = new V(), nrm = new V();
  function crestUpdate() {
    crestDefs.forEach((d, n) => { const i = surf(d.s, d.th, pp, .0); pp.addScaledVector(U[i], d.head ? .045 : .035); nrm.copy(S[i]).multiplyScalar(d.sx * (d.head ? 1.1 : .7)).addScaledVector(U[i], d.head ? .6 : 1).addScaledVector(F[i], -.45).normalize(); q.setFromUnitVectors(Y, nrm); sc.set(1, d.len, 1); m4.compose(pp, q, sc); crest.setMatrixAt(n, m4); });
    crest.instanceMatrix.needsUpdate = true;
  }

  /* ---------- limbs: segments placed between computed joints ---------- */
  const legs = [];
  const segGeo = (r0, r1) => new THREE.CylinderGeometry(r1, r0, 1, 14, 1);
  const GROUND = -0.5 - (-0.26);          // ground plane in model space
  function makeLeg(sx, front) {
    const r0 = front ? .12 : .14, r1 = front ? .085 : .095, r2 = .065;
    const up = new THREE.Mesh(segGeo(r0, r1), limbMat), lo = new THREE.Mesh(segGeo(r1 * .95, r2), limbMat);
    const elb = new THREE.Mesh(new THREE.SphereGeometry(r1, 14, 10), limbMat), sh = new THREE.Mesh(new THREE.SphereGeometry(r0 * .95, 14, 10), limbMat);
    up.castShadow = lo.castShadow = elb.castShadow = true; model.add(up, lo, elb, sh);
    const foot = new THREE.Group(); model.add(foot);
    const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), limbMat); palm.scale.set(.085, .035, .08); palm.position.y = .03; foot.add(palm);
    for (let t = 0; t < 5; t++) {
      const a = (t - 2) * .48, len = (t === 0 ? .08 : t === 4 ? .11 : .13) * (front ? 1 : 1.12);
      const toe = new THREE.Group(); toe.rotation.y = a; toe.position.y = .022; foot.add(toe);
      const tg = new THREE.CapsuleGeometry(.022, len, 3, 8); tg.rotateX(Math.PI / 2); tg.translate(0, 0, len / 2 + .03);
      toe.add(new THREE.Mesh(tg, limbMat));
      const pad = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8), padMat); pad.scale.set(.036, .012, .04); pad.position.set(0, -.006, len + .045); toe.add(pad);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 6), tipMat); tip.scale.set(.034, .02, .036); tip.position.set(0, .004, len + .046); toe.add(tip);
    }
    foot.traverse(o => { if (o.isMesh) o.castShadow = true; });
    legs.push({ up, lo, elb, sh, foot, sx, front, s: front ? .205 : .455, a: new V(), e: new V(), f: new V() });
  }
  makeLeg(1, true); makeLeg(-1, true); makeLeg(1, false); makeLeg(-1, false);
  const tmpA = new V(), tmpB = new V();
  const place = (m, A, B) => { tmpA.subVectors(A, B); const l = tmpA.length(); m.position.addVectors(A, B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(Y, tmpA.normalize()); m.scale.set(1, l, 1); };
  function legUpdate() {
    for (const l of legs) {
      const i = surf(l.s, l.sx > 0 ? -.4 : Math.PI + .4, l.a, -.07);
      const off = (l.front ? 0 : Math.PI) + (l.sx > 0 ? 0 : Math.PI);
      const sw = Math.sin(st.phase + off) * st.speed, lift = Math.max(0, Math.cos(st.phase + off)) * st.speed;
      const side = S[i].clone().multiplyScalar(l.sx), fw = F[i];
      l.f.copy(l.a).addScaledVector(side, .52).addScaledVector(fw, (l.front ? .16 : -.14) + sw * .2);
      l.f.y = GROUND + .035 + lift * .1;
      l.e.copy(l.a).addScaledVector(side, .3).addScaledVector(fw, (l.front ? -.05 : .06) + sw * .12); l.e.y = l.a.y + .1 + lift * .05;
      place(l.up, l.a, l.e); place(l.lo, l.e, l.f); l.elb.position.copy(l.e); l.sh.position.copy(l.a);
      l.foot.position.copy(l.f);
      const yaw = Math.atan2(side.x * .7 + fw.x * (l.front ? .7 : -.2), side.z * .7 + fw.z * (l.front ? .7 : -.2));
      l.foot.rotation.set(0, yaw, 0);
    }
  }
  const front2 = l => l.front;

  /* ---------- tail drop ---------- */
  function cutTail(scene) {
    // build a separate static tail from current spine
    const tn = N - ringAt(CUT); const tg = new THREE.BufferGeometry(); const tp = new Float32Array(tn * M * 3), tu = new Float32Array(tn * M * 2), ti = [];
    const i0 = ringAt(CUT);
    for (let i = 0; i < tn; i++) for (let j = 0; j < M; j++) { const src = ((i0 + i) * M + j) * 3, k = (i * M + j) * 3; tp[k] = pos[src]; tp[k + 1] = pos[src + 1]; tp[k + 2] = pos[src + 2]; tu[(i * M + j) * 2] = uv[((i0 + i) * M + j) * 2]; tu[(i * M + j) * 2 + 1] = uv[((i0 + i) * M + j) * 2 + 1]; }
    for (let i = 0; i < tn - 1; i++) for (let j = 0; j < M - 1; j++) { const a = i * M + j, b = a + M; ti.push(a, b, a + 1, b, b + 1, a + 1); }
    tg.setAttribute('position', new THREE.BufferAttribute(tp, 3)); tg.setAttribute('uv', new THREE.BufferAttribute(tu, 2)); tg.setIndex(ti); tg.computeVertexNormals();
    const c = P[i0].clone(); tg.translate(-c.x, -c.y, -c.z);
    const m = new THREE.Mesh(tg, skin); m.castShadow = true;
    model.updateMatrixWorld(true); m.position.copy(c).applyMatrix4(model.matrixWorld); m.quaternion.copy(root.quaternion);
    scene.add(m); tailCut = true; return m;
  }
  function restoreTail() { tailCut = false; }

  function update(dt, speed) {
    st.t += dt; st.speed += (Math.min(1, speed) - st.speed) * Math.min(1, dt * 8); st.phase += dt * (2 + speed * 9);
    spine(); skinUpdate(); crestUpdate(); legUpdate();
  }
  update(0, 0);
  return { root, model, update, cutTail, restoreTail, skin };
}
