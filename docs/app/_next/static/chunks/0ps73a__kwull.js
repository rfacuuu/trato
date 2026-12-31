(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,3026,((__turbopack_context__) => {
"use strict";

// MERGED MODULE: [project]/src/app/landing/page.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
// MERGED MODULE: [project]/src/components/particle/ParticleRays.jsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__1 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__1 = __TURBOPACK__imported__module__71645__;
'use client';
;
;
;
const MAX_WAVES = 6;
const field = `#version 300 es
precision highp float;
uniform vec2 resolution;
uniform vec2 source;
uniform vec2 scale;
uniform mat2 rotation;
uniform float time;
uniform float reveal;
uniform float rays;
uniform float intensity;
uniform vec3 tint;
uniform bool light;
uniform vec4 waves[${MAX_WAVES}];
uniform int waveCount;

float bell(float x) { return exp(-x*x); }
float hash(float n) {
  vec3 v = fract(vec3(n) * vec3(.1031, .11369, .13787));
  v += dot(v, v.yzx + 19.19);
  return fract((v.x + v.y) * v.z);
}

// Project through a moving aperture. Each slit has a fine core and a diffuse shoulder.
float aperture(vec2 p) {
  float x = p.x * rays / (.52 * max(.45, 1. + 2.15 * p.y));
  x += .19 * sin(1.72 * x + 3.8) + .08 * sin(3.1 * x + .24 * time) - .16;
  float slit = floor(x + .5);
  float seed = hash(slit + 24.);
  float shift = .09 * sin(slit * 4.1 + time * .24) + .065 * sin(time * .51 + seed * 31.);
  float d = x - slit - shift;
  float shaft = bell(d / (.14 + .2 * seed)) + .29 * bell((d - .14) * 7.);
  float flutter = .7 + .30 * sin(time * .46 + seed * 47.);
  float edge = 1. - smoothstep(.3, .50, abs(x) / rays);
  float fringes = 1. - smoothstep(.31, .49, abs(x - slit));
  return shaft * flutter * (.58 + seed) * edge * fringes;
}

float illumination(vec2 p, float shafts) {
  float y = max(p.y, 0.);
  float a = bell(p.x / (.127 + .035 * y));
  float b = bell(p.x / (.249 + .105 * y));
  float c = bell(p.x / (.65 + .06 * y));
  float column = .71 * a * bell(y * 3.88) + .30 * b * bell(y * 1.83) + .088 * c * bell(y * 1.79);
  float plume = .24 * bell(p.x / (.056 + .108 * y)) * bell((y - .36) * 3.47);
  plume += .066 * bell(p.x / .19) * bell((y - .69) * 6.2);
  plume += .043 * bell(p.x / .08) * bell((y - .46) * 12.);
  float fan = bell(p.x / (.208 + .34 * y));
  float contrast = .33 - .17 * bell(p.x / (.060 + .14 * y));
  float streaks = (shafts - .19) * contrast * bell(y * 4.65) * fan;
  return max(0., column + plume + streaks) * smoothstep(-.2, .0, p.y) * (1. - smoothstep(.83, 1.1, y));
}

float opening(float y) {
  float delay = max(y, 0.) * .395;
  float elapsed = reveal * 1.6;
  float front = smoothstep(-.065, .57, elapsed - delay);
  float ignition = .21 * bell((elapsed - .12) / .12) * bell(y / .067);
  return mix(front + ignition, 1., smoothstep(.4, .625, elapsed)) * smoothstep(0., .075, reveal);
}
`;
const screenVertex = `#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  gl_Position = vec4(p, 0., 1.);
}`;
const beamFragment = field + `
out vec4 fragColor;
void main() {
  vec2 point = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y) / resolution.y;
  vec2 bend = vec2(0.);
  float pulse = 0.;
  for (int i = 0; i < waveCount; i++) {
    vec2 delta = point - waves[i].xy;
    float r = length(delta);
    float t = waves[i].z - r / 1.38;
    if (t < -.25 || t > .45) continue;
    float attenuation = exp(-1.75 * r);
    float strength = waves[i].w * attenuation;
    // Refract the shafts away from the click, with a slight recoil behind the front.
    float phase = (t - .032) * 11.8;
    float bow = (1. - 1.18 * phase) * bell(phase) * smoothstep(0., .045, waves[i].z);
    bend += delta * (.0188 * strength * bow / max(r, .03));
    pulse += strength * attenuation * bell((t - .08) * 8.) * smoothstep(-.06,.04,t);
  }
  vec2 p = ((point - source - bend) * rotation) / scale;
  float beam = illumination(p, aperture(p));
  float energy = beam * opening(p.y) * intensity * (1. + .39 * pulse);
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715)))) - .5;
  float y = max(0., p.y);
  float hot = bell(p.x / (.079 + .08 * y)) * (.147 + .30 * smoothstep(.79, 1.58, energy));
  float scatter = .056 * smoothstep(.025, .48, y) * bell(p.x / (.18 + .09 * y));
  vec3 chroma = tint * mix(tint, vec3(1.), .40 + .5 * smoothstep(.0, .75, energy));
  vec3 rgb = energy * mix(chroma, vec3(1.), .78 * hot + scatter);
  rgb.b += energy * .025 * (1. - tint.b) * (1. - smoothstep(.2, 1., energy));
  rgb = max(vec3(0.), rgb + grain * min(energy, .004));
  float alpha = max(max(rgb.r,rgb.g),rgb.b);
  if (light) {
    alpha = min(.94, energy * .83);
    rgb = mix(tint, vec3(1.), hot * .68) * alpha;
  }
  fragColor = vec4(rgb, alpha);
}`;
const dustVertex = field + `
uniform vec3 dustColor;
uniform float size;
uniform vec4 pointer;
uniform float clock;
out vec2 uv;
out vec4 ink;
out float focus;

void main() {
  float id = float(gl_InstanceID) + 1.;
  float phase = hash(id + 50231.) * 6.2831853;
  float depth = hash(id + 981.) * 2. - 1.;
  float z = depth * depth;
  float y = fract(hash(id * 1.21) + time * (.0019 + .0013 * depth)) * 1.24 - .12;
  float radius = sqrt(-2. * log(max(.00001, hash(id + 7777.))));
  float x = radius * cos(phase) * (.155 + .01 * y + .11 * z);
  x *= 1. - .37 * bell((y - .40) * 5.) * (1. - z);
  vec2 p = vec2(x,y);
  p.x += .018 * sin(16. * y + 6. * depth + .4 * time) * cos(39. * x + depth);
  p.y += .011 * cos(24. * x + .31 * time) * sin(43. * y + 7. * depth);
  vec2 drift = vec2(sin(time * .39 + y * 18. + phase), cos(time * .26 + x * 25. + phase));
  p += (.01 + .018 * z) * drift;
  vec2 point = source + rotation * (p * scale);
  float seed = hash(id + 2488.);
  float twinkle = .5 + .5 * sin(time * (1.2 + 2.1 * seed) + phase * 7.);
  vec2 offset = point - pointer.xy;
  float hover = .68 * pointer.w * (1. - smoothstep(.0, pointer.z, length(offset)));
  float flicker = .5 + .5 * sin(clock * (14. + seed * 22.) + phase);
  point += hover * (.038 * offset + .003 * vec2(sin(clock * 10. + phase), cos(clock * 7. + phase)));

  vec2 trail = vec2(.00048, .00041) * vec2(drift.x, sin(phase * 11.));
  vec2 velocity = vec2(0.);
  float flash = 0.;
  vec2 displacement = vec2(0.);
  for (int i = 0; i < waveCount; i++) {
    vec2 delta = point - waves[i].xy;
    float r = max(length(delta), .00001);
    float t = (waves[i].z - r / (1.38 + .26 * depth)) / .24;
    if (t <= 0. || t > 4.5) continue;
    vec2 dir = delta / r;
    float strength = waves[i].w * exp(-3.1 * r) * (.94 + .38 * depth + .2 * drift.y);
    // The derivative of the radial displacement sets the motion blur.
    float envelope = strength * exp(1. - t) * (1. - smoothstep(2.2, 4.5, t));
    displacement += dir * (.101 * t * envelope);
    velocity += dir * (.0046 * (1. - t) * envelope * smoothstep(.0, .08, t));
    flash += max(0., envelope * (1. - t)) * smoothstep(.0, .08, t);
  }
  point += displacement;
  trail += velocity;

  float shafts = aperture(p);
  float beam = illumination(p, shafts);
  float lit = (.34 + .66 * bell(p.x / (.17 + .25 * max(0.,p.y)))) * (1. - smoothstep(.53, 1.03, p.y));
  float power = (.16 + 1.05 * beam + .64 * lit + shafts * .58) * smoothstep(-.095, .03, p.y)
              * (1. - smoothstep(.78, 1.03, p.y)) * bell((p.y - .36) * 1.6);
  power *= smoothstep(.0, .13, reveal * 1.6 - .43 * max(p.y, 0.) - .15 * seed);
  power *= (.09 + .41 * seed * seed + .52 * pow(seed, 16.)) * (.54 + .46 * twinkle);
  power *= .22 + .44 * smoothstep(.02, .24, p.y) + .49 * smoothstep(.5,.8,p.y);
  power *= .855 + .82 * shafts - .40 * bell(p.x / (.035 + .07 * p.y)) * bell(p.y * 3.);
  power *= 1. + .43 * bell((p.y - .21) * 6.) * bell((abs(p.x) - .13) * 12.);
  power *= intensity * (1. + 3.2 * hover * pow(flicker, 3.) + .12 * flash);
  // Let the moving motes pass through shafts and fall into shadow.
  float motion = smoothstep(.0008, .005, length(velocity));
  if (motion > 0.) {
    vec2 shifted = p + (displacement * rotation) / scale;
    float glint = illumination(shifted, aperture(shifted));
    power *= mix(1., .16 + .80 * smoothstep(.025, .73, glint), motion);
  }

  float blur = pow(z, 5.);
  float sharp = .00043 + .00079 * hash(id + 521.) + .0001 * seed;
  float width = size * (sharp + .0064 * blur);
  float sigma = max(.60 / resolution.y, width);
  float streak = length(trail);
  float major = sigma + streak;
  focus = 1. - blur;
  power *= (.88 / (1. + 6. * blur)) * min(1., width / sigma) * pow(sigma / major, .91);
  vec3 color = mix(tint, dustColor, .60 + .40 * seed);
  color = mix(color, vec3(1.), .49 * bell(p.x / .067) * smoothstep(.09, .32, p.y));
  color = mix(color, vec3(1.), min(.86, .32 * power + .35 * hover * flicker));
  if (light) {
    color = mix(dustColor, vec3(1.), min(1., smoothstep(.26, .63, beam) + .35 * flicker * hover));
    power *= 1.38;
  }
  ink = vec4(color, power);

  vec2 along = streak > .0000001 ? trail / streak : vec2(1., 0.);
  vec2 across = vec2(-along.y, along.x);
  // Trim the transparent margins on dim, out-of-focus particles before rasterization.
  float extent = min(5., 3.4 + 6. * power);
  uv = (vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.) * extent;
  point += along * (uv.x * major) + across * (uv.y * sigma);
  gl_Position = vec4(point * vec2(2. * resolution.y / resolution.x, -2.) + vec2(-1.,1.), 0., 1.);
}`;
const dustFragment = `#version 300 es
precision highp float;
in vec2 uv;
in vec4 ink;
in float focus;
uniform bool light;
out vec4 fragColor;
void main() {
  float d = dot(uv, uv);
  float soft = .54 * (1. - smoothstep(.36, 1.7, d));
  float spot = mix(soft, exp(-.72 * d), focus);
  float energy = ink.a * (spot + .155 * exp(-.14 * d));
  vec3 color = light ? ink.rgb : mix(ink.rgb * ink.rgb, ink.rgb, spot);
  fragColor = vec4(color * min(1.,energy), min(1., energy));
}`;
function createProgram(gl, vertex, fragment) {
    const program = gl.createProgram();
    if (!program) return null;
    for (const [type, source] of [
        [
            gl.VERTEX_SHADER,
            vertex
        ],
        [
            gl.FRAGMENT_SHADER,
            fragment
        ]
    ]){
        const shader = gl.createShader(type);
        if (!shader) {
            gl.deleteProgram(program);
            return null;
        }
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
        gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        if (!gl.isContextLost()) {
            console.error('ParticleRays:', gl.getProgramInfoLog(program), gl.getAttachedShaders(program)?.map((s)=>gl.getShaderInfoLog(s)));
        }
        gl.deleteProgram(program);
        return null;
    }
    const u = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for(let i = 0; i < count; i++){
        const name = gl.getActiveUniform(program, i).name;
        u[name.replace('[0]', '')] = gl.getUniformLocation(program, name);
    }
    return {
        program,
        u
    };
}
function rgb(hex) {
    const raw = hex.replace(/^#/, '');
    const value = parseInt(raw.length === 3 ? raw.replace(/./g, '$&$&') : raw, 16);
    return [
        (value >> 16 & 255) / 255,
        (value >> 8 & 255) / 255,
        (value & 255) / 255
    ];
}
function ParticleRays({ color = '#ff4d3d', particleColor = '#ff9270', intensity = 1, spread = 1, length = 1, originX = 0.5, angle = 0, rayCount = 12, particleCount = 16500, particleSize = 1, speed = 1, sparkle = 1, hoverRadius = 0.16, rippleStrength = 1, rippleSpeed = 1, intro = true, introDuration = 1.6, lightMode = false, className = '', style }) {
    const canvasRef = (0, __TURBOPACK__imported__module__71645__1["useRef"])(null);
    const wakeRef = (0, __TURBOPACK__imported__module__71645__1["useRef"])(null);
    const [generation, setGeneration] = (0, __TURBOPACK__imported__module__71645__1["useState"])(0);
    const settings = {
        color: rgb(color),
        particleColor: rgb(particleColor),
        intensity,
        spread,
        length,
        originX,
        angle: angle * Math.PI / 180,
        rayCount,
        particleCount,
        particleSize,
        speed,
        sparkle,
        hoverRadius,
        rippleStrength,
        rippleSpeed,
        intro,
        introDuration,
        lightMode
    };
    const current = (0, __TURBOPACK__imported__module__71645__1["useRef"])(settings);
    (0, __TURBOPACK__imported__module__71645__1["useEffect"])(()=>{
        current.current = settings;
        wakeRef.current?.();
    });
    (0, __TURBOPACK__imported__module__71645__1["useEffect"])(()=>{
        const canvas = canvasRef.current;
        const gl = canvas?.getContext('webgl2', {
            alpha: true,
            antialias: false,
            depth: false,
            stencil: false
        });
        if (!gl || !canvas) return;
        const beam = createProgram(gl, screenVertex, beamFragment);
        const dust = createProgram(gl, dustVertex, dustFragment);
        if (!beam || !dust) {
            if (beam) gl.deleteProgram(beam.program);
            if (dust) gl.deleteProgram(dust.program);
            return;
        }
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const pointer = {
            x: 0,
            y: 0,
            targetX: 0,
            targetY: 0,
            active: false,
            strength: 0
        };
        const rotation = new Float32Array(4);
        const waves = new Float32Array(MAX_WAVES * 4);
        let waveCount = 0;
        let visible = true;
        let contextLost = false;
        let resizePending = true;
        let raf = 0;
        let last = 0;
        let time = 0;
        let clock = 0;
        let reveal = current.current.intro && !motion.matches ? 0 : 1;
        const ripple = (x, y, strength)=>{
            if (strength <= 0 || motion.matches) return;
            if (waveCount === MAX_WAVES) {
                waves.copyWithin(0, 4);
                waveCount--;
            }
            waves.set([
                x,
                y,
                0,
                strength
            ], waveCount++ * 4);
        };
        const frame = (now)=>{
            raf = 0;
            if (!visible || document.hidden || contextLost) return;
            if (resizePending) {
                const w = canvas.clientWidth;
                const h = canvas.clientHeight;
                if (!w || !h) return;
                const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3200000 / (w * h)));
                canvas.width = Math.max(1, Math.round(w * ratio));
                canvas.height = Math.max(1, Math.round(h * ratio));
                gl.viewport(0, 0, canvas.width, canvas.height);
                resizePending = false;
            }
            const s = current.current;
            const aspect = canvas.width / canvas.height;
            const width = Math.max(0.01, s.spread) * Math.min(1, Math.max(0.46, aspect));
            const height = Math.max(0.01, s.length);
            const sn = Math.sin(s.angle);
            const cs = Math.cos(s.angle);
            rotation[0] = rotation[3] = cs;
            rotation[1] = -sn;
            rotation[2] = sn;
            const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
            last = now;
            const hovering = pointer.active && s.sparkle > 0 && s.hoverRadius > 0;
            if (motion.matches) {
                reveal = 1;
                waveCount = 0;
                pointer.strength = 0;
            } else {
                clock += dt;
                time += dt * Math.max(s.speed, 0);
                const follow = 1 - Math.exp(-dt * 22);
                pointer.x += (pointer.targetX - pointer.x) * follow;
                pointer.y += (pointer.targetY - pointer.y) * follow;
                const target = hovering ? s.sparkle : 0;
                pointer.strength += (target - pointer.strength) * (1 - Math.exp(-dt * (target ? 18 : 10)));
                for(let i = 0; i < waveCount; i++)waves[i * 4 + 2] += dt * Math.max(0.01, s.rippleSpeed);
                while(waveCount && waves[2] > 2.2){
                    waves.copyWithin(0, 4);
                    waveCount--;
                }
                const previous = reveal;
                reveal = s.intro ? Math.min(1, reveal + dt / Math.max(0.1, s.introDuration)) : 1;
                if (s.intro && previous < 0.46 && reveal >= 0.46) {
                    ripple(s.originX * aspect + sn * height * 0.075, cs * height * 0.075, s.rippleStrength);
                }
            }
            const bind = ({ program, u })=>{
                gl.useProgram(program);
                gl.uniform2f(u.resolution, canvas.width, canvas.height);
                gl.uniform2f(u.source, s.originX * aspect, 0);
                gl.uniformMatrix2fv(u.rotation, false, rotation);
                gl.uniform2f(u.scale, width, height);
                gl.uniform1f(u.time, time);
                gl.uniform1f(u.reveal, reveal);
                gl.uniform1f(u.rays, Math.max(1, s.rayCount));
                gl.uniform1f(u.intensity, Math.max(0, s.intensity));
                gl.uniform3fv(u.tint, s.color);
                gl.uniform1i(u.light, Number(s.lightMode));
                gl.uniform1i(u.waveCount, waveCount);
                if (waveCount) gl.uniform4fv(u.waves, waves);
            };
            gl.disable(gl.BLEND);
            bind(beam);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            if (s.particleCount > 0 && s.particleSize > 0) {
                gl.enable(gl.BLEND);
                gl.blendFunc(gl.ONE, s.lightMode ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
                bind(dust);
                gl.uniform3fv(dust.u.dustColor, s.particleColor);
                gl.uniform1f(dust.u.size, s.particleSize);
                gl.uniform1f(dust.u.clock, clock);
                gl.uniform4f(dust.u.pointer, pointer.x * aspect, pointer.y, Math.max(0.0001, s.hoverRadius * Math.min(1, aspect)), pointer.strength);
                gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, Math.min(100000, Math.floor(s.particleCount)));
            }
            if (!motion.matches && (s.speed > 0 || reveal < 1 || waveCount || hovering || pointer.strength > 0.001)) {
                raf = requestAnimationFrame(frame);
            }
        };
        const wake = ()=>{
            if (raf || !visible || document.hidden || contextLost) return;
            last = performance.now();
            raf = requestAnimationFrame(frame);
        };
        wakeRef.current = wake;
        const resize = ()=>{
            resizePending = true;
            wake();
        };
        const leave = ()=>{
            pointer.active = false;
        };
        const move = (event)=>{
            if (!visible || motion.matches) return;
            const rect = canvas.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;
            if (!(x >= 0 && x <= 1 && y >= 0 && y <= 1)) return leave();
            if (!pointer.active) {
                pointer.x = x;
                pointer.y = y;
            }
            pointer.targetX = x;
            pointer.targetY = y;
            pointer.active = true;
            if (event.type === 'pointerdown' && event.button === 0) {
                ripple(x * rect.width / rect.height, y, current.current.rippleStrength);
            }
            wake();
        };
        const release = (event)=>{
            if (event.pointerType !== 'mouse') leave();
        };
        const lost = (event)=>{
            event.preventDefault();
            contextLost = true;
            cancelAnimationFrame(raf);
            raf = 0;
        };
        const restored = ()=>setGeneration((n)=>n + 1);
        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        const intersection = new IntersectionObserver((entries)=>{
            visible = entries.some((entry)=>entry.isIntersecting);
            if (!visible) leave();
            wake();
        });
        intersection.observe(canvas);
        const events = new AbortController();
        const options = {
            passive: true,
            signal: events.signal
        };
        window.addEventListener('pointermove', move, options);
        window.addEventListener('pointerdown', move, options);
        window.addEventListener('pointerup', release, options);
        window.addEventListener('pointercancel', leave, options);
        window.addEventListener('blur', leave, options);
        window.addEventListener('scroll', leave, options);
        document.documentElement.addEventListener('pointerleave', leave, options);
        document.addEventListener('visibilitychange', wake, options);
        motion.addEventListener('change', wake, options);
        canvas.addEventListener('webglcontextlost', lost, {
            signal: events.signal
        });
        canvas.addEventListener('webglcontextrestored', restored, options);
        wake();
        return ()=>{
            wakeRef.current = null;
            events.abort();
            observer.disconnect();
            intersection.disconnect();
            cancelAnimationFrame(raf);
            if (!contextLost) {
                gl.deleteProgram(beam.program);
                gl.deleteProgram(dust.program);
            }
        };
    }, [
        generation
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("canvas", {
        ref: canvasRef,
        className: `particle-rays ${className}`,
        style: style,
        "aria-hidden": "true"
    });
}
// MERGED MODULE: [project]/src/components/particle/BlurText.jsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__2 = __TURBOPACK__imported__module__43476__;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/components/motion-async/proxy.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/features/animation/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__42098__ = __turbopack_context__.i(42098);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/animation-state.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/interfaces/visual-element.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/resolve-variants.mjs [app-client] (ecmascript)
;
function getValueState(visualElement) {
    const state = [
        {},
        {}
    ];
    visualElement?.values.forEach((value, key)=>{
        state[0][key] = value.get();
        state[1][key] = value.getVelocity();
    });
    return state;
}
function resolveVariantFromProps(props, definition, custom, visualElement) {
    const resolveFunction = (def)=>typeof def === "function" ? def(custom !== undefined ? custom : props.custom, ...getValueState(visualElement)) : def;
    /**
     * Resolve a function, then a variant label (which the function may have
     * returned), then a function again as the label may point to one. The
     * final function can only return a target object.
     */ definition = resolveFunction(definition);
    if (typeof definition === "string") {
        definition = props.variants?.[definition];
    }
    return resolveFunction(definition);
}
;
;
function resolveVariant(visualElement, definition, custom) {
    return resolveVariantFromProps(visualElement.getProps(), definition, custom, visualElement);
}
/**
 * Exit variants resolve with AnimatePresence's custom, every other type
 * with the element's own.
 */ const getTypeCustom = (visualElement, type)=>type === "exit" ? visualElement.presenceContext?.custom : undefined;
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__87333__ = __turbopack_context__.i(87333);
var __TURBOPACK__imported__module__53034__ = __turbopack_context__.i(53034);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/keys-position.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__57788__ = __turbopack_context__.i(57788);
;
const positionalKeys = /* @__PURE__ */ (()=>new Set([
        "width",
        "height",
        "top",
        "left",
        "right",
        "bottom",
        ...__TURBOPACK__imported__module__57788__["$"]
    ]))();
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/setters.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__86427__ = __turbopack_context__.i(86427);
;
;
/**
 * Set an element's values to a target, with no animation. Creates the
 * MotionValues that don't exist. Keyframes set their last value.
 */ function setTarget(visualElement, definition) {
    const { transitionEnd, transition, ...target } = resolveVariant(visualElement, definition) || {};
    Object.assign(target, transitionEnd);
    for(const key in target){
        const keyframes = target[key];
        const value = Array.isArray(keyframes) ? keyframes[keyframes.length - 1] || 0 : keyframes;
        visualElement.hasValue(key) ? visualElement.getValue(key).set(value) : visualElement.addValue(key, (0, __TURBOPACK__imported__module__86427__["f"])(value));
    }
}
;
var __TURBOPACK__imported__module__80538__ = __turbopack_context__.i(80538);
var __TURBOPACK__imported__module__16896__ = __turbopack_context__.i(16896);
var __TURBOPACK__imported__module__84182__ = __turbopack_context__.i(84182);
var __TURBOPACK__imported__module__31259__ = __turbopack_context__.i(31259);
var __TURBOPACK__imported__module__87022__ = __turbopack_context__.i(87022);
;
;
;
;
;
;
;
;
;
const isBrowser = typeof window !== "undefined";
/**
 * Decide whether we should block this animation. Previously, we achieved this
 * just by checking whether the key was listed in protectedKeys, but this
 * posed problems if an animation was triggered by afterChildren and protectedKeys
 * had been set to true in the meantime.
 */ function shouldBlockAnimation({ protectedKeys, needsAnimating }, key) {
    const shouldBlock = key in protectedKeys && !needsAnimating[key];
    needsAnimating[key] = false;
    return shouldBlock;
}
function animateTarget(visualElement, targetAndTransition, { delay = 0, transitionOverride, type } = {}) {
    let { transition, transitionEnd, ...target } = targetAndTransition;
    const defaultTransition = visualElement.getDefaultTransition();
    transition = transition ? (0, __TURBOPACK__imported__module__53034__["f"])(transition, defaultTransition) : defaultTransition;
    const reduceMotion = transition?.reduceMotion;
    const skipAnimations = transition?.skipAnimations;
    if (transitionOverride) transition = transitionOverride;
    const animations = [];
    /**
     * The values of this call share one clock. Those that carry on from
     * an optimised appear animation started when it did, so share another.
     */ const ref = {};
    const handoffRef = {};
    const animationTypeState = type && visualElement.animationState?.getState()[type];
    const path = transition?.path;
    if (path) {
        // path mutates `target` to claim x/y; loop below skips them.
        path.animateValues ? path.animateValues((key)=>visualElement.getValue(key, visualElement.latestValues[key] ?? 0), target, transition, delay, animations) : path.animateVisualElement?.(visualElement, target, transition, delay, animations);
    }
    for(const key in target){
        const value = visualElement.getValue(key, visualElement.latestValues[key] ?? null);
        const valueTarget = target[key];
        if (valueTarget === undefined || animationTypeState && shouldBlockAnimation(animationTypeState, key)) {
            continue;
        }
        const valueTransition = {
            delay,
            ...(0, __TURBOPACK__imported__module__87333__["f"])(animationTypeState?.out[key] || transition, key)
        };
        if (skipAnimations) valueTransition.skipAnimations = true;
        /**
         * If the value is already at the defined target, skip the animation.
         * We still re-assert the value via frame.update to take precedence
         * over any stale transitionEnd callbacks from previous animations.
         */ const currentValue = value.get();
        if (currentValue !== undefined && !value.isAnimating() && !Array.isArray(valueTarget) && valueTarget === currentValue && !valueTransition.velocity) {
            __TURBOPACK__imported__module__87022__["y"].update(()=>value.set(valueTarget));
            continue;
        }
        /**
         * If this is the first time a value is being animated, check
         * to see if we're handling off from an existing animation.
         */ let isHandoff = false;
        if (isBrowser && window.MotionHandoffAnimation) {
            const appearId = (0, __TURBOPACK__imported__module__16896__["f"])(visualElement);
            if (appearId) {
                const startTime = window.MotionHandoffAnimation(appearId, key, __TURBOPACK__imported__module__87022__["y"]);
                if (startTime !== null) {
                    valueTransition.startTime = startTime;
                    isHandoff = true;
                }
            }
        }
        (0, __TURBOPACK__imported__module__80538__["f"])(visualElement, key);
        const shouldReduceMotion = reduceMotion ?? visualElement.shouldReduceMotion;
        value.run((0, __TURBOPACK__imported__module__84182__["f"])(isHandoff ? handoffRef : ref, key, value, valueTarget, shouldReduceMotion && positionalKeys.has(key) ? {
            type: false
        } : valueTransition, __TURBOPACK__imported__module__31259__["j"], visualElement, false, isHandoff));
        const animation = value.animation;
        if (animation) {
            animations.push(animation);
        }
    }
    ref.animation?.start();
    handoffRef.animation?.start();
    if (transitionEnd) {
        const applyTransitionEnd = ()=>__TURBOPACK__imported__module__87022__["y"].update(()=>setTarget(visualElement, transitionEnd));
        if (animations.length) {
            Promise.all(animations).then(applyTransitionEnd);
        } else {
            applyTransitionEnd();
        }
    }
    return animations;
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-variant.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/calc-child-stagger.mjs [app-client] (ecmascript)
;
/**
 * Children in document order. Sorting compares DOM positions, which is slow
 * with many siblings, so children that ask in the same task share one order.
 * It's dropped straight after, and when a parent dispatches a variant, as
 * elements can move.
 */ const childOrders = /* @__PURE__ */ new WeakMap();
function calcChildStagger(children, child, delayChildren, staggerChildren = 0, staggerDirection = 1) {
    const isFunction = typeof delayChildren === "function";
    /**
     * Without a stagger, no delay depends on the child's place, so the
     * children aren't sorted.
     */ if (!isFunction && !staggerChildren) return 0;
    const numChildren = children.size;
    let order = childOrders.get(children);
    let index = order?.length === numChildren ? order.indexOf(child) : -1;
    /**
     * Children can mount and unmount between two that ask.
     */ if (index < 0) {
        order = Array.from(children).sort((a, b)=>a.sortNodePosition(b));
        childOrders.set(children, order);
        queueMicrotask(()=>childOrders.delete(children));
        index = order.indexOf(child);
    }
    return isFunction ? delayChildren(index, numChildren) : staggerDirection === 1 ? index * staggerChildren : (numChildren - 1 - index) * staggerChildren;
}
;
;
;
;
function animateVariant(visualElement, variant, options = {}) {
    const resolved = resolveVariant(visualElement, variant, getTypeCustom(visualElement, options.type));
    const transition = options.transitionOverride || (resolved?.transition ?? (visualElement.getDefaultTransition() || {}));
    const getAnimation = ()=>Promise.all(resolved ? animateTarget(visualElement, resolved, options) : []);
    const getChildAnimations = (delay = 0)=>{
        const { variantChildren } = visualElement;
        const { delayChildren = 0, staggerChildren, staggerDirection } = transition;
        const animations = [];
        childOrders.delete(variantChildren);
        variantChildren?.forEach((child)=>{
            child.notify("AnimationStart", variant);
            animations.push(animateVariant(child, variant, {
                ...options,
                delay: delay + (typeof delayChildren === "function" ? 0 : delayChildren) + calcChildStagger(variantChildren, child, delayChildren, staggerChildren, staggerDirection)
            }).then(()=>child.notify("AnimationComplete", variant)));
        });
        return Promise.all(animations);
    };
    /**
     * when: "beforeChildren" | "afterChildren" runs this element's animation
     * and its children's in sequence.
     */ const { when } = transition;
    return when ? when === "beforeChildren" ? getAnimation().then(()=>getChildAnimations()) : getChildAnimations().then(getAnimation) : Promise.all([
        getAnimation(),
        getChildAnimations(options.delay)
    ]);
}
;
;
;
;
function animateVisualElement(visualElement, definition, options = {}) {
    visualElement.notify("AnimationStart", definition);
    const animation = Array.isArray(definition) ? Promise.all(definition.map((variant)=>animateVariant(visualElement, variant, options))) : typeof definition === "string" ? animateVariant(visualElement, definition, options) : Promise.all(animateTarget(visualElement, resolveVariant(visualElement, definition, options.custom), options));
    return animation.then(()=>{
        visualElement.notify("AnimationComplete", definition);
    });
}
;
var __TURBOPACK__imported__module__83411__ = __turbopack_context__.i(83411);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/is-animation-controls.mjs [app-client] (ecmascript)
;
function isAnimationControls(v) {
    return v !== null && typeof v === "object" && typeof v.start === "function";
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/is-variant-label.mjs [app-client] (ecmascript)
;
/**
 * Decides if the supplied variable is variant label
 */ function isVariantLabel(v) {
    return typeof v === "string" || Array.isArray(v);
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/shallow-compare.mjs [app-client] (ecmascript)
;
function shallowCompare(next, prev) {
    if (!Array.isArray(prev)) return false;
    const prevLength = prev.length;
    if (prevLength !== next.length) return false;
    for(let i = 0; i < prevLength; i++){
        if (prev[i] !== next[i]) return false;
    }
    return true;
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/variant-props.mjs [app-client] (ecmascript)
;
const variantPriorityOrder = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "whilePinch",
    "exit"
];
const variantProps = /* @__PURE__ */ [
    "initial"
].concat(variantPriorityOrder);
;
;
;
;
;
;
;
;
;
;
const reversePriorityOrder = /* @__PURE__ */ (()=>[
        ...variantPriorityOrder
    ].reverse())();
/**
 * protectedKeys and prevResolvedValues are replaced, never changed, so
 * they can start as, and reset to, this one empty object.
 */ const empty = {};
/**
 * The transition a value uses when it leaves a state (#1725): the state's
 * own transition when `out: true`, or the `out` transition itself.
 * Value-specific keys are resolved by animateTarget.
 */ const getOutTransition = (transition)=>transition?.out === true ? transition : transition?.out;
/**
 * Diffs the element's animation props (one layer per AnimationType, highest
 * priority wins each value) against the previous call and starts animations
 * for what changed.
 *
 * Uses `any` type for visualElement to avoid circular dependencies. It reads
 * props, parent, presenceContext, variantChildren, enteringChildren,
 * manuallyAnimateOnMount, blockInitialAnimation, getValue(),
 * getBaseTargetFromProps(), baseTarget and initialValues.
 */ function createAnimationState(visualElement) {
    let animate = (animations)=>Promise.all(animations.map(({ animation, options })=>animateVisualElement(visualElement, animation, options)));
    let state = createState();
    let isInitialRender = true;
    /**
     * After a reset (StrictMode, Suspense, AnimatePresence re-entry) the next
     * animateChanges() mounts again, but initial={false} no longer applies.
     */ let wasReset = false;
    function animateChanges(changedActiveType) {
        const { props, parent, manuallyAnimateOnMount } = visualElement;
        const { initial } = props;
        const isMounting = isInitialRender || wasReset;
        const animations = [];
        const resolveInitial = (definition = initial)=>typeof definition !== "boolean" && resolveVariant(visualElement, Array.isArray(definition) ? definition[0] : definition, visualElement.presenceContext?.custom) || undefined;
        /**
         * Values removed from a type, mapped to the out transition of the
         * state they're leaving. A lower-priority type that defines them
         * animates them back, otherwise they fall back to a base target.
         * Created when a value is first removed, which most calls don't do.
         */ let removedKeys;
        /**
         * Values claimed by active, higher-priority types.
         */ let encounteredKeys = {};
        /**
         * Once a type has been deactivated, lower-priority variant labels
         * re-animate so variant children animate back too.
         */ let removedVariantIndex = Infinity;
        /**
         * Variant labels are inherited from the closest variant-controlling
         * ancestor, unless an element on the way has inherit={false}.
         */ let source = visualElement;
        do source = source.props.inherit !== false && source.parent;
        while (source && !source.isControllingVariants)
        /**
         * Mounting leaves initial, so values use its out transition. Like the
         * other types, variant children inherit initial's label.
         */ const initialOut = isMounting && getOutTransition(resolveInitial(initial ?? (source && source.props.initial))?.transition);
        reversePriorityOrder.forEach((type, i)=>{
            const typeState = state[type];
            const ownProp = props[type];
            const inheritedProp = source && source.props[type];
            const prop = ownProp !== undefined ? ownProp : isVariantLabel(inheritedProp) || inheritedProp === false ? inheritedProp : undefined;
            const propIsVariant = isVariantLabel(prop);
            const activeDelta = type === changedActiveType ? typeState.isActive : null;
            /**
             * Inherited labels are animated by the parent through
             * variantChildren, unless this element mounted after its parent.
             */ const isInherited = propIsVariant && ownProp === undefined && !(isMounting && manuallyAnimateOnMount);
            /**
             * encounteredKeys is replaced rather than changed, so a type
             * that's skipped can share it. A type that's animated gets its
             * own copy below, as it adds its own keys.
             */ typeState.protectedKeys = encounteredKeys;
            if (!typeState.isActive && activeDelta === null || !prop && !typeState.prevProp || isAnimationControls(prop) || typeof prop === "boolean") {
                return;
            }
            /**
             * Set after the skip above, so deactivating a type that has nothing
             * to animate (e.g. whileTap with no prop) doesn't re-run the variants
             * below it.
             */ if (activeDelta === false) removedVariantIndex = i;
            /**
             * Don't re-resolve a running exit: a changed custom would start
             * new value animations that stop the originals, leaving the exit
             * promise unresolved and the element stuck in the DOM.
             */ if (type === "exit" && typeState.isActive && activeDelta !== true) {
                encounteredKeys = {
                    ...encounteredKeys,
                    ...typeState.prevResolvedValues
                };
                return;
            }
            const variantDidChange = checkVariantsDidChange(typeState.prevProp, prop);
            let shouldAnimateType = variantDidChange || propIsVariant && (activeDelta && !isInherited || i > removedVariantIndex);
            let handledRemovedValues = false;
            const definitionList = Array.isArray(prop) ? prop : [
                prop
            ];
            const resolvedValues = {};
            let out;
            if (activeDelta !== false) {
                for (const definition of definitionList){
                    const { transition, transitionEnd, ...target } = resolveVariant(visualElement, definition, getTypeCustom(visualElement, type)) || {};
                    Object.assign(resolvedValues, target, transitionEnd);
                    /**
                     * One out transition per type. With a list of labels,
                     * the last one that sets out applies to all its values.
                     */ out = getOutTransition(transition) || out;
                }
            }
            const { prevResolvedValues } = typeState;
            typeState.protectedKeys = {
                ...encounteredKeys
            };
            for(const key in {
                ...prevResolvedValues,
                ...resolvedValues
            }){
                if (key in encounteredKeys) continue;
                const next = resolvedValues[key];
                const prev = prevResolvedValues[key];
                /**
                 * Keyframes compare by value, but replay whenever the
                 * variant label changed.
                 */ const valueHasChanged = Array.isArray(next) && Array.isArray(prev) ? !shallowCompare(next, prev) || variantDidChange : next !== prev;
                let outTransition;
                if (valueHasChanged && (next === undefined || next === null)) {
                    /**
                     * The highest-priority state a value leaves wins.
                     */ removedKeys || (removedKeys = new Map());
                    removedKeys.has(key) || removedKeys.set(key, typeState.prevOut);
                } else if (valueHasChanged || next !== undefined && removedKeys?.has(key)) {
                    shouldAnimateType = true;
                    outTransition = removedKeys?.get(key) || initialOut;
                    if (removedKeys?.delete(key)) handledRemovedValues = true;
                    typeState.needsAnimating[key] = true;
                    const motionValue = visualElement.getValue(key);
                    if (motionValue) motionValue.liveStyle = false;
                } else {
                    typeState.protectedKeys[key] = true;
                }
                typeState.out[key] = outTransition;
            }
            typeState.prevProp = prop;
            typeState.prevResolvedValues = resolvedValues;
            typeState.prevOut = out;
            if (typeState.isActive) {
                encounteredKeys = {
                    ...encounteredKeys,
                    ...resolvedValues
                };
            }
            if (shouldAnimateType && (!(isInherited && variantDidChange) || handledRemovedValues)) {
                for (const animation of definitionList){
                    const options = {
                        type
                    };
                    /**
                     * Elements that mount into an already-mounted parent
                     * animate themselves, staggered by the parent variant's
                     * delayChildren.
                     */ if (typeof animation === "string" && isMounting && manuallyAnimateOnMount && parent?.enteringChildren) {
                        const delayChildren = resolveVariant(parent, animation)?.transition?.delayChildren;
                        options.delay = calcChildStagger(parent.enteringChildren, visualElement, delayChildren);
                    }
                    animations.push({
                        animation,
                        options
                    });
                }
            }
        });
        /**
         * Removed values that no lower-priority type defines animate back to
         * initial, then style, then the value as first read. If initial no
         * longer defines a value it once did, it stays where it is.
         */ if (removedKeys?.size) {
            const fallbackAnimation = {};
            const resolvedInitial = resolveInitial();
            let fallbackTransition = resolvedInitial?.transition;
            removedKeys.forEach((outTransition, key)=>{
                if (outTransition) {
                    fallbackTransition = {
                        ...fallbackTransition || visualElement.getDefaultTransition(),
                        [key]: outTransition
                    };
                }
                const motionValue = visualElement.getValue(key);
                if (motionValue) motionValue.liveStyle = true;
                const fromInitial = resolvedInitial && !Array.isArray(initial) ? resolvedInitial[key] : undefined;
                const fromProps = visualElement.getBaseTargetFromProps(props, key);
                fallbackAnimation[key] = (fromInitial !== undefined ? fromInitial : fromProps !== undefined && !(0, __TURBOPACK__imported__module__83411__["f"])(fromProps) ? fromProps : visualElement.initialValues[key] === undefined ? visualElement.baseTarget[key] : undefined) ?? null;
                /**
                 * If it stays where it is, that's now its base. Otherwise a
                 * later removal (like a gesture ending) would also stay,
                 * leaving the value stuck. Stop first so accelerated
                 * animations sync the value they reached. In practice initial
                 * only changes like this with Fast Refresh, so this is
                 * dev-only (#3787).
                 */ if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                ;
            });
            if (fallbackTransition) {
                fallbackAnimation.transition = fallbackTransition;
            }
            animations.push({
                animation: fallbackAnimation
            });
        }
        const blockAnimation = isMounting && visualElement.blockInitialAnimation || isInitialRender && !manuallyAnimateOnMount && (props.initial === false || props.initial === props.animate);
        isInitialRender = wasReset = false;
        return !blockAnimation && animations.length ? animate(animations) : Promise.resolve();
    }
    /**
     * Change whether a certain animation type is active.
     */ function setActive(type, isActive) {
        if (state[type].isActive === isActive) return Promise.resolve();
        visualElement.variantChildren?.forEach((child)=>child.animationState?.setActive(type, isActive));
        state[type].isActive = isActive;
        const animations = animateChanges(type);
        for(const key in state){
            state[key].protectedKeys = empty;
        }
        return animations;
    }
    return {
        animateVisualElement: animateVisualElement,
        setTarget: setTarget,
        animateChanges,
        setActive,
        /**
         * Allows tests to inject a mocked animate function.
         * @internal
         */ setAnimateFunction: (makeAnimator)=>{
            animate = makeAnimator(visualElement);
        },
        getState: ()=>state,
        reset: ()=>{
            state = createState();
            wasReset = true;
        }
    };
}
function checkVariantsDidChange(prev, next) {
    if (typeof next === "string") {
        return next !== prev;
    } else if (Array.isArray(next)) {
        return !shallowCompare(next, prev);
    }
    return false;
}
function createState() {
    const state = {};
    for (const type of variantPriorityOrder){
        state[type] = {
            isActive: type === "animate",
            protectedKeys: empty,
            needsAnimating: {},
            prevResolvedValues: empty,
            out: {}
        };
    }
    return state;
}
;
;
class AnimationFeature extends __TURBOPACK__imported__module__42098__["f"] {
    /**
     * We dynamically generate the AnimationState manager as it contains a reference
     * to the underlying animation library. We only want to load that if we load this,
     * so people can optionally code split it out using the `m` component.
     */ constructor(node){
        super(node);
        node.animationState || (node.animationState = createAnimationState(node));
    }
    updateAnimationControlsSubscription() {
        const { animate } = this.node.getProps();
        if (isAnimationControls(animate)) {
            this.unmountControls = animate.subscribe(this.node);
        }
    }
    /**
     * Subscribe any provided AnimationControls to the component's VisualElement
     */ mount() {
        this.updateAnimationControlsSubscription();
    }
    update() {
        if (this.node.getProps().animate !== this.node.prevProps?.animate) {
            this.updateAnimationControlsSubscription();
        }
    }
    unmount() {
        this.node.animationState.reset();
        this.unmountControls?.();
    }
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/features/gestures.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/gestures/hover.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__42098__1 = __TURBOPACK__imported__module__42098__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/gestures/hover.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__87046__ = __turbopack_context__.i(87046);
var __TURBOPACK__imported__module__39676__ = __turbopack_context__.i(39676);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/gestures/utils/listen.mjs [app-client] (ecmascript)
;
/**
 * The events that end a press.
 */ const pressEndEvents = [
    "pointerup",
    "pointercancel"
];
/**
 * Add `handler` for each of `events`, and return a function that removes it.
 */ function listen(target, events, handler, options) {
    events.forEach((name)=>target.addEventListener(name, handler, options));
    return ()=>events.forEach((name)=>target.removeEventListener(name, handler, options));
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/gestures/utils/setup.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/utils/resolve-elements.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__87046__1 = __TURBOPACK__imported__module__87046__;
;
function resolveElements(elementOrSelector, scope, selectorCache) {
    if (elementOrSelector == null) {
        return [];
    }
    if (elementOrSelector instanceof EventTarget) {
        return [
            elementOrSelector
        ];
    } else if (typeof elementOrSelector === "string") {
        const root = scope ? scope.current : __TURBOPACK__imported__module__87046__1["V"].current?.root || document;
        const elements = selectorCache?.[elementOrSelector] ?? root.querySelectorAll(elementOrSelector);
        return elements ? Array.from(elements) : [];
    }
    return Array.from(elementOrSelector).filter((element)=>element != null);
}
;
var __TURBOPACK__imported__module__87046__2 = __TURBOPACK__imported__module__87046__;
;
;
function setupGesture(elementOrSelector, options) {
    const elements = resolveElements(elementOrSelector);
    const gestureAbortController = new AbortController();
    const eventOptions = {
        passive: true,
        ...options,
        signal: gestureAbortController.signal
    };
    /**
     * Abort with a reason. Without one, the browser makes a DOMException and
     * captures a stack trace for it, which costs more than the rest of
     * unmounting an element.
     */ const cancel = (0, __TURBOPACK__imported__module__87046__2["q"])(()=>gestureAbortController.abort(0));
    return [
        elements,
        eventOptions,
        cancel
    ];
}
;
;
;
;
;
function isValidHover(event) {
    return !(event.pointerType === "touch" || (0, __TURBOPACK__imported__module__39676__["E"])());
}
/**
 * Create a hover gesture. hover() is different to .addEventListener("pointerenter")
 * in that it has an easier syntax, filters out polyfilled touch events, interoperates
 * with drag gestures, and automatically removes the "pointerleave" event listener when the hover ends.
 *
 * @public
 */ function hover(elementOrSelector, onHoverStart, options = {}) {
    onHoverStart = (0, __TURBOPACK__imported__module__87046__["h"])(onHoverStart);
    const [elements, eventOptions, cancel] = setupGesture(elementOrSelector, options);
    elements.forEach((element)=>{
        let isPressed = false;
        let deferredHoverEnd = false;
        let removePressEnd;
        let hoverEndCallback;
        const endHover = (event)=>{
            if (hoverEndCallback) {
                hoverEndCallback(event);
                hoverEndCallback = undefined;
            }
            element.removeEventListener("pointerleave", onPointerLeave);
        };
        const onPointerDown = ()=>{
            isPressed = true;
            removePressEnd = listen(window, pressEndEvents, onPointerUp, eventOptions);
        };
        const onPointerUp = (event)=>{
            isPressed = false;
            removePressEnd();
            if (deferredHoverEnd) {
                deferredHoverEnd = false;
                endHover(event);
            }
        };
        const onPointerLeave = (leaveEvent)=>{
            if (leaveEvent.pointerType === "touch") return;
            if (isPressed) {
                deferredHoverEnd = true;
                return;
            }
            endHover(leaveEvent);
        };
        const onPointerEnter = (enterEvent)=>{
            if (!isValidHover(enterEvent)) return;
            deferredHoverEnd = false;
            const onHoverEnd = onHoverStart(element, enterEvent);
            if (typeof onHoverEnd !== "function") return;
            hoverEndCallback = onHoverEnd;
            element.addEventListener("pointerleave", onPointerLeave, eventOptions);
        };
        element.addEventListener("pointerenter", onPointerEnter, eventOptions);
        element.addEventListener("pointerdown", onPointerDown, eventOptions);
    });
    return cancel;
}
;
var __TURBOPACK__imported__module__87022__1 = __TURBOPACK__imported__module__87022__;
var __TURBOPACK__imported__module__13337__ = __turbopack_context__.i(13337);
;
/**
 * Toggle `while{gesture}` and fire `on{gesture}{lifecycle}`, e.g.
 * `onHoverStart` or, with an empty lifecycle, `onTap`. A repeat fires the
 * callback but leaves `while{gesture}` active.
 */ function handleGestureEvent(node, event, gesture, lifecycle, isRepeat) {
    const { props } = node;
    const whileKey = "while" + gesture;
    if (!isRepeat && node.animationState && props[whileKey]) {
        node.animationState.setActive(whileKey, lifecycle === "Start");
    }
    const callback = props["on" + gesture + lifecycle];
    if (callback) {
        __TURBOPACK__imported__module__87022__1["y"].postRender(()=>callback(event, (0, __TURBOPACK__imported__module__13337__["j"])(event)));
    }
}
class HoverGesture extends __TURBOPACK__imported__module__42098__1["f"] {
    mount() {
        const { current } = this.node;
        if (!current) return;
        this.unmount = hover(current, (_element, startEvent)=>{
            handleGestureEvent(this.node, startEvent, "Hover", "Start");
            return (endEvent)=>handleGestureEvent(this.node, endEvent, "Hover", "End");
        });
    }
    unmount() {}
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/gestures/focus.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__42098__2 = __TURBOPACK__imported__module__42098__;
var __TURBOPACK__imported__module__82774__ = __turbopack_context__.i(82774);
var __TURBOPACK__imported__module__38638__ = __turbopack_context__.i(38638);
;
;
class FocusGesture extends __TURBOPACK__imported__module__42098__2["f"] {
    mount() {
        const { node } = this;
        const element = node.current;
        /**
         * A parent's whileFocus also activates its variant children's. Only
         * end one that this element started.
         */ let isActive = false;
        const setActive = (active)=>node.animationState?.setActive("whileFocus", isActive = active);
        this.unmount = (0, __TURBOPACK__imported__module__38638__["f"])((0, __TURBOPACK__imported__module__82774__["f"])(element, "focus", ()=>{
            /**
             * Only apply whileFocus if the element matches
             * :focus-visible. A browser that throws because it doesn't
             * know the selector applies outline styles by default, so
             * match that behaviour.
             */ let isFocusVisible = true;
            try {
                isFocusVisible = element.matches(":focus-visible");
            } catch (e) {}
            isFocusVisible && setActive(true);
        }), (0, __TURBOPACK__imported__module__82774__["f"])(element, "blur", ()=>{
            isActive && setActive(false);
        }));
    }
    unmount() {}
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/gestures/press.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__42098__3 = __TURBOPACK__imported__module__42098__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/gestures/press/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__63074__ = __turbopack_context__.i(63074);
var __TURBOPACK__imported__module__87022__2 = __TURBOPACK__imported__module__87022__;
var __TURBOPACK__imported__module__96173__ = __turbopack_context__.i(96173);
var __TURBOPACK__imported__module__87046__3 = __TURBOPACK__imported__module__87046__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/utils/is-html-element.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__42824__ = __turbopack_context__.i(42824);
;
/**
 * Checks if an element is an HTML element in a way
 * that works across iframes
 */ function isHTMLElement(element) {
    return (0, __TURBOPACK__imported__module__42824__["f"])(element) && "offsetHeight" in element && !("ownerSVGElement" in element);
}
;
var __TURBOPACK__imported__module__39676__1 = __TURBOPACK__imported__module__39676__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/gestures/utils/is-node-or-child.mjs [app-client] (ecmascript)
;
/**
 * Recursively traverse up the tree to check whether the provided child node
 * is the parent or a descendant of it.
 *
 * @param parent - Element to find
 * @param child - Element to test against parent
 */ const isNodeOrChild = (parent, child)=>{
    if (!child) {
        return false;
    } else if (parent === child) {
        return true;
    } else {
        return isNodeOrChild(parent, child.parentElement);
    }
};
;
var __TURBOPACK__imported__module__41327__ = __turbopack_context__.i(41327);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/gestures/press/utils/is-keyboard-accessible.mjs [app-client] (ecmascript)
;
const keyboardAccessibleElements = new Set([
    "BUTTON",
    "INPUT",
    "SELECT",
    "TEXTAREA",
    "A"
]);
/**
 * Checks if an element is natively keyboard accessible (focusable).
 * Used by the press gesture to determine if we need to add tabIndex.
 */ function isElementKeyboardAccessible(element) {
    return keyboardAccessibleElements.has(element.tagName) || element.isContentEditable === true;
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/gestures/press/utils/keyboard.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/gestures/press/utils/state.mjs [app-client] (ecmascript)
;
const isPressing = new WeakSet();
;
;
;
/**
 * Fire pointer events for presses of the "Enter" key while `element` is
 * focused.
 */ const enableKeyboardPress = (element, eventOptions)=>{
    /**
     * Listeners are scoped to this focus and all released on blur, rather
     * than added per Enter press, so they can't accumulate and fire
     * duplicate pointerup/pointercancel events. See #3935.
     */ let isKeyPressing = false;
    const onEvent = (event)=>{
        const isDown = event.type === "keydown";
        const isBlur = event.type === "blur";
        if (isBlur) removeListeners();
        else if (event.key !== "Enter") return;
        if (isKeyPressing === isDown || isDown && isPressing.has(element)) {
            return;
        }
        isKeyPressing = isDown;
        element.dispatchEvent(new PointerEvent("pointer" + (isDown ? "down" : isBlur ? "cancel" : "up"), {
            isPrimary: true,
            bubbles: true
        }));
    };
    const removeListeners = listen(element, [
        "keydown",
        "keyup",
        "blur"
    ], onEvent, eventOptions);
};
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/**
 * Filter out events that are not primary pointer events, or are triggering
 * while a Motion gesture is active.
 */ function isValidPressEvent(event) {
    return (0, __TURBOPACK__imported__module__41327__["f"])(event) && !(0, __TURBOPACK__imported__module__39676__1["E"])();
}
const claimedPointerDownEvents = new WeakSet();
/**
 * Max distance in px between consecutive presses of a `count` sequence.
 * Android's `ViewConfiguration` double tap slop is 100dp.
 */ const sequenceSlop = 100;
/**
 * Max distance in px a pointer can move during a held press (`hold`
 * pending, or `repeat`). Android's `ViewConfiguration` touch slop is 8dp.
 */ const holdSlop = 8;
const exceeds = (a, b, max)=>Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) > max;
const preventDefault = (event)=>event.preventDefault();
/**
 * Create a press gesture.
 *
 * Press is different to `"pointerdown"`, `"pointerup"` in that it
 * automatically filters out secondary pointer events like right
 * click and multitouch.
 *
 * It also adds accessibility support for keyboards, where
 * an element with a press gesture will receive focus and
 *  trigger on Enter `"keydown"` and `"keyup"` events.
 *
 * This is different to a browser's `"click"` event, which does
 * respond to keyboards but only for the `"click"` itself, rather
 * than the press start and end/cancel. The element also needs
 * to be focusable for this to work, whereas a press gesture will
 * make an element focusable by default.
 *
 * `onPressStart` fires on the first pointer or key down, and can return
 * a function to call when the press ends, or an object of handlers for
 * this press:
 *
 * ```js
 * press(button, () => ({
 *   onHold: (progress) => {},
 *   onComplete: (event, { success }) => {},
 * }), { hold: 0.5 })
 * ```
 *
 * @public
 */ function press(targetOrSelector, onPressStart, options = {}) {
    onPressStart = (0, __TURBOPACK__imported__module__87046__3["h"])(onPressStart);
    const [targets, eventOptions, cancelEvents] = setupGesture(targetOrSelector, options);
    const sequences = new WeakMap();
    const startPress = (startEvent)=>{
        const target = startEvent.currentTarget;
        if (!isValidPressEvent(startEvent)) return;
        if (claimedPointerDownEvents.has(startEvent)) return;
        if (options.stopPropagation) {
            claimedPointerDownEvents.add(startEvent);
        }
        /**
         * Options are read per press so they can be updated between presses.
         */ const { count: presses = 1, countTimeout = 0.3, hold = 0, repeat } = options;
        const downTime = __TURBOPACK__imported__module__96173__["f"].now();
        const holdTime = (0, __TURBOPACK__imported__module__63074__["Z"])(hold);
        const timeout = (0, __TURBOPACK__imported__module__63074__["Z"])(countTimeout);
        let previous = sequences.get(target);
        /**
         * A press during a `count` sequence continues it. If it's too late
         * or too far away, the sequence is cancelled and this press starts
         * a new one.
         */ if (previous?.expire(exceeds(previous.event, startEvent, sequenceSlop))) {
            previous = undefined;
        } else if (previous) {
            (0, __TURBOPACK__imported__module__87022__2["Y"])(previous.expire);
            sequences.delete(target);
        }
        const count = previous ? previous.count + 1 : 1;
        const isFinal = count >= presses;
        const isHeld = isFinal && (hold || repeat);
        let isActive = !hold;
        let repeats = 0;
        let handlers;
        isPressing.add(target);
        if (previous) {
            handlers = previous.handlers;
        } else {
            const result = onPressStart(target, startEvent);
            handlers = typeof result === "function" ? {
                onComplete: result
            } : result || {};
        }
        isFinal && isActive && handlers.onActive?.();
        /**
         * While held, `onHold` reports progress from 0 to 1 over `hold`,
         * then over each `repeat`. Each cycle reports exactly 1 at its end,
         * then 0 on the next frame.
         */ const repeatTime = (0, __TURBOPACK__imported__module__63074__["Z"])(repeat);
        let length = holdTime || repeatTime;
        let cycleEnd = downTime + length;
        let isCycleStart = true;
        const tick = ()=>{
            if (eventOptions.signal.aborted) return (0, __TURBOPACK__imported__module__87022__2["Y"])(tick);
            let progress = Math.min(1 - (cycleEnd - __TURBOPACK__imported__module__96173__["f"].now()) / length, 1);
            /**
             * The frame after a boundary reports 0, so each cycle visibly
             * restarts. Boundaries are timed from `downTime`, so this
             * doesn't delay the next one. If a long frame has already
             * passed the next boundary, it reports 1 instead.
             */ if (isCycleStart && progress < 1) progress = 0;
            isCycleStart = false;
            handlers.onHold?.(progress);
            if (progress < 1) return;
            if (isActive) {
                handlers.onRepeat?.(++repeats);
            } else {
                isActive = true;
                handlers.onActive?.();
            }
            if (repeat) {
                isCycleStart = true;
                cycleEnd += length = repeatTime;
            } else {
                (0, __TURBOPACK__imported__module__87022__2["Y"])(tick);
            }
        };
        const onPointerEvent = (event)=>{
            /**
             * Another touch lifting (for instance after a pinch) doesn't
             * end the press.
             */ if (!(0, __TURBOPACK__imported__module__41327__["f"])(event)) return;
            /**
             * Moving during a pending long press, or a repeating press,
             * cancels it, so scrolling on touch devices doesn't trigger it.
             * A drag starting during a `count` sequence cancels it.
             */ if (event.type === "pointermove" && !((repeat || !isActive) && exceeds(startEvent, event, holdSlop) || presses > 1 && (0, __TURBOPACK__imported__module__39676__1["E"])())) {
                return;
            }
            removeEndListeners();
            target.removeEventListener("contextmenu", preventDefault);
            (0, __TURBOPACK__imported__module__87022__2["Y"])(tick);
            isPressing.delete(target);
            /**
             * A press that ends while a drag is active is a cancel.
             */ const success = event.type === "pointerup" && !(0, __TURBOPACK__imported__module__39676__1["E"])() && (target === window || target === document || options.useGlobalTarget || isNodeOrChild(target, event.target));
            if (success && !isFinal) {
                /**
                 * Wait for the next press of the sequence, and cancel the
                 * gesture if it doesn't arrive in time.
                 */ const end = __TURBOPACK__imported__module__96173__["f"].now();
                /**
                 * Cancels the sequence if it's `force`d, or the interval
                 * has passed. Runs every frame, where `force` is frame
                 * data, so it's checked with `=== true`.
                 */ const expire = (force)=>{
                    const isAborted = eventOptions.signal.aborted;
                    if (isAborted || force === true || __TURBOPACK__imported__module__96173__["f"].now() - end > timeout) {
                        (0, __TURBOPACK__imported__module__87022__2["Y"])(expire);
                        sequences.delete(target);
                        isAborted || handlers.onComplete?.(event, {
                            success: false
                        });
                        return true;
                    }
                };
                sequences.set(target, {
                    count,
                    event: startEvent,
                    handlers,
                    expire
                });
                __TURBOPACK__imported__module__87022__2["y"].update(expire, true);
            } else {
                /**
                 * Releasing before `hold` is reached is a cancel.
                 */ handlers.onComplete?.(event, {
                    success: success && isActive
                });
            }
        };
        /**
         * End listeners run in the capture phase so a descendant calling
         * stopPropagation() in its own pointerup handler can't prevent the
         * press gesture from ending. This also keeps the gesture-end
         * ordering consistent with the drag gesture. See #2794.
         */ const removeEndListeners = listen(window, isHeld || presses > 1 ? [
            ...pressEndEvents,
            "pointermove"
        ] : pressEndEvents, onPointerEvent, {
            ...eventOptions,
            capture: true
        });
        if (isHeld) {
            __TURBOPACK__imported__module__87022__2["y"].update(tick, true);
            /**
             * Touch devices open a context menu or callout on long press,
             * which would cancel the gesture.
             */ target.addEventListener("contextmenu", preventDefault, {
                ...eventOptions,
                passive: false
            });
        }
    };
    targets.forEach((target)=>{
        const pointerDownTarget = options.useGlobalTarget ? window : target;
        pointerDownTarget.addEventListener("pointerdown", startPress, eventOptions);
        if (isHTMLElement(target)) {
            target.addEventListener("focus", ()=>enableKeyboardPress(target, eventOptions), eventOptions);
            if (!isElementKeyboardAccessible(target) && !target.hasAttribute("tabindex")) {
                target.tabIndex = 0;
            }
        }
    });
    return cancelEvents;
}
;
;
;
function handlePressEvent(node, event, lifecycle, isRepeat) {
    if (node.current instanceof HTMLButtonElement && node.current.disabled) {
        return;
    }
    handleGestureEvent(node, event, "Tap", lifecycle, isRepeat);
}
class PressGesture extends __TURBOPACK__imported__module__42098__3["f"] {
    constructor(){
        super(...arguments);
        /**
         * press() reads its options on each press, so this object is kept
         * and updated in place when props change.
         */ this.options = {};
    }
    mount() {
        const { current } = this.node;
        if (!current) return;
        this.update();
        this.unmount = press(current, (_element, startEvent)=>{
            handlePressEvent(this.node, startEvent, "Start");
            return {
                onComplete: (endEvent, { success })=>handlePressEvent(this.node, endEvent, success ? "" : "Cancel"),
                onRepeat: ()=>handlePressEvent(this.node, startEvent, "", true)
            };
        }, this.options);
    }
    update() {
        const { options, node } = this;
        const { globalTapTarget, propagate, tap } = node.props;
        for(const key in options)delete options[key];
        Object.assign(options, tap, {
            useGlobalTarget: globalTapTarget,
            stopPropagation: propagate?.tap === false
        });
    }
    unmount() {}
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/features/viewport/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__42098__4 = __TURBOPACK__imported__module__42098__;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/features/viewport/observers.mjs [app-client] (ecmascript)
;
/**
 * Elements observed with the same root and settings share one
 * IntersectionObserver, so many in-view elements don't each make their own.
 * Observers are stored per root, under their serialised settings.
 */ const observers = new WeakMap();
const getObserver = ({ root, ...options })=>{
    const lookupRoot = root || document;
    let rootObservers = observers.get(lookupRoot);
    if (!rootObservers) observers.set(lookupRoot, rootObservers = {});
    const key = JSON.stringify(options);
    if (!rootObservers[key]) {
        const handlers = new WeakMap();
        rootObservers[key] = {
            handlers,
            observer: new IntersectionObserver((entries)=>{
                for (const entry of entries){
                    const handler = handlers.get(entry.target);
                    typeof handler === "function" ? handler(entry) : handler?.forEach((h)=>h(entry));
                }
            }, {
                root,
                ...options
            })
        };
    }
    return rootObservers[key];
};
function observeIntersection(element, options, handler) {
    const { observer, handlers } = getObserver(options);
    const current = handlers.get(element);
    if (current) {
        /**
         * Observe the element again, so this handler is told whether it's
         * in view. Handlers already watching it ignore the unchanged entry.
         */ observer.unobserve(element);
        typeof current === "function" ? handlers.set(element, new Set([
            current,
            handler
        ])) : current.add(handler);
    } else {
        handlers.set(element, handler);
    }
    observer.observe(element);
    return ()=>{
        const latest = handlers.get(element);
        /**
         * A handler that's no longer the element's, as after the element was
         * observed again, leaves it alone.
         */ if (typeof latest === "function" ? latest === handler : latest?.delete(handler) && !latest.size) {
            handlers.delete(element);
            observer.unobserve(element);
        }
    };
}
;
;
;
const thresholdNames = {
    some: 0,
    all: 1
};
class InViewFeature extends __TURBOPACK__imported__module__42098__4["f"] {
    startObserver() {
        this.stopObserver?.();
        const { viewport = {} } = this.node.getProps();
        const { root, margin: rootMargin, amount = "some", once } = viewport;
        if (once && this.hasEnteredView) return;
        const options = {
            root: root ? root.current : undefined,
            rootMargin,
            threshold: typeof amount === "number" ? amount : thresholdNames[amount]
        };
        const onIntersectionUpdate = (entry)=>{
            const { isIntersecting } = entry;
            /**
             * If there's been no change in the viewport state, early return.
             */ if (!this.isInView === !isIntersecting) return;
            this.isInView = isIntersecting;
            /**
             * Handle hasEnteredView. If this is only meant to run once, and
             * element isn't visible, early return. Otherwise set hasEnteredView to true.
             */ if (once && !isIntersecting && this.hasEnteredView) {
                return;
            } else if (isIntersecting) {
                this.hasEnteredView = true;
                /**
                 * Once it has entered, a once element has nothing more to
                 * hear, so stop observing it.
                 */ once && this.stopObserver?.();
            }
            this.node.animationState?.setActive("whileInView", isIntersecting);
            /**
             * Use the latest committed props rather than the ones in scope
             * when this observer is created
             */ const { onViewportEnter, onViewportLeave } = this.node.getProps();
            const callback = isIntersecting ? onViewportEnter : onViewportLeave;
            callback?.(entry);
        };
        this.stopObserver = observeIntersection(this.node.current, options, onIntersectionUpdate);
    }
    mount() {
        this.startObserver();
    }
    update() {
        if (typeof IntersectionObserver === "undefined") return;
        const { props, prevProps } = this.node;
        const hasOptionsChanged = [
            "amount",
            "margin",
            "root"
        ].some(hasViewportOptionChanged(props, prevProps));
        if (hasOptionsChanged) {
            this.startObserver();
        }
    }
    unmount() {
        this.stopObserver?.();
        this.hasEnteredView = false;
        this.isInView = false;
    }
}
function hasViewportOptionChanged({ viewport = {} }, { viewport: prevViewport = {} } = {}) {
    return (name)=>viewport[name] !== prevViewport[name];
}
;
;
;
;
;
const gestureAnimations = {
    inView: {
        Feature: InViewFeature
    },
    tap: {
        Feature: PressGesture
    },
    focus: {
        Feature: FocusGesture
    },
    hover: {
        Feature: HoverGesture
    }
};
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/features/layout/MeasureLayoutShell.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__3 = __TURBOPACK__imported__module__43476__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/feature-definitions.mjs [app-client] (ecmascript)
;
/**
 * LazyMotion registers features before it loads the renderer. Keeping the
 * shared binding here lets a split build defer the VisualElement class.
 */ let featureDefinitions = {};
/**
 * Set feature definitions for all VisualElements.
 * This should be called by the framework layer (e.g., framer-motion) during initialization.
 */ function setFeatureDefinitions(definitions) {
    featureDefinitions = definitions;
}
/**
 * Get the current feature definitions
 */ function getFeatureDefinitions() {
    return featureDefinitions;
}
;
var __TURBOPACK__imported__module__71645__2 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__64978__ = __turbopack_context__.i(64978);
var __TURBOPACK__imported__module__31178__ = __turbopack_context__.i(31178);
var __TURBOPACK__imported__module__4035__ = __turbopack_context__.i(4035);
"use client";
;
;
;
;
;
;
/**
 * Each mounted component's shell, to attach it to a projection node made
 * after it mounted.
 */ const measurers = new WeakMap();
/**
 * The methods of the layout feature's MeasureLayout. Looked up on each
 * call, as the shell mounts before the feature arrives. The feature holds
 * the class and not its prototype: reading a property as a module loads
 * would stop bundlers from dropping the feature when it's unused.
 */ const getLifecycle = ()=>getFeatureDefinitions().layout?.Lifecycle?.prototype;
/**
 * The React side of layout animations for a component that fetches the
 * layout feature. React only gives a class component the chance to
 * measure before a layout changes, and a component can't gain one without
 * rendering again, so the class is here from the first render. What it
 * does with a projection node arrives with the code that makes the node:
 * each method here runs MeasureLayout's method of the same name.
 */ class MeasureLayoutShell extends __TURBOPACK__imported__module__71645__2["Component"] {
    componentDidMount() {
        measurers.set(this.props.visualElement, this);
        this.attach();
        this.release();
    }
    attach() {
        getLifecycle()?.attach.call(this);
    }
    getSnapshotBeforeUpdate(prevProps) {
        return getLifecycle()?.getSnapshotBeforeUpdate.call(this, prevProps) || null;
    }
    componentDidUpdate() {
        getLifecycle()?.componentDidUpdate.call(this);
        this.release();
    }
    /**
     * Without a node there's no layout animation to hold an exit for. That's
     * so before the feature arrives, and for a component with only `drag`.
     * AnimatePresence notes which children are exiting after this commit,
     * so tell it once the commit is over.
     */ release() {
        this.node || this.props.isPresent || queueMicrotask(()=>this.safeToRemove());
    }
    /**
     * Forgotten, so a node made later isn't set up from the props of a
     * component that no longer has a layout to measure.
     */ componentWillUnmount() {
        measurers.delete(this.props.visualElement);
        getLifecycle()?.componentWillUnmount.call(this);
    }
    safeToRemove() {
        this.props.safeToRemove?.();
    }
    render() {
        return null;
    }
}
function MeasureLayout(props) {
    const [isPresent, safeToRemove] = (0, __TURBOPACK__imported__module__64978__["f"])();
    const layoutGroup = (0, __TURBOPACK__imported__module__71645__2["useContext"])(__TURBOPACK__imported__module__31178__["f"]);
    return (0, __TURBOPACK__imported__module__43476__3["jsx"])(MeasureLayoutShell, {
        ...props,
        layoutGroup: layoutGroup,
        switchLayoutGroup: (0, __TURBOPACK__imported__module__71645__2["useContext"])(__TURBOPACK__imported__module__4035__["f"]),
        isPresent: isPresent,
        safeToRemove: safeToRemove
    });
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/features/use-async-features.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/warn-once.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/format-error-message.mjs [app-client] (ecmascript)
;
function formatErrorMessage(message, errorCode) {
    return errorCode ? `${message}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${errorCode}` : message;
}
;
;
const warned = new Set();
function hasWarned(message) {
    return warned.has(message);
}
function warnOnce(condition, message, errorCode) {
    if (condition || warned.has(message)) return;
    console.warn(formatErrorMessage(message, errorCode));
    warned.add(message);
}
;
var __TURBOPACK__imported__module__60830__ = __turbopack_context__.i(60830);
var __TURBOPACK__imported__module__71645__3 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/context/MotionContext/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__4 = __TURBOPACK__imported__module__71645__;
"use client";
;
const MotionContext = /* @__PURE__ */ (0, __TURBOPACK__imported__module__71645__4["createContext"])({});
;
var __TURBOPACK__imported__module__4035__1 = __TURBOPACK__imported__module__4035__;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/utils/use-constant.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__5 = __TURBOPACK__imported__module__71645__;
"use client";
;
/**
 * Creates a constant value over the lifecycle of a component.
 *
 * Even if `useMemo` is provided an empty array as its final argument, it doesn't offer
 * a guarantee that it won't re-run for performance reasons later on. By using `useConstant`
 * you can ensure that initialisers don't execute twice or more.
 */ function useConstant(init) {
    const ref = (0, __TURBOPACK__imported__module__71645__5["useRef"])(null);
    if (ref.current === null) {
        ref.current = init();
    }
    return ref.current;
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/utils/use-isomorphic-effect.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__6 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/utils/is-browser.mjs [app-client] (ecmascript)
;
const isBrowser1 = typeof window !== "undefined";
;
"use client";
;
;
const useIsomorphicLayoutEffect = isBrowser1 ? __TURBOPACK__imported__module__71645__6["useLayoutEffect"] : __TURBOPACK__imported__module__71645__6["useEffect"];
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/features/definitions.mjs [app-client] (ecmascript)
;
;
let isInitialized = false;
/**
 * isEnabled runs for every feature on every render, so props are passed
 * to some() as thisArg rather than captured by a new callback each time.
 */ function isSet(name) {
    return !!this[name];
}
/**
 * Initialize feature definitions with isEnabled checks.
 * This must be called before any motion components are rendered.
 */ function getInitializedFeatureDefinitions() {
    if (isInitialized) return getFeatureDefinitions();
    const featureProps = {
        animation: [
            "variants",
            ...variantPriorityOrder
        ],
        exit: [
            "exit"
        ],
        drag: [
            "drag",
            "dragControls"
        ],
        focus: [
            "whileFocus"
        ],
        hover: [
            "whileHover",
            "onHoverStart",
            "onHoverEnd"
        ],
        tap: [
            "whileTap",
            "onTap",
            "onTapStart",
            "onTapCancel"
        ],
        pan: [
            "onPan",
            "onPanStart",
            "onPanSessionStart",
            "onPanEnd"
        ],
        inView: [
            "whileInView",
            "onViewportEnter",
            "onViewportLeave"
        ],
        layout: [
            "layout",
            "layoutId"
        ]
    };
    const initialFeatureDefinitions = {};
    for(const key in featureProps){
        const propsList = featureProps[key];
        initialFeatureDefinitions[key] = {
            isEnabled: (props)=>propsList.some(isSet, props)
        };
    }
    setFeatureDefinitions(initialFeatureDefinitions);
    isInitialized = true;
    return initialFeatureDefinitions;
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/features/load-features.mjs [app-client] (ecmascript)
;
;
function loadFeatures(features) {
    const featureDefinitions = getInitializedFeatureDefinitions();
    for(const key in features){
        featureDefinitions[key] = {
            ...featureDefinitions[key],
            ...features[key]
        };
    }
}
;
"use client";
;
;
;
;
;
;
;
;
;
/**
 * Each component that can fetch features, by its visual element, and those
 * that are mounted.
 */ const entries = new WeakMap();
const mounted = new Set();
/**
 * Give a component the projection node it would have made while rendering,
 * had the feature been there. Its ancestors are given theirs first, as a
 * node finds its parent when it's made.
 *
 * Nodes are mounted once each has been made, as they are when made while
 * rendering. A node made after another has mounted with its layoutId
 * would take over from it.
 */ function ensureNode(visualElement, ProjectionNode, made) {
    const { projection } = visualElement || {};
    /**
     * A node that only measures, which a draggable element has before the
     * layout feature arrives, is replaced by one that projects.
     */ if (!visualElement || projection && !projection.isMeasureOnly) return;
    /**
     * Every component above is given a node, as each would have made one
     * while rendering. That includes components that don't fetch features
     * themselves, like `m` components.
     */ ensureNode(visualElement.parent, ProjectionNode, made);
    /**
     * `create` mounts the node of an element that's there. Without the
     * element it only makes the node, as it does while rendering.
     */ const { current } = visualElement;
    visualElement.current = made ? null : current;
    ProjectionNode.create(visualElement, visualElement.props, entries.get(visualElement)?.promotion);
    visualElement.current = current;
    if (visualElement.projection !== projection) {
        made ? made.push(visualElement) : attachNode(visualElement);
    }
}
/**
 * Mount a node made for a mounted component, and set it up as the
 * component's MeasureLayout would have when it mounted.
 */ const attachNode = (visualElement)=>{
    visualElement.current && visualElement.projection.mount(visualElement.current);
    measurers.get(visualElement)?.attach();
};
/**
 * Give a component its node if the feature that makes them has arrived.
 */ const project = (entry, made)=>{
    const { visualElement } = entry.context;
    const { layout, drag } = getInitializedFeatureDefinitions();
    const ProjectionNode = layout?.ProjectionNode || drag?.ProjectionNode;
    visualElement && entries.set(visualElement, entry);
    ProjectionNode && ensureNode(visualElement, ProjectionNode, made);
};
/**
 * When a feature arrives, mounted components take it up without rendering
 * again. Each is given its projection node, and the visual elements whose
 * props use the feature mount it.
 */ const notify = (keys)=>{
    const definitions = getInitializedFeatureDefinitions();
    const made = [];
    for (const entry of mounted)project(entry, made);
    made.forEach(attachNode);
    for (const { context } of mounted){
        const visualElement = context.visualElement;
        visualElement.current && keys.some((key)=>definitions[key]?.isEnabled(visualElement.props)) && visualElement.updateFeatures();
    }
};
const createEntry = ()=>{
    const entry = {
        mount: ()=>{
            mounted.add(entry);
            /**
             * A feature that arrived between this component's render and
             * now missed it.
             */ project(entry);
            return ()=>mounted.delete(entry);
        }
    };
    return entry;
};
/**
 * How long to leave a feature that failed to load before a render asks
 * for it again.
 */ const retryDelay = 5000;
const fetchFeature = (loaders, name)=>{
    const loader = loaders[name];
    if (loader.promise) return loader.promise;
    const stopLoading = loader.whileLoading?.();
    loader.promise = loader.load().then((features)=>{
        loadFeatures(features);
        loader.isLoaded = true;
    }, (error)=>{
        /**
         * A later render asks again, as a failed request can succeed
         * once the network is back. Browsers that keep a failed
         * module, like Chrome, only fetch it again after a reload.
         */ loader.promise = undefined;
        loader.failedAt = Date.now();
        warnOnce(false, `${name} failed to load. A page reload may be needed: ${error}`);
        throw error;
    });
    /**
     * Mounted components take the feature up before anything that waits
     * for it carries on. This is its own chain, so an error thrown here
     * is reported and not taken for a failed load.
     */ loader.promise.then(()=>notify(loader.keys), __TURBOPACK__imported__module__60830__["f"]).finally(stopLoading);
    return loader.promise;
};
/**
 * Fetch the features a component's props ask for. Each loader is shared by
 * every component, so a feature is only fetched once.
 *
 * The fetch starts during render, not in an effect, so a server-rendered
 * page asks for its features while it hydrates rather than afterwards.
 *
 * Returns the component that measures the layout of these components. It
 * differs from the layout feature's own, as it mounts before the feature
 * arrives.
 */ function useAsyncFeatures(props, context, loaders) {
    const entry = useConstant(createEntry);
    const parent = (0, __TURBOPACK__imported__module__71645__3["useContext"])(MotionContext);
    entry.promotion = (0, __TURBOPACK__imported__module__71645__3["useContext"])(__TURBOPACK__imported__module__4035__1["f"]);
    /**
     * A change of variant labels makes a new context, which is given its
     * visual element later in this render.
     */ context.visualElement || (context.visualElement = entry.context?.visualElement);
    entry.context = context;
    /**
     * A component below this one that makes its projection node while it
     * renders gives this one its node first, if it rendered before the
     * feature arrived.
     */ context.project || (context.project = ()=>project(entry));
    /**
     * A layout effect, as the effect that mounts an element's features is
     * one too and runs after this. The drag feature needs the element's
     * node when it mounts.
     */ useIsomorphicLayoutEffect(entry.mount, []);
    const definitions = getInitializedFeatureDefinitions();
    for(const name in loaders){
        const loader = loaders[name];
        const definition = definitions[loader.keys[0]];
        /**
         * The feature can also arrive from elsewhere, like a component
         * that bundles it, or a loadFeatures() call. Components that
         * rendered before it did are told once this render is done.
         */ if (definition.Feature || definition.ProjectionNode) {
            if (!loader.isLoaded) {
                loader.isLoaded = true;
                queueMicrotask(()=>notify(loader.keys));
            }
            continue;
        }
        if (loader.promise || loader.failedAt > Date.now() - retryDelay || !loader.keys.some((key)=>definitions[key]?.isEnabled(props))) {
            continue;
        }
        fetchFeature(loaders, name).catch(__TURBOPACK__imported__module__60830__["f"]);
    }
    /**
     * The components above this one are given their nodes before it makes
     * its own. A parent that fetches features is asked, as it knows more
     * about its node. Others, like `m` components, are reached through
     * their visual elements.
     */ const ProjectionNode = definitions.layout?.ProjectionNode || definitions.drag?.ProjectionNode;
    parent.project ? parent.project() : ProjectionNode && ensureNode(parent.visualElement, ProjectionNode);
    /**
     * A mounted component is given its node here rather than when it
     * makes its visual element, so the node is mounted too.
     */ project(entry);
    return MeasureLayout;
}
/**
 * Fetch every feature now, for instance before a test runs or ahead of an
 * interaction that needs one. Rejects if one fails to load, so catch it
 * where that's expected.
 */ const preloadFeatures = (loaders)=>Promise.all(Object.keys(loaders).map((name)=>fetchFeature(loaders, name)));
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/dom/create-visual-element.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/svg/SVGVisualElement.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__57788__1 = __TURBOPACK__imported__module__57788__;
var __TURBOPACK__imported__module__30162__ = __turbopack_context__.i(30162);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/effects/svg/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__34474__ = __turbopack_context__.i(34474);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs [app-client] (ecmascript)
;
function camelToDash(str) {
    return str.replace(/([A-Z])/g, (match)=>`-${match.toLowerCase()}`);
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/store.mjs [app-client] (ecmascript)
;
/**
 * The node that owns each DOM element: the VisualElement of a motion
 * component, or the node `animate()`, `styleEffect()` and gestures made
 * for it. There's one per element, so they all share its values.
 */ const nodeStore = new WeakMap();
/**
 * The store under its original name. It holds any MotionNode: check
 * for what you need on it rather than assuming a VisualElement.
 */ const visualElementStore = nodeStore;
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/html/utils/build-styles.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__46124__ = __turbopack_context__.i(46124);
var __TURBOPACK__imported__module__34929__ = __turbopack_context__.i(34929);
var __TURBOPACK__imported__module__57788__2 = __TURBOPACK__imported__module__57788__;
var __TURBOPACK__imported__module__19928__ = __turbopack_context__.i(19928);
var __TURBOPACK__imported__module__68545__ = __turbopack_context__.i(68545);
;
;
;
;
;
function buildHTMLStyles(state, latestValues, transformTemplate) {
    const { style, vars, transformOrigin } = state;
    // Track whether we encounter any transform or transformOrigin values.
    let hasTransform = false;
    let hasTransformOrigin = false;
    /**
     * Loop over all our latest animated values and decide whether to handle them
     * as a style or CSS variable.
     *
     * Transforms and transform origins are kept separately for further processing.
     */ for(const key in latestValues){
        const value = latestValues[key];
        if (__TURBOPACK__imported__module__57788__2["P"].has(key)) {
            // If this is a transform, flag to enable further transform processing
            hasTransform = true;
            continue;
        } else if ((0, __TURBOPACK__imported__module__19928__["A"])(key)) {
            vars[key] = value;
            continue;
        } else {
            // Convert the value to its default value type, ie 0 -> "0px"
            const valueAsType = (0, __TURBOPACK__imported__module__46124__["f"])(value, __TURBOPACK__imported__module__34929__["f"][key]);
            if (key.startsWith("origin")) {
                // If this is a transform origin, flag and enable further transform-origin processing
                hasTransformOrigin = true;
                transformOrigin[key] = valueAsType;
            } else {
                style[key] = valueAsType;
            }
        }
    }
    if (!latestValues.transform) {
        if (hasTransform || transformTemplate) {
            style.transform = (0, __TURBOPACK__imported__module__68545__["n"])(latestValues, state.transform, transformTemplate);
        } else if (style.transform) {
            /**
             * If we have previously created a transform but currently don't have any,
             * reset transform style to none.
             */ style.transform = "none";
        }
    }
    /**
     * Build a transformOrigin style. Uses the same defaults as the browser for
     * undefined origins.
     */ if (hasTransformOrigin) {
        const { originX = "50%", originY = "50%", originZ = 0 } = transformOrigin;
        style.transformOrigin = `${originX} ${originY} ${originZ}`;
    }
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/svg/utils/path.mjs [app-client] (ecmascript)
;
const dashKeys = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
};
const camelKeys = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
/**
 * Build SVG path properties. Uses the path's measured length to convert
 * our custom pathLength, pathSpacing and pathOffset into stroke-dashoffset
 * and stroke-dasharray attributes.
 *
 * This function is mutative to reduce per-frame GC.
 *
 * Note: We use unitless values for stroke-dasharray and stroke-dashoffset
 * because Safari incorrectly scales px values when the page is zoomed.
 */ function buildSVGPath(attrs, length, spacing = 1, offset = 0, useDashCase = true) {
    // Normalise path length by setting SVG attribute pathLength to 1
    attrs.pathLength = 1;
    // We use dash case when setting attributes directly to the DOM node and camel case
    // when defining props on a React component.
    const keys = useDashCase ? dashKeys : camelKeys;
    // Build the dash offset (unitless to avoid Safari zoom bug)
    attrs[keys.offset] = `${-offset}`;
    // Build the dash array (unitless to avoid Safari zoom bug)
    attrs[keys.array] = `${length} ${spacing}`;
}
;
;
;
/**
 * Values rendered via style rather than as attributes. This must include
 * every value WAAPI can accelerate, as WAAPI writes its final value to
 * style, which would otherwise override later attribute writes.
 */ const cssStyleProperties = [
    "transform",
    "opacity",
    "clipPath",
    "filter",
    "offsetDistance",
    "offsetPath",
    "offsetRotate",
    "offsetAnchor"
];
/**
 * Build SVG visual attributes, like cx and style.transform
 */ function buildSVGAttrs(state, { attrX, attrY, attrScale, pathLength, pathSpacing = 1, pathOffset = 0, // This is object creation, which we try to avoid per-frame.
...latest }, isSVGTag, transformTemplate, styleProp) {
    buildHTMLStyles(state, latest, transformTemplate);
    /**
     * For svg tags we just want to make sure viewBox is animatable and treat all the styles
     * as normal HTML tags.
     */ if (isSVGTag) {
        if (state.style.viewBox) {
            state.attrs.viewBox = state.style.viewBox;
        }
        return;
    }
    state.attrs = state.style;
    state.style = {};
    const { attrs, style } = state;
    for (const key of cssStyleProperties){
        if (attrs[key] !== undefined) {
            style[key] = attrs[key];
            delete attrs[key];
        }
    }
    if (style.transform || attrs.transformOrigin) {
        style.transformOrigin = attrs.transformOrigin ?? "50% 50%";
        delete attrs.transformOrigin;
    }
    if (style.transform) {
        /**
         * SVG's element transform-origin uses its own median as a reference.
         * Therefore, transformBox becomes a fill-box
         */ style.transformBox = styleProp?.transformBox ?? "fill-box";
        delete attrs.transformBox;
    }
    // Render attrX/attrY/attrScale as attributes
    if (attrX !== undefined) attrs.x = attrX;
    if (attrY !== undefined) attrs.y = attrY;
    if (attrScale !== undefined) attrs.scale = attrScale;
    // Build SVG path if one has been defined
    if (pathLength !== undefined) {
        buildSVGPath(attrs, pathLength, pathSpacing, pathOffset, false);
    }
}
;
var __TURBOPACK__imported__module__57788__3 = __TURBOPACK__imported__module__57788__;
var __TURBOPACK__imported__module__34929__1 = __TURBOPACK__imported__module__34929__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/effects/attr/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__34929__2 = __TURBOPACK__imported__module__34929__;
var __TURBOPACK__imported__module__46124__1 = __TURBOPACK__imported__module__46124__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/effects/utils/create-dom-effect.mjs [app-client] (ecmascript)
;
;
function createSelectorEffect(subjectEffect) {
    const effect = (subject, values)=>{
        const elements = resolveElements(subject);
        const subscriptions = [];
        for (const element of elements){
            const remove = subjectEffect(element, values);
            subscriptions.push(remove);
        }
        return ()=>{
            for (const remove of subscriptions)remove();
        };
    };
    const { get, flush, state } = subjectEffect;
    return Object.assign(effect, {
        /**
         * Forwarded rather than copied, as `animate()` attaches these to
         * the per-element effect after it's made.
         */ test: (subject)=>subjectEffect.test(subject),
        read: (subject, key, keyframes)=>subjectEffect.read(subject, key, keyframes),
        get: get,
        flush,
        state
    });
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/node/MotionNode.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__87022__3 = __TURBOPACK__imported__module__87022__;
var __TURBOPACK__imported__module__48940__ = __turbopack_context__.i(48940);
var __TURBOPACK__imported__module__30162__1 = __TURBOPACK__imported__module__30162__;
var __TURBOPACK__imported__module__86427__1 = __TURBOPACK__imported__module__86427__;
;
;
;
;
const noProps = {};
const batches = new Map();
function getBatch(step) {
    let batch = batches.get(step);
    if (!batch) {
        const created = {
            nodes: [],
            flush: ()=>{
                const { nodes } = created;
                created.nodes = [];
                for(let i = 0; i < nodes.length; i++)nodes[i].flush();
                /**
                 * Nodes scheduled while flushing are the next batch,
                 * which runs in the next frame.
                 */ created.nodes.length && step(created.flush);
            }
        };
        batches.set(step, batch = created);
    }
    return batch;
}
/**
 * The motion values of one subject (an element, a Three.js object, any
 * object) and the functions that write them to it.
 *
 * Renders are atomic: each key has a function that writes it, and a
 * change to a value schedules only that function. Keys that write the
 * same thing (`x` and `scale` both write `transform`) share a function,
 * which runs once per frame.
 *
 * Every write reads from `latestValues`, so a key can be given a value
 * without a motion value and rendered with `render()`.
 */ class MotionNode {
    /**
     * @param step - The frameloop step writes are scheduled in. Defaults
     * to `frame.render`. Nodes that feed a render loop running in
     * `frame.render` (GPU scenes) should write in `frame.preRender`.
     * @param isSync - During a frame, write each change as it's made
     * rather than in `step`, for subjects a write can't make the browser
     * lay out, like plain objects and 3D scenes. Outside a frame, changes
     * still wait for `step`.
     */ constructor(step = __TURBOPACK__imported__module__87022__3["y"].render, isSync){
        this.step = step;
        this.isSync = isSync;
        /**
         * The subject, or null if the node isn't mounted to one yet.
         */ this.current = null;
        /**
         * The latest value of each key. This is what gets written.
         */ this.latestValues = {};
        /**
         * The motion values bound to this node.
         */ this.values = new Map();
        this.bindings = {};
        /**
         * Writes scheduled for the next flush, usually one or two. Tracked
         * with a count rather than truncating the array so no backing store
         * is reallocated every frame.
         */ this.pending = [];
        /**
         * @internal
         */ this.numPending = 0;
        this.batch = getBatch(step);
    }
    /**
     * Bind `value` to `name`, writing it with `render` whenever it changes.
     *
     * @param render - Writes to the subject. Reads `latestValues`, or the
     * motion value itself. Keys that write the same thing pass the same
     * function, marked `shared`.
     */ set(name, value, render) {
        this.unbind(name);
        /**
         * Declared here, not beside the listener that uses them, as a
         * block with captured variables is allocated per call.
         */ const { latestValues, isSync, onChange: notify } = this;
        /**
         * The listener is in the literal so bindings share one shape.
         */ const binding = {
            render,
            value,
            onChange: undefined
        };
        this.bindings[name] = binding;
        if (value) {
            this.values.set(name, value);
            /**
             * Values created ahead of a DOM read start out undefined
             * and have nothing to render until they're set.
             */ const latest = value.get();
            if (latest !== undefined) {
                latestValues[name] = latest;
                render && !this.isSilent && this.schedule(render);
            }
            value.addChangeSubscriber(binding.onChange = (v)=>{
                /**
                 * A write made as the value changes is given the
                 * value, so it isn't kept in latestValues: with
                 * many subjects, that is one more object to touch
                 * for each change.
                 */ if (isSync && __TURBOPACK__imported__module__48940__["f"].isProcessing) {
                    render?.(v);
                } else {
                    latestValues[name] = v;
                    notify?.call(this, name);
                    render && this.schedule(render);
                }
            });
        } else if (render) {
            this.schedule(render);
        }
        /**
         * Stops writing the key. Its latest value stays, as what was
         * last written to the subject does. A later set() of the same
         * name has already removed this binding, so leave the one that
         * replaced it.
         */ return ()=>{
            if (this.bindings[name] === binding) {
                this.unbind(name);
                this.values.delete(name);
            }
        };
    }
    unbind(name) {
        const binding = this.bindings[name];
        if (!binding) return;
        const { render } = binding;
        this.stop(binding);
        /**
         * A write shared with other keys runs again without this one,
         * e.g. `transform` is written without `x`. Any other write is
         * cancelled.
         */ if (render) {
            if (render.shared) {
                this.schedule(render);
            } else {
                const { pending } = this;
                for(let i = 0; i < this.numPending; i++){
                    if (pending[i] === render) {
                        pending[i] = pending[--this.numPending];
                    }
                }
            }
        }
        this.bindings[name] = undefined;
    }
    /**
     * Stop a binding listening to its value.
     */ stop({ value, onChange, stop }) {
        onChange && value.removeChangeSubscriber(onChange);
        stop?.();
    }
    /**
     * Bind a key to the subject, with the motion value it has, if any.
     */ bindValue(name, value) {
        this.bind ? this.bind(this.current, this, name, value) : this.set(name, value);
    }
    /**
     * Add a motion value and bind it to the subject, if there is one.
     * A value that starts undefined (it's read from the subject when it
     * animates) leaves the key's latest value in place.
     */ addValue(name, value) {
        if (value === this.values.get(name)) return;
        /**
         * Binding a value also keeps it and its latest value, so
         * that's only done here when there's no subject to bind to.
         */ if (this.current) return this.bindValue(name, value);
        this.unbind(name);
        this.values.set(name, value);
        const latest = value.get();
        if (latest !== undefined) this.latestValues[name] = latest;
    }
    /**
     * Remove a motion value and what binds it to the subject.
     */ removeValue(name) {
        this.unbind(name);
        this.values.delete(name);
        delete this.latestValues[name];
    }
    getValue(name, defaultValue) {
        let value = this.values.get(name);
        if (!value && defaultValue !== undefined) {
            value = (0, __TURBOPACK__imported__module__86427__1["f"])(defaultValue ?? this.getDefaultValue?.(name), {
                owner: this
            });
            this.addValue(name, value);
        }
        return value;
    }
    /**
     * The current value of a key, read from the subject if the node has
     * never been given one.
     */ readValue(name, target) {
        return this.latestValues[name] ?? (this.current && this.read?.(this.current, name, target));
    }
    queue(render) {
        const { pending, numPending } = this;
        for(let i = 0; i < numPending; i++){
            if (pending[i] === render) return;
        }
        pending[this.numPending++] = render;
    }
    /**
     * Have the node flushed in its step. `immediate`, so a flush asked
     * for by something else in the same step runs in this frame.
     */ requestFlush() {
        if (this.isScheduled) return;
        this.isScheduled = true;
        const { batch } = this;
        batch.nodes.length || this.step(batch.flush, false, true);
        batch.nodes.push(this);
    }
    schedule(render) {
        this.requestFlush();
        this.queue(render);
    }
    /**
     * Run the pending writes. Resetting the count first means a write
     * scheduled while flushing lands in the next frame, as with the
     * frameloop itself.
     */ flush() {
        this.isScheduled = false;
        if (this.isAllPending) {
            this.isAllPending = false;
            this.queueAll();
        }
        const { pending, numPending } = this;
        this.numPending = 0;
        for(let i = 0; i < numPending; i++)pending[i]();
    }
    /**
     * Queue every key that has a value, or with `test`, those it passes.
     * One that hasn't been read from the subject yet has nothing to
     * write, and writing first could change what is read.
     */ queueAll(test) {
        const { bindings, latestValues } = this;
        for(const name in bindings){
            const render = bindings[name]?.render;
            render && latestValues[name] !== undefined && (!test || test(name)) && this.queue(render);
        }
    }
    /**
     * Write every key now, e.g. so the subject can be measured.
     */ render() {
        if (!this.current) return;
        this.isAllPending = true;
        this.flush();
    }
    measureViewportBox() {
        return (0, __TURBOPACK__imported__module__30162__1["J"])();
    }
    getProps() {
        return noProps;
    }
}
/**
 * Detach every value from a node and return them, so another node can
 * take them over.
 */ function releaseNode(node) {
    const values = new Map(node.values);
    values.forEach((_, name)=>node.removeValue(name));
    node.shared = undefined;
    node.numPending = 0;
    node.isAllPending = false;
    return values;
}
;
;
function createEffect(addValue, { step, sync, nodes, ...options } = {}) {
    const own = new WeakMap();
    /**
     * A subject in a shared store can be owned by another effect's
     * node, which writes its keys differently. This effect then keeps
     * its own.
     */ const state = (subject)=>{
        const node = nodes?.get(subject);
        return node?.bind === addValue ? node : own.get(subject);
    };
    const getNode = (subject)=>{
        let node = state(subject);
        if (!node) {
            node = new MotionNode(step, sync);
            node.current = subject;
            node.bind = addValue;
            node.read = options.read;
            (nodes && !nodes.has(subject) ? nodes : own).set(subject, node);
        }
        return node;
    };
    const effect = (subject, values)=>{
        const node = getNode(subject);
        const subscriptions = [];
        for(const key in values){
            subscriptions.push(addValue(subject, node, key, values[key]));
        }
        return ()=>{
            for (const cancel of subscriptions)cancel();
        };
    };
    return Object.assign(effect, options, {
        get: (subject, key)=>state(subject)?.getValue(key),
        flush: (subject)=>state(subject)?.flush(),
        state,
        node: getNode
    });
}
;
;
;
;
;
;
function canSetAsProperty(element, name) {
    if (!(name in element)) return false;
    const descriptor = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(element), name) || Object.getOwnPropertyDescriptor(element, name);
    // Check if it has a setter
    return descriptor && typeof descriptor.set === "function";
}
/**
 * The function that writes `key` as an attribute.
 *
 * `name` is the attribute written when it differs from the key the value
 * is stored under, e.g. `attrX` -> `x`. Numbers take the attribute's
 * default unit (`x: 100` -> `"100px"`), as they do when key and name match.
 */ const getAttrRender = (element, { latestValues }, key, name = key)=>{
    const isProp = canSetAsProperty(element, name);
    if (!isProp && (name.startsWith("data") || name.startsWith("aria"))) {
        name = camelToDash(name);
    }
    const type = __TURBOPACK__imported__module__34929__2["f"][key] || __TURBOPACK__imported__module__34929__2["f"][name];
    /**
     * Set attribute directly via property if available
     */ return isProp ? ()=>{
        element[name] = (0, __TURBOPACK__imported__module__46124__1["f"])(latestValues[key], __TURBOPACK__imported__module__34929__2["f"][key]);
    } : ()=>{
        const v = (0, __TURBOPACK__imported__module__46124__1["f"])(latestValues[key], type);
        if (v === null || v === undefined) {
            element.removeAttribute(name);
        } else {
            element.setAttribute(name, String(v));
        }
    };
};
const addAttrValue = (element, state, key, value, name)=>state.set(key, value, getAttrRender(element, state, key, name));
const attrEffect = /*@__PURE__*/ createSelectorEffect(/*@__PURE__*/ createEffect(addAttrValue));
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/effects/style/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__39386__ = __turbopack_context__.i(39386);
var __TURBOPACK__imported__module__34474__1 = __TURBOPACK__imported__module__34474__;
var __TURBOPACK__imported__module__62118__ = __turbopack_context__.i(62118);
var __TURBOPACK__imported__module__81296__ = __turbopack_context__.i(81296);
var __TURBOPACK__imported__module__68545__1 = __TURBOPACK__imported__module__68545__;
var __TURBOPACK__imported__module__57788__4 = __TURBOPACK__imported__module__57788__;
var __TURBOPACK__imported__module__89026__ = __turbopack_context__.i(89026);
var __TURBOPACK__imported__module__34929__3 = __TURBOPACK__imported__module__34929__;
var __TURBOPACK__imported__module__65091__ = __turbopack_context__.i(65091);
var __TURBOPACK__imported__module__46124__2 = __TURBOPACK__imported__module__46124__;
var __TURBOPACK__imported__module__44618__ = __turbopack_context__.i(44618);
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/**
 * A write function every key of a kind shares, e.g. each independent
 * transform writes `transform`. Made once per node.
 */ const sharedRender = (node, name, create)=>{
    const shared = node.shared || (node.shared = {});
    if (!shared[name]) (shared[name] = create()).shared = true;
    return shared[name];
};
/**
 * SVG lengths that are CSS properties. Written as attributes they stay
 * unitless, but as styles they need a unit: Firefox drops `cx: 10`.
 */ const svgLengths = {
    cx: __TURBOPACK__imported__module__65091__["L"],
    cy: __TURBOPACK__imported__module__65091__["L"],
    r: __TURBOPACK__imported__module__65091__["L"],
    rx: __TURBOPACK__imported__module__65091__["L"],
    ry: __TURBOPACK__imported__module__65091__["L"]
};
/**
 * A latest value in its default unit, e.g. `originX: 50` -> `"50%"`.
 */ const styleValue = (node, key)=>(0, __TURBOPACK__imported__module__46124__2["f"])(node.latestValues[key], __TURBOPACK__imported__module__34929__3["f"][key] || svgLengths[key]);
/**
 * The transforms record a transformTemplate is given. Without a
 * template nothing is written to it.
 */ const noTemplateTransforms = {};
/**
 * The function that writes `transform` from the node's independent
 * transforms (`x`, `scale` etc).
 */ const getTransformRender = (element, node, key)=>{
    const render = sharedRender(node, "transform", ()=>{
        /**
         * The transforms bound to this node, in the order they're
         * written, so each write visits these rather than every
         * transform there is. A component can also set a latest value
         * without binding it, so it visits them all.
         */ const keys = [];
        const order = node.scheduleRender ? undefined : keys;
        const { style } = element;
        /**
         * An SVG element's transforms are relative to its own box, with
         * the origin at its centre, as an HTML element's are.
         */ const isSVG = element.ownerSVGElement !== undefined && element.tagName !== "svg";
        const render = ()=>{
            __TURBOPACK__imported__module__39386__["Q"].get(element)?.check();
            const { latestValues } = node;
            /**
             * A `transform` value is written as any other style, and
             * takes the place of one built from independent
             * transforms.
             */ if (latestValues.transform) return;
            const { transformTemplate } = node.getProps();
            const transform = (0, __TURBOPACK__imported__module__68545__1["n"])(latestValues, transformTemplate ? {} : noTemplateTransforms, transformTemplate, order);
            /**
             * Passing through its defaults mid-animation, a transform
             * is kept, as none would stop the element being a
             * containing block, and starting again changes layout
             * each time. Once it ends, none is written.
             */ const isHeld = transform === "none" && style.transform && style.transform !== "none" && keys.some((key)=>node.values?.get(key)?.isAnimating());
            style.transform = isHeld ? "translateX(0px)" : transform;
            /**
             * An animation can end without writing again, e.g. a
             * WAAPI one that sets its final value before it completes.
             * Check again next frame, so none is written once it ends.
             */ isHeld && node.schedule?.(render);
            if (isSVG) {
                style.transformOrigin || (style.transformOrigin = "50% 50%");
                style.transformBox || (style.transformBox = latestValues.transformBox || node.getProps().style?.transformBox || "fill-box");
            }
        };
        render.keys = keys;
        return render;
    });
    /**
     * Keep the bound transforms in the order they're written.
     */ const { keys } = render;
    const order = key ? __TURBOPACK__imported__module__57788__4["$"].indexOf(key) : -1;
    if (order >= 0 && !keys.includes(key)) {
        let i = keys.length;
        while(i && __TURBOPACK__imported__module__57788__4["$"].indexOf(keys[i - 1]) > order)i--;
        keys.splice(i, 0, key);
    }
    return render;
};
/**
 * The function that writes `key` to an element's style.
 */ const getStyleRender = (element, node, key)=>__TURBOPACK__imported__module__57788__4["P"].has(key) ? getTransformRender(element, node, key) : key.startsWith("origin") ? sharedRender(node, "origin", ()=>()=>{
            element.style.transformOrigin = `${styleValue(node, "originX") ?? "50%"} ${styleValue(node, "originY") ?? "50%"} ${styleValue(node, "originZ") ?? 0}`;
        }) : getValueRender(element, node, key);
/**
 * The function that writes a style or a CSS variable.
 */ const getValueRender = (element, node, key)=>{
    /**
     * A style animating on the main thread repaints the element every
     * frame. Count it, as with too many such elements, transforms cost
     * less on the main thread than on the compositor. A CSS variable is
     * never composited.
     */ const isComposited = __TURBOPACK__imported__module__62118__["f"].has(key);
    return ()=>{
        if (!isComposited) {
            const value = node.values?.get(key);
            value?.isAnimating() && __TURBOPACK__imported__module__39386__["a"].mark?.(element, value);
        }
        (0, __TURBOPACK__imported__module__44618__["G"])(element, key, styleValue(node, key));
    };
};
const addStyleValue = (element, node, key, value)=>node.set(key, value, getStyleRender(element, node, key));
const isStyleSubject = (subject)=>isHTMLElement(subject) || (0, __TURBOPACK__imported__module__89026__["f"])(subject);
/**
 * Reads the current value of a style from the element, as the initial
 * keyframe when `animate()` targets an element via this effect. Transforms
 * are parsed out of the computed matrix; everything else is the computed
 * style. Units aren't converted to match the target keyframes. A style
 * the browser can't report is 0, as a VisualElement reports it.
 */ const readStyleValue = (element, key)=>{
    if (__TURBOPACK__imported__module__57788__4["P"].has(key)) {
        return (0, __TURBOPACK__imported__module__81296__["o"])(element, key);
    }
    const computedStyle = getComputedStyle(element);
    const value = (0, __TURBOPACK__imported__module__34474__1["f"])(key) ? computedStyle.getPropertyValue(key) : computedStyle[key];
    return typeof value === "string" && value.trim() || 0;
};
/**
 * The per-element effect `animate()` binds through, so HTML values share
 * a node with a direct `styleEffect()` call and with the element's motion
 * component, if it has one. The exported `styleEffect` is this wrapped to
 * also accept selectors. `animate()` attaches the `test` and `read` hooks
 * (see animation/animate/element.ts), so a `styleEffect()` import alone
 * doesn't bundle the computed-style readers.
 */ const styleSubjectEffect = /*@__PURE__*/ createEffect(addStyleValue, {
    nodes: nodeStore
});
const styleEffect = /*@__PURE__*/ createSelectorEffect(styleSubjectEffect);
;
;
;
;
;
;
;
;
;
;
;
/**
 * Whether `key` is written to an SVG element's style whatever the
 * browser supports as a CSS property.
 */ const isSVGStyle = (key)=>__TURBOPACK__imported__module__57788__3["P"].has(key) || key.startsWith("origin") || (0, __TURBOPACK__imported__module__34474__["f"])(key);
/**
 * The function that writes `key` to an SVG element. It's a style if the
 * browser has it as a CSS property, and an attribute otherwise.
 */ const getSVGValueRender = (element, node, key)=>{
    const { latestValues } = node;
    /**
     * pathLength, pathSpacing and pathOffset are a dash pattern on a
     * path normalised to a length of 1. Unitless, as Safari scales px
     * values when the page is zoomed.
     */ if (key.startsWith("path") && !__TURBOPACK__imported__module__57788__3["P"].has(key)) {
        return key === "pathOffset" ? ()=>{
            element.setAttribute("pathLength", "1");
            element.setAttribute("stroke-dashoffset", `${-latestValues.pathOffset}`);
        } : sharedRender(node, "dash", ()=>()=>{
                const { pathLength = 1, pathSpacing } = latestValues;
                element.setAttribute("pathLength", "1");
                element.setAttribute("stroke-dasharray", `${pathLength} ${pathSpacing ?? 1 - Number(pathLength)}`);
            });
    }
    if (key.startsWith("attr")) {
        return getAttrRender(element, node, key, convertAttrKey(key));
    }
    if (key === "d") {
        /**
         * `d` is a CSS property in Chrome and Firefox, but only as
         * `path(...)`, so path data goes to the attribute, taken out of
         * `path(...)` if it's written that way. Path data itself has no
         * quotes or brackets.
         */ return ()=>{
            const d = latestValues.d?.replace(/path\(|["')]/g, "");
            d === undefined ? element.removeAttribute(key) : element.setAttribute(key, d);
        };
    }
    /**
     * Transforms and origins aren't CSS properties (bar `x`/`y` in some
     * browsers), so check them by name rather than `key in element.style`.
     * `offset` is a CSS property for motion paths, but on a gradient
     * stop it's the attribute.
     */ return (isSVGStyle(key) || key in element.style && !(key === "offset" && element.tagName === "stop") ? getStyleRender : getAttrRender)(element, node, key);
};
const addSVGValue = (element, node, key, value)=>node.set(key, value, getSVGValueRender(element, node, key));
/**
 * Reads the current value of `key` from an SVG element as the origin of
 * an animation: transforms start from their defaults, CSS variables and
 * the few CSS-only properties come from computed style, falling back to
 * the attribute when that's empty (e.g. the element isn't rendered), and
 * everything else is read from the attribute, dash-cased (`strokeWidth`
 * -> `stroke-width`) or, failing that, as written (`baseFrequency`).
 */ const readSVGValue = (element, key)=>{
    if (__TURBOPACK__imported__module__57788__3["P"].has(key)) {
        return __TURBOPACK__imported__module__34929__1["f"][key]?.default || 0;
    }
    if ((0, __TURBOPACK__imported__module__34474__["f"])(key) || cssStyleProperties.includes(key)) {
        return readStyleValue(element, key) || element.getAttribute(camelToDash(key)) || 0;
    }
    key = convertAttrKey(key);
    return element.getAttribute(camelToDash(key)) ?? element.getAttribute(key) ?? undefined;
};
/**
 * The per-element effect `animate()` binds through, so SVG values share
 * a node with a direct `svgEffect()` call. `animate()` attaches the `test`
 * and `read` hooks, as for the style effect.
 */ const svgSubjectEffect = /*@__PURE__*/ createEffect(addSVGValue, {
    nodes: nodeStore
});
const svgEffect = /*@__PURE__*/ createSelectorEffect(svgSubjectEffect);
function convertAttrKey(key) {
    return key.replace(/^attr([A-Z])/, (_, firstChar)=>firstChar.toLowerCase());
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/dom/DOMVisualElement.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__83411__1 = __TURBOPACK__imported__module__83411__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/dimensions.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/auto.mjs [app-client] (ecmascript)
;
/**
 * ValueType for "auto"
 */ const auto = {
    test: (v)=>v === "auto",
    parse: (v)=>v
};
;
var __TURBOPACK__imported__module__76307__ = __turbopack_context__.i(76307);
var __TURBOPACK__imported__module__65091__1 = __TURBOPACK__imported__module__65091__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/test.mjs [app-client] (ecmascript)
;
/**
 * Tests a provided value against a ValueType
 */ const testValueType = (v)=>(type)=>type.test(v);
;
;
;
;
;
/**
 * A list of value types commonly used for dimensions
 */ const dimensionValueTypes = [
    __TURBOPACK__imported__module__76307__["H"],
    __TURBOPACK__imported__module__65091__1["L"],
    __TURBOPACK__imported__module__65091__1["U"],
    __TURBOPACK__imported__module__65091__1["b"],
    __TURBOPACK__imported__module__65091__1["$"],
    __TURBOPACK__imported__module__65091__1["a"],
    auto
];
/**
 * Tests a dimensional value against the list of dimension ValueTypes
 */ const findDimensionValueType = (v)=>dimensionValueTypes.find(testValueType(v));
;
var __TURBOPACK__imported__module__84015__ = __turbopack_context__.i(84015);
var __TURBOPACK__imported__module__19928__1 = __TURBOPACK__imported__module__19928__;
var __TURBOPACK__imported__module__21012__ = __turbopack_context__.i(21012);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__47507__ = __turbopack_context__.i(47507);
;
function isNone(value) {
    if (typeof value === "number") {
        return value === 0;
    } else if (value !== null) {
        return value === "none" || value === "0" || (0, __TURBOPACK__imported__module__47507__["f"])(value);
    } else {
        return true;
    }
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__69577__ = __turbopack_context__.i(69577);
var __TURBOPACK__imported__module__75554__ = __turbopack_context__.i(75554);
;
;
/**
 * If we encounter keyframes like "none" or "0" and we also have keyframes like
 * "#fff" or "200px 200px" we want to find a keyframe to serve as a template for
 * the "none" keyframes. In this case "#fff" or "200px 200px" - then these get turned into
 * zero equivalents, i.e. "#fff0" or "0px 0px".
 */ const invalidTemplates = new Set([
    "auto",
    "none",
    "0"
]);
function makeNoneKeyframesAnimatable(unresolvedKeyframes, noneKeyframeIndexes, name) {
    let i = 0;
    let animatableTemplate = undefined;
    while(i < unresolvedKeyframes.length && !animatableTemplate){
        const keyframe = unresolvedKeyframes[i];
        if (typeof keyframe === "string" && !invalidTemplates.has(keyframe) && (0, __TURBOPACK__imported__module__69577__["T"])(keyframe)) {
            animatableTemplate = unresolvedKeyframes[i];
        }
        i++;
    }
    if (animatableTemplate && name) {
        for (const noneIndex of noneKeyframeIndexes){
            /**
             * A zero-valued template like "0%" is already its own
             * animatable none, so there's nothing to derive.
             */ if (unresolvedKeyframes[noneIndex] === animatableTemplate) continue;
            unresolvedKeyframes[noneIndex] = (0, __TURBOPACK__imported__module__75554__["f"])(name, animatableTemplate);
        }
    }
}
;
var __TURBOPACK__imported__module__44493__ = __turbopack_context__.i(44493);
;
;
;
;
;
;
;
;
class DOMKeyframesResolver extends __TURBOPACK__imported__module__21012__["p"] {
    /**
     * Passes isAsync to the base constructor rather than setting it as a
     * class field, which would compile to a constructor that spreads
     * `arguments` into super(). That spread is slow in the interpreter,
     * and animate() constructs one resolver per value.
     */ constructor(unresolvedKeyframes, onComplete, name, motionValue, element){
        super(unresolvedKeyframes, onComplete, name, motionValue, element, true);
    }
    /**
     * Keyframes that don't need reading from the DOM, or measuring,
     * resolve straight away rather than in the frame loop's batched read.
     */ scheduleResolve() {
        if (this.canReadNow()) {
            this.readKeyframes();
            if (!this.needsMeasurement) return this.complete();
        }
        super.scheduleResolve();
    }
    canReadNow() {
        const { unresolvedKeyframes, element, motionValue } = this;
        const origin = unresolvedKeyframes[0] ?? motionValue?.get();
        if (!element?.current || origin === undefined) return false;
        for(let i = 0; i < unresolvedKeyframes.length; i++){
            if ((0, __TURBOPACK__imported__module__19928__1["t"])(i ? unresolvedKeyframes[i] : origin)) {
                return false;
            }
        }
        return true;
    }
    readKeyframes() {
        const { unresolvedKeyframes, element, name } = this;
        if (!element?.current) return;
        super.readKeyframes();
        /**
         * If any keyframe is a CSS variable, we need to find its value by sampling the element
         */ for(let i = 0; i < unresolvedKeyframes.length; i++){
            let keyframe = unresolvedKeyframes[i];
            if (typeof keyframe === "string") {
                keyframe = keyframe.trim();
                if ((0, __TURBOPACK__imported__module__19928__1["u"])(keyframe)) {
                    const resolved = (0, __TURBOPACK__imported__module__84015__["f"])(keyframe, element.current);
                    if (resolved !== undefined) {
                        unresolvedKeyframes[i] = resolved;
                    }
                    if (i === unresolvedKeyframes.length - 1) {
                        this.finalKeyframe = keyframe;
                    }
                }
            }
        }
        /**
         * Resolve "none" values. We do this potentially twice - once before and once after measuring keyframes.
         * This could be seen as inefficient but it's a trade-off to avoid measurements in more situations, which
         * have a far bigger performance impact.
         */ this.resolveNoneKeyframes();
        /**
         * Check to see if unit type has changed. If so schedule jobs that will
         * temporarily set styles to the destination keyframes.
         * Skip if we have more than two keyframes or this isn't a positional value.
         * TODO: We can throw if there are multiple keyframes and the value type changes.
         */ if (!positionalKeys.has(name) || unresolvedKeyframes.length !== 2) {
            return;
        }
        const [origin, target] = unresolvedKeyframes;
        // Two numbers share a unit, so skip the value type search.
        if (typeof origin === "number" && typeof target === "number") return;
        const originType = findDimensionValueType(origin);
        const targetType = findDimensionValueType(target);
        /**
         * If one keyframe contains embedded CSS variables (e.g. in calc()) and the other
         * doesn't, we need to measure to convert to pixels. This handles GitHub issue #3410.
         */ const originHasVar = (0, __TURBOPACK__imported__module__19928__1["t"])(origin);
        const targetHasVar = (0, __TURBOPACK__imported__module__19928__1["t"])(target);
        if (originHasVar !== targetHasVar && __TURBOPACK__imported__module__44493__["k"][name]) {
            this.needsMeasurement = true;
            return;
        }
        /**
         * Either we don't recognise these value types or we can animate between them.
         */ if (originType === targetType) return;
        /**
         * If both values are numbers or pixels, we can animate between them by
         * converting them to numbers.
         */ if ((0, __TURBOPACK__imported__module__44493__["D"])(originType) && (0, __TURBOPACK__imported__module__44493__["D"])(targetType)) {
            for(let i = 0; i < unresolvedKeyframes.length; i++){
                const value = unresolvedKeyframes[i];
                if (typeof value === "string") {
                    unresolvedKeyframes[i] = parseFloat(value);
                }
            }
        } else if (__TURBOPACK__imported__module__44493__["k"][name]) {
            /**
             * Else, the only way to resolve this is by measuring the element.
             */ this.needsMeasurement = true;
        }
    }
    resolveNoneKeyframes() {
        const { unresolvedKeyframes, name } = this;
        const noneKeyframeIndexes = [];
        for(let i = 0; i < unresolvedKeyframes.length; i++){
            if (unresolvedKeyframes[i] === null || isNone(unresolvedKeyframes[i])) {
                noneKeyframeIndexes.push(i);
            }
        }
        if (noneKeyframeIndexes.length) {
            makeNoneKeyframesAnimatable(unresolvedKeyframes, noneKeyframeIndexes, name);
        }
    }
    measure() {
        const { element, name } = this;
        return __TURBOPACK__imported__module__44493__["k"][name](window.getComputedStyle(element.current), ()=>element.measureViewportBox());
    }
    measureInitialState() {
        const { element, unresolvedKeyframes, name } = this;
        if (!element?.current) return;
        if (name === "height") this.suspendedScrollY = window.pageYOffset;
        this.measuredOrigin = this.measure();
        unresolvedKeyframes[0] = this.measuredOrigin;
        // Set final key frame to measure after next render
        const measureKeyframe = unresolvedKeyframes[unresolvedKeyframes.length - 1];
        if (measureKeyframe !== undefined) {
            this.motionValue?.jump(measureKeyframe, false);
        }
    }
    measureEndState() {
        const { element, unresolvedKeyframes } = this;
        if (!element?.current) return;
        this.motionValue?.jump(this.measuredOrigin, false);
        const finalKeyframeIndex = unresolvedKeyframes.length - 1;
        const finalKeyframe = unresolvedKeyframes[finalKeyframeIndex];
        unresolvedKeyframes[finalKeyframeIndex] = this.measure();
        if (finalKeyframe !== null && this.finalKeyframe === undefined) {
            this.finalKeyframe = finalKeyframe;
        }
        this.resolveNoneKeyframes();
    }
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/VisualElement.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__72590__ = __turbopack_context__.i(72590);
var __TURBOPACK__imported__module__47507__1 = __TURBOPACK__imported__module__47507__;
var __TURBOPACK__imported__module__70596__ = __turbopack_context__.i(70596);
var __TURBOPACK__imported__module__62118__1 = __TURBOPACK__imported__module__62118__;
var __TURBOPACK__imported__module__39386__1 = __TURBOPACK__imported__module__39386__;
var __TURBOPACK__imported__module__60140__ = __turbopack_context__.i(60140);
var __TURBOPACK__imported__module__30162__2 = __TURBOPACK__imported__module__30162__;
var __TURBOPACK__imported__module__69577__1 = __TURBOPACK__imported__module__69577__;
var __TURBOPACK__imported__module__75554__1 = __TURBOPACK__imported__module__75554__;
var __TURBOPACK__imported__module__83411__2 = __TURBOPACK__imported__module__83411__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/is-controlling-variants.mjs [app-client] (ecmascript)
;
;
;
;
function isControllingVariants(props) {
    if (isAnimationControls(props.animate)) return true;
    for(let i = 0; i < variantProps.length; i++){
        if (isVariantLabel(props[variantProps[i]])) {
            return true;
        }
    }
    return false;
}
function isVariantNode(props) {
    return Boolean(props.variants || isControllingVariants(props));
}
;
var __TURBOPACK__imported__module__57788__5 = __TURBOPACK__imported__module__57788__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/motion-values.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__86427__2 = __TURBOPACK__imported__module__86427__;
var __TURBOPACK__imported__module__83411__3 = __TURBOPACK__imported__module__83411__;
;
;
/**
 * Updates motion values from props changes.
 * Uses `any` type for element to avoid circular dependencies with VisualElement.
 */ function updateMotionValuesFromProps(element, next, prev) {
    for(const key in next){
        const nextValue = next[key];
        const prevValue = prev[key];
        if ((0, __TURBOPACK__imported__module__83411__3["f"])(nextValue)) {
            /**
             * If this is a motion value found in props or style, we want to add it
             * to our visual element's motion value map.
             */ element.addValue(key, nextValue);
        } else if ((0, __TURBOPACK__imported__module__83411__3["f"])(prevValue)) {
            /**
             * If we're swapping from a motion value to a static value,
             * create a new motion value from that
             */ element.addValue(key, (0, __TURBOPACK__imported__module__86427__2["f"])(nextValue, {
                owner: element
            }));
        } else if (prevValue !== nextValue) {
            /**
             * If this is a flat value that has changed, update the motion value
             * or create one if it doesn't exist. We only want to do this if we're
             * not handling the value with our animation state.
             */ if (element.hasValue(key)) {
                const existingValue = element.getValue(key);
                if (existingValue.liveStyle === true) {
                    existingValue.jump(nextValue);
                } else if (!existingValue.hasAnimated) {
                    existingValue.set(nextValue);
                }
            } else {
                const latestValue = element.getStaticValue(key);
                element.addValue(key, (0, __TURBOPACK__imported__module__86427__2["f"])(latestValue !== undefined ? latestValue : nextValue, {
                    owner: element
                }));
            }
        }
    }
    // Handle removed values
    for(const key in prev){
        if (next[key] === undefined) element.removeValue(key);
    }
    return next;
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/reduced-motion/index.mjs [app-client] (ecmascript) <locals>
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs [app-client] (ecmascript)
;
// Does this device prefer reduced motion? Returns `null` server-side.
const prefersReducedMotion = {
    current: null
};
const hasReducedMotionListener = {
    current: false
};
;
;
const isBrowser2 = typeof window !== "undefined";
function initPrefersReducedMotion() {
    hasReducedMotionListener.current = true;
    if (!isBrowser2) return;
    if (window.matchMedia) {
        const motionMediaQuery = window.matchMedia("(prefers-reduced-motion)");
        const setReducedMotionPreferences = ()=>prefersReducedMotion.current = motionMediaQuery.matches;
        motionMediaQuery.addEventListener("change", setReducedMotionPreferences);
        setReducedMotionPreferences();
    } else {
        prefersReducedMotion.current = false;
    }
}
;
var __TURBOPACK__imported__module__87022__4 = __TURBOPACK__imported__module__87022__;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const propEventHandlers = [
    "AnimationStart",
    "AnimationComplete",
    "Update",
    "BeforeLayoutMeasure",
    "LayoutMeasure",
    "LayoutAnimationStart",
    "LayoutAnimationComplete"
];
/**
 * A VisualElement is the MotionNode of a component: it adds the props,
 * variants, features and presence that a framework drives a subject
 * with. Its values are stored and written by MotionNode.
 */ class VisualElement extends MotionNode {
    /**
     * This method takes React props and returns found MotionValues. For example, HTML
     * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
     *
     * This isn't an abstract method as it needs calling in the constructor, but it is
     * intended to be one.
     */ scrapeMotionValuesFromProps(_props, _prevProps, _visualElement) {
        return {};
    }
    constructor({ parent, props, presenceContext, reducedMotionConfig, skipAnimations, blockInitialAnimation, visualState }, options = {}){
        super();
        /**
         * A set containing references to this VisualElement's children.
         */ this.children = new Set();
        /**
         * Decides whether this VisualElement should animate in reduced motion
         * mode.
         *
         * TODO: This is currently set on every individual VisualElement but feels
         * like it could be set globally.
         */ this.shouldReduceMotion = null;
        /**
         * Decides whether animations should be skipped for this VisualElement.
         * Useful for E2E tests and visual regression testing.
         */ this.shouldSkipAnimations = false;
        /**
         * Cleanup functions for active features (hover/tap/exit etc)
         */ this.features = {};
        /**
         * A reference to the previously-provided motion values as returned
         * from scrapeMotionValuesFromProps. We use the keys in here to determine
         * if any motion values need to be removed after props are updated.
         */ this.prevMotionValues = {};
        /**
         * An object containing a SubscriptionManager for each active event.
         */ this.events = {};
        /**
         * An object containing an unsubscribe function for each prop event subscription.
         * For example, every "Update" event can have multiple subscribers via
         * VisualElement.on(), but only one of those can be defined via the onUpdate prop.
         */ this.propEventSubscriptions = {};
        /**
         * Schedule every key to be written in the next frame. Before mount
         * there's nothing to write to, and the component's first styles
         * are rendered from its latest values.
         */ this.scheduleRender = ()=>{
            if (!this.current) return;
            this.requestFlush();
            this.isAllPending = true;
        };
        this.notifyUpdate = ()=>this.notify("Update", this.latestValues);
        this.renderNow = ()=>this.render();
        const { latestValues, motionValues } = visualState;
        this.latestValues = latestValues;
        this.baseTarget = {
            ...latestValues
        };
        this.initialValues = props.initial ? {
            ...latestValues
        } : {};
        this.parent = parent;
        this.props = props;
        this.presenceContext = presenceContext;
        this.depth = parent ? parent.depth + 1 : 0;
        this.reducedMotionConfig = reducedMotionConfig;
        this.skipAnimationsConfig = skipAnimations;
        this.options = options;
        this.blockInitialAnimation = Boolean(blockInitialAnimation);
        this.isControllingVariants = isControllingVariants(props);
        this.isVariantNode = isVariantNode(props);
        if (this.isVariantNode) {
            this.variantChildren = new Set();
        }
        this.manuallyAnimateOnMount = Boolean(parent && parent.current);
        /**
         * Any motion values that are provided to the element when created
         * aren't yet bound to the element, as this would technically be impure.
         * However, we iterate through the motion values and set them to the
         * initial values for this component.
         *
         * TODO: This is impure and we should look at changing this to run on mount.
         * Doing so will break some tests but this isn't necessarily a breaking change,
         * more a reflection of the test.
         */ const initialMotionValues = this.scrapeMotionValuesFromProps(props, {}, this);
        for(const key in initialMotionValues){
            const value = initialMotionValues[key];
            if (key !== "willChange" && latestValues[key] !== undefined && (0, __TURBOPACK__imported__module__83411__2["f"])(value)) {
                /**
                 * A node made after the first render (features loaded
                 * lazily) keeps a value that has changed since (#4160).
                 */ motionValues && value.get() !== motionValues[key] ? latestValues[key] = value.get() : value.set(latestValues[key]);
            }
        }
    }
    mount(instance) {
        /**
         * If this element has been mounted before (e.g. after a Suspense
         * unmount/remount), reset motion values to their initial state
         * so animations replay correctly from initial → animate, unless
         * the presence asks to keep them or the element is only shown
         * again to exit (#4049).
         */ const presence = this.presenceContext;
        if (this.hasBeenMounted && presence?.isPresent !== false && !presence?.keepValuesOnRemount) {
            for(const key in this.initialValues){
                this.values.get(key)?.jump(this.initialValues[key]);
                this.latestValues[key] = this.initialValues[key];
            }
        }
        this.current = instance;
        nodeStore.set(instance, this);
        this.projection?.instance || this.projection?.mount(instance);
        /**
         * Join the closest variant node above, so its variant changes
         * propagate here, unless inherit={false} cuts the chain.
         */ if (this.isVariantNode && !this.isControllingVariants) {
            let node = this;
            do node = node.props.inherit !== false && node.parent;
            while (node && !node.isVariantNode)
            if (node) {
                const { variantChildren } = node;
                variantChildren.add(this);
                this.removeFromVariantTree = ()=>variantChildren.delete(this);
            }
        }
        this.values.forEach((value, key)=>this.bindValue(key, value));
        /**
         * A subject that's shown again can be showing anything.
         */ this.hasBeenMounted && this.scheduleRender();
        /**
         * Determine reduced motion preference. Only initialize the matchMedia
         * listener if we actually need the dynamic value (i.e., when config
         * is neither "never" nor "always").
         */ const { reducedMotionConfig } = this;
        this.shouldReduceMotion = reducedMotionConfig !== "never" && (reducedMotionConfig === "always" || (hasReducedMotionListener.current || initPrefersReducedMotion(), prefersReducedMotion.current));
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        /**
         * Set whether animations should be skipped based on the config.
         */ this.shouldSkipAnimations = this.skipAnimationsConfig ?? false;
        this.parent?.addChild(this);
        this.update(this.props, this.presenceContext);
        this.hasBeenMounted = true;
    }
    unmount() {
        this.projection?.unmount();
        (0, __TURBOPACK__imported__module__87022__4["Y"])(this.notifyUpdate);
        /**
         * Stop listening to every value, keeping the values themselves,
         * as the subject may come back.
         */ for(const key in this.bindings){
            const binding = this.bindings[key];
            binding && this.stop(binding);
        }
        this.bindings = {};
        this.shared = undefined;
        this.numPending = 0;
        this.isAllPending = false;
        this.removeFromVariantTree?.();
        this.parent?.removeChild(this);
        for(const key in this.events){
            this.events[key].clear();
        }
        for(const key in this.features){
            const feature = this.features[key];
            if (feature) {
                feature.unmount();
                feature.isMounted = false;
            }
        }
        this.current = null;
    }
    addChild(child) {
        this.children.add(child);
        (this.enteringChildren || (this.enteringChildren = new Set())).add(child);
    }
    removeChild(child) {
        this.children.delete(child);
        this.enteringChildren?.delete(child);
    }
    bindValue(key, value) {
        const accelerate = value?.accelerate;
        if (accelerate?.bind && __TURBOPACK__imported__module__62118__1["f"].has(key) && this.current instanceof HTMLElement) {
            this.unbind(key);
            this.values.set(key, value);
            const latest = value.get();
            if (latest !== undefined) this.latestValues[key] = latest;
            this.bindings[key] = {
                stop: accelerate.bind(this.current, key, accelerate)
            };
            return;
        }
        /**
         * The framework renders a value it binds, and one made to
         * animate starts from what the subject shows.
         */ this.isSilent = true;
        super.bindValue(key, value);
        this.isSilent = false;
        if (value && typeof window !== "undefined" && window.MotionCheckAppearSync) {
            const binding = this.bindings[key];
            if (binding) {
                const { stop } = binding;
                const removeSyncCheck = window.MotionCheckAppearSync(this, key, value);
                binding.stop = ()=>{
                    stop?.();
                    removeSyncCheck?.();
                };
            }
        }
    }
    hasValue(key) {
        return this.values.has(key);
    }
    getStaticValue(key) {
        return this.latestValues[key];
    }
    /**
     * Set the latest value of a key without a motion value. It's written
     * by the next render.
     */ setStaticValue(key, value) {
        this.latestValues[key] = value;
    }
    /**
     * Keys that have a latest value but no motion value are bound when
     * they're first rendered.
     */ queueAll(test) {
        if (!test) {
            for(const key in this.latestValues){
                this.bindings[key] || this.bindValue(key);
            }
        }
        super.queueAll(test);
    }
    onChange(key) {
        this.props.onUpdate && __TURBOPACK__imported__module__87022__4["y"].preRender(this.notifyUpdate);
        if (this.projection && __TURBOPACK__imported__module__57788__5["P"].has(key)) {
            this.projection.isTransformDirty = true;
        }
    }
    sortNodePosition(other) {
        /**
         * If either node isn't mounted, or they aren't even of the same type,
         * we can't compare their document order.
         */ if (!this.current || !other.current || !this.sortInstanceNodePosition || this.type !== other.type) {
            return 0;
        }
        return this.sortInstanceNodePosition(this.current, other.current);
    }
    updateFeatures() {
        let key = "animation";
        for(key in featureDefinitions){
            const featureDefinition = featureDefinitions[key];
            if (!featureDefinition) continue;
            const { isEnabled, Feature: FeatureConstructor } = featureDefinition;
            /**
             * If this feature is enabled but not active, make a new instance.
             */ if (!this.features[key] && FeatureConstructor && isEnabled(this.props)) {
                this.features[key] = new FeatureConstructor(this);
            }
            /**
             * If we have a feature, mount or update it.
             */ if (this.features[key]) {
                const feature = this.features[key];
                if (feature.isMounted) {
                    feature.update();
                } else {
                    feature.mount();
                    feature.isMounted = true;
                }
            }
        }
    }
    /**
     * Measure the current viewport box with or without transforms.
     * Only measures axis-aligned boxes, rotate and skew must be manually
     * removed with a re-render to work.
     */ measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : (0, __TURBOPACK__imported__module__30162__2["J"])();
    }
    /**
     * Update the provided props. Ensure any newly-added motion values are
     * added to our map, old ones removed, and listeners updated.
     */ update(props, presenceContext) {
        const { transformTemplate, onUpdate } = this.props;
        /**
         * Queued now, while the node still has the old props, so a
         * transformTemplate that is removed is written over.
         */ if ((props.transformTemplate || transformTemplate) && this.current) {
            this.requestFlush();
            this.queueAll();
        }
        /**
         * Transforms on the compositor can't use a new transformTemplate
         * or onUpdate, so move them to the main thread.
         */ if (props.transformTemplate && !transformTemplate || props.onUpdate && !onUpdate) {
            __TURBOPACK__imported__module__39386__1["Q"].get(this.current)?.demote();
        }
        this.prevProps = this.props;
        this.props = props;
        this.prevPresenceContext = this.presenceContext;
        this.presenceContext = presenceContext;
        /**
         * Update prop event handlers ie onAnimationStart, onAnimationComplete
         */ for(let i = 0; i < propEventHandlers.length; i++){
            const key = propEventHandlers[i];
            const listener = props["on" + key];
            /**
             * Replaced rather than deleted, as delete is slow even when
             * there's nothing to remove.
             */ this.propEventSubscriptions[key]?.();
            this.propEventSubscriptions[key] = listener ? this.on(key, listener) : undefined;
        }
        this.prevMotionValues = updateMotionValuesFromProps(this, this.scrapeMotionValuesFromProps(props, this.prevProps || {}, this), this.prevMotionValues);
        this.handleChildMotionValue?.();
    }
    getProps() {
        return this.props;
    }
    /**
     * Returns the variant definition with a given name.
     */ getVariant(name) {
        return this.props.variants?.[name];
    }
    /**
     * Returns the defined default transition on this component.
     */ getDefaultTransition() {
        return this.props.transition;
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint;
    }
    getValue(key, defaultValue) {
        return this.props.values?.[key] || super.getValue(key, defaultValue);
    }
    /**
     * If we're trying to animate to a previously unencountered value,
     * we need to check for it in our state and as a last resort read it
     * directly from the instance (which might have performance implications).
     */ readValue(key, target) {
        let value = this.latestValues[key] !== undefined || !this.current ? this.latestValues[key] : this.getBaseTargetFromProps(this.props, key) ?? this.readValueFromInstance(this.current, key, this.options);
        if (value !== undefined && value !== null) {
            if (typeof value === "string" && ((0, __TURBOPACK__imported__module__72590__["f"])(value) || (0, __TURBOPACK__imported__module__47507__1["f"])(value))) {
                // If this is a number read as a string, ie "0" or "200", convert it to a number
                value = parseFloat(value);
            } else if (/**
             * If the value as read isn't animatable (e.g. "none") but
             * the target is, derive an animatable none from the target.
             * A value is animatable if it's a number or contains a
             * number or color, which is cheaper to check than trying
             * every value type in turn.
             */ typeof value !== "number" && !__TURBOPACK__imported__module__69577__1["u"].test(value) && __TURBOPACK__imported__module__69577__1["u"].test(target)) {
                value = (0, __TURBOPACK__imported__module__75554__1["f"])(key, target);
            }
            this.setBaseTarget(key, (0, __TURBOPACK__imported__module__83411__2["f"])(value) ? value.get() : value);
        }
        return (0, __TURBOPACK__imported__module__83411__2["f"])(value) ? value.get() : value;
    }
    /**
     * Set the base target to later animate back to. This is currently
     * only hydrated on creation and when we first read a value.
     */ setBaseTarget(key, value) {
        this.baseTarget[key] = value;
    }
    on(eventName, callback) {
        return (this.events[eventName] || (this.events[eventName] = new __TURBOPACK__imported__module__70596__["f"]())).add(callback);
    }
    notify(eventName, ...args) {
        this.events[eventName]?.notify(...args);
    }
    scheduleRenderMicrotask() {
        __TURBOPACK__imported__module__60140__["f"].render(this.renderNow);
    }
}
;
;
;
;
;
class DOMVisualElement extends VisualElement {
    /**
     * Declared rather than implicit, as the implicit constructor compiles
     * to super(...arguments), which is slow to run per element.
     */ constructor(options, renderOptions){
        super(options, renderOptions);
        this.KeyframeResolver = DOMKeyframesResolver;
    }
    sortInstanceNodePosition(a, b) {
        /**
         * compareDocumentPosition returns a bitmask, by using the bitwise &
         * we're returning true if 2 in that bitmask is set to true. 2 is set
         * to true if b precedes a.
         */ return a.compareDocumentPosition(b) & 2 ? 1 : -1;
    }
    getBaseTargetFromProps(props, key) {
        const style = props.style;
        return style ? style[key] : undefined;
    }
    /**
     * A transformTemplate is called even when no transform is set.
     */ queueAll(test) {
        super.queueAll(test);
        this.props.transformTemplate && this.queue(getTransformRender(this.current, this));
    }
    /**
     * Projection styles are written over the values, after any of them
     * is written.
     */ flush() {
        this.projection?.prepareFlush(this);
        super.flush();
        this.current && this.projection?.applyProjectionStyles(this.current.style, this.props.style);
    }
    handleChildMotionValue() {
        if (this.childSubscription) {
            this.childSubscription();
            delete this.childSubscription;
        }
        const { children } = this.props;
        if ((0, __TURBOPACK__imported__module__83411__1["f"])(children)) {
            this.childSubscription = children.on("change", (latest)=>{
                if (this.current) {
                    this.current.textContent = `${latest}`;
                }
            });
        }
    }
}
;
var __TURBOPACK__imported__module__81296__1 = __TURBOPACK__imported__module__81296__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__83411__4 = __TURBOPACK__imported__module__83411__;
var __TURBOPACK__imported__module__57788__6 = __TURBOPACK__imported__module__57788__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__83411__5 = __TURBOPACK__imported__module__83411__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/is-forced-motion-value.mjs [app-client] (ecmascript) <locals>
;
var __TURBOPACK__imported__module__57788__7 = __TURBOPACK__imported__module__57788__;
var __TURBOPACK__imported__module__24463__ = __turbopack_context__.i(24463);
;
;
;
function isForcedMotionValue(key, { layout, layoutId }) {
    return __TURBOPACK__imported__module__57788__7["P"].has(key) || key.startsWith("origin") || (layout || layoutId !== undefined) && (!!__TURBOPACK__imported__module__24463__["f"][key] || key === "opacity");
}
;
;
;
function scrapeMotionValuesFromProps(props, prevProps, visualElement) {
    const style = props.style;
    const prevStyle = prevProps?.style;
    const newValues = {};
    for(const key in style){
        if ((0, __TURBOPACK__imported__module__83411__5["f"])(style[key]) || prevStyle && (0, __TURBOPACK__imported__module__83411__5["f"])(prevStyle[key]) || isForcedMotionValue(key, props) || visualElement?.getValue(key)?.liveStyle !== undefined) {
            newValues[key] = style[key];
        }
    }
    return newValues;
}
;
;
;
;
function scrapeMotionValuesFromProps1(props, prevProps, visualElement) {
    const newValues = scrapeMotionValuesFromProps(props, prevProps, visualElement);
    for(const key in props){
        /**
         * A MotionValue child is rendered as text content by
         * DOMVisualElement, so it mustn't also be written as an attribute.
         */ if (key !== "children" && ((0, __TURBOPACK__imported__module__83411__4["f"])(props[key]) || (0, __TURBOPACK__imported__module__83411__4["f"])(prevProps[key]))) {
            const targetKey = __TURBOPACK__imported__module__57788__6["$"].includes(key) ? "attr" + key[0].toUpperCase() + key.slice(1) : key;
            newValues[targetKey] = props[key];
        }
    }
    return newValues;
}
;
;
;
;
;
;
;
class SVGVisualElement extends DOMVisualElement {
    /**
     * Declared rather than implicit, as the implicit constructor compiles
     * to super(...arguments), which is slow to run per element.
     */ constructor(options, renderOptions){
        super(options, renderOptions);
        this.type = "svg";
        this.measureInstanceViewportBox = __TURBOPACK__imported__module__30162__["J"];
        /**
         * Bound as svgEffect binds, so the two share this node.
         */ this.bind = addSVGValue;
    }
    getBaseTargetFromProps(props, key) {
        /**
         * An independent transform's base is never an attribute of the same
         * name, e.g. <rect x> is a position, not a translate. Like HTML it
         * comes from style, falling back to the transform's default.
         */ return __TURBOPACK__imported__module__57788__1["P"].has(key) ? super.getBaseTargetFromProps(props, key) ?? (0, __TURBOPACK__imported__module__81296__1["P"])(key) : props[key];
    }
    /**
     * An independent transform's origin is never read from the DOM, so it
     * starts from its latest or default value and renders on mount.
     */ getDefaultValue(key) {
        return __TURBOPACK__imported__module__57788__1["P"].has(key) ? this.latestValues[key] ?? (0, __TURBOPACK__imported__module__81296__1["P"])(key) : undefined;
    }
    readValueFromInstance(instance, key) {
        return readSVGValue(instance, key);
    }
    scrapeMotionValuesFromProps(props, prevProps, visualElement) {
        return scrapeMotionValuesFromProps1(props, prevProps, visualElement);
    }
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/html/HTMLVisualElement.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__65566__ = __turbopack_context__.i(65566);
var __TURBOPACK__imported__module__19928__2 = __TURBOPACK__imported__module__19928__;
var __TURBOPACK__imported__module__57788__8 = __TURBOPACK__imported__module__57788__;
var __TURBOPACK__imported__module__81296__2 = __TURBOPACK__imported__module__81296__;
var __TURBOPACK__imported__module__47196__ = __turbopack_context__.i(47196);
;
;
;
;
;
;
;
;
function getComputedStyle1(element) {
    return window.getComputedStyle(element);
}
class HTMLVisualElement extends DOMVisualElement {
    /**
     * Declared rather than implicit, as the implicit constructor compiles
     * to super(...arguments), which is slow to run per element.
     */ constructor(options, renderOptions){
        super(options, renderOptions);
        this.type = "html";
        this.bind = addStyleValue;
    }
    mount(instance) {
        /**
         * If a custom component forwards its ref to something other than a
         * HTML/SVG element (a class instance, an imperative handle) there's
         * nothing for Motion to style, measure or attach gestures to. #2777
         */ ("TURBOPACK compile-time value", "production") !== "production" && (0, __TURBOPACK__imported__module__65566__["k"])(Boolean(instance.style), "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref");
        super.mount(instance);
    }
    readValueFromInstance(instance, key) {
        if (__TURBOPACK__imported__module__57788__8["P"].has(key)) {
            return this.projection?.isProjecting ? (0, __TURBOPACK__imported__module__81296__2["P"])(key) : (0, __TURBOPACK__imported__module__81296__2["o"])(instance, key);
        } else {
            const computedStyle = getComputedStyle1(instance);
            const value = ((0, __TURBOPACK__imported__module__19928__2["A"])(key) ? computedStyle.getPropertyValue(key) : computedStyle[key]) || 0;
            return typeof value === "string" ? value.trim() : value;
        }
    }
    measureInstanceViewportBox(instance, { transformPagePoint }) {
        return (0, __TURBOPACK__imported__module__47196__["f"])(instance, transformPagePoint);
    }
    scrapeMotionValuesFromProps(props, prevProps, visualElement) {
        return scrapeMotionValuesFromProps(props, prevProps, visualElement);
    }
}
;
var __TURBOPACK__imported__module__71645__7 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/dom/utils/is-svg-component.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/svg/lowercase-elements.mjs [app-client] (ecmascript)
;
/**
 * We keep these listed separately as we use the lowercase tag names as part
 * of the runtime bundle to detect SVG components
 */ const lowercaseSVGElements = [
    "animate",
    "circle",
    "defs",
    "desc",
    "ellipse",
    "g",
    "image",
    "line",
    "filter",
    "marker",
    "mask",
    "metadata",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "rect",
    "stop",
    "switch",
    "symbol",
    "svg",
    "text",
    "tspan",
    "use",
    "view"
];
;
;
function isSVGComponent(Component) {
    if (/**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */ typeof Component !== "string" || /**
         * If it contains a dash, the element is a custom HTML webcomponent.
         */ Component.includes("-")) {
        return false;
    } else if (/**
     * If it's in our list of lowercase SVG tags, it's an SVG component
     */ lowercaseSVGElements.indexOf(Component) > -1 || /**
         * If it contains a capital letter, it's an SVG component
         */ /[A-Z]/u.test(Component)) {
        return true;
    }
    return false;
}
;
;
;
;
const createDomVisualElement = (Component, options)=>{
    /**
     * Use explicit isSVG override if provided, otherwise auto-detect
     */ const isSVG = options.isSVG ?? isSVGComponent(Component);
    return isSVG ? new SVGVisualElement(options) : new HTMLVisualElement(options, {
        allowProjection: Component !== __TURBOPACK__imported__module__71645__7["Fragment"]
    });
};
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/components/create-proxy.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__4 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__33180__ = __turbopack_context__.i(33180);
var __TURBOPACK__imported__module__83411__6 = __TURBOPACK__imported__module__83411__;
var __TURBOPACK__imported__module__71645__8 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__31178__1 = __TURBOPACK__imported__module__31178__;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/context/LazyContext.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__9 = __TURBOPACK__imported__module__71645__;
"use client";
;
const LazyContext = /* @__PURE__ */ (0, __TURBOPACK__imported__module__71645__9["createContext"])({
    strict: false
});
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/context/MotionConfigContext.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__10 = __TURBOPACK__imported__module__71645__;
"use client";
;
/**
 * @public
 */ const MotionConfigContext = /* @__PURE__ */ (0, __TURBOPACK__imported__module__71645__10["createContext"])({
    transformPagePoint: (p)=>p,
    isStatic: false,
    reducedMotion: "never"
});
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/context/MotionContext/create.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__11 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/context/MotionContext/utils.mjs [app-client] (ecmascript)
;
;
function getCurrentTreeVariants(props, context) {
    if (isControllingVariants(props)) {
        const { initial, animate } = props;
        return {
            initial: initial === false || isVariantLabel(initial) ? initial : undefined,
            animate: isVariantLabel(animate) ? animate : undefined
        };
    }
    return props.inherit !== false ? context : {};
}
;
"use client";
;
;
;
function useCreateMotionContext(props) {
    const { initial, animate } = getCurrentTreeVariants(props, (0, __TURBOPACK__imported__module__71645__11["useContext"])(MotionContext));
    return (0, __TURBOPACK__imported__module__71645__11["useMemo"])(()=>({
            initial,
            animate
        }), [
        variantLabelsAsDependency(initial),
        variantLabelsAsDependency(animate)
    ]);
}
function variantLabelsAsDependency(prop) {
    return Array.isArray(prop) ? prop.join(" ") : prop;
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/dom/use-render.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__83411__7 = __TURBOPACK__imported__module__83411__;
var __TURBOPACK__imported__module__71645__12 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/html/use-props.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__83411__8 = __TURBOPACK__imported__module__83411__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/utils/build-props.mjs [app-client] (ecmascript)
;
;
/**
 * A style that takes CSS variables as a CSSStyleDeclaration does.
 */ const styleTarget = {
    setProperty (name, value) {
        this[name] = value;
    }
};
/**
 * The styles (and for SVG, attributes) a component renders its latest
 * values as, before it has an element. They're written by the same
 * functions that write them to the element once it has one.
 *
 * @param tagName - The tag of an SVG component. Leave out for HTML.
 */ function buildVisualProps(getRender, latestValues, props, tagName) {
    const attrs = {};
    /**
     * What the write functions use of an element. An SVG element is
     * told from an HTML one by having an `ownerSVGElement`.
     */ const element = {
        style: Object.create(styleTarget),
        attrs,
        tagName,
        ownerSVGElement: tagName && null,
        /**
         * A framework takes the dash attributes by their camel case
         * names.
         */ setAttribute: (name, value)=>attrs[name.replace(/^stroke-d/, "strokeD")] = value,
        removeAttribute: (name)=>delete attrs[name]
    };
    const node = {
        latestValues,
        getProps: ()=>props
    };
    for(const key in latestValues){
        const render = getRender(element, node, key);
        render.shared || render();
    }
    // A transformTemplate is called even when no transform is set
    props.transformTemplate && getTransformRender(element, node);
    for(const name in node.shared)node.shared[name]();
    return element;
}
;
var __TURBOPACK__imported__module__71645__13 = __TURBOPACK__imported__module__71645__;
"use client";
;
;
function copyRawValuesOnly(target, source, props) {
    for(const key in source){
        if (!(0, __TURBOPACK__imported__module__83411__8["f"])(source[key]) && !isForcedMotionValue(key, props)) {
            target[key] = source[key];
        }
    }
}
function useInitialMotionValues(props, visualState) {
    return (0, __TURBOPACK__imported__module__71645__13["useMemo"])(()=>({
            ...buildVisualProps(getStyleRender, visualState, props).style
        }), [
        visualState
    ]);
}
function useStyle(props, visualState) {
    const styleProp = props.style || {};
    const style = {};
    /**
     * Copy non-Motion Values straight into style
     */ copyRawValuesOnly(style, styleProp, props);
    Object.assign(style, useInitialMotionValues(props, visualState));
    return style;
}
function useHTMLProps(props, visualState) {
    // The `any` isn't ideal but it is the type of createElement props argument
    const htmlProps = {};
    const style = useStyle(props, visualState);
    if (props.drag && props.dragListener !== false) {
        // Disable the ghost element when a user drags
        htmlProps.draggable = false;
        // Disable text selection
        style.userSelect = style.WebkitUserSelect = style.WebkitTouchCallout = "none";
        // Disable scrolling on the draggable direction
        style.touchAction = props.drag === true ? "none" : `pan-${props.drag === "x" ? "y" : "x"}`;
    }
    if (props.tabIndex === undefined && (props.onTap || props.onTapStart || props.whileTap)) {
        htmlProps.tabIndex = 0;
    }
    htmlProps.style = style;
    return htmlProps;
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/svg/use-props.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/svg/utils/get-render.mjs [app-client] (ecmascript)
;
;
;
;
/**
 * The function that writes `key` of a motion SVG component before it
 * has an element, where there is no browser to say which values are
 * CSS properties. The <svg> tag takes styles, bar `viewBox`. Any other
 * tag takes attributes, bar the values that only work as styles.
 */ const getSVGRender = (element, node, key)=>(element.tagName === "svg" ? key !== "viewBox" : cssStyleProperties.includes(key)) ? getStyleRender(element, node, key) : getSVGValueRender(element, node, key);
;
var __TURBOPACK__imported__module__71645__14 = __TURBOPACK__imported__module__71645__;
"use client";
;
;
;
function useSVGProps(props, visualState, _isStatic, Component) {
    const visualProps = (0, __TURBOPACK__imported__module__71645__14["useMemo"])(()=>{
        const { attrs, style } = buildVisualProps(getSVGRender, visualState, props, Component);
        return {
            ...attrs,
            style: {
                ...style
            }
        };
    }, [
        visualState
    ]);
    if (props.style) {
        /**
         * Build a fresh style each render rather than writing back into
         * the memoised visualProps, which would carry the previous
         * render's raw styles over (and above) the latest ones.
         */ const style = {};
        copyRawValuesOnly(style, props.style, props);
        return {
            ...visualProps,
            style: {
                ...style,
                ...visualProps.style
            }
        };
    }
    return visualProps;
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__83411__9 = __TURBOPACK__imported__module__83411__;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/utils/valid-prop.mjs [app-client] (ecmascript)
;
/**
 * A list of all valid MotionProps.
 *
 * @privateRemarks
 * This doesn't throw if a `MotionProp` name is missing - it should.
 */ const validMotionProps = new Set([
    "animate",
    "exit",
    "variants",
    "initial",
    "style",
    "values",
    "transition",
    "transformTemplate",
    "custom",
    "inherit",
    "onBeforeLayoutMeasure",
    "onAnimationStart",
    "onAnimationComplete",
    "onUpdate",
    "onDragStart",
    "onDrag",
    "onDragEnd",
    "onMeasureDragConstraints",
    "onDirectionLock",
    "onDragTransitionEnd",
    "_dragX",
    "_dragY",
    "onHoverStart",
    "onHoverEnd",
    "onViewportEnter",
    "onViewportLeave",
    "globalTapTarget",
    "tap",
    "propagate",
    "ignoreStrict",
    "viewport",
    "pinch"
]);
/**
 * Check whether a prop name is a valid `MotionProp` key.
 *
 * @param key - Name of the property to check
 * @returns `true` is key is a valid `MotionProp`.
 *
 * @public
 */ function isValidMotionProp(key) {
    return key.startsWith("while") || key.startsWith("drag") && key !== "draggable" || key.startsWith("layout") || key.startsWith("onTap") || key.startsWith("onPan") || key.startsWith("onLayout") || validMotionProps.has(key);
}
;
;
;
function shouldForward(key, isValidProp) {
    return key.startsWith("on") ? !isValidMotionProp(key) : isValidProp?.(key) ?? !isValidMotionProp(key);
}
function filterProps(props, isDom, forwardMotionProps, isValidProp) {
    const filteredProps = {};
    for(const key in props){
        /**
         * values is considered a valid prop by Emotion, so if it's present
         * this will be rendered out to the DOM unless explicitly filtered.
         *
         * We check the type as it could be used with the `feColorMatrix`
         * element, which we support.
         */ if (key === "values" && typeof props.values === "object") continue;
        if ((0, __TURBOPACK__imported__module__83411__9["f"])(props[key])) continue;
        /**
         * `fx` marks the element for a canvas layer to draw. React doesn't
         * render `true` as an attribute.
         */ if (key === "fx") {
            if (props.fx) filteredProps.fx = "";
            continue;
        }
        if (shouldForward(key, isValidProp) || forwardMotionProps === true && isValidMotionProp(key) || !isDom && !isValidMotionProp(key) || props["draggable"] && key.startsWith("onDrag")) {
            filteredProps[key] = props[key];
        }
    }
    return filteredProps;
}
;
"use client";
;
;
;
;
;
;
function useRender(Component, props, ref, { latestValues }, isStatic, forwardMotionProps = false, isSVG, isValidProp) {
    const useVisualProps = isSVG ?? isSVGComponent(Component) ? useSVGProps : useHTMLProps;
    const visualProps = useVisualProps(props, latestValues, isStatic, Component);
    const filteredProps = filterProps(props, typeof Component === "string", forwardMotionProps, isValidProp);
    /**
     * If component has been handed a motion value as its child,
     * memoise its initial value and render that. Subsequent updates
     * will be handled by the onChange handler
     */ const { children } = props;
    const renderedChildren = (0, __TURBOPACK__imported__module__71645__12["useMemo"])(()=>(0, __TURBOPACK__imported__module__83411__7["f"])(children) ? children.get() : children, [
        children
    ]);
    return (0, __TURBOPACK__imported__module__71645__12["createElement"])(Component, Component !== __TURBOPACK__imported__module__71645__12["Fragment"] ? {
        ...filteredProps,
        ...visualProps,
        ref,
        children: renderedChildren
    } : {
        children: renderedChildren
    });
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/html/use-html-visual-state.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs [app-client] (ecmascript) <export scrapeMotionValuesFromProps as scrapeHTMLMotionValuesFromProps>
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/utils/use-visual-state.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__33871__ = __turbopack_context__.i(33871);
var __TURBOPACK__imported__module__71645__15 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__21476__ = __turbopack_context__.i(21476);
"use client";
;
;
;
;
;
function makeLatestValues(props, context, presenceContext, scrapeMotionValues, rendered) {
    const values = {};
    const motionValues = scrapeMotionValues(props, {});
    for(const key in motionValues){
        values[key] = rendered[key] = (0, __TURBOPACK__imported__module__33871__["f"])(motionValues[key]);
    }
    let { initial, animate } = props;
    /**
     * An element with variants and no labels of its own takes them from
     * the closest element above that has them.
     */ if (props.variants && props.inherit !== false && !isControllingVariants(props)) {
        if (initial === undefined) initial = context.initial;
        if (animate === undefined) animate = context.animate;
    }
    const isInitialAnimationBlocked = presenceContext?.initial === false || initial === false;
    const variantToSet = isInitialAnimationBlocked ? animate : initial;
    if (variantToSet && typeof variantToSet !== "boolean" && !isAnimationControls(variantToSet)) {
        const list = Array.isArray(variantToSet) ? variantToSet : [
            variantToSet
        ];
        for (const definition of list){
            const resolved = resolveVariantFromProps(props, definition);
            for(const key in resolved){
                if (key === "transition" || key === "transitionEnd") continue;
                let valueTarget = resolved[key];
                /**
                 * Take final keyframe if the initial animation is blocked because
                 * we want to initialise at the end of that blocked animation.
                 */ if (Array.isArray(valueTarget)) {
                    valueTarget = valueTarget[isInitialAnimationBlocked ? valueTarget.length - 1 : 0];
                }
                if (valueTarget !== null) {
                    /**
                     * Opacity 0 renders as 0.001 on the server and at the
                     * first mount. Browsers don't count content at
                     * opacity 0 as painted, and a compositor opacity
                     * animation never repaints it on the main thread, so
                     * FCP and LCP would wait for the animation's end. A
                     * motion value given in style keeps its own value.
                     * A blocked initial animation keeps 0, as that is the
                     * value it rests at, and Chrome rasters content at
                     * 0.001 but not at 0.
                     */ values[key] = key === "opacity" && valueTarget === 0 && !isInitialAnimationBlocked && !motionValues.opacity ? 0.001 : valueTarget;
                }
            }
            Object.assign(values, resolved?.transitionEnd);
        }
    }
    return values;
}
const makeUseVisualState = ({ scrapeMotionValuesFromProps })=>(props, isStatic)=>{
        const context = (0, __TURBOPACK__imported__module__71645__15["useContext"])(MotionContext);
        const presenceContext = (0, __TURBOPACK__imported__module__71645__15["useContext"])(__TURBOPACK__imported__module__21476__["f"]);
        const make = ()=>{
            const motionValues = {};
            return {
                latestValues: makeLatestValues(props, context, presenceContext, scrapeMotionValuesFromProps, motionValues),
                motionValues
            };
        };
        return isStatic ? make() : useConstant(make);
    };
;
"use client";
;
;
const useHTMLVisualState = /*@__PURE__*/ makeUseVisualState({
    scrapeMotionValuesFromProps: scrapeMotionValuesFromProps
});
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/svg/use-svg-visual-state.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs [app-client] (ecmascript) <export scrapeMotionValuesFromProps as scrapeSVGMotionValuesFromProps>
;
"use client";
;
;
const useSVGVisualState = /*@__PURE__*/ makeUseVisualState({
    scrapeMotionValuesFromProps: scrapeMotionValuesFromProps1
});
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/utils/is-shallow-equal.mjs [app-client] (ecmascript)
;
const isSame = (a, b)=>a === b;
/**
 * Whether two plain objects or arrays hold the same values, by `isEqual`.
 * Anything else, like a motion value or a class instance, is only equal
 * to itself.
 */ function isShallowEqual(a, b, isEqual = isSame) {
    if (a === b) return true;
    const type = a?.constructor;
    if (!b || type !== b.constructor || type !== Object && type !== Array) {
        return false;
    }
    let numKeys = 0;
    for(const key in b){
        numKeys++;
        if (!isEqual(a[key], b[key])) return false;
    }
    for(const _ in a)numKeys--;
    return !numKeys;
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/utils/symbol.mjs [app-client] (ecmascript)
;
const motionComponentSymbol = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/utils/use-motion-ref.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__16 = __TURBOPACK__imported__module__71645__;
"use client";
;
/**
 * Creates a ref function that, when called, hydrates the provided
 * external ref and VisualElement.
 */ function useMotionRef(visualState, visualElement, externalRef) {
    /**
     * Store externalRef in a ref to avoid including it in the useCallback
     * dependency array. Including externalRef in dependencies causes issues
     * with libraries like Radix UI that create new callback refs on each render
     * when using asChild - this would cause the callback to be recreated,
     * triggering element remounts and breaking AnimatePresence exit animations.
     */ const externalRefContainer = (0, __TURBOPACK__imported__module__71645__16["useRef"])(externalRef);
    (0, __TURBOPACK__imported__module__71645__16["useInsertionEffect"])(()=>{
        externalRefContainer.current = externalRef;
    });
    // Store cleanup function returned by callback refs (React 19 feature)
    const refCleanup = (0, __TURBOPACK__imported__module__71645__16["useRef"])(null);
    return (0, __TURBOPACK__imported__module__71645__16["useCallback"])((instance)=>{
        if (instance) {
            visualState.onMount?.(instance);
        }
        if (visualElement) {
            instance ? visualElement.mount(instance) : visualElement.unmount();
        }
        const ref = externalRefContainer.current;
        if (typeof ref === "function") {
            if (instance) {
                const cleanup = ref(instance);
                if (typeof cleanup === "function") {
                    refCleanup.current = cleanup;
                }
            } else if (refCleanup.current) {
                refCleanup.current();
                refCleanup.current = null;
            } else {
                ref(instance);
            }
        } else if (ref) {
            ref.current = instance;
        }
    }, [
        visualElement
    ]);
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/motion/utils/use-visual-element.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__35043__ = __turbopack_context__.i(35043);
var __TURBOPACK__imported__module__71645__17 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__21476__1 = __TURBOPACK__imported__module__21476__;
var __TURBOPACK__imported__module__4035__2 = __TURBOPACK__imported__module__4035__;
"use client";
;
;
;
;
;
;
;
;
function useVisualElement(Component, visualState, props, createVisualElement, ProjectionNodeConstructor, isSVG) {
    const { visualElement: parent, project } = (0, __TURBOPACK__imported__module__71645__17["useContext"])(MotionContext);
    const lazyContext = (0, __TURBOPACK__imported__module__71645__17["useContext"])(LazyContext);
    const presenceContext = (0, __TURBOPACK__imported__module__71645__17["useContext"])(__TURBOPACK__imported__module__21476__1["f"]);
    const motionConfig = (0, __TURBOPACK__imported__module__71645__17["useContext"])(MotionConfigContext);
    const reducedMotionConfig = motionConfig.reducedMotion;
    const skipAnimations = motionConfig.skipAnimations;
    const visualElementRef = (0, __TURBOPACK__imported__module__71645__17["useRef"])(null);
    /**
     * Track whether the component has been through React's commit phase.
     * Used to detect when LazyMotion features load after the component has mounted.
     */ const hasMountedOnce = (0, __TURBOPACK__imported__module__71645__17["useRef"])(false);
    /**
     * If we haven't preloaded a renderer, check to see if we have one lazy-loaded
     */ createVisualElement = createVisualElement || lazyContext.renderer;
    if (!visualElementRef.current && createVisualElement) {
        visualElementRef.current = createVisualElement(Component, {
            visualState,
            parent,
            props,
            presenceContext,
            blockInitialAnimation: presenceContext ? presenceContext.initial === false : false,
            reducedMotionConfig,
            skipAnimations,
            isSVG
        });
        /**
         * If the component has already mounted before features loaded (e.g. via
         * LazyMotion with async feature loading), we need to force the initial
         * animation to run. Otherwise state changes that occurred before features
         * loaded will be lost and the element will snap to its final state.
         */ if (hasMountedOnce.current && visualElementRef.current) {
            visualElementRef.current.manuallyAnimateOnMount = true;
        }
    }
    const visualElement = visualElementRef.current;
    /**
     * Load Motion gesture and animation features. These are rendered as renderless
     * components so each feature can optionally make use of React lifecycle methods.
     */ const initialLayoutGroupConfig = (0, __TURBOPACK__imported__module__71645__17["useContext"])(__TURBOPACK__imported__module__4035__2["f"]);
    if (visualElement && ProjectionNodeConstructor && (visualElement.type === "html" || visualElement.type === "svg")) {
        /**
         * Classes built by createProjectionNode set up their node from the
         * component's props, so components only bundle the setup with the
         * layout and drag features. `create` returns early if the
         * VisualElement already has a node it can't replace.
         */ project?.();
        ProjectionNodeConstructor.create(visualElement, props, initialLayoutGroupConfig);
    }
    (0, __TURBOPACK__imported__module__71645__17["useInsertionEffect"])(()=>{
        /**
         * Skip the update if the visual element was created with these props.
         * This isn't gated on the layout effect below having run, as a hidden
         * <Activity> runs insertion effects but not layout effects, and
         * props from renders made while hidden must still reach the element.
         */ if (visualElement && visualElement.props !== props) {
            visualElement.update(props, presenceContext);
        }
    });
    /**
     * Cache this value as we want to know whether HandoffAppearAnimations
     * was present on initial render - it will be deleted after this.
     */ const optimisedAppearId = props[__TURBOPACK__imported__module__35043__["f"]];
    const wantsHandoff = (0, __TURBOPACK__imported__module__71645__17["useRef"])(Boolean(optimisedAppearId) && typeof window !== "undefined" && !window.MotionHandoffIsComplete?.(optimisedAppearId) && window.MotionHasOptimisedAnimation?.(optimisedAppearId));
    /**
     * Layout effects re-run when a hidden Suspense/Activity boundary is
     * revealed, but passive effects only re-run if this component re-renders
     * (not the case for memoized elements). Replay animations on every
     * reconnection. Must be declared before the effect that sets hasMountedOnce.
     */ useIsomorphicLayoutEffect(()=>{
        if (!hasMountedOnce.current || !visualElement) return;
        visualElement.animationState?.animateChanges();
        visualElement.enteringChildren = undefined;
    }, []);
    useIsomorphicLayoutEffect(()=>{
        /**
         * Track that this component has mounted. This is used to detect when
         * LazyMotion features load after the component has already committed.
         */ hasMountedOnce.current = true;
        if (!visualElement) return;
        window.MotionIsMounted = true;
        visualElement.updateFeatures();
        visualElement.scheduleRenderMicrotask();
        /**
         * Ideally this function would always run in a useEffect.
         *
         * However, if we have optimised appear animations to handoff from,
         * it needs to happen synchronously to ensure there's no flash of
         * incorrect styles in the event of a hydration error.
         *
         * So if we detect a situation where optimised appear animations
         * are running, we use useLayoutEffect to trigger animations.
         */ wantsHandoff.current && visualElement.animationState?.animateChanges();
    });
    (0, __TURBOPACK__imported__module__71645__17["useEffect"])(()=>{
        if (!visualElement) return;
        wantsHandoff.current || visualElement.animationState?.animateChanges();
        if (wantsHandoff.current) {
            // This ensures all future calls to animateChanges() in this component will run in useEffect
            queueMicrotask(()=>{
                window.MotionHandoffMarkAsComplete?.(optimisedAppearId);
            });
            wantsHandoff.current = false;
        }
        /**
         * Now we've finished triggering animations for this element we
         * can wipe the enteringChildren set for the next render.
         */ visualElement.enteringChildren = undefined;
    });
    return visualElement;
}
;
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/**
 * Create a `motion` component.
 *
 * This function accepts a Component argument, which can be either a string (ie "div"
 * for `motion.div`), or an actual React component.
 *
 * Alongside this is a config option which provides a way of rendering the provided
 * component "offline", or outside the React render cycle.
 */ function createMotionComponent(Component, { forwardMotionProps = false, type } = {}, preloadedFeatures, createVisualElement, useFeatures) {
    preloadedFeatures && loadFeatures(preloadedFeatures);
    /**
     * Determine whether to use SVG or HTML rendering based on:
     * 1. Explicit `type` option (highest priority)
     * 2. Auto-detection via `isSVGComponent`
     */ const isSVG = type ? type === "svg" : isSVGComponent(Component);
    const useVisualState = isSVG ? useSVGVisualState : useHTMLVisualState;
    function MotionDOMComponent(props, externalRef) {
        /**
         * If we need to measure the element we load this functionality in a
         * separate class component in order to gain access to getSnapshotBeforeUpdate.
         */ let MeasureLayout;
        const layoutId = useLayoutId(props);
        /**
         * An element that mounts with the layoutId of one that's already
         * rendered takes over from it with a shared layout animation, so
         * visually it has already entered. Mount it as if initial={false}
         * rather than replaying its entrance.
         *
         * Only when it has an initial: without one there's no entrance to
         * skip, and initial={false} would make its animate values its base
         * values, so removing them later wouldn't return it to its defaults.
         */ if (useConstant(()=>!!__TURBOPACK__imported__module__33180__["f"].current?.sharedNodes.get(layoutId)?.lead && props.initial)) {
            props = {
                ...props,
                initial: false
            };
        }
        const configAndProps = {
            ...(0, __TURBOPACK__imported__module__71645__8["useContext"])(MotionConfigContext),
            ...props,
            layoutId
        };
        const { isStatic, isValidProp } = configAndProps;
        const context = useCreateMotionContext(props);
        const visualState = useVisualState(props, isStatic);
        /**
         * A static component renders its motion values' latest values, so
         * it renders again when they change, as memo stops its parent's
         * renders from reaching it.
         */ isStatic && useRenderOnChange(props);
        if (!isStatic && typeof window !== "undefined") {
            /**
             * A development-only check. useVisualElement reads LazyContext
             * too, so production doesn't need this read to subscribe to it.
             */ if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            /**
             * Fetches the features these props need, and returns the
             * component that measures layout until they arrive. It's
             * fixed for the life of the component, so this hook is always
             * or never called.
             */ const FetchedMeasureLayout = useFeatures?.(configAndProps, context);
            /**
             * A component keeps the MeasureLayout it first renders.
             * Features are shared by every component on the page, and
             * components that fetch theirs load a MeasureLayout of their
             * own. One given in place of another would mount, and a mount
             * takes no snapshot of the layout before it changes.
             */ const measure = (0, __TURBOPACK__imported__module__71645__8["useRef"])(undefined);
            const layoutProjection = getProjectionFunctionality(configAndProps);
            /**
             * Create a VisualElement for this component. A VisualElement provides a common
             * interface to renderer-specific APIs (ie DOM/Three.js etc) as well as
             * providing a way of rendering to these APIs outside of the React render loop
             * for more performant animations and interactions
             */ context.visualElement = useVisualElement(Component, visualState, configAndProps, createVisualElement, layoutProjection.ProjectionNode, isSVG);
            /**
             * Keep measuring for the render that removes a layoutId, so the
             * node can leave its stack.
             */ if (layoutProjection.isEnabled || context.visualElement?.projection?.options.layoutId) MeasureLayout = measure.current || (measure.current = FetchedMeasureLayout || layoutProjection.MeasureLayout);
        }
        /**
         * The mount order and hierarchy is specific to ensure our element ref
         * is hydrated by the time features fire their effects.
         */ return (0, __TURBOPACK__imported__module__43476__4["jsxs"])(MotionContext.Provider, {
            value: context,
            children: [
                MeasureLayout && context.visualElement ? (0, __TURBOPACK__imported__module__43476__4["jsx"])(MeasureLayout, {
                    visualElement: context.visualElement,
                    ...configAndProps
                }) : null,
                useRender(Component, props, useMotionRef(visualState, context.visualElement, externalRef), visualState, isStatic, forwardMotionProps, isSVG, isValidProp)
            ]
        });
    }
    MotionDOMComponent.displayName = `motion.${typeof Component === "string" ? Component : `create(${Component.displayName ?? Component.name ?? ""})`}`;
    /**
     * A parent re-rendering with props equal to the last render's (inline
     * objects like style and animate compared a level deeper) skips this
     * component. Presence, variants and config arrive through context,
     * which still re-renders it. Layout and drag measure on every render,
     * so those always render.
     */ /**
     * A custom component can read props a parent mutates, so it renders
     * whenever its parent does.
     */ const ForwardRefMotionComponent = (0, __TURBOPACK__imported__module__71645__8["forwardRef"])(MotionDOMComponent);
    const MemoMotionComponent = typeof Component === "string" ? (0, __TURBOPACK__imported__module__71645__8["memo"])(ForwardRefMotionComponent, arePropsEqual) : ForwardRefMotionComponent;
    MemoMotionComponent[motionComponentSymbol] = Component;
    return MemoMotionComponent;
}
/**
 * Values can be in style or, for SVG, passed as attributes. A value set
 * while its parent renders renders this after, as React can't render two
 * components at once.
 */ function useRenderOnChange(props) {
    const [, render] = (0, __TURBOPACK__imported__module__71645__8["useReducer"])((n)=>n + 1, 0);
    (0, __TURBOPACK__imported__module__71645__8["useEffect"])(()=>{
        const stops = [];
        const onChange = ()=>queueMicrotask(render);
        const subscribe = (values = {})=>{
            for(const key in values){
                const value = values[key];
                (0, __TURBOPACK__imported__module__83411__6["f"])(value) && stops.push(value.on("change", onChange));
            }
        };
        subscribe(props);
        subscribe(props.style);
        return ()=>stops.forEach((stop)=>stop());
    });
}
const arePropsEqual = (prev, next)=>!next.layout && next.layoutId === undefined && !next.drag && isShallowEqual(prev, next, isShallowEqual);
function useLayoutId({ layoutId }) {
    const layoutGroupId = (0, __TURBOPACK__imported__module__71645__8["useContext"])(__TURBOPACK__imported__module__31178__1["f"]).id;
    return layoutGroupId && layoutId !== undefined ? layoutGroupId + "-" + layoutId : layoutId;
}
function useStrictMode(configAndProps, preloadedFeatures) {
    /**
     * Check to make sure we're not rendering a motion component as a child
     * of LazyMotion, as this will break the file-size benefits of using it.
     */ if (preloadedFeatures && (0, __TURBOPACK__imported__module__71645__8["useContext"])(LazyContext).strict) {
        const strictMessage = "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead";
        /**
         * `ignoreStrict` is set by the main `Reorder`, which renders `motion`
         * on every render of every item, so warn once and point to the
         * `Reorder` that renders `m`.
         */ if (configAndProps.ignoreStrict) {
            warnOnce(false, strictMessage + '. For Reorder, import it from "motion/react-m"', "lazy-strict-mode");
        } else {
            // This check is already dev-only. Vite replaces NODE_ENV but
            // doesn't provide the process global that invariant checks.
            throw new Error(strictMessage + ". See https://motion.dev/troubleshooting/lazy-strict-mode");
        }
    }
}
function getProjectionFunctionality(props) {
    const { drag, layout } = getInitializedFeatureDefinitions();
    return {
        ...drag,
        ...layout,
        isEnabled: drag?.isEnabled(props) || layout?.isEnabled(props)
    };
}
;
;
;
function createMotionProxy(preloadedFeatures, createVisualElement, useFeatures) {
    if (typeof Proxy === "undefined") {
        return createMotionComponent;
    }
    /**
     * A cache of generated `motion` components, e.g `motion.div`, `motion.input` etc.
     * Rather than generating them anew every render.
     */ const componentCache = new Map();
    const factory = (Component, options)=>{
        return createMotionComponent(Component, options, preloadedFeatures, createVisualElement, useFeatures);
    };
    /**
     * Support for deprecated`motion(Component)` pattern
     */ const deprecatedFactoryFunction = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : factory;
    return new Proxy(deprecatedFactoryFunction, {
        /**
         * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
         * The prop name is passed through as `key` and we can use that to generate a `motion`
         * DOM component with that name.
         */ get: (_target, key)=>{
            if (key === "create") return factory;
            /**
             * If this element doesn't exist in the component cache, create it and cache.
             */ if (!componentCache.has(key)) {
                componentCache.set(key, factory(key));
            }
            return componentCache.get(key);
        }
    });
}
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/render/components/motion-async/loaders.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__63187__ = __turbopack_context__.i(63187);
;
/**
 * The feature packages a motion component can fetch. Each import() is a
 * split point, so a bundler emits each package as its own chunk and an app
 * only downloads the ones its props use.
 *
 * Animations and gestures aren't here. A component has them from the
 * start, as an animation or gesture can begin before a fetch could finish.
 */ const featureLoaders = {
    layout: {
        keys: [
            "layout"
        ],
        load: ()=>__turbopack_context__.A(97219).then((m)=>m.layout)
    },
    drag: {
        keys: [
            "drag",
            "pan"
        ],
        /**
         * A press made before the code arrives starts a drag once it does.
         */ whileLoading: __TURBOPACK__imported__module__63187__["V"],
        load: ()=>__turbopack_context__.A(67761).then((m)=>m.dragMeasure)
    }
};
;
;
;
;
;
;
;
;
/**
 * A motion component with animations and gestures, that fetches layout
 * and drag code the first time a component's props need it.
 *
 * The feature that runs `exit` animations isn't here. It loads with
 * AnimatePresence, the only place an exit runs.
 *
 * The React side of layout animations is here from the start, as the
 * component useAsyncFeatures returns. It does nothing until the projection
 * code arrives, and then needs no render to take part in the next layout
 * change.
 *
 * Features are shared by every component on the page, so `m` components
 * are given it too. The code these components fetch has a projection node
 * for them, and nothing else that would drive it.
 */ const motion = /*@__PURE__*/ createMotionProxy(/*@__PURE__*/ Object.assign({
    animation: {
        Feature: AnimationFeature
    },
    layout: {
        MeasureLayout: MeasureLayout
    }
}, gestureAnimations), createDomVisualElement, (props, context)=>useAsyncFeatures(props, context, featureLoaders));
/**
 * Fetch the layout and drag features now, rather than when a component
 * first needs them. Await it in a test's setup, or call it ahead of an
 * interaction, so the first layout change or drag isn't missed.
 */ const preloadFeatures1 = ()=>preloadFeatures(featureLoaders);
;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__5 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__18 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__53034__1 = __TURBOPACK__imported__module__53034__;
"use client";
;
;
;
;
;
/**
 * `MotionConfig` is used to set configuration options for all children `motion` components.
 *
 * ```jsx
 * import { motion, MotionConfig } from "framer-motion"
 *
 * export function App() {
 *   return (
 *     <MotionConfig transition={{ type: "spring" }}>
 *       <motion.div animate={{ x: 100 }} />
 *     </MotionConfig>
 *   )
 * }
 * ```
 *
 * @public
 */ function MotionConfig({ children, ...config }) {
    /**
     * Inherit props from any parent MotionConfig components
     */ const parentConfig = (0, __TURBOPACK__imported__module__71645__18["useContext"])(MotionConfigContext);
    config = {
        ...parentConfig,
        ...config
    };
    config.transition = (0, __TURBOPACK__imported__module__53034__1["f"])(config.transition, parentConfig.transition);
    /**
     * Don't allow isStatic to change between renders as it affects how many hooks
     * motion components fire.
     */ config.isStatic = useConstant(()=>config.isStatic);
    /**
     * Creating a new config context object will re-render every `motion` component
     * every time it renders. So we only want to create a new one sparingly.
     */ const context = (0, __TURBOPACK__imported__module__71645__18["useMemo"])(()=>config, [
        JSON.stringify(config.transition),
        config.transformPagePoint,
        config.reducedMotion,
        config.skipAnimations,
        config.isValidProp
    ]);
    return (0, __TURBOPACK__imported__module__43476__5["jsx"])(MotionConfigContext.Provider, {
        value: context,
        children: children
    });
}
;
var __TURBOPACK__imported__module__71645__19 = __TURBOPACK__imported__module__71645__;
'use client';
;
;
;
const AXES = {
    top: [
        'y',
        -1
    ],
    bottom: [
        'y',
        1
    ],
    left: [
        'x',
        -1
    ],
    right: [
        'x',
        1
    ]
};
const EASE_OUT = [
    0.33,
    1,
    0.68,
    1
];
const EASE_IN_OUT = [
    0.65,
    0,
    0.35,
    1
];
const EASE_IN = [
    0.55,
    0,
    0.9,
    0.45
];
const CSS_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const MOVE_KEYS = [
    'x',
    'y',
    'scale',
    'rotateX',
    'rotateY',
    'skewX'
];
const INSTANT = {
    duration: 0
};
const SR_ONLY = {
    position: 'absolute',
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: 0,
    userSelect: 'none'
};
const PIECE_STYLE = {
    display: 'inline-block',
    willChange: 'transform, filter, opacity'
};
const WORD_STYLE = {
    display: 'inline-flex'
};
const blurTo = (px)=>`blur(${Math.max(0, px)}px)`;
const buildEffect = (effect, direction, blur, distance)=>{
    const [axis, sign] = AXES[direction] || AXES.top;
    const b = Math.max(0, blur);
    const d = distance;
    if (effect === 'zoom') {
        return {
            from: {
                filter: blurTo(b * 1.2),
                opacity: 0,
                scale: 1.4,
                [axis]: sign * d * 0.35
            },
            steps: [
                {
                    filter: blurTo(b * 0.2),
                    opacity: 0.9,
                    scale: 0.97,
                    [axis]: -sign * d * 0.03
                },
                {
                    filter: blurTo(0),
                    opacity: 1,
                    scale: 1,
                    [axis]: 0
                }
            ],
            exit: {
                filter: blurTo(b),
                opacity: 0,
                scale: 0.82,
                [axis]: -sign * d * 0.2
            },
            times: [
                0,
                0.6,
                1
            ],
            fade: EASE_OUT,
            bounce: 0.25,
            settle: 0.5,
            exitEase: EASE_IN
        };
    }
    if (effect === 'tilt') {
        const rotate = axis === 'y' ? 'rotateX' : 'rotateY';
        const lean = axis === 'y' ? -sign : sign;
        return {
            from: {
                filter: blurTo(b),
                opacity: 0,
                [rotate]: lean * 55,
                [axis]: sign * d * 0.5,
                transformPerspective: 600
            },
            steps: [
                {
                    filter: blurTo(b * 0.15),
                    opacity: 0.95,
                    [rotate]: -lean * 8,
                    [axis]: -sign * d * 0.04,
                    transformPerspective: 600
                },
                {
                    filter: blurTo(0),
                    opacity: 1,
                    [rotate]: 0,
                    [axis]: 0,
                    transformPerspective: 600
                }
            ],
            exit: {
                filter: blurTo(b),
                opacity: 0,
                [rotate]: -lean * 40,
                [axis]: -sign * d * 0.3,
                transformPerspective: 600
            },
            times: [
                0,
                0.6,
                1
            ],
            fade: EASE_OUT,
            bounce: 0.3,
            settle: 0.8,
            origin: {
                originX: axis === 'x' ? sign < 0 ? 0 : 1 : 0.5,
                originY: axis === 'y' ? sign < 0 ? 0 : 1 : 0.5
            },
            exitEase: EASE_IN
        };
    }
    if (effect === 'focus') {
        const soft = {
            filter: blurTo(b * 1.4),
            opacity: 0.32,
            scale: 1.12
        };
        return {
            from: soft,
            steps: [
                {
                    filter: blurTo(b * 0.1),
                    opacity: 0.95,
                    scale: 0.995
                },
                {
                    filter: blurTo(0),
                    opacity: 1,
                    scale: 1
                }
            ],
            exit: soft,
            times: [
                0,
                0.72,
                1
            ],
            fade: EASE_IN_OUT,
            bounce: null,
            settle: 1,
            exitEase: EASE_IN_OUT
        };
    }
    if (effect === 'drift') {
        const h = direction === 'right' ? 1 : -1;
        const v = axis === 'y' ? sign : 0;
        return {
            from: {
                filter: blurTo(b),
                opacity: 0,
                x: h * d * 1.6,
                y: v * d * 0.3,
                skewX: h * 28
            },
            steps: [
                {
                    filter: blurTo(b * 0.15),
                    opacity: 0.95,
                    x: -h * d * 0.06,
                    y: 0,
                    skewX: -h * 7
                },
                {
                    filter: blurTo(0),
                    opacity: 1,
                    x: 0,
                    y: 0,
                    skewX: 0
                }
            ],
            exit: {
                filter: blurTo(b),
                opacity: 0,
                x: -h * d * 1.2,
                y: -v * d * 0.2,
                skewX: h * 20
            },
            times: [
                0,
                0.62,
                1
            ],
            fade: EASE_OUT,
            bounce: 0.3,
            settle: 0.55,
            exitEase: EASE_IN
        };
    }
    return {
        from: {
            filter: blurTo(b),
            opacity: 0,
            [axis]: sign * d
        },
        steps: [
            {
                filter: blurTo(b / 2),
                opacity: 0.5,
                [axis]: -sign * d / 10
            },
            {
                filter: blurTo(0),
                opacity: 1,
                [axis]: 0
            }
        ],
        exit: {
            filter: blurTo(b),
            opacity: 0,
            [axis]: -sign * d * 0.6
        },
        times: [
            0,
            0.5,
            1
        ],
        fade: 'linear',
        bounce: 0.35,
        settle: 0.5,
        exitEase: EASE_IN
    };
};
const buildKeyframes = (from, steps)=>{
    const keys = new Set([
        ...Object.keys(from),
        ...steps.flatMap((s)=>Object.keys(s))
    ]);
    const keyframes = {};
    keys.forEach((k)=>{
        keyframes[k] = [
            from[k],
            ...steps.map((s)=>s[k])
        ];
    });
    return keyframes;
};
const buildRanks = (count, staggerFrom, seedText)=>{
    const ranks = Array.from({
        length: count
    }, (_, i)=>i);
    if (staggerFrom === 'end') return ranks.map((i)=>count - 1 - i);
    if (staggerFrom === 'center') {
        const mid = (count - 1) / 2;
        const offset = count % 2 === 0 ? 0.5 : 0;
        return ranks.map((i)=>Math.abs(i - mid) - offset);
    }
    if (staggerFrom === 'random') {
        let seed = 2166136261;
        for(let i = 0; i < seedText.length; i++)seed = Math.imul(seed ^ seedText.charCodeAt(i), 16777619) >>> 0;
        const next = ()=>{
            seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
            return seed / 4294967296;
        };
        const order = ranks.slice();
        for(let i = order.length - 1; i > 0; i--){
            const j = Math.floor(next() * (i + 1));
            [order[i], order[j]] = [
                order[j],
                order[i]
            ];
        }
        order.forEach((piece, rank)=>{
            ranks[piece] = rank;
        });
    }
    return ranks;
};
const startPhase = (trigger)=>trigger === 'load' ? 'in' : trigger === 'hover' || trigger === 'click' ? 'rest' : 'from';
const BlurText = ({ text = '', delay = 200, className = '', animateBy = 'words', direction = 'top', threshold = 0.1, rootMargin = '0px', animationFrom, animationTo, easing, onAnimationComplete, stepDuration = 0.35, blur = 10, distance = 50, effect = 'blur', staggerFrom = 'start', trigger = 'view', loop = false, loopDelay = 2, color, fromColor, focusOnHover = false })=>{
    const ref = (0, __TURBOPACK__imported__module__71645__19["useRef"])(null);
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__71645__19["useState"])(()=>startPhase(trigger));
    const firstPhase = (0, __TURBOPACK__imported__module__71645__19["useRef"])(phase).current;
    const [focusWord, setFocusWord] = (0, __TURBOPACK__imported__module__71645__19["useState"])(-1);
    const settledRef = (0, __TURBOPACK__imported__module__71645__19["useRef"])(phase === 'rest');
    const completeRef = (0, __TURBOPACK__imported__module__71645__19["useRef"])(onAnimationComplete);
    completeRef.current = onAnimationComplete;
    const fx = (0, __TURBOPACK__imported__module__71645__19["useMemo"])(()=>buildEffect(effect, direction, blur, distance), [
        effect,
        direction,
        blur,
        distance
    ]);
    const custom = Boolean(animationFrom || animationTo || easing);
    const fromSnapshot = animationFrom ?? fx.from;
    const toSnapshots = animationTo ?? fx.steps;
    const exitSnapshot = animationFrom ?? fx.exit;
    const restSnapshot = toSnapshots[toSnapshots.length - 1];
    const animateKeyframes = (0, __TURBOPACK__imported__module__71645__19["useMemo"])(()=>buildKeyframes(fromSnapshot, custom ? toSnapshots : [
            restSnapshot
        ]), [
        fromSnapshot,
        toSnapshots,
        restSnapshot,
        custom
    ]);
    const stepCount = toSnapshots.length + 1;
    const totalDuration = stepDuration * (stepCount - 1);
    const times = animationTo ? Array.from({
        length: stepCount
    }, (_, i)=>stepCount === 1 ? 0 : i / (stepCount - 1)) : fx.times;
    const stagger = Math.max(0, delay) / 1000;
    const exitDuration = stepDuration * 1.3;
    const exitStagger = stagger * 0.4;
    const words = (0, __TURBOPACK__imported__module__71645__19["useMemo"])(()=>text.split(' '), [
        text
    ]);
    const pieces = (0, __TURBOPACK__imported__module__71645__19["useMemo"])(()=>{
        const list = [];
        words.forEach((word, w)=>{
            const isLast = w === words.length - 1;
            if (animateBy === 'words') {
                list.push({
                    word: w,
                    content: isLast ? word : `${word}\u00A0`,
                    key: `word-${w}`
                });
                return;
            }
            Array.from(word).forEach((char, c)=>list.push({
                    word: w,
                    content: char,
                    key: `char-${w}-${c}`
                }));
            if (!isLast) list.push({
                word: w,
                content: '\u00A0',
                key: `space-${w}`
            });
        });
        return list;
    }, [
        words,
        animateBy
    ]);
    const groups = (0, __TURBOPACK__imported__module__71645__19["useMemo"])(()=>{
        const list = words.map(()=>[]);
        pieces.forEach((piece, index)=>list[piece.word].push(index));
        return list;
    }, [
        words,
        pieces
    ]);
    const ranks = (0, __TURBOPACK__imported__module__71645__19["useMemo"])(()=>buildRanks(pieces.length, staggerFrom, text), [
        pieces.length,
        staggerFrom,
        text
    ]);
    const maxRank = ranks.reduce((max, rank)=>Math.max(max, rank), 0);
    const inTotal = (totalDuration * (custom ? 1 : Math.max(1, fx.settle * 2.2)) + maxRank * stagger) * 1000;
    const outTotal = (exitDuration + maxRank * exitStagger) * 1000;
    (0, __TURBOPACK__imported__module__71645__19["useEffect"])(()=>{
        if (phase !== 'from') return undefined;
        if (trigger === 'load') {
            setPhase('in');
            return undefined;
        }
        if (trigger === 'hover' || trigger === 'click') {
            setPhase('rest');
            return undefined;
        }
        const element = ref.current;
        if (!element) return undefined;
        const observer = new IntersectionObserver(([entry])=>{
            if (entry.isIntersecting) {
                setPhase((current)=>current === 'from' ? 'in' : current);
                observer.disconnect();
            }
        }, {
            threshold,
            rootMargin
        });
        observer.observe(element);
        return ()=>observer.disconnect();
    }, [
        phase,
        trigger,
        threshold,
        rootMargin
    ]);
    (0, __TURBOPACK__imported__module__71645__19["useEffect"])(()=>{
        let timer = 0;
        if (phase === 'in') {
            settledRef.current = false;
            timer = window.setTimeout(()=>{
                settledRef.current = true;
                completeRef.current?.();
                if (loop) timer = window.setTimeout(()=>setPhase('out'), Math.max(0, loopDelay) * 1000);
            }, inTotal);
        } else if (phase === 'rest') {
            settledRef.current = true;
            if (loop) timer = window.setTimeout(()=>setPhase('out'), Math.max(0, loopDelay) * 1000);
        } else if (phase === 'out') {
            settledRef.current = false;
            timer = window.setTimeout(()=>setPhase('in'), outTotal);
        }
        return ()=>window.clearTimeout(timer);
    }, [
        phase,
        loop,
        loopDelay,
        inTotal,
        outTotal
    ]);
    const replay = ()=>{
        if (phase === 'out' || phase === 'from') return;
        setPhase('out');
    };
    const handleEnter = ()=>{
        if (settledRef.current) replay();
    };
    const inTransition = (rank)=>{
        const delayed = rank * stagger;
        if (custom) return {
            duration: totalDuration,
            times,
            delay: delayed,
            ease: easing ?? 'linear'
        };
        const transition = {
            duration: totalDuration,
            delay: delayed,
            ease: fx.fade
        };
        if (fx.bounce === null) return transition;
        const move = {
            type: 'spring',
            visualDuration: totalDuration * fx.settle,
            bounce: fx.bounce,
            delay: delayed
        };
        MOVE_KEYS.forEach((key)=>{
            if (key in fromSnapshot) transition[key] = move;
        });
        return transition;
    };
    const target = phase === 'in' ? animateKeyframes : phase === 'out' ? exitSnapshot : phase === 'rest' ? restSnapshot : fromSnapshot;
    const tinted = Boolean(fromColor) && (phase === 'from' || phase === 'out');
    const dim = Math.min(6, Math.max(2, blur * 0.3));
    const pieceStyle = fx.origin && !custom ? {
        ...PIECE_STYLE,
        ...fx.origin
    } : PIECE_STYLE;
    const renderPiece = (index)=>{
        const piece = pieces[index];
        const rank = ranks[index];
        const transition = phase === 'in' ? inTransition(rank) : phase === 'out' ? {
            duration: exitDuration,
            ease: fx.exitEase,
            delay: rank * exitStagger
        } : INSTANT;
        const style = fromColor ? {
            ...pieceStyle,
            color: tinted ? fromColor : undefined,
            transition: phase === 'in' ? `color ${totalDuration * 0.9}s ${CSS_EASE} ${rank * stagger}s` : phase === 'out' ? `color ${exitDuration}s ${CSS_EASE} ${rank * exitStagger}s` : 'none'
        } : pieceStyle;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])(motion.span, {
            "aria-hidden": "true",
            style: style,
            initial: firstPhase === 'rest' ? false : fromSnapshot,
            animate: target,
            transition: transition,
            children: piece.content
        }, piece.key);
    };
    const wordStyle = (w)=>{
        if (!focusOnHover) return WORD_STYLE;
        const dimmed = focusWord !== -1 && focusWord !== w;
        return {
            ...WORD_STYLE,
            filter: dimmed ? `blur(${dim}px)` : 'blur(0px)',
            opacity: dimmed ? 0.3 : 1,
            transition: `filter 0.45s ${CSS_EASE}, opacity 0.45s ${CSS_EASE}`
        };
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])(MotionConfig, {
        reducedMotion: "user",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("p", {
            ref: ref,
            className: className,
            style: {
                display: 'flex',
                flexWrap: 'wrap',
                color,
                cursor: trigger === 'click' ? 'pointer' : undefined
            },
            onPointerEnter: trigger === 'hover' ? handleEnter : undefined,
            onClick: trigger === 'click' ? replay : undefined,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("span", {
                    style: SR_ONLY,
                    children: text
                }),
                groups.map((indices, w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("span", {
                        style: wordStyle(w),
                        onPointerEnter: focusOnHover ? ()=>setFocusWord(w) : undefined,
                        onPointerLeave: focusOnHover ? ()=>setFocusWord(-1) : undefined,
                        children: indices.map(renderPiece)
                    }, `word-${w}`))
            ]
        })
    });
};
const __TURBOPACK__default__export__ = BlurText;
// MERGED MODULE: [project]/src/components/particle/SpotlightCard.jsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__6 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__20 = __TURBOPACK__imported__module__71645__;
'use client';
;
;
;
const THEMES = {
    dark: {
        surface: '#111111',
        border: 'rgba(255, 255, 255, 0.08)',
        shadow: '0 24px 48px -24px rgba(0, 0, 0, 0.6)',
        light: '#ffffff',
        fill: 1,
        edge: 1
    },
    light: {
        surface: '#ffffff',
        border: 'rgba(24, 24, 27, 0.1)',
        shadow: '0 1px 2px rgba(24, 24, 27, 0.04), 0 18px 40px -20px rgba(24, 24, 27, 0.16)',
        light: '#18181b',
        fill: 0.28,
        edge: 0.7
    }
};
const SHAPES = [
    'circle',
    'beam'
];
const NOISE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const clamp = (value, min, max)=>Math.min(max, Math.max(min, value));
const falloff = (color, softness)=>{
    const soft = clamp(softness, 0, 1);
    const core = (1 - soft) ** 1.5 * 0.85;
    const stop = (alpha, at)=>`color-mix(in srgb, ${color} ${(alpha * 100).toFixed(2)}%, transparent) ${(at * 100).toFixed(2)}%`;
    const list = [
        stop(1, 0)
    ];
    for(let i = 0; i <= 14; i++){
        const t = core + (1 - core) * i / 14;
        const g = (t - core) / (1 - core);
        const smooth = 1 - g * g * (3 - 2 * g);
        const glow = Math.exp(-4.6 * g * g) * (1 - g ** 6);
        list.push(stop(smooth + (glow - smooth) * soft, t));
    }
    return list.join(', ');
};
const SpotlightCard = ({ children, className = '', style, spotlightColor, intensity = 0.15, spotlightSize = 240, softness = 0.7, shape = 'circle', borderGlow = 0.6, proximity = 80, smoothing = 0.3, ambient = false, flare = true, grain = 0, theme = 'dark', ...rest })=>{
    const rootRef = (0, __TURBOPACK__imported__module__71645__20["useRef"])(null);
    const lightRef = (0, __TURBOPACK__imported__module__71645__20["useRef"])(null);
    const grainRef = (0, __TURBOPACK__imported__module__71645__20["useRef"])(null);
    const edgeRef = (0, __TURBOPACK__imported__module__71645__20["useRef"])(null);
    const wakeRef = (0, __TURBOPACK__imported__module__71645__20["useRef"])(null);
    const palette = THEMES[theme] ?? THEMES.dark;
    const color = spotlightColor ?? palette.light;
    const form = SHAPES.includes(shape) ? shape : 'circle';
    const settings = {
        shape: form,
        fill: falloff(color, softness),
        edge: falloff(color, 1),
        size: Math.max(20, spotlightSize),
        intensity: clamp(intensity, 0, 1) * palette.fill,
        borderGlow: clamp(borderGlow, 0, 1) * palette.edge,
        proximity: Math.max(0, proximity),
        smoothing: clamp(smoothing, 0, 1),
        ambient,
        flare,
        grain: clamp(grain, 0, 1)
    };
    const settingsRef = (0, __TURBOPACK__imported__module__71645__20["useRef"])(settings);
    settingsRef.current = settings;
    (0, __TURBOPACK__imported__module__71645__20["useEffect"])(()=>{
        wakeRef.current?.();
    });
    (0, __TURBOPACK__imported__module__71645__20["useEffect"])(()=>{
        const root = rootRef.current;
        const light = lightRef.current;
        const noise = grainRef.current;
        const edge = edgeRef.current;
        if (!root || !light || !noise || !edge) return undefined;
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        const state = {
            x: 0,
            y: 0,
            presence: 0,
            flare: 0,
            time: Math.random() * 60,
            pressed: false,
            visible: true
        };
        const pointer = {
            x: 0,
            y: 0,
            active: false
        };
        const drawn = {
            light: '',
            edge: '',
            noise: ''
        };
        let focus = null;
        let raf = 0;
        let last = 0;
        let alive = true;
        const gradient = (s, size, x, y, stops)=>{
            if (s.shape === 'beam') {
                const reach = Math.max(size * 0.6, y + size * 0.55);
                return `radial-gradient(${(size * 0.55).toFixed(1)}px ${reach.toFixed(1)}px at ${x.toFixed(1)}px 0px, ${stops})`;
            }
            return `radial-gradient(circle ${size.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px, ${stops})`;
        };
        const paint = (s)=>{
            const size = s.size * (1 + 0.2 * state.flare);
            const boost = 1 + 0.7 * state.flare;
            const fill = gradient(s, size, state.x, state.y, s.fill);
            const rim = gradient(s, size * 0.6, state.x, s.shape === 'beam' ? 0 : state.y, s.edge);
            if (fill !== drawn.light) {
                drawn.light = fill;
                light.style.background = fill;
            }
            if (rim !== drawn.edge) {
                drawn.edge = rim;
                edge.style.background = rim;
            }
            light.style.opacity = String(Math.min(1, state.presence * s.intensity * boost));
            edge.style.opacity = String(Math.min(1, state.presence * s.borderGlow * boost));
            const grainy = s.grain > 0 ? gradient(s, size, state.x, state.y, '#000 0%, transparent 100%') : 'none';
            if (grainy !== drawn.noise) {
                drawn.noise = grainy;
                noise.style.webkitMaskImage = grainy;
                noise.style.maskImage = grainy;
            }
            noise.style.opacity = String(state.presence * s.grain);
        };
        const tick = (now)=>{
            raf = 0;
            if (!alive) return;
            const s = settingsRef.current;
            const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
            last = now;
            const rect = root.getBoundingClientRect();
            let tx = state.x;
            let ty = state.y;
            let target = 0;
            if (focus && root.contains(focus)) {
                const box = focus.getBoundingClientRect();
                tx = box.left + box.width / 2 - rect.left;
                ty = box.top + box.height / 2 - rect.top;
                target = 1;
            } else if (pointer.active) {
                tx = pointer.x - rect.left;
                ty = pointer.y - rect.top;
                const gap = Math.hypot(Math.max(0, -tx, tx - rect.width), Math.max(0, -ty, ty - rect.height));
                if (gap === 0) target = 1;
                else if (s.proximity > 0) target = Math.max(0, 1 - gap / s.proximity) ** 2;
            }
            if (target < 0.6 && s.ambient && state.visible) {
                if (!reduce) state.time += dt;
                const drift = 0.6 - target;
                tx += (rect.width * (0.5 + 0.34 * Math.sin(state.time * 0.43)) - tx) * (drift / 0.6);
                ty += (rect.height * (0.5 + 0.3 * Math.sin(state.time * 0.61 + 1.3)) - ty) * (drift / 0.6);
                target = 0.6;
            }
            if (state.presence < 0.02 && target > 0 && !s.ambient) {
                state.x = tx;
                state.y = ty;
            }
            const follow = reduce || s.smoothing === 0 ? 1 : 1 - Math.exp(-dt / (0.015 + s.smoothing * 0.22));
            state.x += (tx - state.x) * follow;
            state.y += (ty - state.y) * follow;
            const fade = reduce ? 1 : 1 - Math.exp(-dt / (target > state.presence ? 0.1 : 0.32));
            state.presence += (target - state.presence) * fade;
            if (Math.abs(target - state.presence) < 0.002) state.presence = target;
            const press = state.pressed && s.flare && !reduce ? 1 : 0;
            state.flare += (press - state.flare) * (1 - Math.exp(-dt / (press ? 0.05 : 0.28)));
            if (Math.abs(press - state.flare) < 0.002) state.flare = press;
            paint(s);
            const moving = Math.abs(tx - state.x) > 0.1 || Math.abs(ty - state.y) > 0.1;
            const settled = !moving && state.presence === target && state.flare === press;
            if (!settled || s.ambient && state.visible && !reduce) raf = requestAnimationFrame(tick);
        };
        const wake = ()=>{
            if (raf || !alive) return;
            last = performance.now();
            raf = requestAnimationFrame(tick);
        };
        wakeRef.current = wake;
        const onMove = (event)=>{
            pointer.x = event.clientX;
            pointer.y = event.clientY;
            pointer.active = true;
            if (state.presence > 0 || settingsRef.current.proximity > 0 || root.contains(event.target)) wake();
        };
        const onOut = (event)=>{
            if (event.relatedTarget) return;
            pointer.active = false;
            wake();
        };
        const onDown = (event)=>{
            pointer.x = event.clientX;
            pointer.y = event.clientY;
            pointer.active = true;
            state.pressed = true;
            wake();
        };
        const onUp = (event)=>{
            if (event.pointerType !== 'mouse') pointer.active = false;
            if (!state.pressed && event.pointerType === 'mouse') return;
            state.pressed = false;
            wake();
        };
        const onFocusIn = (event)=>{
            if (!(event.target instanceof Element) || !event.target.matches(':focus-visible')) return;
            focus = event.target;
            wake();
        };
        const onFocusOut = (event)=>{
            if (root.contains(event.relatedTarget)) return;
            focus = null;
            wake();
        };
        const onScroll = ()=>{
            if (pointer.active || state.presence > 0) wake();
        };
        const observer = new IntersectionObserver((entries)=>{
            state.visible = entries.some((entry)=>entry.isIntersecting);
            if (state.visible) wake();
        });
        observer.observe(root);
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
        window.addEventListener('scroll', onScroll, {
            capture: true,
            passive: true
        });
        document.addEventListener('pointerout', onOut);
        root.addEventListener('pointerdown', onDown);
        root.addEventListener('focusin', onFocusIn);
        root.addEventListener('focusout', onFocusOut);
        wake();
        return ()=>{
            alive = false;
            cancelAnimationFrame(raf);
            observer.disconnect();
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onUp);
            window.removeEventListener('scroll', onScroll, {
                capture: true
            });
            document.removeEventListener('pointerout', onOut);
            root.removeEventListener('pointerdown', onDown);
            root.removeEventListener('focusin', onFocusIn);
            root.removeEventListener('focusout', onFocusOut);
            wakeRef.current = null;
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsxs"])("div", {
        ref: rootRef,
        className: `spotlight-card${className ? ` ${className}` : ''}`,
        style: {
            '--spotlight-card-surface': palette.surface,
            '--spotlight-card-border': palette.border,
            '--spotlight-card-shadow': palette.shadow,
            ...style
        },
        ...rest,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])("span", {
                ref: lightRef,
                className: "spotlight-card__light",
                "aria-hidden": "true"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])("span", {
                ref: grainRef,
                className: "spotlight-card__grain",
                style: {
                    backgroundImage: NOISE
                },
                "aria-hidden": "true"
            }),
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])("span", {
                className: "spotlight-card__border",
                "aria-hidden": "true"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])("span", {
                ref: edgeRef,
                className: "spotlight-card__edge",
                "aria-hidden": "true"
            })
        ]
    });
};
const __TURBOPACK__default__export__1 = SpotlightCard;
// MERGED MODULE: [project]/src/components/ui/animated-beam.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__7 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__21 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__22 = __TURBOPACK__imported__module__71645__;
"use client";
;
;
;
/**
 * A hook that returns `true` if we should be using reduced motion based on the current device's Reduced Motion setting.
 *
 * This can be used to implement changes to your UI based on Reduced Motion. For instance, replacing motion-sickness inducing
 * `x`/`y` animations with `opacity`, disabling the autoplay of background videos, or turning off parallax motion.
 *
 * It will actively respond to changes and re-render your components with the latest setting.
 *
 * ```jsx
 * export function Sidebar({ isOpen }) {
 *   const shouldReduceMotion = useReducedMotion()
 *   const closedX = shouldReduceMotion ? 0 : "-100%"
 *
 *   return (
 *     <motion.div animate={{
 *       opacity: isOpen ? 1 : 0,
 *       x: isOpen ? 0 : closedX
 *     }} />
 *   )
 * }
 * ```
 *
 * @return boolean
 *
 * @public
 */ function useReducedMotion() {
    /**
     * Lazy initialisation of prefersReducedMotion
     */ !hasReducedMotionListener.current && initPrefersReducedMotion();
    const [shouldReduceMotion] = (0, __TURBOPACK__imported__module__71645__22["useState"])(prefersReducedMotion.current);
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    /**
     * TODO See if people miss automatically updating shouldReduceMotion setting
     */ return shouldReduceMotion;
}
;
"use client";
;
;
;
const AnimatedBeam = ({ className, containerRef, fromRef, toRef, curvature = 0, reverse = false, duration = 5, delay = 0, pathColor = "gray", pathWidth = 2, pathOpacity = 0.2, gradientStartColor = "#ffaa40", gradientStopColor = "#9c40ff", repeat = Infinity, repeatDelay = 0, startXOffset = 0, startYOffset = 0, endXOffset = 0, endYOffset = 0 })=>{
    const id = (0, __TURBOPACK__imported__module__71645__21["useId"])();
    const prefersReducedMotion = useReducedMotion();
    const [pathD, setPathD] = (0, __TURBOPACK__imported__module__71645__21["useState"])("");
    const [svgDimensions, setSvgDimensions] = (0, __TURBOPACK__imported__module__71645__21["useState"])({
        width: 0,
        height: 0
    });
    const gradientCoordinates = reverse ? {
        x1: [
            "90%",
            "-10%"
        ],
        x2: [
            "100%",
            "0%"
        ],
        y1: [
            "0%",
            "0%"
        ],
        y2: [
            "0%",
            "0%"
        ]
    } : {
        x1: [
            "10%",
            "110%"
        ],
        x2: [
            "0%",
            "100%"
        ],
        y1: [
            "0%",
            "0%"
        ],
        y2: [
            "0%",
            "0%"
        ]
    };
    const staticGradientCoordinates = reverse ? {
        x1: "100%",
        x2: "0%",
        y1: "0%",
        y2: "0%"
    } : {
        x1: "0%",
        x2: "100%",
        y1: "0%",
        y2: "0%"
    };
    (0, __TURBOPACK__imported__module__71645__21["useEffect"])(()=>{
        const updatePath = ()=>{
            if (containerRef.current && fromRef.current && toRef.current) {
                const containerRect = containerRef.current.getBoundingClientRect();
                const rectA = fromRef.current.getBoundingClientRect();
                const rectB = toRef.current.getBoundingClientRect();
                const svgWidth = containerRect.width;
                const svgHeight = containerRect.height;
                setSvgDimensions({
                    width: svgWidth,
                    height: svgHeight
                });
                const startX = rectA.left - containerRect.left + rectA.width / 2 + startXOffset;
                const startY = rectA.top - containerRect.top + rectA.height / 2 + startYOffset;
                const endX = rectB.left - containerRect.left + rectB.width / 2 + endXOffset;
                const endY = rectB.top - containerRect.top + rectB.height / 2 + endYOffset;
                const controlY = startY - curvature;
                const d = `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`;
                setPathD(d);
            }
        };
        const resizeObserver = new ResizeObserver(()=>updatePath());
        if (containerRef.current) resizeObserver.observe(containerRef.current);
        updatePath();
        return ()=>resizeObserver.disconnect();
    }, [
        containerRef,
        fromRef,
        toRef,
        curvature,
        startXOffset,
        startYOffset,
        endXOffset,
        endYOffset
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("svg", {
        "aria-hidden": "true",
        fill: "none",
        width: svgDimensions.width,
        height: svgDimensions.height,
        xmlns: "http://www.w3.org/2000/svg",
        className: [
            "beam-svg",
            className
        ].filter(Boolean).join(" "),
        viewBox: `0 0 ${svgDimensions.width} ${svgDimensions.height}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("path", {
                d: pathD,
                stroke: pathColor,
                strokeWidth: pathWidth,
                strokeOpacity: pathOpacity,
                strokeLinecap: "round"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("path", {
                d: pathD,
                strokeWidth: pathWidth,
                stroke: `url(#${id})`,
                strokeOpacity: "1",
                strokeLinecap: "round"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("defs", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])(motion.linearGradient, {
                    id: id,
                    gradientUnits: "userSpaceOnUse",
                    initial: {
                        x1: "0%",
                        x2: "0%",
                        y1: "0%",
                        y2: "0%"
                    },
                    animate: prefersReducedMotion ? staticGradientCoordinates : {
                        x1: gradientCoordinates.x1,
                        x2: gradientCoordinates.x2,
                        y1: gradientCoordinates.y1,
                        y2: gradientCoordinates.y2
                    },
                    transition: prefersReducedMotion ? {
                        duration: 0
                    } : {
                        delay,
                        duration,
                        ease: [
                            0.16,
                            1,
                            0.3,
                            1
                        ],
                        repeat,
                        repeatDelay
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("stop", {
                            stopColor: gradientStartColor,
                            stopOpacity: "0"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("stop", {
                            stopColor: gradientStartColor
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("stop", {
                            offset: "32.5%",
                            stopColor: gradientStopColor
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("stop", {
                            offset: "100%",
                            stopColor: gradientStopColor,
                            stopOpacity: "0"
                        })
                    ]
                })
            })
        ]
    });
};
// MERGED MODULE: [project]/src/components/ui/marquee.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__8 = __TURBOPACK__imported__module__43476__;
"use client";
;
function Marquee({ className, reverse = false, pauseOnHover = false, children, vertical = false, repeat = 4, ...props }) {
    const repeatCount = Math.max(0, Math.floor(repeat));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("div", {
        ...props,
        className: [
            "marquee",
            vertical ? "marquee--vertical" : "",
            pauseOnHover ? "marquee--pausable" : "",
            className
        ].filter(Boolean).join(" "),
        children: Array.from({
            length: repeatCount
        }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("div", {
                "aria-hidden": i > 0 || undefined,
                className: [
                    "marquee__track",
                    reverse ? "marquee__track--reverse" : ""
                ].filter(Boolean).join(" "),
                children: children
            }, i))
    });
}
// MERGED MODULE: [project]/src/components/ui/orbiting-circles.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__9 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__23 = __TURBOPACK__imported__module__71645__;
"use client";
;
;
function OrbitingCircles({ className, children, reverse, duration = 20, radius = 160, path = true, iconSize = 30, speed = 1, style, ...props }) {
    const calculatedDuration = duration / speed;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__9["jsxs"])(__TURBOPACK__imported__module__43476__9["Fragment"], {
        children: [
            path && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__9["jsx"])("svg", {
                "aria-hidden": "true",
                xmlns: "http://www.w3.org/2000/svg",
                version: "1.1",
                className: "orbit-path",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__9["jsx"])("circle", {
                    cx: "50%",
                    cy: "50%",
                    r: radius,
                    fill: "none"
                })
            }),
            __TURBOPACK__imported__module__71645__23["default"].Children.map(children, (child, index)=>{
                const angle = 360 / __TURBOPACK__imported__module__71645__23["default"].Children.count(children) * index;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__9["jsx"])("div", {
                    style: {
                        "--duration": calculatedDuration,
                        "--radius": radius,
                        "--angle": angle,
                        "--icon-size": `${iconSize}px`,
                        ...style
                    },
                    className: [
                        "orbit",
                        reverse ? "orbit--reverse" : "",
                        className
                    ].filter(Boolean).join(" "),
                    ...props,
                    children: child
                });
            })
        ]
    });
}
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/csr/HandCoins.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__24 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/lib/IconBase.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__25 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/lib/context.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__26 = __TURBOPACK__imported__module__71645__;
;
const o = (0, __TURBOPACK__imported__module__71645__26["createContext"])({
    color: "currentColor",
    size: "1em",
    weight: "regular",
    mirrored: !1
});
;
;
;
const p = __TURBOPACK__imported__module__71645__25["forwardRef"]((s, a)=>{
    const { alt: n, color: r, size: t, weight: o1, mirrored: c, children: i, weights: m, ...x } = s, { color: d = "currentColor", size: l, weight: f = "regular", mirrored: g = !1, ...w } = __TURBOPACK__imported__module__71645__25["useContext"](o);
    return /* @__PURE__ */ __TURBOPACK__imported__module__71645__25["createElement"]("svg", {
        ref: a,
        xmlns: "http://www.w3.org/2000/svg",
        width: t != null ? t : l,
        height: t != null ? t : l,
        fill: r != null ? r : d,
        viewBox: "0 0 256 256",
        transform: c || g ? "scale(-1, 1)" : void 0,
        ...w,
        ...x
    }, !!n && /* @__PURE__ */ __TURBOPACK__imported__module__71645__25["createElement"]("title", null, n), i, m.get(o1 != null ? o1 : f));
});
p.displayName = "IconBase";
;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/defs/HandCoins.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__27 = __TURBOPACK__imported__module__71645__;
;
const e = /* @__PURE__ */ new Map([
    [
        "bold",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"](__TURBOPACK__imported__module__71645__27["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"]("path", {
            d: "M232.76,137.88A28.39,28.39,0,0,0,208.13,133L172,141.26c0-.42,0-.84,0-1.26a32,32,0,0,0-32-32H89.94a35.76,35.76,0,0,0-25.45,10.54L43,140H20A20,20,0,0,0,0,160v40a20,20,0,0,0,20,20H120a11.89,11.89,0,0,0,2.91-.36l64-16a11.4,11.4,0,0,0,1.79-.6l38.82-16.54c.23-.09.45-.19.67-.3a28.61,28.61,0,0,0,4.57-48.32ZM36,196H24V164H36Zm181.68-31.39-37.51,16L118.52,196H60V157l21.46-21.46A11.93,11.93,0,0,1,89.94,132H140a8,8,0,0,1,0,16H112a12,12,0,0,0,0,24h32a12.19,12.19,0,0,0,2.69-.3l67-15.41.47-.12a4.61,4.61,0,0,1,5.82,4.44A4.58,4.58,0,0,1,217.68,164.61ZM164,100a40.36,40.36,0,0,0,5.18-.34,40,40,0,1,0,29.67-59.32A40,40,0,1,0,164,100Zm40-36a16,16,0,1,1-16,16A16,16,0,0,1,204,64ZM164,44a16,16,0,0,1,12.94,6.58A39.9,39.9,0,0,0,164.2,76H164a16,16,0,0,1,0-32Z"
        }))
    ],
    [
        "duotone",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"](__TURBOPACK__imported__module__71645__27["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"]("path", {
            d: "M16,152H48v56H16a8,8,0,0,1-8-8V160A8,8,0,0,1,16,152ZM204,56a28,28,0,0,0-12,2.71h0A28,28,0,1,0,176,85.29h0A28,28,0,1,0,204,56Z",
            opacity: "0.2"
        }), /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"]("path", {
            d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z"
        }))
    ],
    [
        "fill",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"](__TURBOPACK__imported__module__71645__27["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"]("path", {
            d: "M128.09,57.38a36,36,0,0,1,55.17-27.82,4,4,0,0,1-.56,7A52.06,52.06,0,0,0,152,84c0,1.17,0,2.34.12,3.49a4,4,0,0,1-6,3.76A36,36,0,0,1,128.09,57.38ZM240,160.61a24.47,24.47,0,0,1-13.6,22l-.44.2-38.83,16.54a6.94,6.94,0,0,1-1.19.4l-64,16A7.93,7.93,0,0,1,120,216H16A16,16,0,0,1,0,200V160a16,16,0,0,1,16-16H44.69l22.62-22.63A31.82,31.82,0,0,1,89.94,112H140a28,28,0,0,1,27.25,34.45l41.84-9.62A24.61,24.61,0,0,1,240,160.61Zm-16,0a8.61,8.61,0,0,0-10.87-8.3l-.31.08-67,15.41a8.32,8.32,0,0,1-1.79.2H112a8,8,0,0,1,0-16h28a12,12,0,0,0,0-24H89.94a15.86,15.86,0,0,0-11.31,4.69L56,155.31V200h63l62.43-15.61,38-16.18A8.56,8.56,0,0,0,224,160.61ZM168,84a36,36,0,1,0,36-36A36,36,0,0,0,168,84Z"
        }))
    ],
    [
        "light",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"](__TURBOPACK__imported__module__71645__27["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"]("path", {
            d: "M229.12,142.65a22.43,22.43,0,0,0-19.55-3.88l-45.24,10.4A26,26,0,0,0,140,114H89.94a29.78,29.78,0,0,0-21.21,8.79L45.52,146H16A14,14,0,0,0,2,160v40a14,14,0,0,0,14,14H120a6,6,0,0,0,1.46-.18l64-16a7.16,7.16,0,0,0,.89-.3L225.17,181l.33-.15a22.6,22.6,0,0,0,3.62-38.18ZM14,200V160a2,2,0,0,1,2-2H42v44H16A2,2,0,0,1,14,200Zm206.28-30-38.2,16.27L119.26,202H54V154.49l23.21-23.22A17.88,17.88,0,0,1,89.94,126H140a14,14,0,0,1,0,28H112a6,6,0,0,0,0,12h32a6,6,0,0,0,1.34-.15l67-15.41.24-.06A10.6,10.6,0,0,1,220.28,170ZM164,94a34.54,34.54,0,0,0,7.28-.78,34,34,0,1,0,25.46-42.43A34,34,0,1,0,164,94Zm62-10a22,22,0,1,1-22-22A22,22,0,0,1,226,84ZM164,38a21.94,21.94,0,0,1,21.51,17.49,34,34,0,0,0-15.38,25.65A22,22,0,1,1,164,38Z"
        }))
    ],
    [
        "regular",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"](__TURBOPACK__imported__module__71645__27["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"]("path", {
            d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z"
        }))
    ],
    [
        "thin",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"](__TURBOPACK__imported__module__71645__27["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"]("path", {
            d: "M227.9,144.24a20.45,20.45,0,0,0-17.84-3.53L160.75,152A23.76,23.76,0,0,0,164,140a24,24,0,0,0-24-24H89.94a27.81,27.81,0,0,0-19.8,8.2L46.34,148H16A12,12,0,0,0,4,160v40a12,12,0,0,0,12,12H120a4,4,0,0,0,1-.12l64-16a4.69,4.69,0,0,0,.6-.2l38.82-16.54.22-.1a20.6,20.6,0,0,0,3.29-34.8ZM12,200V160a4,4,0,0,1,4-4H44v48H16A4,4,0,0,1,12,200Zm209.13-28.17L182.72,188.2,119.51,204H52V153.66l23.8-23.8A19.86,19.86,0,0,1,89.94,124H140a16,16,0,0,1,0,32H112a4,4,0,0,0,0,8h32a3.94,3.94,0,0,0,.9-.1l67-15.41.16,0a12.6,12.6,0,0,1,9,23.38ZM164,92a31.88,31.88,0,0,0,8.73-1.2,32,32,0,1,0,22.55-37.58A32,32,0,1,0,164,92Zm64-8a24,24,0,1,1-24-24A24,24,0,0,1,228,84ZM164,36a24,24,0,0,1,23.74,20.46A32,32,0,0,0,172,82.62,24,24,0,1,1,164,36Z"
        }))
    ]
]);
;
;
;
;
const n = __TURBOPACK__imported__module__71645__24["forwardRef"]((a, e1)=>/* @__PURE__ */ __TURBOPACK__imported__module__71645__24["createElement"](p, {
        ref: e1,
        ...a,
        weights: e
    }));
n.displayName = "HandCoinsIcon";
const m = n;
;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/csr/Receipt.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__28 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/defs/Receipt.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__29 = __TURBOPACK__imported__module__71645__;
;
const e1 = /* @__PURE__ */ new Map([
    [
        "bold",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"](__TURBOPACK__imported__module__71645__29["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"]("path", {
            d: "M68,100A12,12,0,0,1,80,88h96a12,12,0,0,1,0,24H80A12,12,0,0,1,68,100Zm12,52h96a12,12,0,0,0,0-24H80a12,12,0,0,0,0,24ZM236,56V208a12,12,0,0,1-17.37,10.73L192,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L128,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L64,205.42,37.37,218.73A12,12,0,0,1,20,208V56A20,20,0,0,1,40,36H216A20,20,0,0,1,236,56Zm-24,4H44V188.58l14.63-7.31a12,12,0,0,1,10.74,0L96,194.58l26.63-13.31a12,12,0,0,1,10.74,0L160,194.58l26.63-13.31a12,12,0,0,1,10.74,0L212,188.58Z"
        }))
    ],
    [
        "duotone",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"](__TURBOPACK__imported__module__71645__29["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"]("path", {
            d: "M224,56V208l-32-16-32,16-32-16L96,208,64,192,32,208V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z",
            opacity: "0.2"
        }), /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"]("path", {
            d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z"
        }))
    ],
    [
        "fill",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"](__TURBOPACK__imported__module__71645__29["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"]("path", {
            d: "M216,40H40A16,16,0,0,0,24,56V208a8,8,0,0,0,11.58,7.15L64,200.94l28.42,14.21a8,8,0,0,0,7.16,0L128,200.94l28.42,14.21a8,8,0,0,0,7.16,0L192,200.94l28.42,14.21A8,8,0,0,0,232,208V56A16,16,0,0,0,216,40ZM176,144H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Z"
        }))
    ],
    [
        "light",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"](__TURBOPACK__imported__module__71645__29["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"]("path", {
            d: "M182,104a6,6,0,0,1-6,6H80a6,6,0,0,1,0-12h96A6,6,0,0,1,182,104Zm-6,26H80a6,6,0,0,0,0,12h96a6,6,0,0,0,0-12Zm54-74V208a6,6,0,0,1-2.85,5.1,5.93,5.93,0,0,1-3.15.9,6,6,0,0,1-2.68-.63L192,198.71l-29.32,14.66a6,6,0,0,1-5.36,0L128,198.71,98.68,213.37a6,6,0,0,1-5.36,0L64,198.71,34.68,213.37A6,6,0,0,1,26,208V56A14,14,0,0,1,40,42H216A14,14,0,0,1,230,56Zm-12,0a2,2,0,0,0-2-2H40a2,2,0,0,0-2,2V198.29l23.32-11.66a6,6,0,0,1,5.36,0L96,201.29l29.32-14.66a6,6,0,0,1,5.36,0L160,201.29l29.32-14.66a6,6,0,0,1,5.36,0L218,198.29Z"
        }))
    ],
    [
        "regular",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"](__TURBOPACK__imported__module__71645__29["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"]("path", {
            d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z"
        }))
    ],
    [
        "thin",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"](__TURBOPACK__imported__module__71645__29["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"]("path", {
            d: "M180,104a4,4,0,0,1-4,4H80a4,4,0,0,1,0-8h96A4,4,0,0,1,180,104Zm-4,28H80a4,4,0,0,0,0,8h96a4,4,0,0,0,0-8Zm52-76V208a4,4,0,0,1-4,4,4.05,4.05,0,0,1-1.79-.42L192,196.47l-30.21,15.11a4,4,0,0,1-3.58,0L128,196.47,97.79,211.58a4,4,0,0,1-3.58,0L64,196.47,33.79,211.58A4,4,0,0,1,28,208V56A12,12,0,0,1,40,44H216A12,12,0,0,1,228,56Zm-8,0a4,4,0,0,0-4-4H40a4,4,0,0,0-4,4V201.53l26.21-13.11a4,4,0,0,1,3.58,0L96,203.53l30.21-15.11a4,4,0,0,1,3.58,0L160,203.53l30.21-15.11a4,4,0,0,1,3.58,0L220,201.53Z"
        }))
    ]
]);
;
;
;
;
const o1 = __TURBOPACK__imported__module__71645__28["forwardRef"]((t, c)=>/* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"](p, {
        ref: c,
        ...t,
        weights: e1
    }));
o1.displayName = "ReceiptIcon";
const p1 = o1;
;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/csr/Vault.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__30 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/defs/Vault.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__31 = __TURBOPACK__imported__module__71645__;
;
const e2 = /* @__PURE__ */ new Map([
    [
        "bold",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"](__TURBOPACK__imported__module__71645__31["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"]("path", {
            d: "M216,36H40A20,20,0,0,0,20,56V192a20,20,0,0,0,20,20H52v12a12,12,0,0,0,24,0V212H180v12a12,12,0,0,0,24,0V212h12a20,20,0,0,0,20-20V56A20,20,0,0,0,216,36ZM44,188V60H212v52H190.32a44,44,0,1,0,0,24H212v52Zm124-64a20,20,0,1,1-20-20A20,20,0,0,1,168,124Z"
        }))
    ],
    [
        "duotone",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"](__TURBOPACK__imported__module__71645__31["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"]("path", {
            d: "M216,48H40a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8H216a8,8,0,0,0,8-8V56A8,8,0,0,0,216,48ZM152,168a40,40,0,1,1,40-40A40,40,0,0,1,152,168Z",
            opacity: "0.2"
        }), /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"]("path", {
            d: "M216,40H40A16,16,0,0,0,24,56V192a16,16,0,0,0,16,16H56v16a8,8,0,0,0,16,0V208H184v16a8,8,0,0,0,16,0V208h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,152H40V56H216v64H199.32a48,48,0,1,0,0,16H216v56Zm-50.16-72a16,16,0,1,0,0,16H183a32,32,0,1,1,0-16Z"
        }))
    ],
    [
        "fill",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"](__TURBOPACK__imported__module__71645__31["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"]("path", {
            d: "M216,40H40A16,16,0,0,0,24,56V192a16,16,0,0,0,16,16H56v16a8,8,0,0,0,16,0V208H184v16a8,8,0,0,0,16,0V208h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm-8,96H179.09a36,36,0,1,1,0-16H208a8,8,0,0,1,0,16Zm-44-8a20,20,0,1,1-20-20A20,20,0,0,1,164,128Z"
        }))
    ],
    [
        "light",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"](__TURBOPACK__imported__module__71645__31["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"]("path", {
            d: "M216,42H40A14,14,0,0,0,26,56V192a14,14,0,0,0,14,14H58v18a6,6,0,0,0,12,0V206H186v18a6,6,0,0,0,12,0V206h18a14,14,0,0,0,14-14V56A14,14,0,0,0,216,42Zm0,152H40a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2H216a2,2,0,0,1,2,2v66H197.6a46,46,0,1,0,0,12H218v58A2,2,0,0,1,216,194Zm-51.37-72a14,14,0,1,0,0,12h20.83a34,34,0,1,1,0-12Z"
        }))
    ],
    [
        "regular",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"](__TURBOPACK__imported__module__71645__31["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"]("path", {
            d: "M216,40H40A16,16,0,0,0,24,56V192a16,16,0,0,0,16,16H56v16a8,8,0,0,0,16,0V208H184v16a8,8,0,0,0,16,0V208h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,152H40V56H216v64H199.32a48,48,0,1,0,0,16H216v56Zm-50.16-72a16,16,0,1,0,0,16H183a32,32,0,1,1,0-16Z"
        }))
    ],
    [
        "thin",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"](__TURBOPACK__imported__module__71645__31["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__31["createElement"]("path", {
            d: "M216,44H40A12,12,0,0,0,28,56V192a12,12,0,0,0,12,12H60v20a4,4,0,0,0,8,0V204H188v20a4,4,0,0,0,8,0V204h20a12,12,0,0,0,12-12V56A12,12,0,0,0,216,44Zm0,152H40a4,4,0,0,1-4-4V56a4,4,0,0,1,4-4H216a4,4,0,0,1,4,4v68H195.81a44,44,0,1,0,0,8H220v60A4,4,0,0,1,216,196Zm-52.7-72a12,12,0,1,0,0,8h24.47a36,36,0,1,1,0-8Z"
        }))
    ]
]);
;
;
;
;
const t = __TURBOPACK__imported__module__71645__30["forwardRef"]((a, e)=>/* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"](p, {
        ref: e,
        ...a,
        weights: e2
    }));
t.displayName = "VaultIcon";
const n1 = t;
;
'use client';
;
;
;
;
;
;
;
;
;
;
const base = ("TURBOPACK compile-time value", "/trato/app") ?? '';
/* Los componentes de React Bits son .jsx: se tipan aca con lo que usa la pagina. */ const BlurText1 = __TURBOPACK__default__export__;
/* Los colores son los que eligio Facu. Lo que se toco es el reparto de la luz:
   el haz sale de un punto y el negro manda. */ const RAYS = {
    color: '#994dff',
    particleColor: '#76eaff',
    angle: 0,
    spread: 1.75,
    particleCount: 18000,
    sparkle: 1.5,
    rippleStrength: 1.9,
    intro: true,
    intensity: 1.45,
    length: 1.8,
    originX: 0.5,
    rayCount: 4,
    particleSize: 0.7,
    speed: 1.65,
    hoverRadius: 0.18,
    rippleSpeed: 1,
    introDuration: 1.6,
    lightMode: false
};
const STEPS = [
    {
        n: '01',
        Icon: n1,
        t: 'The client deposits',
        d: 'They pay once and the money goes into the contract, not into the account of whoever sent the link.'
    },
    {
        n: '02',
        Icon: m,
        t: 'Each one claims their part',
        d: 'They sign from their own wallet, whenever they want. Nobody has to ask anyone for permission.'
    },
    {
        n: '03',
        Icon: p1,
        t: 'The receipt stays',
        d: 'Payer, amount, split and the full hash, read from the chain.'
    }
];
const FEATURES = [
    {
        t: 'Contract on Stellar',
        d: 'Soroban, the split in basis points that add up to 10,000.',
        img: '/landing/features/feature-contract.jpg'
    },
    {
        t: 'No account for the client',
        d: 'Open the link, sign a payment, leave with the receipt.',
        img: '/landing/features/feature-link.jpg'
    },
    {
        t: 'Verifiable receipt',
        d: 'Every payment leaves its transaction and its QR behind.',
        img: '/landing/features/feature-receipt.jpg'
    },
    {
        t: '36 tests',
        d: 'Contract and vault, with CI on every push.',
        img: '/landing/features/feature-tests.jpg'
    }
];
const STACK = [
    'Stellar',
    'Soroban',
    'Rust',
    'Next.js',
    'Cloudflare Workers'
];
const CONTRACTS = [
    {
        label: 'Testnet',
        id: 'CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E'
    },
    {
        label: 'Mainnet',
        id: 'CDRLNAL3LHJJ5T7ZGIVZBODQ5GCDDCZP6RGHEZAGKAFNKLE5INLGX6B5'
    },
    {
        label: 'Token TST',
        id: 'CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI'
    }
];
function Landing() {
    const trackRef = (0, __TURBOPACK__imported__module__71645__["useRef"])(null);
    const node1 = (0, __TURBOPACK__imported__module__71645__["useRef"])(null);
    const node2 = (0, __TURBOPACK__imported__module__71645__["useRef"])(null);
    const node3 = (0, __TURBOPACK__imported__module__71645__["useRef"])(null);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("main", {
        className: "lp",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
                className: "lp-hero",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                        className: "hero-rays",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                            style: {
                                width: '100%',
                                height: '600px',
                                position: 'relative'
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(ParticleRays, {
                                ...RAYS,
                                style: {
                                    width: '100%',
                                    height: '100%'
                                }
                            })
                        })
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "hero-inner",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h1", {
                                className: "hero-title",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(BlurText1, {
                                    text: "The split is paid by the contract.",
                                    delay: 70,
                                    animateBy: "words",
                                    direction: "top"
                                })
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                className: "sub",
                                children: "One job, several people, one pot of money nobody has to split by hand."
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                className: "cta",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                    className: "btn",
                                    href: `${base}/proyectos/`,
                                    children: "Enter the app"
                                })
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("section", {
                className: "orbe",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                    className: "orbe-stage",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                            className: "orbe-halo"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                            className: "orbe-ring orbe-ring--1"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                            className: "orbe-ring orbe-ring--2"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                            className: "orbe-core",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
                                src: `${base}/brand/trato-simbolo.svg`,
                                alt: "",
                                width: 44,
                                height: 44
                            })
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(OrbitingCircles, {
                            radius: 104,
                            duration: 26,
                            iconSize: 7,
                            path: false,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: "orbe-dot"
                            })
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(OrbitingCircles, {
                            radius: 104,
                            duration: 26,
                            reverse: true,
                            iconSize: 7,
                            path: false,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: "orbe-dot orbe-dot--cian"
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
                className: "pasos",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h2", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(BlurText1, {
                            text: "Three steps",
                            delay: 60,
                            animateBy: "words",
                            direction: "top",
                            trigger: "load"
                        })
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "pasos-wrap",
                        ref: trackRef,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                className: "nodos",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "nodo",
                                        ref: node1
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "nodo",
                                        ref: node2
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "nodo",
                                        ref: node3
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(AnimatedBeam, {
                                containerRef: trackRef,
                                fromRef: node1,
                                toRef: node2,
                                curvature: 0,
                                pathColor: "#8f7cc4",
                                pathWidth: 1,
                                pathOpacity: 0.28,
                                gradientStartColor: "#994dff",
                                gradientStopColor: "#76eaff",
                                duration: 3.2
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(AnimatedBeam, {
                                containerRef: trackRef,
                                fromRef: node2,
                                toRef: node3,
                                curvature: 0,
                                pathColor: "#8f7cc4",
                                pathWidth: 1,
                                pathOpacity: 0.28,
                                gradientStartColor: "#994dff",
                                gradientStopColor: "#76eaff",
                                duration: 3.2,
                                delay: 1.6
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                className: "grid3",
                                children: STEPS.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__default__export__1, {
                                        className: "card",
                                        style: {},
                                        intensity: 0.55,
                                        spotlightSize: 320,
                                        spotlightColor: "rgba(153, 77, 255, 0.45)",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(p.Icon, {
                                                className: "paso-icon",
                                                size: 30,
                                                weight: "bold",
                                                "aria-hidden": "true"
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "num",
                                                children: p.n
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h3", {
                                                children: p.t
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                                children: p.d
                                            })
                                        ]
                                    }, p.n))
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("section", {
                className: "stack",
                "aria-label": "Built with",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Marquee, {
                    repeat: 2,
                    pauseOnHover: true,
                    className: "stack-marquee",
                    children: STACK.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                            className: "stack-item",
                            children: [
                                s === 'Stellar' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
                                    src: `${base}/brand/stellar.svg`,
                                    alt: "",
                                    width: 16,
                                    height: 16
                                }) : null,
                                s
                            ]
                        }, s))
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
                className: "adentro",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h2", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(BlurText1, {
                            text: "What is inside",
                            delay: 60,
                            animateBy: "words",
                            direction: "top",
                            trigger: "load"
                        })
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                        className: "grid4",
                        children: FEATURES.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__default__export__1, {
                                className: "mini",
                                style: {},
                                intensity: 0.5,
                                spotlightSize: 280,
                                spotlightColor: "rgba(118, 234, 255, 0.35)",
                                children: [
                                    f.img ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
                                        className: "feature-img",
                                        src: `${base}${f.img}`,
                                        alt: "",
                                        width: 320,
                                        height: 320,
                                        loading: "lazy"
                                    }) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h3", {
                                        children: f.t
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                        children: f.d
                                    })
                                ]
                            }, f.t))
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
                className: "contratos",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h2", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(BlurText1, {
                            text: "Contracts",
                            delay: 60,
                            animateBy: "words",
                            direction: "top",
                            trigger: "load"
                        })
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                        className: "contratos-lista",
                        children: CONTRACTS.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                className: "contrato",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "contrato-label",
                                        children: c.label
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("code", {
                                        className: "contrato-id",
                                        children: c.id
                                    })
                                ]
                            }, c.label))
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("footer", {
                className: "pie",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
                        src: `${base}/brand/trato-lockup-blanco.svg`,
                        alt: "Trato",
                        height: 18
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                        children: "Built for creative work on Stellar."
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("nav", {
                        className: "pie-links",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                href: "https://x.com/facundoromeroar",
                                children: "X"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                href: "https://www.linkedin.com/in/nfacundoromero",
                                children: "LinkedIn"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                href: "https://github.com/rfacuuu/trato",
                                children: "Repo"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                href: `${base}/`,
                                children: "Site"
                            })
                        ]
                    })
                ]
            })
        ]
    });
}
__turbopack_context__.s([
    "default",
    0,
    Landing
], 3026);
})]);