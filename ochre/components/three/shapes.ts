/**
 * Each function returns a flat Float32Array of [x, y, z, x, y, z, ...]
 * with exactly `count` points, all roughly centered on the origin and
 * scaled to fit inside a ~3.2 unit radius so the camera framing stays
 * consistent across every stage of the morph.
 */

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Stage 1 — Dust: a loose, softly clustered cloud with no defined edge. */
export function generateDust(count: number): Float32Array {
  const rand = seededRandom(11);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 1.6 + Math.pow(rand(), 0.5) * 2.4;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const jitter = () => (rand() - 0.5) * 0.9;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta) + jitter();
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6 + jitter();
    positions[i * 3 + 2] = r * Math.cos(phi) + jitter();
  }
  return positions;
}

/** Stage 2 — Sand: particles settle into flowing horizontal ribbons. */
export function generateSand(count: number): Float32Array {
  const rand = seededRandom(22);
  const positions = new Float32Array(count * 3);
  const ribbons = 5;
  for (let i = 0; i < count; i++) {
    const ribbon = i % ribbons;
    const t = rand();
    const x = (t - 0.5) * 6.4;
    const yBase = (ribbon - (ribbons - 1) / 2) * 0.42;
    const wave = Math.sin(x * 1.3 + ribbon) * 0.35;
    positions[i * 3] = x;
    positions[i * 3 + 1] = yBase + wave + (rand() - 0.5) * 0.16;
    positions[i * 3 + 2] = (rand() - 0.5) * 1.1;
  }
  return positions;
}

/** Stage 3 — Clay: sand compresses into a single rounded, hand-formed mass. */
export function generateClay(count: number): Float32Array {
  const rand = seededRandom(33);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    // A sphere perturbed by low-frequency lobes so it reads as sculpted,
    // not perfectly round.
    const lobe =
      1 +
      0.18 * Math.sin(theta * 3 + phi * 2) +
      0.1 * Math.cos(phi * 5);
    const r = 1.75 * lobe * (0.94 + rand() * 0.06);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi) * 0.85;
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  return positions;
}

/** Stage 4 — Architecture: clay is sculpted into an abstract stepped tower. */
export function generateArchitecture(count: number): Float32Array {
  const rand = seededRandom(44);
  const positions = new Float32Array(count * 3);
  const tiers = 6;
  for (let i = 0; i < count; i++) {
    const tier = i % tiers;
    const tierT = tier / (tiers - 1);
    const width = 2.1 * (1 - tierT * 0.72);
    const y = -1.8 + tierT * 3.6;
    const edge = rand();
    const angle = rand() * Math.PI * 2;
    // Bias points toward the perimeter of each tier so it reads as a
    // hollow stepped structure rather than a solid block.
    const r = width * (0.75 + 0.25 * edge);
    positions[i * 3] = r * Math.cos(angle);
    positions[i * 3 + 1] = y + (rand() - 0.5) * 0.22;
    positions[i * 3 + 2] = r * Math.sin(angle);
  }
  return positions;
}

/** Stage 5 — Intelligence: the structure resolves into the Ochre mark, a
 *  clean ring with a suspended core, orbited by a thin data lattice. */
export function generateIntelligence(count: number): Float32Array {
  const rand = seededRandom(55);
  const positions = new Float32Array(count * 3);
  const ringCount = Math.floor(count * 0.62);
  const coreCount = Math.floor(count * 0.18);
  for (let i = 0; i < count; i++) {
    if (i < ringCount) {
      const angle = (i / ringCount) * Math.PI * 2;
      const tubeAngle = rand() * Math.PI * 2;
      const R = 1.55;
      const r = 0.16 + rand() * 0.05;
      positions[i * 3] = (R + r * Math.cos(tubeAngle)) * Math.cos(angle);
      positions[i * 3 + 1] = r * Math.sin(tubeAngle);
      positions[i * 3 + 2] = (R + r * Math.cos(tubeAngle)) * Math.sin(angle);
    } else if (i < ringCount + coreCount) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const r = 0.55 * Math.pow(rand(), 0.5);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    } else {
      // sparse orbiting lattice
      const angle = rand() * Math.PI * 2;
      const tilt = (rand() - 0.5) * Math.PI * 0.6;
      const R = 2.3 + rand() * 0.5;
      positions[i * 3] = R * Math.cos(angle) * Math.cos(tilt);
      positions[i * 3 + 1] = R * Math.sin(tilt);
      positions[i * 3 + 2] = R * Math.sin(angle) * Math.cos(tilt);
    }
  }
  return positions;
}

export function generateAllStages(count: number) {
  return {
    dust: generateDust(count),
    sand: generateSand(count),
    clay: generateClay(count),
    architecture: generateArchitecture(count),
    intelligence: generateIntelligence(count),
  };
}
