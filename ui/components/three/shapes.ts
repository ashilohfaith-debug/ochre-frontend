/**
 * Each function returns a flat Float32Array of [x, y, z, x, y, z, ...]
 * formatted for the 5 OCHRE stages, engineered for continuous, gap-free
 * particle connectivity across all transformations.
 *
 * 1. Orchestrate — Flowing fluid ribbons of sand (continuous curves)
 * 2. Collaborate — 3D Globe with seamless latitude & longitude grid rings
 * 3. Harmonise   — Stacked concentric circles (solid, gap-free rings)
 * 4. Reason      — Geometric polyhedral crystal lattice (solid edge lines)
 * 5. Engineer    — Monoclinic crystal wireframe logo (solid wireframe edges)
 */

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** 
 * Stage 1 — Orchestrate: Continuous flowing sand ribbons.
 * Particles evenly distributed along ribbon paths with zero gap gaps.
 */
export function generateOrchestrate(count: number): Float32Array {
  const rand = seededRandom(11);
  const positions = new Float32Array(count * 3);
  const numRibbons = 6;

  for (let i = 0; i < count; i++) {
    const ribbonIdx = i % numRibbons;
    // Uniform progression along ribbon length ensures perfectly even coverage
    const tProgress = ((Math.floor(i / numRibbons) + rand() * 0.5) / (count / numRibbons));
    const t = (tProgress - 0.5) * 8.4;
    
    const yBase = (ribbonIdx - (numRibbons - 1) / 2) * 0.7;
    const freq1 = 0.8 + ribbonIdx * 0.15;
    const freq2 = 1.8;
    
    const waveY = Math.sin(t * freq1 + ribbonIdx * 1.2) * 0.45 + Math.cos(t * freq2) * 0.15;
    const waveZ = Math.cos(t * 0.9 + ribbonIdx * 0.8) * 0.7;
    
    // Tight cross-section to keep ribbons dense and connected
    const thickness = 0.08 * Math.sqrt(rand());
    const angle = rand() * Math.PI * 2;
    const offsetX = Math.cos(angle) * thickness;
    const offsetY = Math.sin(angle) * thickness;

    positions[i * 3] = t + offsetX;
    positions[i * 3 + 1] = yBase + waveY + offsetY;
    positions[i * 3 + 2] = waveZ + (rand() - 0.5) * 0.15;
  }
  return positions;
}

/** 
 * Stage 2 — Collaborate: Crisp & Detailed 3D Globe.
 * High-precision latitude rings & longitude meridians with minimal scatter for a sharp, detailed globe wireframe.
 */
export function generateCollaborate(count: number): Float32Array {
  const rand = seededRandom(22);
  const positions = new Float32Array(count * 3);
  const radius = 1.95;

  const numLatitudes = 10;
  const numLongitudes = 16;

  for (let i = 0; i < count; i++) {
    const p = rand();
    if (p < 0.50) {
      // 50%: Sharp Latitude Rings (evenly spaced from top pole to bottom pole)
      const latIdx = i % numLatitudes;
      const phi = ((latIdx + 1) / (numLatitudes + 1)) * Math.PI;
      const theta = (Math.floor(i / numLatitudes) / (count / numLatitudes)) * Math.PI * 2;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      // Ultra-tight scatter for needle-sharp grid lines
      const scatter = (rand() - 0.5) * 0.01;
      positions[i * 3] = x + scatter;
      positions[i * 3 + 1] = y + scatter;
      positions[i * 3 + 2] = z + scatter;
    } else if (p < 0.88) {
      // 38%: Sharp Longitude Meridians (polar arc loops)
      const longIdx = i % numLongitudes;
      const theta = (longIdx / numLongitudes) * Math.PI * 2;
      const phi = (Math.floor(i / numLongitudes) / (count / numLongitudes)) * Math.PI;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      const scatter = (rand() - 0.5) * 0.01;
      positions[i * 3] = x + scatter;
      positions[i * 3 + 1] = y + scatter;
      positions[i * 3 + 2] = z + scatter;
    } else {
      // 12%: Highlighted Equator Ring for added detail
      const theta = rand() * Math.PI * 2;
      const phi = Math.PI / 2; // Exact equator

      const x = radius * Math.cos(theta);
      const y = (rand() - 0.5) * 0.015;
      const z = radius * Math.sin(theta);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
  }
  return positions;
}

/** 
 * Stage 3 — Harmonise: Stacked horizontal concentric circles.
 * Particles evenly distributed around each ring parameter space for 100% gap-free circles.
 */
export function generateHarmonise(count: number): Float32Array {
  const rand = seededRandom(33);
  const positions = new Float32Array(count * 3);
  const numRings = 7;

  for (let i = 0; i < count; i++) {
    const ringIdx = i % numRings;
    const ringT = ringIdx / (numRings - 1);
    
    const y = 1.8 - ringT * 3.6;
    const ringRadius = 0.6 + ringT * 2.0;

    // Uniform angle progression guarantees completely solid ring contours
    const angle = (Math.floor(i / numRings) / (count / numRings)) * Math.PI * 2 + rand() * 0.04;
    const radialScatter = (rand() - 0.5) * 0.035;
    const yJitter = (rand() - 0.5) * 0.025;

    positions[i * 3] = (ringRadius + radialScatter) * Math.cos(angle);
    positions[i * 3 + 1] = y + yJitter;
    positions[i * 3 + 2] = (ringRadius + radialScatter) * Math.sin(angle);
  }
  return positions;
}

/** 
 * Stage 4 — Reason: Polyhedral Crystal Lattice.
 * Uniform edge interpolation guarantees smooth, unbroken lattice lines.
 */
export function generateReason(count: number): Float32Array {
  const rand = seededRandom(44);
  const positions = new Float32Array(count * 3);

  const t = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];

  const scale = 1.85;
  const verts = rawVerts.map(([vx, vy, vz]) => {
    const len = Math.sqrt(vx * vx + vy * vy + vz * vz);
    return [(vx / len) * scale, (vy / len) * scale, (vz / len) * scale] as [number, number, number];
  });

  const edges: [number, number][] = [
    [0,1], [0,5], [0,7], [0,10], [0,11],
    [1,5], [1,7], [1,8], [1,9],
    [2,3], [2,4], [2,6], [2,10], [2,11],
    [3,4], [3,6], [3,8], [3,9],
    [4,5], [4,9], [4,11],
    [5,11],
    [6,7], [6,8], [6,10],
    [7,10],
    [8,9], [8,10],
    [9,11],
    [10,11]
  ];

  for (let i = 0; i < count; i++) {
    const edgeIdx = i % edges.length;
    const [aIdx, bIdx] = edges[edgeIdx];
    const a = verts[aIdx];
    const b = verts[bIdx];

    // Uniform step along edge
    const tVal = (Math.floor(i / edges.length) / (count / edges.length)) + (rand() - 0.5) * 0.02;
    const clampedT = Math.max(0, Math.min(1, tVal));

    const px = a[0] + (b[0] - a[0]) * clampedT;
    const py = a[1] + (b[1] - a[1]) * clampedT;
    const pz = a[2] + (b[2] - a[2]) * clampedT;

    const scatter = (rand() - 0.5) * 0.02;
    positions[i * 3] = px + scatter;
    positions[i * 3 + 1] = py + scatter;
    positions[i * 3 + 2] = pz + scatter;
  }
  return positions;
}

// ---------------------------------------------------------------------------
// Stage 5 — Engineer: Monoclinic crystal wireframe (OCHRE Logo)
// Uniform edge-length distribution for 100% solid, gap-free wireframe lines
// ---------------------------------------------------------------------------

function lerpVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function dist3(a: [number, number, number], b: [number, number, number]): number {
  return Math.sqrt(
    (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 + (b[2] - a[2]) ** 2
  );
}

export function generateEngineer(count: number): Float32Array {
  const rand = seededRandom(55);
  const positions = new Float32Array(count * 3);

  const hexRadius = 0.85;
  const bodyHalf = 1.2;
  const tipLength = 0.7;

  const hexVerts: [number, number, number][] = [];
  for (let k = 0; k < 6; k++) {
    const angle = (k / 6) * Math.PI * 2 + Math.PI / 6;
    hexVerts.push([
      Math.cos(angle) * hexRadius,
      Math.sin(angle) * hexRadius,
      0,
    ]);
  }

  const frontRing: [number, number, number][] = hexVerts.map(
    (v) => [v[0], v[1], -bodyHalf] as [number, number, number]
  );
  const backRing: [number, number, number][] = hexVerts.map(
    (v) => [v[0], v[1], bodyHalf] as [number, number, number]
  );

  const frontTipCenter: [number, number, number] = [0, 0, -bodyHalf - tipLength];
  const backTipCenter: [number, number, number] = [0, 0, bodyHalf + tipLength];

  const frontTipVerts: [number, number, number][] = [];
  for (let k = 0; k < 6; k++) {
    if (k % 2 === 0) {
      frontTipVerts.push([
        frontRing[k][0] * 0.35,
        frontRing[k][1] * 0.35,
        -bodyHalf - tipLength * 0.75,
      ]);
    }
  }

  const backTipVerts: [number, number, number][] = [];
  for (let k = 0; k < 6; k++) {
    if (k % 2 === 0) {
      backTipVerts.push([
        backRing[k][0] * 0.35,
        backRing[k][1] * 0.35,
        bodyHalf + tipLength * 0.75,
      ]);
    }
  }

  const allVerts: [number, number, number][] = [
    ...frontRing,
    ...backRing,
    frontTipCenter,
    backTipCenter,
    ...frontTipVerts,
    ...backTipVerts,
  ];

  const edges: [number, number][] = [];

  for (let k = 0; k < 6; k++) {
    edges.push([k, (k + 1) % 6]);
    edges.push([6 + k, 6 + ((k + 1) % 6)]);
  }

  for (let k = 0; k < 6; k++) {
    edges.push([k, 6 + k]);
  }

  for (let t = 0; t < 3; t++) {
    const ringIdx = t * 2;
    edges.push([ringIdx, 14 + t]);
    edges.push([14 + t, 12]);
    edges.push([ringIdx, 12]);
    edges.push([(ringIdx + 1) % 6, 14 + t]);
    edges.push([(ringIdx + 5) % 6, 14 + t]);
  }

  for (let t = 0; t < 3; t++) {
    const ringIdx = 6 + t * 2;
    edges.push([ringIdx, 17 + t]);
    edges.push([17 + t, 13]);
    edges.push([ringIdx, 13]);
    edges.push([6 + (t * 2 + 1) % 6, 17 + t]);
    edges.push([6 + (t * 2 + 5) % 6, 17 + t]);
  }

  const edgeLengths = edges.map(([a, b]) => dist3(allVerts[a], allVerts[b]));
  const totalLength = edgeLengths.reduce((s, l) => s + l, 0);

  const rotY = 0.45;
  const rotX = 0.35;
  const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
  const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

  function rotatePoint(p: [number, number, number]): [number, number, number] {
    let x = p[0] * cosY + p[2] * sinY;
    let z = -p[0] * sinY + p[2] * cosY;
    let y = p[1];
    const y2 = y * cosX - z * sinX;
    const z2 = y * sinX + z * cosX;
    return [x, y2, z2];
  }

  const scale = 1.55;

  for (let i = 0; i < count; i++) {
    let target = (i / count) * totalLength;
    let edgeIdx = 0;
    for (let e = 0; e < edges.length; e++) {
      if (target <= edgeLengths[e]) {
        edgeIdx = e;
        break;
      }
      target -= edgeLengths[e];
    }

    const [aIdx, bIdx] = edges[edgeIdx];
    const a = allVerts[aIdx];
    const b = allVerts[bIdx];

    const t = Math.max(0, Math.min(1, target / edgeLengths[edgeIdx])) + (rand() - 0.5) * 0.015;
    const pt = lerpVec3(a, b, t);

    const scatter = 0.015;
    pt[0] += (rand() - 0.5) * scatter;
    pt[1] += (rand() - 0.5) * scatter;
    pt[2] += (rand() - 0.5) * scatter;

    const rotated = rotatePoint(pt);

    positions[i * 3] = rotated[0] * scale;
    positions[i * 3 + 1] = rotated[1] * scale;
    positions[i * 3 + 2] = rotated[2] * scale;
  }

  return positions;
}

export function generateAllStages(count: number) {
  return {
    orchestrate: generateOrchestrate(count),
    collaborate: generateCollaborate(count),
    harmonise: generateHarmonise(count),
    reason: generateReason(count),
    engineer: generateEngineer(count),
  };
}
