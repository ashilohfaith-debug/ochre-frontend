/**
 * Each function returns a flat Float32Array of [x, y, z, x, y, z, ...]
 * with exactly `count` points, all roughly centered on the origin and
 * scaled to fit inside a ~3.2 unit radius so the camera framing stays
 * consistent across every stage of the morph.
 *
 * Dust and sand are deliberately organized into three depth bands
 * (foreground / mid / background) so the scene reads as a real volume
 * to move through, not a flat sprite sheet. Architecture and
 * Intelligence deliberately quantize their angles onto a discrete grid
 * instead of scattering continuously — that's what makes the final
 * structure read as engineered and "locked in" rather than a fuzzy
 * ring of randomly placed points.
 */

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Assigns each particle index to one of three depth bands (0,1,2) in a
 *  stable, evenly-distributed way. */
function depthBand(i: number): 0 | 1 | 2 {
  return (i % 3) as 0 | 1 | 2;
}

/** Stage 1 — Dust: a loose, wind-scattered field, organized into three
 *  depth layers so grains close to camera read large and crisp while
 *  distant grains recede — real volume, not a flat cloud sprite. */
export function generateDust(count: number): Float32Array {
  const rand = seededRandom(11);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const band = depthBand(i);
    // foreground (0): closer to camera, wider spread, sparser
    // mid (1): the main body of the cloud
    // background (2): far, tighter, denser-looking due to smaller points
    const zCenter = band === 0 ? 2.1 : band === 1 ? 0.1 : -2.3;
    const zSpread = band === 0 ? 1.1 : band === 1 ? 1.3 : 1.0;
    const rBase = band === 0 ? 1.3 : band === 1 ? 1.9 : 2.6;

    const r = rBase + Math.pow(rand(), 0.5) * 2.1;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const jitter = () => (rand() - 0.5) * 0.7;

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta) + jitter();
    positions[i * 3 + 1] =
      r * Math.sin(phi) * Math.sin(theta) * 0.55 + jitter() * 0.8;
    positions[i * 3 + 2] =
      zCenter + Math.cos(phi) * zSpread + (rand() - 0.5) * 0.6;
  }
  return positions;
}

/** Stage 2 — Sand: distinct wind-carried ribbons across three depth
 *  layers, each riding a different overlapping frequency so the motion
 *  reads as organic desert wind rather than a single repeated curve. */
export function generateSand(count: number): Float32Array {
  const rand = seededRandom(22);
  const positions = new Float32Array(count * 3);
  const ribbons = 7;

  for (let i = 0; i < count; i++) {
    const ribbon = i % ribbons;
    const band = depthBand(i);
    const t = rand();
    const x = (t - 0.5) * 7.2;

    const yBase = (ribbon - (ribbons - 1) / 2) * 0.34;
    // Two overlapping sine frequencies plus a slow phase drift per
    // ribbon so no two ribbons trace the same path.
    const wave =
      Math.sin(x * 1.15 + ribbon * 1.7) * 0.32 +
      Math.sin(x * 2.6 + ribbon * 0.6) * 0.12;

    const zCenter = band === 0 ? 1.6 : band === 1 ? 0 : -1.8;
    const zJitter = (rand() - 0.5) * (band === 0 ? 0.7 : band === 1 ? 0.9 : 0.6);

    positions[i * 3] = x;
    positions[i * 3 + 1] = yBase + wave + (rand() - 0.5) * 0.1;
    positions[i * 3 + 2] = zCenter + zJitter;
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

/** Stage 4 — Architecture: clay is sculpted into a precise, engineered
 *  stepped tower. Angles are quantized onto discrete facet lines per
 *  tier rather than scattered continuously, so it reads as structure
 *  being discovered, not noise settling. */
export function generateArchitecture(count: number): Float32Array {
  const rand = seededRandom(44);
  const positions = new Float32Array(count * 3);
  const tiers = 6;
  const facetsPerTier = 28;

  for (let i = 0; i < count; i++) {
    const tier = i % tiers;
    const tierT = tier / (tiers - 1);
    const width = 2.1 * (1 - tierT * 0.72);
    const y = -1.8 + tierT * 3.6;

    // Snap to one of a fixed number of facet angles, then add only a
    // small sub-pixel-scale jitter — precise, not noisy.
    const facetIndex = Math.floor(rand() * facetsPerTier);
    const angle = (facetIndex / facetsPerTier) * Math.PI * 2;
    const edgeBias = rand() > 0.35 ? 1 : 0.62; // mostly perimeter, some infill
    const r = width * edgeBias;

    positions[i * 3] = r * Math.cos(angle) + (rand() - 0.5) * 0.035;
    positions[i * 3 + 1] = y + (rand() - 0.5) * 0.05;
    positions[i * 3 + 2] = r * Math.sin(angle) + (rand() - 0.5) * 0.035;
  }
  return positions;
}

/** Stage 5 — Intelligence: the structure resolves into the Ochre mark —
 *  a precise faceted ring with a suspended core, orbited by a thin,
 *  quantized data lattice. Every angle sits on a discrete grid so the
 *  final form reads as exact, not approximate. */
export function generateIntelligence(count: number): Float32Array {
  const rand = seededRandom(55);
  const positions = new Float32Array(count * 3);
  const ringCount = Math.floor(count * 0.6);
  const coreCount = Math.floor(count * 0.18);
  const ringFacets = 96;
  const tubeFacets = 10;

  for (let i = 0; i < count; i++) {
    if (i < ringCount) {
      const facet = i % ringFacets;
      const angle = (facet / ringFacets) * Math.PI * 2;
      const tubeFacet = Math.floor(rand() * tubeFacets);
      const tubeAngle = (tubeFacet / tubeFacets) * Math.PI * 2;
      const R = 1.55;
      const r = 0.16 + (tubeFacet / tubeFacets) * 0.05;
      positions[i * 3] =
        (R + r * Math.cos(tubeAngle)) * Math.cos(angle) + (rand() - 0.5) * 0.02;
      positions[i * 3 + 1] = r * Math.sin(tubeAngle) + (rand() - 0.5) * 0.02;
      positions[i * 3 + 2] =
        (R + r * Math.cos(tubeAngle)) * Math.sin(angle) + (rand() - 0.5) * 0.02;
    } else if (i < ringCount + coreCount) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const r = 0.55 * Math.pow(rand(), 0.5);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    } else {
      // sparse, quantized orbiting lattice — reads like a data ring,
      // not scattered debris
      const latticeFacets = 48;
      const facet = i % latticeFacets;
      const angle = (facet / latticeFacets) * Math.PI * 2;
      const tilt = (Math.floor(rand() * 5) / 5 - 0.5) * Math.PI * 0.55;
      const R = 2.3 + (rand() > 0.5 ? 0.5 : 0);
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
