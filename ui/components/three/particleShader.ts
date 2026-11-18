export const particleVertexShader = /* glsl */ `
  attribute vec3 aOrchestrate;
  attribute vec3 aCollaborate;
  attribute vec3 aHarmonise;
  attribute vec3 aReason;
  attribute vec3 aEngineer;
  attribute float aRandom;
  attribute float aRandom2;

  uniform float uProgress; // continuous 0..4 across the five stages
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uBaseSize;

  varying float vRandom;
  varying float vRandom2;
  varying float vProgress;
  varying float vViewZ;
  varying float vFacet;

  vec3 stagePosition(int stage) {
    if (stage == 0) return aOrchestrate;
    if (stage == 1) return aCollaborate;
    if (stage == 2) return aHarmonise;
    if (stage == 3) return aReason;
    return aEngineer;
  }

  float easeInOutCubic(float x) {
    return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) / 2.0;
  }

  void main() {
    vRandom = aRandom;
    vRandom2 = aRandom2;
    vProgress = uProgress;

    float clamped = clamp(uProgress, 0.0, 3.999);
    int stage = int(floor(clamped));
    float localT = easeInOutCubic(fract(clamped));

    vec3 from = stagePosition(stage);
    vec3 to = stagePosition(min(stage + 1, 4));
    vec3 pos = mix(from, to, localT);

    // Ambient wind-carried motion. Strong and gritty through early stages,
    // settling to an almost-still, precisely-locked structure as the
    // crystal logo resolves — grains snapping into a lattice.
    float unrest = 1.0 - smoothstep(2.4, 3.85, uProgress);
    float windX = sin(uTime * 0.5 + aRandom * 62.0) + sin(uTime * 1.3 + aRandom * 11.0) * 0.4;
    float windY = cos(uTime * 0.42 + aRandom * 40.0);
    float windZ = sin(uTime * 0.33 + aRandom * 30.0) * 0.6 + sin(uTime * 0.9 + aRandom2 * 20.0) * 0.3;
    pos.x += windX * 0.045 * unrest;
    pos.y += windY * 0.04 * unrest;
    pos.z += windZ * 0.045 * unrest;

    // Last-instant micro-settle: grains ease into their exact final
    // slot on the crystal wireframe, reinforcing the sense of a system
    // "discovering" its own structure.
    float lock = smoothstep(3.75, 3.98, uProgress);
    pos += (aRandom2 - 0.5) * 0.02 * (1.0 - lock);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    vViewZ = -mvPosition.z;
    vFacet = aRandom2;

    // Sharper size falloff at distance keeps grains legible as discrete
    // shapes. Slightly smaller base for minute, crystal-clear grains.
    float size = uBaseSize * (0.5 + aRandom * 0.65);
    gl_PointSize = max(size * uPixelRatio * (1.0 / vViewZ), 1.2 * uPixelRatio);
  }
`;

export const particleFragmentShader = /* glsl */ `
  precision highp float;

  uniform vec3 uColorDust;
  uniform vec3 uColorOchre;
  uniform vec3 uColorIvory;
  uniform vec3 uColorHighlight;
  uniform float uProgress;
  uniform float uTime;

  varying float vRandom;
  varying float vRandom2;
  varying float vProgress;
  varying float vViewZ;
  varying float vFacet;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);

    // Rotate each grain's local UV by a per-particle angle so a field of
    // identical sprites reads as individual grains at different facet angles.
    float angle = vFacet * 6.2831;
    float c = cos(angle);
    float s = sin(angle);
    vec2 ruv = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c);

    // Faceted, crisp-edged grain silhouette — tighter edge for sharper
    // sand-grain definition rather than soft glowing dots.
    float shape = max(abs(ruv.x) * 1.15, abs(ruv.y)) + max(abs(ruv.x), abs(ruv.y) * 1.15);
    float d = shape * 0.66;
    float edge = 1.0 - smoothstep(0.44, 0.48, d);
    if (edge < 0.05) discard;

    // Directional sunlight: bright hotspot offset toward key-light,
    // falling into warm shadow on opposite side. Per-grain twinkle
    // adds sparkle of real sand catching direct light.
    vec2 lightDir = normalize(vec2(-0.55, 0.6));
    float facetLight = dot(normalize(uv + vec2(1e-4)), lightDir);
    float highlight = smoothstep(0.35, 0.98, facetLight) * smoothstep(0.42, 0.0, length(uv));
    float twinkle = pow(max(sin(uTime * 2.1 + vRandom2 * 260.0), 0.0), 14.0);

    // Warm progression across stages
    float warm = 0.42 + smoothstep(0.0, 2.4, vProgress) * 0.58;

    vec3 base = mix(uColorDust, uColorOchre, warm);
    vec3 shadowTone = base * 0.78;
    vec3 color = mix(shadowTone, base, 0.6 + facetLight * 0.4) * 1.2;
    color = mix(color, uColorHighlight, highlight * (0.6 + vRandom2 * 0.4));
    color += uColorHighlight * twinkle * 0.6;

    // Golden crystalline glow on the final Engineer stage — the crystal
    // wireframe catches light more intensely as it resolves.
    float crystalGlow = smoothstep(3.2, 3.9, vProgress) * 0.25;
    color += uColorOchre * crystalGlow * (0.5 + highlight * 0.5);

    // Restrained depth falloff — distant grains dim slightly rather than
    // going soft, keeping every particle physically present.
    float depthFade = clamp(1.0 - (vViewZ - 4.0) / 14.0, 0.72, 1.0);

    float alpha = edge * (0.86 + vRandom * 0.14) * depthFade;
    gl_FragColor = vec4(color, alpha);
  }
`;
