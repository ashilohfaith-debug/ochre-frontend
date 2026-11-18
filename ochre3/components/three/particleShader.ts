export const particleVertexShader = /* glsl */ `
  attribute vec3 aDust;
  attribute vec3 aSand;
  attribute vec3 aClay;
  attribute vec3 aArch;
  attribute vec3 aLogo;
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
    if (stage == 0) return aDust;
    if (stage == 1) return aSand;
    if (stage == 2) return aClay;
    if (stage == 3) return aArch;
    return aLogo;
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
    vec3 to = stagePosition(stage + 1);
    vec3 pos = mix(from, to, localT);

    // Ambient wind-carried motion. Strong and gritty through dust/sand,
    // settling to an almost-still, precisely-locked structure once the
    // geometry resolves - like grains snapping into a lattice rather
    // than drifting smoke.
    float unrest = 1.0 - smoothstep(2.5, 3.85, uProgress);
    float windX = sin(uTime * 0.5 + aRandom * 62.0) + sin(uTime * 1.3 + aRandom * 11.0) * 0.4;
    float windY = cos(uTime * 0.42 + aRandom * 40.0);
    float windZ = sin(uTime * 0.33 + aRandom * 30.0) * 0.6 + sin(uTime * 0.9 + aRandom2 * 20.0) * 0.3;
    pos.x += windX * 0.045 * unrest;
    pos.y += windY * 0.04 * unrest;
    pos.z += windZ * 0.045 * unrest;

    // A last-instant micro-settle: grains ease into their exact final
    // slot rather than arriving pre-decided, reinforcing the sense of
    // a system "discovering" its own structure.
    float lock = smoothstep(3.75, 3.98, uProgress);
    pos += (aRandom2 - 0.5) * 0.02 * (1.0 - lock);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    vViewZ = -mvPosition.z;
    vFacet = aRandom2;

    // Sharper size falloff at distance keeps grains legible as discrete
    // shapes instead of merging into haze the further they sit from camera.
    // A firm minimum keeps every grain visible rather than dissolving to
    // sub-pixel haze — smaller on average, never blurrier.
    float size = uBaseSize * (0.6 + aRandom * 0.7);
    gl_PointSize = max(size * uPixelRatio * (1.0 / vViewZ), 1.5 * uPixelRatio);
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
    // identical sprites doesn't read as a uniform grid of dots - each
    // grain sits at a slightly different facet angle, like real sand.
    float angle = vFacet * 6.2831;
    float c = cos(angle);
    float s = sin(angle);
    vec2 ruv = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c);

    // Faceted, crisp-edged grain silhouette (soft square/diamond hybrid)
    // instead of a blurred circular blob.
    float shape = max(abs(ruv.x) * 1.15, abs(ruv.y)) + max(abs(ruv.x), abs(ruv.y) * 1.15);
    float d = shape * 0.66;
    float edge = 1.0 - smoothstep(0.46, 0.5, d);
    if (edge < 0.05) discard;

    // Directional "sunlight" hitting each grain: a bright, tight hotspot
    // offset toward the key-light direction, falling into a warm shadow
    // on the opposite side - every particle reads as a lit object, not
    // a glow. A slow per-grain twinkle adds the occasional sparkle of
    // real sand catching direct light.
    vec2 lightDir = normalize(vec2(-0.55, 0.6));
    float facetLight = dot(normalize(uv + vec2(1e-4)), lightDir);
    float highlight = smoothstep(0.35, 0.98, facetLight) * smoothstep(0.42, 0.0, length(uv));
    float twinkle = pow(max(sin(uTime * 2.1 + vRandom2 * 260.0), 0.0), 14.0);

    float warm = 0.42 + smoothstep(0.0, 2.4, vProgress) * 0.58;
    float bright = smoothstep(3.0, 4.0, vProgress);

    vec3 base = mix(uColorDust, uColorOchre, warm);
    vec3 shadowTone = base * 0.78;
    vec3 color = mix(shadowTone, base, 0.6 + facetLight * 0.4) * 1.2;
    color = mix(color, uColorHighlight, highlight * (0.6 + vRandom2 * 0.4));
    color += uColorHighlight * twinkle * 0.6;
    color = mix(color, uColorIvory, bright * (0.35 + vRandom * 0.35));

    // Restrained depth falloff - distant grains dim slightly rather than
    // going soft or transparent, keeping every particle physically
    // present instead of hazy.
    float depthFade = clamp(1.0 - (vViewZ - 4.0) / 14.0, 0.72, 1.0);

    float alpha = edge * (0.86 + vRandom * 0.14) * depthFade;
    gl_FragColor = vec4(color, alpha);
  }
`;
