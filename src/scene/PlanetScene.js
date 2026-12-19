import * as THREE from 'three';

/**
 * Cel-Shaded Hand-Inked Miniature Planet Scene
 * Inspired by indie cel-shaded miniature planet explorers (fresh original build).
 *
 * Features:
 * - Pastel turquoise ocean void (#5cb9b2) with drifting sea-foam rings & motes
 * - 3-band crisp toon shading via DataTexture gradientMap
 * - Inverted-hull & edge-line ink outlines (#1d2727) for graphic-novel crispness
 * - Multi-biome displaced planet: turquoise lagoon, sandy cliffs, lush hills, slate road
 * - Radially oriented stylized houses, terracotta roofs, orange silos, tower, trees & clouds
 * - Smooth drag-to-orbit with inertia, scroll zoom, auto-rotation, and zone focus/click
 */

const INK_COLOR = 0x1e2828;
const BG_COLOR = 0x5ebcb5;
const PLANET_RADIUS = 3.25;

export class PlanetScene {
  constructor(container, zones, callbacks = {}) {
    this.container = container;
    this.zones = zones;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(BG_COLOR);

    this.clock = new THREE.Clock();
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2(-99, -99);

    // Core groups
    this.worldPivot = new THREE.Group();
    this.planetGroup = new THREE.Group();
    this.cloudsGroup = new THREE.Group();
    this.foamGroup = new THREE.Group();
    this.debrisGroup = new THREE.Group();
    this.worldPivot.add(this.planetGroup);
    this.worldPivot.add(this.cloudsGroup);
    this.worldPivot.add(this.debrisGroup);
    this.scene.add(this.worldPivot);
    this.scene.add(this.foamGroup);

    // Interaction & animation state
    this.started = false;
    // Pure self-rotating globe — no drag or manual orbit needed
    this.rotTarget = { x: 0.24, y: 0.4 };
    this.rotCurrent = { x: 0.24, y: 0.4 };
    this.cameraDistTarget = 11.4;
    this.cameraDistCurrent = 12.0;
    this.hoveredZoneId = null;
    this.activeZoneId = null;

    // Pickable beacons
    this.beaconMeshes = [];
    this.beaconGroups = [];
    this.floatingChips = [];

    // Shared toon resources
    this.toonGradient = this._createToonGradient();
    this.inkMat = new THREE.MeshBasicMaterial({
      color: INK_COLOR,
      side: THREE.BackSide,
    });
    this.edgeMat = new THREE.LineBasicMaterial({
      color: INK_COLOR,
      transparent: true,
      opacity: 0.85,
    });

    this._init();
  }

  _createToonGradient() {
    // 4-band crisp cel-shading ramp
    const colors = new Uint8Array([
      105, 118, 120, 255, // Deep cool shadow
      165, 178, 172, 255, // Mid shadow
      222, 226, 218, 255, // Mid lit
      255, 255, 250, 255, // Crisp highlight
    ]);
    const tex = new THREE.DataTexture(colors, 4, 1, THREE.RGBAFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    return tex;
  }

  _toonMat(colorHex) {
    return new THREE.MeshToonMaterial({
      color: colorHex,
      gradientMap: this.toonGradient,
    });
  }

  _addInkOutline(mesh, scale = 1.055) {
    const outline = new THREE.Mesh(mesh.geometry, this.inkMat);
    outline.scale.setScalar(scale);
    mesh.add(outline);
    return outline;
  }

  _addEdgeLines(mesh, thresholdAngle = 24) {
    const edges = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
    const lines = new THREE.LineSegments(edges, this.edgeMat);
    mesh.add(lines);
    return lines;
  }

  // Deterministic pseudo-noise for sculpted continents & cliffs
  _continentHeight(x, y, z) {
    const n1 =
      Math.sin(x * 1.9 + 0.4) * Math.cos(y * 1.6 - 0.3) * Math.sin(z * 1.8 + 0.9);
    const n2 = Math.sin(x * 3.8 - z * 2.7) * Math.cos(y * 3.5 + x * 1.4) * 0.45;
    const n3 = Math.cos(z * 5.2 + y * 4.1) * 0.16;
    const h = n1 + n2 + n3;

    // Carve out a picturesque lagoon on the front-left hemisphere
    const dx = x + 0.38;
    const dy = y - 0.18;
    const dz = z - 0.88;
    const lagoonDist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const lagoonCarve = lagoonDist < 0.62 ? (0.62 - lagoonDist) * -1.45 : 0;

    return h + lagoonCarve;
  }

  _surfacePoint(dirVec, extraHeight = 0) {
    const d = dirVec.clone().normalize();
    const raw = this._continentHeight(d.x, d.y, d.z);
    const landLift = raw > -0.14 ? Math.max(0.05, Math.min(0.42, (raw + 0.14) * 0.68)) : -0.08;
    const r = PLANET_RADIUS + landLift + extraHeight;
    return { point: d.multiplyScalar(r), normal: d.clone().normalize(), landLift, raw };
  }

  _orientOnSphere(obj, dirVec, extraHeight = 0, yaw = 0) {
    const d = dirVec.clone().normalize();
    const { point } = this._surfacePoint(d, extraHeight);
    obj.position.copy(point);

    const up = new THREE.Vector3(0, 1, 0);
    const quat = new THREE.Quaternion().setFromUnitVectors(up, d);
    obj.quaternion.copy(quat);
    if (yaw !== 0) {
      obj.rotateY(yaw);
    }
  }

  _init() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 120);
    this.camera.position.set(0, 0.35, this.cameraDistCurrent);

    this._buildLights();
    this._buildPlanetTerrain();
    this._buildOceanAndFoam();
    this._buildVillageBuildings();
    this._buildStylizedTrees();
    this._buildCloudsAndShards();
    this._buildBackdropSeaRings();

    // Events
    window.addEventListener('resize', this._onResize);

    this._animate();
  }

  _buildLights() {
    const hemi = new THREE.HemisphereLight(0xf6fffb, 0x3b6e6d, 1.05);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffbe8, 1.55);
    sun.position.set(7.5, 9.5, 10.0);
    this.scene.add(sun);

    const rim = new THREE.DirectionalLight(0x9be7df, 0.65);
    rim.position.set(-8, -4, -6);
    this.scene.add(rim);
  }

  _buildPlanetTerrain() {
    // Smooth high-density sphere with painterly blended biome transitions
    const geo = new THREE.IcosahedronGeometry(PLANET_RADIUS, 34);
    const pos = geo.attributes.position;
    const colors = [];

    const colDeepGreen = new THREE.Color('#3b8a4b');
    const colGrass = new THREE.Color('#5ab35b');
    const colSand = new THREE.Color('#e2d3aa');
    const colFoam = new THREE.Color('#e9faf6');
    const colCliff = new THREE.Color('#b8a682');
    const colRoad = new THREE.Color('#6f7e84');
    const colOrangeRidge = new THREE.Color('#e27a43');

    const smoothstep = (edge0, edge1, x) => {
      const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
      return t * t * (3 - 2 * t);
    };

    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).normalize();
      const raw = this._continentHeight(v.x, v.y, v.z);

      let radiusOffset = -0.14;
      const c = new THREE.Color();

      if (raw <= -0.15) {
        radiusOffset = -0.22;
        c.copy(colSand).multiplyScalar(0.72);
      } else {
        // Smooth organic height curve
        const tLand = smoothstep(-0.15, 0.34, raw);
        radiusOffset = THREE.MathUtils.lerp(-0.04, 0.38, tLand);

        // Smooth painterly color blending (eliminates blocky staircase edges!)
        c.copy(colSand);
        const grassMix = smoothstep(-0.02, 0.14, raw);
        c.lerp(colDeepGreen, grassMix);

        const meadowMix = smoothstep(0.1, 0.28, raw);
        c.lerp(colGrass, meadowMix);

        // Soft shoreline foam kiss right at the water edge
        const foamEdge = smoothstep(-0.14, -0.09, raw) * (1 - smoothstep(-0.09, -0.03, raw));
        c.lerp(colFoam, foamEdge * 0.72);

        // Subtle cliffs or orange industrial ridge
        if (v.x < -0.58 && v.y > -0.2 && v.y < 0.35) {
          c.lerp(colOrangeRidge, smoothstep(0.18, 0.36, raw));
        } else {
          c.lerp(colCliff, smoothstep(0.36, 0.56, raw));
        }

        // Smooth winding slate road loop
        const roadDist = Math.abs(v.y - 0.26 - Math.sin(v.x * 2.5) * 0.12);
        if (raw > 0.04 && v.x > -0.15) {
          c.lerp(colRoad, 1 - smoothstep(0.055, 0.095, roadDist));
        }
      }

      const finalR = PLANET_RADIUS + radiusOffset;
      pos.setXYZ(i, v.x * finalR, v.y * finalR, v.z * finalR);
      colors.push(c.r, c.g, c.b);
    }

    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const terrainMat = new THREE.MeshToonMaterial({
      vertexColors: true,
      gradientMap: this.toonGradient,
    });
    const terrain = new THREE.Mesh(geo, terrainMat);
    this.planetGroup.add(terrain);

    // Inverted-hull ink silhouette around the whole planet body
    this._addInkOutline(terrain, 1.015);
  }

  _buildOceanAndFoam() {
    // Inner translucent teal-blue lagoon sphere
    const waterGeo = new THREE.SphereGeometry(PLANET_RADIUS + 0.015, 64, 48);
    const waterMat = new THREE.MeshToonMaterial({
      color: 0x4b989d,
      gradientMap: this.toonGradient,
      transparent: true,
      opacity: 0.94,
    });
    const water = new THREE.Mesh(waterGeo, waterMat);
    this.planetGroup.add(water);

    // Gentle elongated water ripple streaks (instead of curved parentheses)
    const rippleMat = new THREE.MeshBasicMaterial({
      color: 0xe6fbf7,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.58,
    });

    for (let i = 0; i < 12; i++) {
      const len = 0.26 + Math.random() * 0.28;
      const streak = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.032), rippleMat);
      const dir = new THREE.Vector3(
        -0.38 + (Math.random() - 0.5) * 0.65,
        0.16 + (Math.random() - 0.5) * 0.45,
        0.88
      ).normalize();
      streak.position.copy(dir.multiplyScalar(PLANET_RADIUS + 0.028));
      streak.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.clone().normalize());
      streak.rotateZ((Math.random() - 0.5) * 0.5);
      this.planetGroup.add(streak);
    }
  }

  _buildHouse({ wallColor = '#eceee8', roofColor = '#a66558', w = 0.42, h = 0.34, d = 0.48, tall = false }) {
    const group = new THREE.Group();

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, tall ? h * 1.45 : h, d),
      this._toonMat(wallColor)
    );
    const bodyH = tall ? h * 1.45 : h;
    body.position.y = bodyH / 2;
    this._addEdgeLines(body, 22);
    group.add(body);

    // Pitched or stepped roof
    if (tall) {
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.06, 0.08, d + 0.06),
        this._toonMat(roofColor)
      );
      cap.position.y = bodyH + 0.04;
      this._addEdgeLines(cap, 22);
      group.add(cap);
    } else {
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(Math.max(w, d) * 0.82, 0.24, 4),
        this._toonMat(roofColor)
      );
      roof.position.y = bodyH + 0.11;
      roof.rotation.y = Math.PI / 4;
      this._addEdgeLines(roof, 22);
      group.add(roof);
    }

    // Crisp dark ink windows
    const winMat = new THREE.MeshBasicMaterial({ color: 0x263235 });
    for (let i = -1; i <= 1; i += 2) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.02), winMat);
      win.position.set(i * (w * 0.22), bodyH * 0.56, d / 2 + 0.006);
      group.add(win);
    }

    return group;
  }

  _buildSilo() {
    const g = new THREE.Group();
    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.62, 12),
      this._toonMat('#e07339')
    );
    tank.position.y = 0.31;
    this._addInkOutline(tank, 1.07);
    g.add(tank);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
      this._toonMat('#f29c5f')
    );
    dome.position.y = 0.62;
    this._addInkOutline(dome, 1.07);
    g.add(dome);
    return g;
  }

  _buildTower() {
    const g = new THREE.Group();
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.06, 0.92, 6),
      this._toonMat('#4a5c60')
    );
    mast.position.y = 0.46;
    this._addEdgeLines(mast, 18);
    g.add(mast);

    const dish = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.04, 0.04),
      this._toonMat('#df733b')
    );
    dish.position.y = 0.72;
    this._addEdgeLines(dish, 18);
    g.add(dish);
    return g;
  }

  _buildVillageBuildings() {
    const placements = [
      // Top village cluster (Cream & pastel houses)
      { dir: [0.22, 0.95, 0.16], wall: '#f0f1ea', roof: '#8d7569', w: 0.46, h: 0.36, d: 0.5, tall: false },
      { dir: [0.52, 0.82, 0.12], wall: '#f3c6b5', roof: '#c86a4c', w: 0.42, h: 0.34, d: 0.42, tall: false },
      { dir: [-0.28, 0.92, 0.25], wall: '#e4e8e2', roof: '#5a6b70', w: 0.44, h: 0.42, d: 0.46, tall: true },
      // Side town blocks
      { dir: [0.85, 0.34, 0.38], wall: '#e6eadf', roof: '#697a7e', w: 0.5, h: 0.38, d: 0.42, tall: true },
      { dir: [0.78, -0.18, -0.56], wall: '#eddccf', roof: '#c26142', w: 0.46, h: 0.36, d: 0.44, tall: false },
      { dir: [0.42, -0.46, 0.78], wall: '#eff0e8', roof: '#8e7872', w: 0.48, h: 0.38, d: 0.44, tall: false },
      { dir: [-0.66, 0.55, 0.48], wall: '#e6e8df', roof: '#5f7378', w: 0.52, h: 0.4, d: 0.48, tall: true },
      { dir: [-0.88, -0.25, 0.34], wall: '#f1d5c5', roof: '#cc603c', w: 0.42, h: 0.35, d: 0.42, tall: false },
      { dir: [-0.15, 0.62, -0.76], wall: '#e7e8e0', roof: '#6d7c82', w: 0.46, h: 0.38, d: 0.44, tall: true },
      { dir: [0.18, -0.82, -0.52], wall: '#f4e3c8', roof: '#d1783c', w: 0.42, h: 0.34, d: 0.42, tall: false },
      { dir: [-0.46, -0.72, -0.52], wall: '#dfe6e0', roof: '#5d6e70', w: 0.45, h: 0.36, d: 0.42, tall: true },
      { dir: [0.58, 0.52, -0.62], wall: '#f2ece1', roof: '#a86452', w: 0.42, h: 0.35, d: 0.42, tall: false },
    ];

    placements.forEach((p, idx) => {
      const dir = new THREE.Vector3(...p.dir);
      const house = this._buildHouse({
        wallColor: p.wall,
        roofColor: p.roof,
        w: p.w,
        h: p.h,
        d: p.d,
        tall: p.tall,
      });
      this._orientOnSphere(house, dir, -0.02, idx * 0.65);
      this.planetGroup.add(house);
    });

    // Iconic orange industrial silos on the left ridge (like reference image!)
    const siloDirs = [
      [-0.94, 0.14, 0.25],
      [-0.91, -0.05, 0.35],
    ];
    siloDirs.forEach((d) => {
      const silo = this._buildSilo();
      this._orientOnSphere(silo, new THREE.Vector3(...d), -0.03);
      this.planetGroup.add(silo);
    });

    // Stylized telecom / AI antenna towers
    const towerDirs = [
      [0.62, 0.28, 0.72],
      [-0.58, 0.7, -0.35],
      [0.05, -0.92, 0.34],
    ];
    towerDirs.forEach((d) => {
      const tower = this._buildTower();
      this._orientOnSphere(tower, new THREE.Vector3(...d), -0.03);
      this.planetGroup.add(tower);
    });

    // Red Torii-like / shrine accent marker near the shoreline
    const archGroup = new THREE.Group();
    const redMat = this._toonMat('#c84637');
    const pillarGeo = new THREE.BoxGeometry(0.06, 0.42, 0.06);
    const p1 = new THREE.Mesh(pillarGeo, redMat);
    p1.position.set(-0.14, 0.21, 0);
    const p2 = new THREE.Mesh(pillarGeo, redMat);
    p2.position.set(0.14, 0.21, 0);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 0.08), redMat);
    beam.position.y = 0.4;
    this._addEdgeLines(beam, 20);
    archGroup.add(p1, p2, beam);
    this._orientOnSphere(archGroup, new THREE.Vector3(-0.08, 0.56, 0.82), -0.01, 0.3);
    this.planetGroup.add(archGroup);
  }

  _buildStylizedTree(scale = 1, tint = '#4b9e56') {
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035 * scale, 0.055 * scale, 0.28 * scale, 6),
      this._toonMat('#6f5846')
    );
    trunk.position.y = 0.14 * scale;
    this._addInkOutline(trunk, 1.15);
    group.add(trunk);

    const canopyMat = this._toonMat(tint);
    const puffs = [
      [0, 0.36, 0, 0.2],
      [0.12, 0.3, 0.08, 0.14],
      [-0.12, 0.31, -0.05, 0.15],
      [0.03, 0.46, -0.06, 0.13],
    ];
    puffs.forEach(([x, y, z, r]) => {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r * scale, 1), canopyMat);
      m.position.set(x * scale, y * scale, z * scale);
      this._addInkOutline(m, 1.09);
      group.add(m);
    });
    return group;
  }

  _buildStylizedTrees() {
    const shades = ['#3e8949', '#52a357', '#67b763', '#357444'];
    // Seeded scatter across land only (avoid lagoon!)
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    let placed = 0;
    let attempts = 0;
    while (placed < 85 && attempts < 420) {
      attempts++;
      const u = rand() * 2 - 1;
      const theta = rand() * Math.PI * 2;
      const sq = Math.sqrt(1 - u * u);
      const dir = new THREE.Vector3(sq * Math.cos(theta), u, sq * Math.sin(theta));
      const info = this._surfacePoint(dir);
      if (info.raw > 0.04) {
        const tree = this._buildStylizedTree(
          0.65 + rand() * 0.72,
          shades[Math.floor(rand() * shades.length)]
        );
        this._orientOnSphere(tree, dir, -0.04, rand() * Math.PI * 2);
        this.planetGroup.add(tree);
        placed++;
      }
    }
  }

  _buildCloudsAndShards() {
    const cloudMat = this._toonMat('#f7faf7');
    const shardMat = this._toonMat('#b8c4c2');

    // Floating puffy comic clouds orbiting close to the planet
    for (let i = 0; i < 9; i++) {
      const cloud = new THREE.Group();
      const parts = [
        [0, 0, 0, 0.34],
        [0.26, -0.04, 0.04, 0.24],
        [-0.25, -0.03, -0.02, 0.22],
      ];
      parts.forEach(([x, y, z, r]) => {
        const p = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), cloudMat);
        p.position.set(x, y, z);
        p.scale.set(1.25, 0.72, 0.9);
        this._addInkOutline(p, 1.07);
        cloud.add(p);
      });

      const angle = (i / 9) * Math.PI * 2;
      const elev = (Math.random() - 0.5) * 2.1;
      const dist = PLANET_RADIUS + 0.95 + Math.random() * 0.65;
      const dir = new THREE.Vector3(
        Math.cos(angle) * Math.cos(elev * 0.55),
        Math.sin(elev * 0.55),
        Math.sin(angle) * Math.cos(elev * 0.55)
      ).normalize();
      cloud.position.copy(dir.multiplyScalar(dist));
      cloud.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      this.cloudsGroup.add(cloud);
    }

    // Floating angular rock shards / origami fragments hovering around the world
    for (let i = 0; i < 12; i++) {
      const shard = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14 + Math.random() * 0.16, 0),
        i % 3 === 0 ? cloudMat : shardMat
      );
      shard.scale.set(1.4, 0.55, 0.9);
      this._addEdgeLines(shard, 18);

      const angle = (i / 12) * Math.PI * 2 + 0.25;
      const dist = PLANET_RADIUS + 1.55 + Math.random() * 1.15;
      shard.position.set(
        Math.cos(angle) * dist,
        (Math.random() - 0.5) * 4.5,
        Math.sin(angle) * dist
      );
      shard.rotation.set(Math.random(), Math.random(), Math.random());
      this.debrisGroup.add(shard);
      this.floatingChips.push({
        mesh: shard,
        baseY: shard.position.y,
        phase: Math.random() * Math.PI * 2,
        speed: 0.7 + Math.random() * 0.8,
      });
    }
  }

  _buildBackdropSeaRings() {
    // Subtle floating sea-foam bubble rings drifting in the turquoise void
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xbef2eb,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.42,
    });
    for (let i = 0; i < 24; i++) {
      const r = 0.08 + Math.random() * 0.22;
      const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.045, 16), ringMat);
      ring.position.set(
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 10,
        -2.5 - Math.random() * 4
      );
      this.foamGroup.add(ring);
    }
  }

  _buildZoneBeacons() {
    this.zones.forEach((zone) => {
      const group = new THREE.Group();
      const dir = new THREE.Vector3(...zone.dir).normalize();

      // Vertical pin stem
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 0.62, 8),
        this._toonMat('#1e2828')
      );
      stem.position.y = 0.31;
      group.add(stem);

      // Floating diamond beacon
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshToonMaterial({
          color: zone.color,
          gradientMap: this.toonGradient,
          emissive: zone.color,
          emissiveIntensity: 0.25,
        })
      );
      gem.position.y = 0.74;
      gem.userData = { zoneId: zone.id };
      this._addEdgeLines(gem, 18);
      this._addInkOutline(gem, 1.12);
      group.add(gem);

      // Base ring
      const baseRing = new THREE.Mesh(
        new THREE.RingGeometry(0.18, 0.26, 20),
        new THREE.MeshBasicMaterial({
          color: zone.color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.9,
        })
      );
      baseRing.rotation.x = -Math.PI / 2;
      baseRing.position.y = 0.06;
      group.add(baseRing);

      this._orientOnSphere(group, dir, 0.05);
      this.planetGroup.add(group);
      this.beaconMeshes.push(gem);
      this.beaconGroups.push({ zoneId: zone.id, group, gem, baseRing, baseGemY: 0.74 });
    });
  }

  // --- PUBLIC API ---
  start() {
    this.started = true;
    // Smooth celebratory spin-in as player enters the planet
    this.rotTarget.y += 1.15;
    this.rotTarget.x = 0.22;
    this.cameraDistTarget = 9.0;
  }

  focusZone(zoneId) {
    const zone = this.zones.find((z) => z.id === zoneId);
    if (!zone) return;
    this.activeZoneId = zoneId;

    // Compute yaw/pitch that brings the zone direction toward the camera (+Z)
    const d = new THREE.Vector3(...zone.dir).normalize();
    const targetY = -Math.atan2(d.x, d.z);
    const targetX = Math.asin(THREE.MathUtils.clamp(d.y, -0.92, 0.92));

    this.rotTarget.y = targetY;
    this.rotTarget.x = targetX;
    this.rotVelocity.x = 0;
    this.rotVelocity.y = 0;
    this.cameraDistTarget = 8.1;
  }

  clearActiveZone() {
    this.activeZoneId = null;
    if (this.started) {
      this.cameraDistTarget = 9.0;
    }
  }

  // --- INPUT HANDLERS ---
  _onResize = () => {
    if (!this.container || !this.renderer || !this.camera) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  _onPointerDown = (e) => {
    this.isDragging = true;
    this.dragMoved = false;
    this.lastPointer.x = e.clientX;
    this.lastPointer.y = e.clientY;
  };

  _onPointerMove = (e) => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    if (this.isDragging) {
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) this.dragMoved = true;

      this.rotTarget.y += dx * 0.0075;
      this.rotTarget.x = THREE.MathUtils.clamp(
        this.rotTarget.x + dy * 0.0065,
        -1.15,
        1.15
      );
      this.rotVelocity.y = dx * 0.0009;
      this.rotVelocity.x = dy * 0.0007;

      this.lastPointer.x = e.clientX;
      this.lastPointer.y = e.clientY;
    }

    // Hover detection for beacons
    if (this.started) {
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.beaconMeshes, false);
      const newHover = hits.length > 0 ? hits[0].object.userData.zoneId : null;
      if (newHover !== this.hoveredZoneId) {
        this.hoveredZoneId = newHover;
        this.renderer.domElement.style.cursor = newHover ? 'pointer' : this.isDragging ? 'grabbing' : 'grab';
        this.callbacks.onHoverZone?.(newHover);
      }
    }
  };

  _onPointerUp = () => {
    this.isDragging = false;
    if (this.started && !this.hoveredZoneId) {
      this.renderer.domElement.style.cursor = 'grab';
    }
  };

  _onWheel = (e) => {
    if (!this.started) return;
    this.cameraDistTarget = THREE.MathUtils.clamp(
      this.cameraDistTarget + e.deltaY * 0.005,
      6.4,
      14.5
    );
  };

  _onClick = () => {
    if (!this.started || this.dragMoved) return;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.beaconMeshes, false);
    if (hits.length > 0) {
      const zoneId = hits[0].object.userData.zoneId;
      this.focusZone(zoneId);
      this.callbacks.onSelectZone?.(zoneId);
    }
  };

  _animate = () => {
    this._raf = requestAnimationFrame(this._animate);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.getElapsedTime();

    // Continuous graceful self-rotation of the miniature globe
    this.rotTarget.y += dt * 0.28;
    this.rotTarget.x = 0.24 + Math.sin(t * 0.4) * 0.14;

    // Smooth frame-rate-independent exponential damping
    const rotDamp = 1 - Math.exp(-6.5 * dt);
    this.rotCurrent.x = THREE.MathUtils.lerp(this.rotCurrent.x, this.rotTarget.x, rotDamp);
    this.rotCurrent.y = THREE.MathUtils.lerp(this.rotCurrent.y, this.rotTarget.y, rotDamp);
    this.planetGroup.rotation.x = this.rotCurrent.x;
    this.planetGroup.rotation.y = this.rotCurrent.y;

    // Orbit clouds & gently bob shards
    this.cloudsGroup.rotation.y = t * 0.065;
    this.cloudsGroup.rotation.x = Math.sin(t * 0.18) * 0.08;
    this.debrisGroup.rotation.y = -t * 0.04;

    this.floatingChips.forEach((chip) => {
      chip.mesh.position.y = chip.baseY + Math.sin(t * chip.speed + chip.phase) * 0.16;
      chip.mesh.rotation.x += dt * 0.22;
      chip.mesh.rotation.z += dt * 0.16;
    });

    // Subtle sea-foam drift
    this.foamGroup.rotation.z = t * 0.014;

    // Smooth camera distance
    const camDamp = 1 - Math.exp(-5.0 * dt);
    this.cameraDistCurrent = THREE.MathUtils.lerp(
      this.cameraDistCurrent,
      this.cameraDistTarget,
      camDamp
    );
    this.camera.position.z = this.cameraDistCurrent;
    this.camera.position.y = 0.2;
    this.camera.lookAt(0, 0, 0);

    this.renderer.render(this.scene, this.camera);
  };

  // Stop rendering while the globe is hidden behind the walking world (saves GPU/CPU)
  pause() {
    if (this._paused) return;
    this._paused = true;
    cancelAnimationFrame(this._raf);
  }

  resume() {
    if (!this._paused) return;
    this._paused = false;
    this.clock.getDelta(); // discard the time spent paused
    this._animate();
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    window.removeEventListener('resize', this._onResize);
    const dom = this.renderer?.domElement;
    if (dom) {
      dom.removeEventListener('pointerdown', this._onPointerDown);
      dom.removeEventListener('wheel', this._onWheel);
      dom.removeEventListener('click', this._onClick);
    }
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    this.renderer?.dispose();
  }
}
