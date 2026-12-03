(function () {
  'use strict';

  /* ===== EDIT HERE: brand, flavours, packs, prices and copy. Everything below is sample copy. ===== */
  var BRAND = { name: 'PRAMANDI', product: 'SODA', size: '330 ML', currency: '₦', tagline: ['CRACK.', 'FIZZ. SMILE.'] };
  var FLAVOURS = [
    { id: 'lime', name: 'Lime Rush', blurb: 'Sharp lime, a little sweet, loud on the first sip.', base: '#04200e', mid: '#0e7a3b', top: '#9fe83c', accent: '#c6ff63', text: '#f4ffd8', glow: '130,210,50', panel: '#0b2a15', blend: '30,170,150' },
    { id: 'black', name: 'Black Lime', blurb: 'Deep, dry lime with a smoky edge. The grown-up one.', base: '#010302', mid: '#05200f', top: '#14a05a', accent: '#5dff9e', text: '#d9ffe9', glow: '20,150,80', panel: '#04170d', blend: '20,110,130' },
    { id: 'berry', name: 'Berry Blast', blurb: 'A juicy berry blend with a lively sweet-tart finish.', base: '#250817', mid: '#8f174a', top: '#f06aa0', accent: '#ff8fc0', text: '#fff0f6', glow: '193,44,104', panel: '#33102a', blend: '130,70,210' },
    { id: 'orange', name: 'Orange Citrus', blurb: 'Zesty orange citrus with refreshing bubbles.', base: '#2b0d04', mid: '#c13d12', top: '#ff9a5e', accent: '#ff8c50', text: '#fff1e8', glow: '237,100,38', panel: '#3a160b', blend: '240,170,50' }
  ];
  var HERO_FLAVOURS = FLAVOURS;
  var STORE_FLAVOURS = [
    { id: 'lime', name: 'Lime Rush', color: '#9fe83c', rgb: '159,232,60', deep: '4,32,14', price: 1500, note: 'Sharp lime, a little sweet, loud on the first sip.' },
    { id: 'black', name: 'Black Lime', color: '#14a05a', rgb: '20,160,90', deep: '1,3,2', price: 1500, note: 'Deep, dry lime with a smoky edge. The grown-up one.' },
    { id: 'berry', name: 'Berry Blast', color: '#f06aa0', rgb: '240,106,160', deep: '37,8,23', price: 1600, note: 'A juicy berry blend with a lively sweet-tart finish.' },
    { id: 'orange', name: 'Orange Citrus', color: '#ff9a5e', rgb: '255,154,94', deep: '43,13,4', price: 1500, note: 'Zesty orange citrus with refreshing bubbles.' }
  ];
  var BLACK_LIME_PRODUCT = { id: 'black', name: 'Black Lime', color: '#14a05a', rgb: '20,150,80', deep: '1,3,2', price: 1500, note: 'Deep, dry lime with a smoky edge.' };
  var PACKS = [{ id: '6', label: '6-pack', n: 6, price: 6000 }, { id: '12', label: '12-pack', n: 12, price: 11000 }, { id: '24', label: '24-pack', n: 24, price: 20000 }];
  var SHOP_INFO = ['Delivery across Nigeria in 2 to 5 working days.', 'Keep it cold, open it carefully.', 'Prices are sample prices. Payment is not connected yet (add Paystack or Flutterwave later).'];
  var STEPS = [
    { side: 'left', eyebrow: 'PRAMANDI Soda', title: '', body: '', chips: [] },
    { side: 'left', eyebrow: 'Chapter 01', title: 'Real flavour, zero fuss', body: 'Bright flavour, balanced sweetness and bubbles that last to the final sip.', chips: [{ k: 'Size', v: '330 ml' }, { k: 'Serve', v: 'Ice cold' }] },
    { side: 'right', eyebrow: 'Chapter 02', title: 'Fizz that keeps its promise', body: 'Sealed in the can so the carbonation stays lively until the moment you open it.', chips: [{ k: 'Fizz', v: 'Loud' }, { k: 'Finish', v: 'Crisp' }] },
    { side: 'left', eyebrow: 'Chapter 03', title: 'Tin, not plastic', body: 'Light aluminium that chills fast, stacks easily and can be recycled.', chips: [{ k: 'Material', v: 'Aluminium' }, { k: 'After use', v: 'Recyclable' }] },
    { side: 'right', eyebrow: 'Chapter 04', title: 'Ready? Crack it.', body: 'Listen for the hiss. This is the part we made the can for.', chips: [] },
    { side: 'left', eyebrow: 'Chapter 05', title: 'Now make it a smile.', body: 'Grab a pack for your next hangout.', chips: [] }
  ];
  /* ===== end of editable data ===== */

  var POP_AT = 4.4, POP_RELEASE = 4.15;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var rand = function (a, b) { return a + Math.random() * (b - a); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var DISPLAY = '"Unbounded", "Arial Black", sans-serif';

  function createScene(canvas, hooks) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
    camera.position.set(0, 0.2, 12);

    /* Studio reflections: a painted equirect map with softbox strips, so the metal has something to mirror. */
    (function () {
      var c = document.createElement('canvas'); c.width = 1024; c.height = 512;
      var g = c.getContext('2d');
      var gr = g.createLinearGradient(0, 0, 0, 512);
      gr.addColorStop(0, '#0f3b25'); gr.addColorStop(0.5, '#04120a'); gr.addColorStop(1, '#010503');
      g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
      [[120, 70, 'rgba(255,255,255,0.95)'], [470, 110, 'rgba(255,255,255,0.9)'], [760, 50, 'rgba(160,255,200,0.95)'], [930, 80, 'rgba(198,255,99,0.8)']].forEach(function (s) {
        var sg = g.createLinearGradient(s[0] - s[1] / 2, 0, s[0] + s[1] / 2, 0);
        sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, s[2]); sg.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = sg; g.fillRect(s[0] - s[1] / 2, 70, s[1], 240);
      });
      var tex = new THREE.CanvasTexture(c);
      tex.mapping = THREE.EquirectangularReflectionMapping; tex.encoding = THREE.sRGBEncoding;
      var pm = new THREE.PMREMGenerator(renderer);
      scene.environment = pm.fromEquirectangular(tex).texture;
      tex.dispose(); pm.dispose();
    })();

    var key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(4, 6, 6); scene.add(key);
    var rim = new THREE.DirectionalLight(0x3dff8a, 1.8); rim.position.set(-6, 2, -5); scene.add(rim);
    scene.add(new THREE.HemisphereLight(0x9dffc8, 0x021008, 0.5));

    var lin = function (hex) { return new THREE.Color(hex).convertSRGBToLinear(); };
    var fl = FLAVOURS[0];

    /* ---------- the can ---------- */
    var can = new THREE.Group(); scene.add(can);
    var inner = new THREE.Group(); inner.position.y = -2.3; can.add(inner);

    var prof = [];
    var P = function (x, y) { prof.push(new THREE.Vector2(x, y)); };
    P(0, 0.2); P(0.4, 0.2); P(0.58, 0.08); P(0.7, 0.0); P(0.8, 0.03); P(0.88, 0.14); P(0.95, 0.32); P(0.99, 0.48);
    for (var yy = 0.6; yy <= 3.91; yy += 0.1) P(1.0, yy);
    P(0.99, 4.0); P(0.95, 4.1); P(0.88, 4.22); P(0.8, 4.34); P(0.75, 4.44);
    P(0.77, 4.47); P(0.79, 4.53); P(0.77, 4.58); P(0.73, 4.56); P(0.7, 4.48);
    P(0.66, 4.44); P(0.56, 4.42); P(0, 4.42);
    var bodyGeo = new THREE.LatheGeometry(prof, 96);
    var pos = bodyGeo.attributes.position, cols = new Float32Array(pos.count * 3);
    bodyGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    var cBottom = lin(0x1c2a22), cSilver = lin(0xd4e8dc), tmp = new THREE.Color();
    var sm = function (t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
    function paintBody() {
      var cBase = lin(fl.base), cMid = lin(fl.mid), cTop = lin(fl.top);
      for (var i = 0; i < pos.count; i++) {
        var y = pos.getY(i);
        if (y >= 4.4) tmp.copy(cSilver);
        else if (y > 4.0) tmp.copy(cTop).lerp(cSilver, sm((y - 4.0) / 0.4));
        else if (y < 0.5) tmp.copy(cBottom).lerp(cBase, sm(y / 0.5));
        else { var t = sm((y - 0.5) / 3.5); tmp.copy(cBase).lerp(cMid, Math.min(1, t * 1.6)).lerp(cTop, Math.max(0, (t - 0.45) / 0.55)); }
        cols[i * 3] = tmp.r; cols[i * 3 + 1] = tmp.g; cols[i * 3 + 2] = tmp.b;
      }
      bodyGeo.attributes.color.needsUpdate = true;
    }
    var body = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.9, roughness: 0.3, envMapIntensity: 1.3, side: THREE.DoubleSide }));
    inner.add(body);

    /* printed label: a clear sleeve over the straight wall. Canvas centre faces the camera at rotation 0. */
    var LW = 2048, LH = 1024, lc = document.createElement('canvas'); lc.width = LW; lc.height = LH;
    var labelTex = new THREE.CanvasTexture(lc);
    labelTex.encoding = THREE.sRGBEncoding; labelTex.wrapS = THREE.RepeatWrapping; labelTex.offset.x = 0.5;
    labelTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    function fitText(g, txt, maxW, start, weight) {
      var s = start; g.font = weight + ' ' + s + 'px ' + DISPLAY;
      while (g.measureText(txt).width > maxW && s > 20) { s -= 2; g.font = weight + ' ' + s + 'px ' + DISPLAY; }
      return s;
    }
    function paintLabel() {
      var g = lc.getContext('2d'); g.clearRect(0, 0, LW, LH);
      g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      var cx = LW / 2;
      g.fillStyle = fl.accent; g.globalAlpha = 0.9; g.fillRect(0, LH * 0.06, LW, 6); g.fillRect(0, LH * 0.94 - 6, LW, 6); g.globalAlpha = 1;
      /* smile mark */
      g.fillStyle = fl.accent; g.beginPath(); g.arc(cx, LH * 0.2, 62, 0, 7); g.fill();
      g.fillStyle = fl.base; g.beginPath(); g.arc(cx - 22, LH * 0.2 - 12, 8, 0, 7); g.arc(cx + 22, LH * 0.2 - 12, 8, 0, 7); g.fill();
      g.strokeStyle = fl.base; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.arc(cx, LH * 0.2 + 2, 30, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
      /* wordmark */
      g.fillStyle = fl.text; fitText(g, BRAND.name, LW * 0.27, 120, 800); g.fillText(BRAND.name, cx, LH * 0.43);
      /* flavour */
      g.fillStyle = fl.accent; fitText(g, fl.name.toUpperCase(), LW * 0.2, 80, 800); g.fillText(fl.name.toUpperCase(), cx, LH * 0.56);
      g.fillStyle = fl.text; g.globalAlpha = 0.85; fitText(g, BRAND.product + '  /  ' + BRAND.size, LW * 0.17, 40, 600); g.fillText(BRAND.product + '  /  ' + BRAND.size, cx, LH * 0.64);
      g.globalAlpha = 1;
      /* wave and tagline */
      g.strokeStyle = fl.accent; g.lineWidth = 6; g.beginPath();
      for (var x = cx - 230; x <= cx + 230; x += 8) { var wy = LH * 0.72 + Math.sin((x - cx) / 22) * 9; if (x === cx - 230) g.moveTo(x, wy); else g.lineTo(x, wy); }
      g.stroke();
      g.fillStyle = fl.text; fitText(g, BRAND.tagline[1], LW * 0.2, 44, 800); g.fillText(BRAND.tagline[0], cx, LH * 0.8); g.fillText(BRAND.tagline[1], cx, LH * 0.8 + 56);
      labelTex.needsUpdate = true;
    }
    var label = new THREE.Mesh(new THREE.CylinderGeometry(1.004, 1.004, 3.1, 128, 1, true), new THREE.MeshStandardMaterial({ map: labelTex, transparent: true, metalness: 0.3, roughness: 0.42, envMapIntensity: 0.9, polygonOffset: true, polygonOffsetFactor: -2 }));
    label.position.y = 2.25; inner.add(label);

    /* condensation drops */
    var DROPS = 240;
    var dropMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshStandardMaterial({ color: 0xd6fff0, metalness: 0, roughness: 0.05, transparent: true, opacity: 0.5, envMapIntensity: 2.2 }), DROPS);
    var dum = new THREE.Object3D();
    for (var d = 0; d < DROPS; d++) {
      var a = Math.random() * Math.PI * 2, dy = rand(0.7, 3.85), r = Math.pow(Math.random(), 2) * 0.04 + 0.012;
      dum.position.set(Math.sin(a) * 1.012, dy, Math.cos(a) * 1.012);
      dum.rotation.set(0, a, 0);
      dum.scale.set(r, r * rand(1.2, 2.2), r * 0.5);
      dum.updateMatrix(); dropMesh.setMatrixAt(d, dum.matrix);
    }
    inner.add(dropMesh);

    /* tab, rivet, opening */
    var metal = new THREE.MeshStandardMaterial({ color: lin(0xe3f3ea), metalness: 1, roughness: 0.22, envMapIntensity: 1.4 });
    var tabShape = new THREE.Shape(), hw = 0.24, x0 = -0.2, x1 = 0.95;
    tabShape.moveTo(x0 + hw, -hw); tabShape.lineTo(x1 - hw, -hw);
    tabShape.absarc(x1 - hw, 0, hw, -Math.PI / 2, Math.PI / 2, false);
    tabShape.lineTo(x0 + hw, hw);
    tabShape.absarc(x0 + hw, 0, hw, Math.PI / 2, Math.PI * 1.5, false);
    var hole = new THREE.Path(); hole.absellipse(0.62, 0, 0.2, 0.12, 0, Math.PI * 2, true); tabShape.holes.push(hole);
    var tabMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(tabShape, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2, curveSegments: 24 }), metal);
    tabMesh.rotation.x = -Math.PI / 2;
    var tabPivot = new THREE.Group(); tabPivot.position.set(0, 4.445, 0); tabPivot.add(tabMesh); inner.add(tabPivot);
    var rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.07, 20), metal); rivet.position.set(0, 4.46, 0); inner.add(rivet);

    var openMesh = new THREE.Mesh(new THREE.CircleGeometry(1, 36), new THREE.MeshBasicMaterial({ color: 0x010402 }));
    openMesh.rotation.x = -Math.PI / 2; openMesh.position.set(-0.4, 4.43, 0); inner.add(openMesh);
    var glowMesh = new THREE.Mesh(new THREE.CircleGeometry(1, 36), new THREE.MeshBasicMaterial({ color: 0x78ffb0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    glowMesh.rotation.x = -Math.PI / 2; glowMesh.position.set(-0.4, 4.435, 0); inner.add(glowMesh);

    var mouth = new THREE.Object3D(); mouth.position.set(-0.4, 4.45, 0); inner.add(mouth);
    var mouthLight = new THREE.PointLight(0x78ffb0, 0, 9); mouth.add(mouthLight);
    var ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), new THREE.MeshBasicMaterial({ color: 0xc6ff63, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.visible = false; mouth.add(ring);

    /* floor glow */
    var gc = document.createElement('canvas'); gc.width = gc.height = 128;
    var gg = gc.getContext('2d'), grd = gg.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(255,255,255,0.95)'); grd.addColorStop(0.4, 'rgba(255,255,255,0.35)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    gg.fillStyle = grd; gg.fillRect(0, 0, 128, 128);
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 6.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), color: 0x78ffb0, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -2.7; scene.add(floor);

    /* ---------- smiley bubble and its trail ---------- */
    var S = 256;
    function bubble(g) {
      g.clearRect(0, 0, S, S);
      var c = S / 2, r = S * 0.46;
      /* glass body: almost clear in the middle, brighter toward the edge */
      var body = g.createRadialGradient(c, c, r * 0.55, c, c, r);
      body.addColorStop(0, 'rgba(255,255,255,0.04)'); body.addColorStop(0.8, 'rgba(225,242,255,0.12)'); body.addColorStop(1, 'rgba(255,255,255,0.38)');
      g.fillStyle = body; g.beginPath(); g.arc(c, c, r, 0, 7); g.fill();
      /* faint refracted light on the lower right */
      g.save(); g.beginPath(); g.arc(c, c, r, 0, 7); g.clip();
      var rf = g.createRadialGradient(c + r * 0.4, c + r * 0.45, 0, c + r * 0.4, c + r * 0.45, r * 0.75);
      rf.addColorStop(0, 'rgba(190,235,255,0.22)'); rf.addColorStop(1, 'rgba(190,235,255,0)');
      g.fillStyle = rf; g.fillRect(0, 0, S, S); g.restore();
      
      /* thin bright rim */
      g.lineWidth = S * 0.014; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke();
      /* main highlight arc (top left) and small glint */
      g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = S * 0.04;
      g.beginPath(); g.arc(c, c, r * 0.8, Math.PI * 1.08, Math.PI * 1.42); g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(c + r * 0.55, c + r * 0.5, S * 0.022, 0, 7); g.fill();
    }
    function eye(g, x, y, rw, rh, ex, ey) {
      g.fillStyle = '#00000000'; g.beginPath(); g.ellipse(x, y, rw, rh, 0, 0, 7); g.fill();
      // g.lineWidth = S * 0.012; g.stroke();
      g.fillStyle = '#000000'; g.beginPath(); g.arc(x + ex * rw * 0.35, y + ey * rh * 0.35, rw * 0.75, 0, 7); g.fill();
    }
    function face(g, m, ex, ey) {
      var c = S / 2; g.fillStyle = '#04140b'; g.strokeStyle = '#000000'; g.lineCap = 'round'; g.lineWidth = S * 0.045;
      if (m === 'grin') {
        g.beginPath(); g.arc(c - S * 0.15, c - S * 0.03, S * 0.06, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
        g.beginPath(); g.arc(c + S * 0.15, c - S * 0.03, S * 0.06, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
        g.beginPath(); g.moveTo(c - S * 0.21, c + S * 0.06); g.quadraticCurveTo(c, c + S * 0.4, c + S * 0.21, c + S * 0.06); g.closePath(); g.fill();
        g.fillStyle = '#3ee07a'; g.beginPath(); g.ellipse(c, c + S * 0.2, S * 0.09, S * 0.05, 0, 0, 7); g.fill();
      } else if (m === 'wow') {
        g.lineWidth = S * 0.012; eye(g, c - S * 0.15, c - S * 0.06, S * 0.075, S * 0.09, ex, ey); eye(g, c + S * 0.15, c - S * 0.06, S * 0.075, S * 0.09, ex, ey);
        g.fillStyle = '#04140b'; g.beginPath(); g.ellipse(c, c + S * 0.2, S * 0.07, S * 0.095, 0, 0, 7); g.fill();
      } else {
        g.lineWidth = S * 0.012; eye(g, c - S * 0.15, c - S * 0.05, S * 0.065, S * 0.08, ex, ey); eye(g, c + S * 0.15, c - S * 0.05, S * 0.065, S * 0.08, ex, ey);
        g.lineWidth = S * 0.045; g.beginPath(); g.arc(c, c + S * 0.02, S * 0.2, Math.PI * 0.15, Math.PI * 0.85); g.stroke();
      }
    }
    var fc = document.createElement('canvas'); fc.width = fc.height = S;
    var fg = fc.getContext('2d'), faceTex = new THREE.CanvasTexture(fc), faceKey = '';
    function setMood(m, ex, ey) {
      var k = m + '|' + ex + '|' + ey; if (k === faceKey) return; faceKey = k;
      bubble(fg); face(fg, m, ex, ey); faceTex.needsUpdate = true;
    }
    setMood('smile', 0, 0);
    var bc = document.createElement('canvas'); bc.width = bc.height = S; bubble(bc.getContext('2d'));
    var plainTex = new THREE.CanvasTexture(bc);
    var mk = function (tex) { var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); scene.add(s); return s; };
    var smiley = mk(faceTex), b1 = mk(plainTex), b2 = mk(plainTex);
    smiley.position.set(2, 1, 1);

    /* ---------- particles: droplets, bubbles, foam ---------- */
    var N = 1200, pPos = new Float32Array(N * 3), pVel = new Float32Array(N * 3), pLife = new Float32Array(N), pMax = new Float32Array(N), pSize = new Float32Array(N), pBase = new Float32Array(N), pAlpha = new Float32Array(N), pType = new Float32Array(N), pc = 0;
    for (var q = 0; q < N; q++) pPos[q * 3 + 1] = -999;
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1));
    pGeo.setAttribute('aAlpha', new THREE.BufferAttribute(pAlpha, 1));
    pGeo.setAttribute('aType', new THREE.BufferAttribute(pType, 1));
    var pMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uScale: { value: 800 }, uCol: { value: new THREE.Color(0x59ff8c) } },
      vertexShader: 'attribute float aSize;attribute float aAlpha;attribute float aType;varying float vA;varying float vT;uniform float uScale;void main(){vA=aAlpha;vT=aType;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=aSize*uScale/max(0.1,-mv.z);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'varying float vA;varying float vT;uniform vec3 uCol;void main(){vec2 c=gl_PointCoord-0.5;float d=length(c);if(d>0.5)discard;float edge=smoothstep(0.5,0.42,d);vec3 col;float a;' +
        'if(vT<0.5){col=mix(uCol,vec3(0.9,1.0,0.8),smoothstep(0.3,0.0,length(c-vec2(-0.12,-0.12))));a=edge*vA;}' +
        'else if(vT<1.5){float rg=smoothstep(0.28,0.46,d)*edge;float hl=smoothstep(0.14,0.0,length(c-vec2(-0.15,-0.15)));col=vec3(0.72,1.0,0.82);a=(rg*0.85+0.12*edge+hl*0.6)*vA;}' +
        'else{col=vec3(0.92,1.0,0.95);a=pow(clamp(1.0-d*2.0,0.0,1.0),1.5)*0.55*vA;}' +
        'gl_FragColor=vec4(col,a);}'
    });
    var points = new THREE.Points(pGeo, pMat); points.frustumCulled = false; scene.add(points);
    function emit(type, x, y, z, vx, vy, vz, size, life) {
      var i = pc; pc = (pc + 1) % N;
      pPos[i * 3] = x; pPos[i * 3 + 1] = y; pPos[i * 3 + 2] = z;
      pVel[i * 3] = vx; pVel[i * 3 + 1] = vy; pVel[i * 3 + 2] = vz;
      pLife[i] = life; pMax[i] = life; pSize[i] = size; pBase[i] = size; pType[i] = type;
    }
    function stepParticles(dt, time) {
      for (var i = 0; i < N; i++) {
        if (pLife[i] <= 0) continue;
        pLife[i] -= dt;
        if (pLife[i] <= 0) { pAlpha[i] = 0; pSize[i] = 0; pPos[i * 3 + 1] = -999; continue; }
        var k = pLife[i] / pMax[i], age = pMax[i] - pLife[i], ty = pType[i], j = i * 3;
        if (ty < 0.5) { pVel[j + 1] -= 9 * dt; pAlpha[i] = Math.min(1, k * 3); }
        else if (ty < 1.5) {
          var dr = Math.exp(-dt * 0.8); pVel[j] *= dr; pVel[j + 1] = pVel[j + 1] * dr + 0.6 * dt; pVel[j + 2] *= dr;
          pPos[j] += Math.sin(time * 3 + i) * 0.2 * dt;
          pAlpha[i] = Math.min(1, age * 6) * Math.min(1, k * 2.5) * 0.9;
        } else {
          var df = Math.exp(-dt * 2.5); pVel[j] *= df; pVel[j + 1] = pVel[j + 1] * df + 0.3 * dt; pVel[j + 2] *= df;
          pSize[i] = pBase[i] * (1 + (1 - k) * 1.5); pAlpha[i] = Math.min(1, age * 8) * k;
        }
        pPos[j] += pVel[j] * dt; pPos[j + 1] += pVel[j + 1] * dt; pPos[j + 2] += pVel[j + 2] * dt;
      }
      pGeo.attributes.position.needsUpdate = true; pGeo.attributes.aSize.needsUpdate = true; pGeo.attributes.aAlpha.needsUpdate = true; pGeo.attributes.aType.needsUpdate = true;
    }

    /* ---------- flavour ---------- */
    function setFlavour(id) {
      for (var i = 0; i < FLAVOURS.length; i++) if (FLAVOURS[i].id === id) fl = FLAVOURS[i];
      paintBody(); paintLabel();
      floor.material.color.set(fl.accent); ring.material.color.set(fl.accent); mouthLight.color.set(fl.accent); pMat.uniforms.uCol.value.set(fl.top);
    }
    setFlavour(FLAVOURS[0].id);
    try { if (document.fonts && document.fonts.load) { document.fonts.load('800 60px Unbounded').then(paintLabel); document.fonts.load('600 40px Unbounded').then(paintLabel); } } catch (e) { /* fonts are optional */ }

    /* ---------- state ---------- */
    var aspect = 1, mode = 'd', hwHalf = 6, zone = 'story';
    var KX = { d: [0, 2.7, -2.7, 2.7, -2.2, 2.2], m: [0, 1.9, -1.9, 1.9, -1.5, 1.5], p: [0, 0, 0, 0, 0, 0] };
    var KY = { d: [0, 0, 0, 0.05, 0, 0], m: [0, 0, 0, 0, 0, 0], p: [1.05, 1.05, 1.05, 1.05, 1.05, 1.05] };
    var KS = { d: [1, 1, 1, 1.05, 1.15, 1.2], m: [0.9, 0.9, 0.9, 0.95, 1, 1.05], p: [0.6, 0.6, 0.6, 0.62, 0.66, 0.68] };
    var KRX = [0, 0.12, -0.05, 0.1, 0.45, 0.5], KRZ = [0, 0.12, -0.12, 0.1, 0, 0];
    function pick(arr, u) { var i = Math.min(4, Math.floor(u)), f = u - i, e = f * f * (3 - 2 * f); return arr[i] + (arr[i + 1] - arr[i]) * e; }

    function maxScroll() { var tr = document.getElementById('track'); return Math.max(1, tr.offsetHeight - innerHeight); }
    var uT = 0, uS = 0;
    function readScroll() { uT = clamp(window.scrollY / maxScroll() * 5, 0, 5); }
    readScroll(); uS = uT;

    var popped = false, popClock = 0, tabAng = 0, openS = 0, burstDone = true;
    var ky = 0, kv = 0, sBounce = 0, sBv = 0, pulse = 0, ringT = -1, camShake = 0, fizzAcc = 0, ambAcc = 0;
    var fbT = 0, fbS = 0, spinT = Math.PI * 10, spinS = Math.PI * 10, dragging = false, lastRotY = Math.PI * 10;
    if (uS >= POP_AT) { popped = true; popClock = 10; tabAng = 0.95; openS = 1; hooks.onPopState(true); }
    var mx = 0, my = 0, mxs = 0, mys = 0;
    function onMove(e) { mx = (e.clientX / innerWidth - 0.5) * 2; my = (e.clientY / innerHeight - 0.5) * 2; }

    var mp = new THREE.Vector3(), up = new THREE.Vector3(), v = new THREE.Vector3();
    function sprayDir(spread) {
      up.set(0, 1, 0).applyQuaternion(can.quaternion);
      v.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(spread).add(up).normalize();
      return v;
    }
    function burst() {
      mouth.getWorldPosition(mp);
      var nd = reduce ? 0.4 : 1, i, s, d;
      for (i = 0; i < 260 * nd; i++) { d = sprayDir(0.5); s = rand(4, 10); emit(0, mp.x + rand(-0.1, 0.1), mp.y, mp.z + rand(-0.1, 0.1), d.x * s, d.y * s, d.z * s, rand(0.05, 0.13), rand(1.1, 2.2)); }
      for (i = 0; i < 120 * nd; i++) { d = sprayDir(0.9); s = rand(1, 3.5); emit(1, mp.x, mp.y, mp.z, d.x * s, d.y * s, d.z * s, rand(0.12, 0.4), rand(2.2, 4)); }
      for (i = 0; i < 30 * nd; i++) { d = sprayDir(0.6); s = rand(1.5, 3); emit(2, mp.x, mp.y, mp.z, d.x * s, d.y * s, d.z * s, rand(0.35, 0.7), rand(1.2, 2)); }
      kv = 6; sBv = 7; pulse = 1; ringT = 0; ring.visible = true; camShake = reduce ? 0 : 1;
      hooks.onBurst();
    }
    function startPop() { popped = true; popClock = 0; burstDone = false; hooks.onPopState(true); }
    function endPop() { popped = false; burstDone = true; hooks.onPopState(false); }

    function resize() {
      var w = innerWidth, h = innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
      aspect = w / h; camera.aspect = aspect; camera.updateProjectionMatrix();
      pMat.uniforms.uScale.value = h * dpr / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
      mode = aspect < 0.9 ? 'p' : (aspect < 1.3 ? 'm' : 'd');
      hwHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * aspect;
    }
    resize();

    var raf = 0, last = performance.now(), t = 0, lastActive = -1, lastProg = -1;
    function frame(now) {
      raf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (zone === 'shop') return;
      t += dt;
      var prev = uS; uS += (uT - uS) * (1 - Math.exp(-dt * 5));
      var vel = (uS - prev) / Math.max(dt, 0.001);
      mxs += (mx - mxs) * (1 - Math.exp(-dt * 3)); mys += (my - mys) * (1 - Math.exp(-dt * 3));
      fbT = zone === 'flavour' ? 1 : 0; fbS += (fbT - fbS) * (1 - Math.exp(-dt * 4));

      if (!popped && uS >= POP_AT) startPop(); else if (popped && uS < POP_RELEASE) endPop();

      var tabTarget = 0, openTarget = 0, amp = 0;
      if (popped) {
        popClock += dt;
        if (popClock < 0.45) { tabTarget = 0.55 * (popClock / 0.45); amp = 0.4 + 0.6 * (popClock / 0.45); }
        else {
          if (!burstDone) { burstDone = true; burst(); }
          tabTarget = 0.95; openTarget = 1; amp = Math.exp(-(popClock - 0.45) * 6) * 0.5;
        }
      }
      tabAng += (tabTarget - tabAng) * (1 - Math.exp(-dt * (popped ? 14 : 10)));
      openS += (openTarget - openS) * (1 - Math.exp(-dt * 16));
      if (reduce) amp = 0;
      tabPivot.rotation.z = tabAng;
      var os = Math.max(0.001, openS);
      openMesh.scale.set(0.3 * os, 0.24 * os, 1);
      glowMesh.scale.set(0.22 * os, 0.17 * os, 1);
      glowMesh.material.opacity = openS * (0.5 + Math.sin(t * 22) * 0.12);

      kv += (-60 * ky - 7 * kv) * dt; ky += kv * dt;
      sBv += (-30 * sBounce - 5 * sBv) * dt; sBounce += sBv * dt;

      /* can transform: story pose blended into the flavour-picker pose */
      if (zone === 'flavour' && !dragging) spinT += dt * 0.3;
      spinS += (spinT - spinS) * (1 - Math.exp(-dt * 8));
      var i0 = Math.min(4, Math.floor(uS)), f0 = uS - i0, e0 = f0 * f0 * (3 - 2 * f0);
      var rotStory = Math.PI * 2 * (0.5 * uS + 0.5 * (i0 + e0)) + mxs * 0.2 + Math.sin(t * 0.6) * 0.08;
      var kx = lerp(pick(KX[mode], uS), 0, fbS), kyy = lerp(pick(KY[mode], uS), mode === 'p' ? 0.8 : -0.1, fbS);
      var ks = lerp(pick(KS[mode], uS), mode === 'p' ? 0.7 : 0.95, fbS);
      var rotY = lerp(rotStory, spinS + mxs * 0.15, fbS); lastRotY = rotY;
      var bob = Math.sin(t * 1.3) * 0.07;
      can.position.set(kx + Math.sin(t * 70) * 0.045 * amp, kyy + bob + ky * 0.35, 0);
      can.rotation.set(lerp(pick(KRX, uS), 0.15, fbS) + mys * 0.06, rotY, lerp(pick(KRZ, uS), 0, fbS) + Math.sin(t * 55) * 0.04 * amp - vel * 0.035);
      can.scale.set(ks * (1 - ky * 0.04), ks * (1 + ky * 0.06), ks * (1 - ky * 0.04));
      floor.position.x = can.position.x; floor.scale.setScalar(ks * (1 + pulse * 0.6)); floor.material.opacity = 0.5 + pulse * 0.4;

      /* smiley and trail */
      var orbitR = 1.9 * ks + 0.3, ang = 0.45; /* fixed side: floats beside the can, no orbit */
      var tx = can.position.x + Math.cos(ang) * orbitR + Math.sin(t * 0.8) * 0.12;
      var ty = can.position.y + 0.5 * ks + Math.sin(t * 1.3) * 0.35 + sBounce * 0.5 + (popped ? 0.6 : 0);
      var tz = Math.sin(ang) * orbitR * 0.8 + 0.8 + Math.cos(t * 0.7) * 0.1;
      var kf = 1 - Math.exp(-dt * 3.2);
      smiley.position.x += (tx - smiley.position.x) * kf; smiley.position.y += (ty - smiley.position.y) * kf; smiley.position.z += (tz - smiley.position.z) * kf;
      var k1 = 1 - Math.exp(-dt * 2.2), k2 = 1 - Math.exp(-dt * 1.7);
      b1.position.x += (smiley.position.x - 0.5 - b1.position.x) * k1; b1.position.y += (smiley.position.y - 0.4 - b1.position.y) * k1; b1.position.z += (smiley.position.z - b1.position.z) * k1;
      b2.position.x += (b1.position.x - 0.4 - b2.position.x) * k2; b2.position.y += (b1.position.y - 0.35 - b2.position.y) * k2; b2.position.z += (b1.position.z - b2.position.z) * k2;
      var sc = (mode === 'p' ? 0.5 : 0.8) * (1 + Math.sin(t * 2.4) * 0.04 + sBounce * 0.08);
      smiley.scale.set(sc * (1 + Math.sin(t * 2.4) * 0.03), sc, 1); b1.scale.setScalar(sc * 0.38); b2.scale.setScalar(sc * 0.22);
      /* eyes follow the pointer, as seen from the smiley */
      var ex = clamp((mxs * hwHalf - smiley.position.x) / 4, -1, 1), ey = clamp(-(mys * 3.5 - smiley.position.y) / 4, -1, 1);
      setMood(popped ? (popClock < 0.45 ? 'wow' : 'grin') : (Math.abs(vel) > 0.9 ? 'grin' : 'smile'), Math.round(ex * 3), Math.round(ey * 3));

      /* fizz after the pop, calmer while picking a flavour */
      if (popped && popClock > 0.5) {
        var level = Math.max(popClock > 8 ? 0.08 : 0.25, 1 - (popClock - 0.5) / 6) * (1 - 0.6 * fbS);
        fizzAcc += dt * 60 * level;
        mouth.getWorldPosition(mp);
        while (fizzAcc >= 1) {
          fizzAcc -= 1;
          var d = sprayDir(0.25), s = rand(2.5, 4.5);
          emit(0, mp.x, mp.y, mp.z, d.x * s, d.y * s, d.z * s, rand(0.03, 0.07), rand(0.6, 1.1));
          d = sprayDir(0.6); s = rand(0.8, 1.6);
          emit(1, mp.x, mp.y, mp.z, d.x * s, d.y * s, d.z * s, rand(0.08, 0.22), rand(1.8, 3));
        }
      } else fizzAcc = 0;
      if (!reduce) {
        ambAcc += dt;
        while (ambAcc > 0.15) { ambAcc -= 0.15; emit(1, rand(-hwHalf, hwHalf), -4.6, rand(-4, -0.5), 0, rand(0.5, 1.1), 0, rand(0.05, 0.18), 7); }
      }
      stepParticles(dt, t);

      pulse *= Math.exp(-dt * 2.5);
      if (ringT >= 0) {
        ringT += dt; var rk = ringT / 0.9;
        if (rk >= 1) { ringT = -1; ring.visible = false; }
        else { ring.scale.setScalar(0.3 + rk * 3.2); ring.material.opacity = Math.pow(1 - rk, 2) * 0.6; }
      }
      mouthLight.intensity = pulse * 5 + (popped ? 0.6 : 0);
      camShake *= Math.exp(-dt * 5);
      camera.position.x = Math.sin(t * 80) * 0.06 * camShake; camera.position.y = 0.2 + Math.cos(t * 70) * 0.05 * camShake;

      hooks.onGlow(50 + (can.position.x / hwHalf) * 50, pulse);
      var act = clamp(Math.round(uS), 0, 5);
      if (act !== lastActive) { lastActive = act; hooks.onActive(act); }
      if (Math.abs(uS - lastProg) > 0.002) { lastProg = uS; hooks.onProgress(uS); }
      renderer.render(scene, camera);
    }

    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(frame);

    return {
      setFlavour: setFlavour,
      setZone: function (z) { if (z === 'flavour' && zone !== 'flavour') { spinT = spinS = lastRotY; } zone = z; },
      spin: function (dx) { spinT += dx * 0.012; },
      setDragging: function (b) { dragging = b; },
      dispose: function () {
        cancelAnimationFrame(raf);
        window.removeEventListener('scroll', readScroll); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove);
        renderer.dispose();
      }
    };
  }

  Vue.createApp({
    setup: function () {
      var ref = Vue.ref, computed = Vue.computed;
      var cv = ref(null), bg = ref(null), flavEl = ref(null), shopEl = ref(null);
      var active = ref(0), prog = ref(0), popped = ref(false), flash = ref(false), sound = ref(false), failed = ref(false);
      var zone = ref('story'), flavour = ref('black');
      var cartOpen = ref(false), menu = ref(false), toast = ref('');
      var selectedFlavour = ref(BLACK_LIME_PRODUCT), bagItems = ref([]), bagNotice = ref(false), bagTimer = 0;
      var orderSubmitted = ref(false), orderName = ref(''), orderPhone = ref(''), orderAddress = ref(''), orderCity = ref(''), orderPayment = ref('Pay on delivery');
      var bagCount = computed(function () { return bagItems.value.reduce(function (n, item) { return n + item.qty; }, 0); });
      var subtotal = computed(function () { return bagItems.value.reduce(function (n, item) { return n + item.price * item.qty; }, 0); });
      var fl = computed(function () { return FLAVOURS.find(function (f) { return f.id === flavour.value; }) || FLAVOURS[2]; });
      var wordStyle = computed(function () { var p = prog.value; return { opacity: Math.max(0, 1 - p * 1.5), transform: 'translateY(calc(-50% + ' + (p * -90) + 'px)) scale(' + (1 + p * 0.18) + ')' }; });
      var fizzStyle = computed(function () {
        var p = prog.value, o = clamp((p - 0.7) / 0.6, 0, 1) * clamp((4.2 - p) / 0.5, 0, 1);
        return { opacity: o, transform: 'translate(-50%, -50%) translateX(' + (-(p - 0.7) * 7) + 'vw) rotate(' + (-4 + p * 1.6) + 'deg)' };
      });
      function say(m) { toast.value = m; }
      function maxScroll() { var tr = document.getElementById('track'); return Math.max(1, tr.offsetHeight - innerHeight); }
      function goTo(i) { window.scrollTo({ top: i / 5 * maxScroll(), behavior: 'smooth' }); }
      function replay() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
      function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
      function scrollToId(id) { var el = document.getElementById(id); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' }); }
      function menuGo(id) { menu.value = false; scrollToId(id); }
      function chooseFlavour(f) {
        selectedFlavour.value = f;
        flavour.value = f.id;
        var palette = FLAVOURS.find(function (x) { return x.id === f.id; });
        if (palette && bg.value) bg.value.style.setProperty('--glow', palette.glow);
      }
      function addToBag(f) {
        f = f || selectedFlavour.value;
        var existing = bagItems.value.find(function (item) { return item.id === f.id; });
        if (existing) existing.qty += 1;
        else bagItems.value.push({ id: f.id, name: f.name, color: f.color, price: f.price, qty: 1 });
        bagNotice.value = true; clearTimeout(bagTimer);
        bagTimer = setTimeout(function () { bagNotice.value = false; }, 2200);
      }
      function changeQty(item, delta) { item.qty += delta; if (item.qty <= 0) bagItems.value = bagItems.value.filter(function (x) { return x.id !== item.id; }); }
      function placeOrder() { if (!bagItems.value.length) return; orderSubmitted.value = true; }
      function resetOrder() { orderSubmitted.value = false; cartOpen.value = false; bagItems.value = []; orderName.value = ''; orderPhone.value = ''; orderAddress.value = ''; orderCity.value = ''; orderPayment.value = 'Pay on delivery'; }
      function updateZone() {
        if (!flavEl.value || !shopEl.value) return;
        var ft = flavEl.value.getBoundingClientRect().top, st = shopEl.value.getBoundingClientRect().top, z;
        if (ft > innerHeight * 0.9) z = 'story'; else if (st > innerHeight * 0.15) z = 'flavour'; else z = 'shop';
        if (z !== zone.value) { zone.value = z; if (scene) scene.setZone(z); }
      }
      function dragDown(e) { if (scene) scene.setDragging(true); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} }
      function dragMove(e) { if (scene && e.buttons) scene.spin(e.movementX); }
      function dragUp() { if (scene) scene.setDragging(false); }
      var scene = null, actx = null, flashTimer = 0;
      function toggleSound() {
        sound.value = !sound.value;
        if (sound.value && !actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = null; } }
        if (actx && actx.state === 'suspended') actx.resume();
      }
      function playPop() {
        if (!sound.value || !actx) return;
        try {
          var t0 = actx.currentTime, len = Math.floor(actx.sampleRate * 1.4), buf = actx.createBuffer(1, len, actx.sampleRate), data = buf.getChannelData(0);
          for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
          var src = actx.createBufferSource(); src.buffer = buf;
          var hp = actx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.setValueAtTime(2500, t0); hp.frequency.linearRampToValueAtTime(6500, t0 + 1.2);
          var g = actx.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(0.5, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.3);
          src.connect(hp); hp.connect(g); g.connect(actx.destination); src.start(t0);
          var o = actx.createOscillator(), og = actx.createGain(); o.type = 'square';
          o.frequency.setValueAtTime(900, t0); o.frequency.exponentialRampToValueAtTime(120, t0 + 0.06);
          og.gain.setValueAtTime(0.25, t0); og.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.08);
          o.connect(og); og.connect(actx.destination); o.start(t0); o.stop(t0 + 0.1);
        } catch (e) {}
      }
      function onKey(e) { if (e.key === 'Escape') { cartOpen.value = false; menu.value = false; } }
      function applyFlavourTheme(id) {
        var f = FLAVOURS.find(function (x) { return x.id === id; });
        if (!f) return;
        var root = document.documentElement;
        root.style.setProperty('--ink', f.base);
        root.style.setProperty('--panel', f.panel);
        root.style.setProperty('--leaf', f.panel);
        root.style.setProperty('--glow2', f.blend);
        root.style.setProperty('--mint', f.text);
        root.style.setProperty('--accent', f.accent);
        root.style.setProperty('--fg', f.text);
        root.style.setProperty('--muted', f.text === '#fff0f6' ? '#d6a9bf' : (id === 'orange' ? '#d9aa91' : (id === 'lime' ? '#bfd99a' : '#a9d8bd')));
        root.style.setProperty('--copy', f.text);
        root.style.setProperty('--glass-edge', 'rgba(' + f.glow + ', .30)');
        root.style.setProperty('--glow', f.glow);
        root.setAttribute('data-flavour', id);
        if (bg.value) bg.value.style.setProperty('--glow', f.glow);
      }
      Vue.watch(flavour, function (id) {
        if (scene) scene.setFlavour(id);
        applyFlavourTheme(id);
      }, { immediate: true });
      Vue.onMounted(function () {
        try {
          scene = createScene(cv.value, {
            onPopState: function (v) { popped.value = v; },
            onBurst: function () {
              playPop();
              if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
              flash.value = false; clearTimeout(flashTimer);
              requestAnimationFrame(function () { flash.value = true; flashTimer = setTimeout(function () { flash.value = false; }, 800); });
            },
            onGlow: function (pct, pulse) { if (bg.value) { bg.value.style.setProperty('--gx-pos', pct.toFixed(1) + '%'); bg.value.style.setProperty('--pulse', pulse.toFixed(3)); } },
            onActive: function (a) { active.value = a; },
            onProgress: function (u) { prog.value = u; }
          });
          scene.setFlavour(flavour.value);
        } catch (e) { failed.value = true; if (window.console) console.error(e); }
        window.addEventListener('scroll', updateZone, { passive: true });
        window.addEventListener('resize', updateZone);
        window.addEventListener('keydown', onKey);
        updateZone();
      });
      Vue.onBeforeUnmount(function () {
        if (scene) scene.dispose();
        window.removeEventListener('scroll', updateZone); window.removeEventListener('resize', updateZone); window.removeEventListener('keydown', onKey);
      });
      return {
        steps: STEPS, flavours: HERO_FLAVOURS, storeFlavours: STORE_FLAVOURS,
        cv: cv, bg: bg, flavEl: flavEl, shopEl: shopEl,
        active: active, prog: prog, popped: popped, flash: flash, sound: sound, failed: failed, zone: zone,
        flavour: flavour, fl: fl, cartOpen: cartOpen, menu: menu, toast: toast,
        selectedFlavour: selectedFlavour, bagItems: bagItems, bagCount: bagCount, subtotal: subtotal, bagNotice: bagNotice,
        orderSubmitted: orderSubmitted, orderName: orderName, orderPhone: orderPhone, orderAddress: orderAddress, orderCity: orderCity, orderPayment: orderPayment,
        wordStyle: wordStyle, fizzStyle: fizzStyle, goTo: goTo, replay: replay, scrollToTop: scrollToTop, scrollToId: scrollToId, menuGo: menuGo,
        chooseFlavour: chooseFlavour, addToBag: addToBag, changeQty: changeQty, placeOrder: placeOrder, resetOrder: resetOrder,
        toggleSound: toggleSound, dragDown: dragDown, dragMove: dragMove, dragUp: dragUp
      };
    }
  }).mount('#app');
})();