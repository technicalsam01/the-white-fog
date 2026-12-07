export const fogVertex = /* glsl */ `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

/**
 * Domain-warped fBm fog. Output is premultiplied alpha so the fog can sit
 * OVER the page content and drift across typography.
 */
export const fogFragment = (octaves: number) => /* glsl */ `
precision mediump float;
#define OCTAVES ${octaves}
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uDensity;
uniform float uTint;
uniform float uWhite;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < OCTAVES; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * 0.04;

  vec2 q = vec2(fbm(p * 1.3 + vec2(0.0, t)), fbm(p * 1.3 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p * 1.7 + 3.0 * q + vec2(1.7, 9.2) + t * 1.3),
                fbm(p * 1.7 + 3.0 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.1 + 2.4 * r + vec2(t * 1.8, 0.0));

  // Fog pools low and thins toward the top of the frame.
  // (GLSL smoothstep is undefined when edge0 >= edge1, so invert explicitly.)
  float pool = mix(0.35, 1.0, 1.0 - smoothstep(0.0, 1.0, uv.y));

  // The cursor parts the fog.
  vec2 m = vec2(uPointer.x * aspect, uPointer.y);
  float d = distance(p, m);
  float part = mix(1.0, smoothstep(0.02, 0.32, d), uPointerActive);

  float wisp = smoothstep(0.38, 0.98, f) * pool * part;
  float a = clamp(wisp * (0.12 + uDensity * 0.55), 0.0, 1.0);

  vec3 ivory = vec3(0.945, 0.918, 0.894);
  vec3 rose = vec3(0.85, 0.62, 0.64);
  vec3 col = mix(ivory * 0.8, mix(ivory, rose, 0.25 + uTint * 0.45), f);

  // Whiteout veil: fog thickens into a luminous white wall.
  float veil = uWhite * (0.75 + 0.25 * f);
  col = mix(col, ivory, min(1.0, uWhite * 1.5));
  a = max(a, veil);

  gl_FragColor = vec4(col * a, a);
}
`;
