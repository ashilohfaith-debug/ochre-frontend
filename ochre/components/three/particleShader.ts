export const particleVertexShader = /* glsl */ `
  attribute vec3 aDust;
  attribute vec3 aSand;
  attribute vec3 aClay;
  attribute vec3 aArch;
  attribute vec3 aLogo;
  attribute float aRandom;

  uniform float uProgress; // continuous 0..4 across the five stages
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uBaseSize;

  varying float vRandom;
  varying float vProgress;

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
    vProgress = uProgress;

    float clamped = clamp(uProgress, 0.0, 3.999);
    int stage = int(floor(clamped));
    float localT = easeInOutCubic(fract(clamped));

    vec3 from = stagePosition(stage);
    vec3 to = stagePosition(stage + 1);
    vec3 pos = mix(from, to, localT);

    // Gentle ambient drift so nothing ever looks static, strongest
    // during the "dust" and "sand" stages, calmest once resolved.
    float unrest = 1.0 - smoothstep(2.6, 4.0, uProgress);
    float drift = sin(uTime * 0.35 + aRandom * 62.0) * 0.05 * unrest;
    pos.x += drift;
    pos.y += cos(uTime * 0.3 + aRandom * 40.0) * 0.05 * unrest;
    pos.z += sin(uTime * 0.25 + aRandom * 30.0) * 0.05 * unrest;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float size = uBaseSize * (0.6 + aRandom * 0.8);
    gl_PointSize = size * uPixelRatio * (1.0 / -mvPosition.z);
  }
`;

export const particleFragmentShader = /* glsl */ `
  precision mediump float;

  uniform vec3 uColorDust;
  uniform vec3 uColorOchre;
  uniform vec3 uColorIvory;
  uniform float uProgress;

  varying float vRandom;
  varying float vProgress;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    float alpha = smoothstep(0.5, 0.05, d);
    if (alpha < 0.02) discard;

    // Color drifts from muted stone/dust tones toward warm ochre as the
    // structure resolves, with a bright ivory highlight at full clarity.
    float warm = smoothstep(0.0, 2.5, vProgress);
    float bright = smoothstep(3.0, 4.0, vProgress);
    vec3 color = mix(uColorDust, uColorOchre, warm);
    color = mix(color, uColorIvory, bright * (0.3 + vRandom * 0.3));

    gl_FragColor = vec4(color, alpha * (0.55 + vRandom * 0.45));
  }
`;
