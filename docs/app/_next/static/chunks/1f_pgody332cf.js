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
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/csr/HandCoins.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__23 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/lib/IconBase.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__24 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/lib/context.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__25 = __TURBOPACK__imported__module__71645__;
;
const o = (0, __TURBOPACK__imported__module__71645__25["createContext"])({
    color: "currentColor",
    size: "1em",
    weight: "regular",
    mirrored: !1
});
;
;
;
const p = __TURBOPACK__imported__module__71645__24["forwardRef"]((s, a)=>{
    const { alt: n, color: r, size: t, weight: o1, mirrored: c, children: i, weights: m, ...x } = s, { color: d = "currentColor", size: l, weight: f = "regular", mirrored: g = !1, ...w } = __TURBOPACK__imported__module__71645__24["useContext"](o);
    return /* @__PURE__ */ __TURBOPACK__imported__module__71645__24["createElement"]("svg", {
        ref: a,
        xmlns: "http://www.w3.org/2000/svg",
        width: t != null ? t : l,
        height: t != null ? t : l,
        fill: r != null ? r : d,
        viewBox: "0 0 256 256",
        transform: c || g ? "scale(-1, 1)" : void 0,
        ...w,
        ...x
    }, !!n && /* @__PURE__ */ __TURBOPACK__imported__module__71645__24["createElement"]("title", null, n), i, m.get(o1 != null ? o1 : f));
});
p.displayName = "IconBase";
;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/defs/HandCoins.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__26 = __TURBOPACK__imported__module__71645__;
;
const e = /* @__PURE__ */ new Map([
    [
        "bold",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"](__TURBOPACK__imported__module__71645__26["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"]("path", {
            d: "M232.76,137.88A28.39,28.39,0,0,0,208.13,133L172,141.26c0-.42,0-.84,0-1.26a32,32,0,0,0-32-32H89.94a35.76,35.76,0,0,0-25.45,10.54L43,140H20A20,20,0,0,0,0,160v40a20,20,0,0,0,20,20H120a11.89,11.89,0,0,0,2.91-.36l64-16a11.4,11.4,0,0,0,1.79-.6l38.82-16.54c.23-.09.45-.19.67-.3a28.61,28.61,0,0,0,4.57-48.32ZM36,196H24V164H36Zm181.68-31.39-37.51,16L118.52,196H60V157l21.46-21.46A11.93,11.93,0,0,1,89.94,132H140a8,8,0,0,1,0,16H112a12,12,0,0,0,0,24h32a12.19,12.19,0,0,0,2.69-.3l67-15.41.47-.12a4.61,4.61,0,0,1,5.82,4.44A4.58,4.58,0,0,1,217.68,164.61ZM164,100a40.36,40.36,0,0,0,5.18-.34,40,40,0,1,0,29.67-59.32A40,40,0,1,0,164,100Zm40-36a16,16,0,1,1-16,16A16,16,0,0,1,204,64ZM164,44a16,16,0,0,1,12.94,6.58A39.9,39.9,0,0,0,164.2,76H164a16,16,0,0,1,0-32Z"
        }))
    ],
    [
        "duotone",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"](__TURBOPACK__imported__module__71645__26["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"]("path", {
            d: "M16,152H48v56H16a8,8,0,0,1-8-8V160A8,8,0,0,1,16,152ZM204,56a28,28,0,0,0-12,2.71h0A28,28,0,1,0,176,85.29h0A28,28,0,1,0,204,56Z",
            opacity: "0.2"
        }), /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"]("path", {
            d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z"
        }))
    ],
    [
        "fill",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"](__TURBOPACK__imported__module__71645__26["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"]("path", {
            d: "M128.09,57.38a36,36,0,0,1,55.17-27.82,4,4,0,0,1-.56,7A52.06,52.06,0,0,0,152,84c0,1.17,0,2.34.12,3.49a4,4,0,0,1-6,3.76A36,36,0,0,1,128.09,57.38ZM240,160.61a24.47,24.47,0,0,1-13.6,22l-.44.2-38.83,16.54a6.94,6.94,0,0,1-1.19.4l-64,16A7.93,7.93,0,0,1,120,216H16A16,16,0,0,1,0,200V160a16,16,0,0,1,16-16H44.69l22.62-22.63A31.82,31.82,0,0,1,89.94,112H140a28,28,0,0,1,27.25,34.45l41.84-9.62A24.61,24.61,0,0,1,240,160.61Zm-16,0a8.61,8.61,0,0,0-10.87-8.3l-.31.08-67,15.41a8.32,8.32,0,0,1-1.79.2H112a8,8,0,0,1,0-16h28a12,12,0,0,0,0-24H89.94a15.86,15.86,0,0,0-11.31,4.69L56,155.31V200h63l62.43-15.61,38-16.18A8.56,8.56,0,0,0,224,160.61ZM168,84a36,36,0,1,0,36-36A36,36,0,0,0,168,84Z"
        }))
    ],
    [
        "light",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"](__TURBOPACK__imported__module__71645__26["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"]("path", {
            d: "M229.12,142.65a22.43,22.43,0,0,0-19.55-3.88l-45.24,10.4A26,26,0,0,0,140,114H89.94a29.78,29.78,0,0,0-21.21,8.79L45.52,146H16A14,14,0,0,0,2,160v40a14,14,0,0,0,14,14H120a6,6,0,0,0,1.46-.18l64-16a7.16,7.16,0,0,0,.89-.3L225.17,181l.33-.15a22.6,22.6,0,0,0,3.62-38.18ZM14,200V160a2,2,0,0,1,2-2H42v44H16A2,2,0,0,1,14,200Zm206.28-30-38.2,16.27L119.26,202H54V154.49l23.21-23.22A17.88,17.88,0,0,1,89.94,126H140a14,14,0,0,1,0,28H112a6,6,0,0,0,0,12h32a6,6,0,0,0,1.34-.15l67-15.41.24-.06A10.6,10.6,0,0,1,220.28,170ZM164,94a34.54,34.54,0,0,0,7.28-.78,34,34,0,1,0,25.46-42.43A34,34,0,1,0,164,94Zm62-10a22,22,0,1,1-22-22A22,22,0,0,1,226,84ZM164,38a21.94,21.94,0,0,1,21.51,17.49,34,34,0,0,0-15.38,25.65A22,22,0,1,1,164,38Z"
        }))
    ],
    [
        "regular",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"](__TURBOPACK__imported__module__71645__26["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"]("path", {
            d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z"
        }))
    ],
    [
        "thin",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"](__TURBOPACK__imported__module__71645__26["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__26["createElement"]("path", {
            d: "M227.9,144.24a20.45,20.45,0,0,0-17.84-3.53L160.75,152A23.76,23.76,0,0,0,164,140a24,24,0,0,0-24-24H89.94a27.81,27.81,0,0,0-19.8,8.2L46.34,148H16A12,12,0,0,0,4,160v40a12,12,0,0,0,12,12H120a4,4,0,0,0,1-.12l64-16a4.69,4.69,0,0,0,.6-.2l38.82-16.54.22-.1a20.6,20.6,0,0,0,3.29-34.8ZM12,200V160a4,4,0,0,1,4-4H44v48H16A4,4,0,0,1,12,200Zm209.13-28.17L182.72,188.2,119.51,204H52V153.66l23.8-23.8A19.86,19.86,0,0,1,89.94,124H140a16,16,0,0,1,0,32H112a4,4,0,0,0,0,8h32a3.94,3.94,0,0,0,.9-.1l67-15.41.16,0a12.6,12.6,0,0,1,9,23.38ZM164,92a31.88,31.88,0,0,0,8.73-1.2,32,32,0,1,0,22.55-37.58A32,32,0,1,0,164,92Zm64-8a24,24,0,1,1-24-24A24,24,0,0,1,228,84ZM164,36a24,24,0,0,1,23.74,20.46A32,32,0,0,0,172,82.62,24,24,0,1,1,164,36Z"
        }))
    ]
]);
;
;
;
;
const n = __TURBOPACK__imported__module__71645__23["forwardRef"]((a, e1)=>/* @__PURE__ */ __TURBOPACK__imported__module__71645__23["createElement"](p, {
        ref: e1,
        ...a,
        weights: e
    }));
n.displayName = "HandCoinsIcon";
const m = n;
;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/csr/Receipt.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__27 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/defs/Receipt.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__28 = __TURBOPACK__imported__module__71645__;
;
const e1 = /* @__PURE__ */ new Map([
    [
        "bold",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"](__TURBOPACK__imported__module__71645__28["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"]("path", {
            d: "M68,100A12,12,0,0,1,80,88h96a12,12,0,0,1,0,24H80A12,12,0,0,1,68,100Zm12,52h96a12,12,0,0,0,0-24H80a12,12,0,0,0,0,24ZM236,56V208a12,12,0,0,1-17.37,10.73L192,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L128,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L64,205.42,37.37,218.73A12,12,0,0,1,20,208V56A20,20,0,0,1,40,36H216A20,20,0,0,1,236,56Zm-24,4H44V188.58l14.63-7.31a12,12,0,0,1,10.74,0L96,194.58l26.63-13.31a12,12,0,0,1,10.74,0L160,194.58l26.63-13.31a12,12,0,0,1,10.74,0L212,188.58Z"
        }))
    ],
    [
        "duotone",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"](__TURBOPACK__imported__module__71645__28["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"]("path", {
            d: "M224,56V208l-32-16-32,16-32-16L96,208,64,192,32,208V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z",
            opacity: "0.2"
        }), /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"]("path", {
            d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z"
        }))
    ],
    [
        "fill",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"](__TURBOPACK__imported__module__71645__28["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"]("path", {
            d: "M216,40H40A16,16,0,0,0,24,56V208a8,8,0,0,0,11.58,7.15L64,200.94l28.42,14.21a8,8,0,0,0,7.16,0L128,200.94l28.42,14.21a8,8,0,0,0,7.16,0L192,200.94l28.42,14.21A8,8,0,0,0,232,208V56A16,16,0,0,0,216,40ZM176,144H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Z"
        }))
    ],
    [
        "light",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"](__TURBOPACK__imported__module__71645__28["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"]("path", {
            d: "M182,104a6,6,0,0,1-6,6H80a6,6,0,0,1,0-12h96A6,6,0,0,1,182,104Zm-6,26H80a6,6,0,0,0,0,12h96a6,6,0,0,0,0-12Zm54-74V208a6,6,0,0,1-2.85,5.1,5.93,5.93,0,0,1-3.15.9,6,6,0,0,1-2.68-.63L192,198.71l-29.32,14.66a6,6,0,0,1-5.36,0L128,198.71,98.68,213.37a6,6,0,0,1-5.36,0L64,198.71,34.68,213.37A6,6,0,0,1,26,208V56A14,14,0,0,1,40,42H216A14,14,0,0,1,230,56Zm-12,0a2,2,0,0,0-2-2H40a2,2,0,0,0-2,2V198.29l23.32-11.66a6,6,0,0,1,5.36,0L96,201.29l29.32-14.66a6,6,0,0,1,5.36,0L160,201.29l29.32-14.66a6,6,0,0,1,5.36,0L218,198.29Z"
        }))
    ],
    [
        "regular",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"](__TURBOPACK__imported__module__71645__28["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"]("path", {
            d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z"
        }))
    ],
    [
        "thin",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"](__TURBOPACK__imported__module__71645__28["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__28["createElement"]("path", {
            d: "M180,104a4,4,0,0,1-4,4H80a4,4,0,0,1,0-8h96A4,4,0,0,1,180,104Zm-4,28H80a4,4,0,0,0,0,8h96a4,4,0,0,0,0-8Zm52-76V208a4,4,0,0,1-4,4,4.05,4.05,0,0,1-1.79-.42L192,196.47l-30.21,15.11a4,4,0,0,1-3.58,0L128,196.47,97.79,211.58a4,4,0,0,1-3.58,0L64,196.47,33.79,211.58A4,4,0,0,1,28,208V56A12,12,0,0,1,40,44H216A12,12,0,0,1,228,56Zm-8,0a4,4,0,0,0-4-4H40a4,4,0,0,0-4,4V201.53l26.21-13.11a4,4,0,0,1,3.58,0L96,203.53l30.21-15.11a4,4,0,0,1,3.58,0L160,203.53l30.21-15.11a4,4,0,0,1,3.58,0L220,201.53Z"
        }))
    ]
]);
;
;
;
;
const o1 = __TURBOPACK__imported__module__71645__27["forwardRef"]((t, c)=>/* @__PURE__ */ __TURBOPACK__imported__module__71645__27["createElement"](p, {
        ref: c,
        ...t,
        weights: e1
    }));
o1.displayName = "ReceiptIcon";
const p1 = o1;
;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/csr/Vault.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__29 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/@phosphor-icons/react/dist/defs/Vault.es.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__30 = __TURBOPACK__imported__module__71645__;
;
const e2 = /* @__PURE__ */ new Map([
    [
        "bold",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"](__TURBOPACK__imported__module__71645__30["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"]("path", {
            d: "M216,36H40A20,20,0,0,0,20,56V192a20,20,0,0,0,20,20H52v12a12,12,0,0,0,24,0V212H180v12a12,12,0,0,0,24,0V212h12a20,20,0,0,0,20-20V56A20,20,0,0,0,216,36ZM44,188V60H212v52H190.32a44,44,0,1,0,0,24H212v52Zm124-64a20,20,0,1,1-20-20A20,20,0,0,1,168,124Z"
        }))
    ],
    [
        "duotone",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"](__TURBOPACK__imported__module__71645__30["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"]("path", {
            d: "M216,48H40a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8H216a8,8,0,0,0,8-8V56A8,8,0,0,0,216,48ZM152,168a40,40,0,1,1,40-40A40,40,0,0,1,152,168Z",
            opacity: "0.2"
        }), /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"]("path", {
            d: "M216,40H40A16,16,0,0,0,24,56V192a16,16,0,0,0,16,16H56v16a8,8,0,0,0,16,0V208H184v16a8,8,0,0,0,16,0V208h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,152H40V56H216v64H199.32a48,48,0,1,0,0,16H216v56Zm-50.16-72a16,16,0,1,0,0,16H183a32,32,0,1,1,0-16Z"
        }))
    ],
    [
        "fill",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"](__TURBOPACK__imported__module__71645__30["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"]("path", {
            d: "M216,40H40A16,16,0,0,0,24,56V192a16,16,0,0,0,16,16H56v16a8,8,0,0,0,16,0V208H184v16a8,8,0,0,0,16,0V208h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm-8,96H179.09a36,36,0,1,1,0-16H208a8,8,0,0,1,0,16Zm-44-8a20,20,0,1,1-20-20A20,20,0,0,1,164,128Z"
        }))
    ],
    [
        "light",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"](__TURBOPACK__imported__module__71645__30["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"]("path", {
            d: "M216,42H40A14,14,0,0,0,26,56V192a14,14,0,0,0,14,14H58v18a6,6,0,0,0,12,0V206H186v18a6,6,0,0,0,12,0V206h18a14,14,0,0,0,14-14V56A14,14,0,0,0,216,42Zm0,152H40a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2H216a2,2,0,0,1,2,2v66H197.6a46,46,0,1,0,0,12H218v58A2,2,0,0,1,216,194Zm-51.37-72a14,14,0,1,0,0,12h20.83a34,34,0,1,1,0-12Z"
        }))
    ],
    [
        "regular",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"](__TURBOPACK__imported__module__71645__30["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"]("path", {
            d: "M216,40H40A16,16,0,0,0,24,56V192a16,16,0,0,0,16,16H56v16a8,8,0,0,0,16,0V208H184v16a8,8,0,0,0,16,0V208h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,152H40V56H216v64H199.32a48,48,0,1,0,0,16H216v56Zm-50.16-72a16,16,0,1,0,0,16H183a32,32,0,1,1,0-16Z"
        }))
    ],
    [
        "thin",
        /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"](__TURBOPACK__imported__module__71645__30["Fragment"], null, /* @__PURE__ */ __TURBOPACK__imported__module__71645__30["createElement"]("path", {
            d: "M216,44H40A12,12,0,0,0,28,56V192a12,12,0,0,0,12,12H60v20a4,4,0,0,0,8,0V204H188v20a4,4,0,0,0,8,0V204h20a12,12,0,0,0,12-12V56A12,12,0,0,0,216,44Zm0,152H40a4,4,0,0,1-4-4V56a4,4,0,0,1,4-4H216a4,4,0,0,1,4,4v68H195.81a44,44,0,1,0,0,8H220v60A4,4,0,0,1,216,196Zm-52.7-72a12,12,0,1,0,0,8h24.47a36,36,0,1,1,0-8Z"
        }))
    ]
]);
;
;
;
;
const t = __TURBOPACK__imported__module__71645__29["forwardRef"]((a, e)=>/* @__PURE__ */ __TURBOPACK__imported__module__71645__29["createElement"](p, {
        ref: e,
        ...a,
        weights: e2
    }));
t.displayName = "VaultIcon";
const n1 = t;
;
// MERGED MODULE: [project]/src/components/cardnav/CardNav.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__8 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__31 = __TURBOPACK__imported__module__71645__;
'use client';
;
;
;
const THEMES1 = {
    dark: {
        '--cn-panel': 'rgba(38, 35, 46, 0.72)',
        '--cn-solid': '#26232e',
        '--cn-edge': 'rgba(255, 255, 255, 0.08)',
        '--cn-highlight': 'rgba(255, 255, 255, 0.07)',
        '--cn-shadow': '0 24px 48px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)',
        '--cn-text': '#f4f4f5',
        '--cn-muted': 'rgba(244, 244, 245, 0.56)',
        '--cn-hover': 'rgba(255, 255, 255, 0.06)',
        '--cn-ring': 'rgba(244, 244, 245, 0.55)',
        '--cn-tile': 'linear-gradient(180deg, #34303d 0%, #27242f 100%)',
        '--cn-tile-rim': 'inset 0 0 0 1px rgba(255, 255, 255, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 4px 10px -4px rgba(0, 0, 0, 0.6)',
        '--cn-cta': 'linear-gradient(180deg, #ffffff 0%, #ebebf0 100%)',
        '--cn-cta-ink': '#121016',
        '--cn-cta-shadow': 'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 6px 16px -6px rgba(0, 0, 0, 0.6)',
        '--cn-cta-hover': 'brightness(0.94)'
    },
    light: {
        '--cn-panel': 'rgba(244, 244, 246, 0.84)',
        '--cn-solid': '#f4f4f6',
        '--cn-edge': 'rgba(24, 24, 27, 0.07)',
        '--cn-highlight': 'rgba(255, 255, 255, 0.95)',
        '--cn-shadow': '0 24px 48px -24px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)',
        '--cn-text': '#18181b',
        '--cn-muted': 'rgba(24, 24, 27, 0.56)',
        '--cn-hover': 'rgba(24, 24, 27, 0.05)',
        '--cn-ring': 'rgba(24, 24, 27, 0.45)',
        '--cn-tile': 'linear-gradient(180deg, #ffffff 0%, #f8f8fa 100%)',
        '--cn-tile-rim': 'inset 0 0 0 1px rgba(24, 24, 27, 0.07), inset 0 1px 0 rgba(255, 255, 255, 1), 0 4px 10px -5px rgba(24, 24, 27, 0.22)',
        '--cn-cta': 'linear-gradient(180deg, #2c2c31 0%, #18181b 100%)',
        '--cn-cta-ink': '#ffffff',
        '--cn-cta-shadow': 'inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 6px 14px -6px rgba(24, 24, 27, 0.45)',
        '--cn-cta-hover': 'brightness(1.25)'
    }
};
const ArrowGlyph = ({ className })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        width: 14,
        height: 14,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("path", {
                d: "M7 17 17 7"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("path", {
                d: "M8 7h9v9"
            })
        ]
    });
const ROOT = 'card-nav';
const PANEL = 'card-nav__panel';
const RIM = 'card-nav__rim';
const BAR = 'card-nav__bar';
const MENU = 'card-nav__menu';
const BURGER = 'card-nav__burger';
const LINE_TOP = 'card-nav__line card-nav__line--top';
const LINE_BOTTOM = 'card-nav__line card-nav__line--bottom';
const MENU_LABEL = 'card-nav__menu-label';
const WORD_OPEN = 'card-nav__word card-nav__word--open';
const WORD_CLOSE = 'card-nav__word card-nav__word--close';
const LOGO = 'card-nav__logo';
const CTA = 'card-nav__cta';
const CTA_WIDE = 'card-nav__cta card-nav__cta--wide';
const CONTENT = 'card-nav__content';
const CARDS = 'card-nav__cards';
const CARD = 'card-nav__card';
const CARD_HEAD = 'card-nav__card-head';
const LABEL = 'card-nav__label';
const DESCRIPTION = 'card-nav__description';
const LINKS = 'card-nav__links';
const LINK = 'card-nav__link';
const ARROW = 'card-nav__arrow';
const ARROW_OUT = 'card-nav__arrow-icon card-nav__arrow-icon--out';
const ARROW_IN = 'card-nav__arrow-icon card-nav__arrow-icon--in';
const DEFAULT_ITEMS = [
    {
        label: 'About',
        description: 'The people and the story behind the studio.',
        links: [
            {
                label: 'Company',
                href: '#'
            },
            {
                label: 'Careers',
                href: '#'
            }
        ]
    },
    {
        label: 'Projects',
        description: 'Selected work from the last few years.',
        links: [
            {
                label: 'Featured',
                href: '#'
            },
            {
                label: 'Case studies',
                href: '#'
            }
        ]
    },
    {
        label: 'Contact',
        description: 'Say hello, we read everything.',
        links: [
            {
                label: 'Email',
                href: '#'
            },
            {
                label: 'X',
                href: '#'
            },
            {
                label: 'LinkedIn',
                href: '#'
            }
        ]
    }
];
const NARROW = 560;
const EASE_OUT1 = 'cubic-bezier(0.22, 1, 0.36, 1)';
const clamp1 = (value, min, max)=>Math.min(max, Math.max(min, value));
const easeOut = (t)=>1 - (1 - t) ** 3;
const contrastInk = (color)=>{
    const hex = String(color || '').trim().replace('#', '');
    if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return null;
    const full = hex.length === 3 ? hex.split('').map((c)=>c + c).join('') : hex;
    const channel = (index)=>{
        const value = parseInt(full.slice(index, index + 2), 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    };
    const luminance = 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
    return luminance > 0.36 ? '#121016' : '#ffffff';
};
const CardNav = ({ logo, logoAlt = 'Logo', logoHref = '#', items = DEFAULT_ITEMS, cta, theme = 'dark', surface = 'glass', openOn = 'click', cardEffect = 'rise', stagger = 0.12, bounce = 0.2, speed = 1, cardHeight = 176, maxWidth = 800, accentColor, menuLabel = true, intro = true, defaultOpen = false, open: openProp, onOpenChange, linkComponent: LinkComponentProp = 'a', onLinkClick, ariaLabel = 'Main', className = '', style })=>{
    const LinkComponent = LinkComponentProp;
    const contentId = (0, __TURBOPACK__imported__module__71645__31["useId"])();
    const rootRef = (0, __TURBOPACK__imported__module__71645__31["useRef"])(null);
    const panelRef = (0, __TURBOPACK__imported__module__71645__31["useRef"])(null);
    const contentRef = (0, __TURBOPACK__imported__module__71645__31["useRef"])(null);
    const menuRef = (0, __TURBOPACK__imported__module__71645__31["useRef"])(null);
    const cardRefs = (0, __TURBOPACK__imported__module__71645__31["useRef"])([]);
    const engineRef = (0, __TURBOPACK__imported__module__71645__31["useRef"])(null);
    const leaveRef = (0, __TURBOPACK__imported__module__71645__31["useRef"])(0);
    const barRef = (0, __TURBOPACK__imported__module__71645__31["useRef"])(null);
    const introRef = (0, __TURBOPACK__imported__module__71645__31["useRef"])(intro);
    const [openState, setOpenState] = (0, __TURBOPACK__imported__module__71645__31["useState"])(defaultOpen);
    const [narrow, setNarrow] = (0, __TURBOPACK__imported__module__71645__31["useState"])(false);
    const [shown, setShown] = (0, __TURBOPACK__imported__module__71645__31["useState"])(defaultOpen);
    const controlled = openProp !== undefined;
    const hasCta = Boolean(cta);
    const open = controlled ? openProp : openState;
    const settings = {
        open,
        cardEffect,
        stagger: clamp1(stagger, 0, 0.3),
        bounce: clamp1(bounce, 0, 1),
        speed: clamp1(speed, 0.2, 3)
    };
    const settingsRef = (0, __TURBOPACK__imported__module__71645__31["useRef"])(settings);
    settingsRef.current = settings;
    const palette = THEMES1[theme] ?? THEMES1.dark;
    const vars = {
        ...palette,
        '--cn-max': `${maxWidth}px`,
        '--cn-bar': '60px',
        '--cn-inset': '8px',
        '--cn-gap': '8px',
        '--cn-radius': '18px',
        '--cn-logo': '24px',
        '--cn-card': `${cardHeight}px`
    };
    if (surface === 'glass') vars['--cn-blur'] = 'blur(20px) saturate(1.6)';
    if (surface === 'solid') {
        vars['--cn-panel'] = palette['--cn-solid'];
        vars['--cn-blur'] = 'none';
    }
    if (accentColor) {
        vars['--cn-cta'] = accentColor;
        vars['--cn-cta-ink'] = contrastInk(accentColor) || '#ffffff';
        vars['--cn-cta-shadow'] = 'inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 6px 16px -6px rgba(0, 0, 0, 0.45)';
        vars['--cn-cta-hover'] = 'brightness(1.08)';
    }
    const setOpen = (next)=>{
        if (next === open) return;
        if (!controlled) setOpenState(next);
        onOpenChange?.(next);
    };
    const setOpenRef = (0, __TURBOPACK__imported__module__71645__31["useRef"])(setOpen);
    setOpenRef.current = setOpen;
    (0, __TURBOPACK__imported__module__71645__31["useEffect"])(()=>{
        const panel = panelRef.current;
        const content = contentRef.current;
        if (!panel || !content) return undefined;
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        const state = {
            p: settingsRef.current.open ? 1 : 0,
            v: 0,
            height: content.offsetHeight,
            bar: 60
        };
        let raf = 0;
        let last = 0;
        const render = ()=>{
            state.height = content.offsetHeight;
            const s = settingsRef.current;
            state.bar = parseFloat(getComputedStyle(panel).getPropertyValue('--cn-bar')) || 60;
            panel.style.height = `${state.bar + Math.max(0, state.p) * state.height}px`;
            const cards = cardRefs.current.filter((card)=>card !== null);
            const count = cards.length;
            const lag = count > 1 ? Math.min(s.stagger, 0.7 / (count - 1)) : 0;
            const span = 1 - lag * (count - 1);
            cards.forEach((card, index)=>{
                const local = clamp1((state.p - index * lag) / Math.max(span, 0.05), 0, 1);
                const e = easeOut(local);
                if (s.cardEffect === 'unfold') {
                    card.style.transform = `translateY(${(1 - e) * -10}px) rotateX(${(1 - e) * -72}deg)`;
                    card.style.opacity = `${clamp1(local * 1.8, 0, 1)}`;
                    card.style.filter = '';
                } else if (s.cardEffect === 'fade') {
                    card.style.transform = `translateY(${(1 - e) * 6}px)`;
                    card.style.opacity = `${e}`;
                    card.style.filter = e < 0.999 ? `blur(${(1 - e) * 6}px)` : '';
                } else {
                    card.style.transform = `translateY(${(1 - e) * 26}px) scale(${0.97 + 0.03 * e})`;
                    card.style.opacity = `${e}`;
                    card.style.filter = '';
                }
            });
        };
        const tick = (now)=>{
            raf = 0;
            const s = settingsRef.current;
            const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
            last = now;
            const target = s.open ? 1 : 0;
            if (reduce) {
                state.p = target;
                state.v = 0;
            } else {
                const k = 160 * s.speed * s.speed;
                const zeta = s.open ? 1 - 0.68 * s.bounce : 1;
                const steps = Math.ceil(dt / (1 / 240));
                const h = dt / steps;
                for(let i = 0; i < steps; i++){
                    state.v += (-k * (state.p - target) - 2 * zeta * Math.sqrt(k) * state.v) * h;
                    state.p += state.v * h;
                }
            }
            const done = Math.abs(state.p - target) < 0.0005 && Math.abs(state.v) < 0.002;
            if (done) {
                state.p = target;
                state.v = 0;
            }
            render();
            if (done && target === 0) setShown(false);
            if (!done) raf = requestAnimationFrame(tick);
        };
        const wake = ()=>{
            if (!raf) {
                last = 0;
                raf = requestAnimationFrame(tick);
            }
        };
        engineRef.current = {
            wake,
            refresh: ()=>{
                state.height = content.offsetHeight;
                render();
            }
        };
        render();
        const observer = new ResizeObserver(()=>{
            state.height = content.offsetHeight;
            render();
            wake();
        });
        observer.observe(content);
        return ()=>{
            cancelAnimationFrame(raf);
            observer.disconnect();
            engineRef.current = null;
        };
    }, [
        items.length,
        hasCta,
        narrow
    ]);
    (0, __TURBOPACK__imported__module__71645__31["useLayoutEffect"])(()=>{
        if (open) setShown(true);
        engineRef.current?.refresh();
        engineRef.current?.wake();
    }, [
        open
    ]);
    (0, __TURBOPACK__imported__module__71645__31["useEffect"])(()=>{
        engineRef.current?.refresh();
    });
    (0, __TURBOPACK__imported__module__71645__31["useLayoutEffect"])(()=>{
        const root = rootRef.current;
        if (!root) return undefined;
        const measure = ()=>setNarrow(root.offsetWidth < NARROW);
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(root);
        return ()=>observer.disconnect();
    }, []);
    (0, __TURBOPACK__imported__module__71645__31["useEffect"])(()=>{
        if (!open) return undefined;
        const onPointerDown = (event)=>{
            const target = event.target;
            if (target instanceof Node && rootRef.current?.contains(target)) return;
            setOpenRef.current(false);
        };
        const onKeyDown = (event)=>{
            if (event.key !== 'Escape') return;
            setOpenRef.current(false);
            menuRef.current?.focus();
        };
        document.addEventListener('pointerdown', onPointerDown);
        document.addEventListener('keydown', onKeyDown);
        return ()=>{
            document.removeEventListener('pointerdown', onPointerDown);
            document.removeEventListener('keydown', onKeyDown);
        };
    }, [
        open
    ]);
    (0, __TURBOPACK__imported__module__71645__31["useEffect"])(()=>()=>window.clearTimeout(leaveRef.current), []);
    (0, __TURBOPACK__imported__module__71645__31["useLayoutEffect"])(()=>{
        const panel = panelRef.current;
        const bar = barRef.current;
        if (!panel || !bar || !introRef.current) return;
        introRef.current = false;
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
        const width = panel.offsetWidth;
        const height = panel.offsetHeight;
        const radius = parseFloat(getComputedStyle(panel).borderTopLeftRadius) || 18;
        panel.animate([
            {
                clipPath: `inset(0px ${Math.max(0, (width - height) / 2)}px round ${height / 2}px)`,
                opacity: 0
            },
            {
                clipPath: `inset(0px 0px round ${radius}px)`,
                opacity: 1
            }
        ], {
            duration: 820,
            easing: EASE_OUT1,
            fill: 'backwards'
        });
        Array.from(bar.children).forEach((child, index)=>{
            child.animate([
                {
                    opacity: 0,
                    transform: 'translateY(8px)'
                },
                {
                    opacity: 1,
                    transform: 'translateY(0)'
                }
            ], {
                duration: 560,
                delay: 220 + index * 70,
                easing: EASE_OUT1,
                fill: 'backwards'
            });
        });
    }, []);
    const hover = openOn === 'hover';
    const onPointerEnter = (event)=>{
        if (!hover || event.pointerType === 'touch') return;
        window.clearTimeout(leaveRef.current);
        setOpen(true);
    };
    const onPointerLeave = (event)=>{
        if (!hover || event.pointerType === 'touch') return;
        window.clearTimeout(leaveRef.current);
        leaveRef.current = window.setTimeout(()=>setOpenRef.current(false), 160);
    };
    const anchor = (target, props, children)=>{
        if (!target.href) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("button", {
                type: "button",
                ...props,
                children: children
            });
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])(LinkComponent, {
            href: target.href,
            ...props,
            children: children
        });
    };
    const ctaButton = (target, wide)=>anchor(target, {
            className: wide ? CTA_WIDE : CTA,
            tabIndex: wide && !open ? -1 : undefined,
            onClick: (event)=>{
                target.onClick?.(event);
                if (wide) setOpen(false);
            }
        }, target.label);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("div", {
        ref: rootRef,
        className: [
            ROOT,
            className
        ].filter(Boolean).join(' '),
        "data-open": open ? '' : undefined,
        "data-shown": shown || open ? '' : undefined,
        "data-narrow": narrow ? '' : undefined,
        style: {
            ...vars,
            ...style
        },
        onPointerEnter: onPointerEnter,
        onPointerLeave: onPointerLeave,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("nav", {
            ref: panelRef,
            className: PANEL,
            "aria-label": ariaLabel,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("div", {
                    ref: barRef,
                    className: BAR,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("button", {
                            ref: menuRef,
                            type: "button",
                            className: MENU,
                            "data-icon-only": menuLabel ? undefined : '',
                            "aria-expanded": open,
                            "aria-controls": contentId,
                            "aria-label": menuLabel ? undefined : open ? 'Close menu' : 'Open menu',
                            onClick: ()=>setOpen(!open),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("span", {
                                    className: BURGER,
                                    "aria-hidden": "true",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("span", {
                                            className: LINE_TOP
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("span", {
                                            className: LINE_BOTTOM
                                        })
                                    ]
                                }),
                                menuLabel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("span", {
                                    className: MENU_LABEL,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("span", {
                                            className: WORD_OPEN,
                                            "aria-hidden": open,
                                            children: "Menu"
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("span", {
                                            className: WORD_CLOSE,
                                            "aria-hidden": !open,
                                            children: "Close"
                                        })
                                    ]
                                })
                            ]
                        }),
                        logo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])(LinkComponent, {
                            href: logoHref,
                            className: LOGO,
                            "aria-label": logoAlt,
                            children: typeof logo === 'string' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("img", {
                                src: logo,
                                alt: "",
                                draggable: false
                            }) : logo
                        }),
                        cta && !narrow && ctaButton(cta, false)
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("div", {
                    ref: contentRef,
                    id: contentId,
                    className: CONTENT,
                    "aria-hidden": !open,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("div", {
                            className: CARDS,
                            children: items.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("div", {
                                    ref: (element)=>{
                                        cardRefs.current[index] = element;
                                    },
                                    className: CARD,
                                    "data-tinted": item.bgColor ? '' : undefined,
                                    style: item.bgColor ? {
                                        background: item.bgColor,
                                        color: item.textColor
                                    } : undefined,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("div", {
                                            className: CARD_HEAD,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("span", {
                                                    className: LABEL,
                                                    children: item.label
                                                }),
                                                item.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("p", {
                                                    className: DESCRIPTION,
                                                    children: item.description
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("ul", {
                                            className: LINKS,
                                            children: (item.links ?? []).map((link, linkIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("li", {
                                                    children: anchor(link, {
                                                        className: LINK,
                                                        'aria-label': link.ariaLabel,
                                                        tabIndex: open ? undefined : -1,
                                                        onClick: (event)=>{
                                                            onLinkClick?.(link, item, event);
                                                            setOpen(false);
                                                        }
                                                    }, /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])(__TURBOPACK__imported__module__43476__8["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("span", {
                                                                className: ARROW,
                                                                "aria-hidden": "true",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])(ArrowGlyph, {
                                                                        className: ARROW_OUT
                                                                    }),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])(ArrowGlyph, {
                                                                        className: ARROW_IN
                                                                    })
                                                                ]
                                                            }),
                                                            link.label
                                                        ]
                                                    }))
                                                }, `${link.label}-${linkIndex}`))
                                        })
                                    ]
                                }, `${item.label}-${index}`))
                        }),
                        cta && narrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("div", {
                            ref: (element)=>{
                                cardRefs.current[items.length] = element;
                            },
                            children: ctaButton(cta, true)
                        })
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("span", {
                    className: RIM
                })
            ]
        })
    });
};
const __TURBOPACK__default__export__2 = CardNav;
// MERGED MODULE: [project]/src/components/electriclogo/ElectricLogo.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__9 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__32 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/node_modules/ogl/src/core/Renderer.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/ogl/src/math/Vec3.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/ogl/src/math/functions/Vec3Func.js [app-client] (ecmascript)
;
const EPSILON = 0.000001;
function length(a) {
    let x = a[0];
    let y = a[1];
    let z = a[2];
    return Math.sqrt(x * x + y * y + z * z);
}
function copy(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    return out;
}
function set(out, x, y, z) {
    out[0] = x;
    out[1] = y;
    out[2] = z;
    return out;
}
function add(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    return out;
}
function subtract(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    return out;
}
function multiply(out, a, b) {
    out[0] = a[0] * b[0];
    out[1] = a[1] * b[1];
    out[2] = a[2] * b[2];
    return out;
}
function divide(out, a, b) {
    out[0] = a[0] / b[0];
    out[1] = a[1] / b[1];
    out[2] = a[2] / b[2];
    return out;
}
function scale(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    return out;
}
function distance(a, b) {
    let x = b[0] - a[0];
    let y = b[1] - a[1];
    let z = b[2] - a[2];
    return Math.sqrt(x * x + y * y + z * z);
}
function squaredDistance(a, b) {
    let x = b[0] - a[0];
    let y = b[1] - a[1];
    let z = b[2] - a[2];
    return x * x + y * y + z * z;
}
function squaredLength(a) {
    let x = a[0];
    let y = a[1];
    let z = a[2];
    return x * x + y * y + z * z;
}
function negate(out, a) {
    out[0] = -a[0];
    out[1] = -a[1];
    out[2] = -a[2];
    return out;
}
function inverse(out, a) {
    out[0] = 1.0 / a[0];
    out[1] = 1.0 / a[1];
    out[2] = 1.0 / a[2];
    return out;
}
function normalize(out, a) {
    let x = a[0];
    let y = a[1];
    let z = a[2];
    let len = x * x + y * y + z * z;
    if (len > 0) {
        //TODO: evaluate use of glm_invsqrt here?
        len = 1 / Math.sqrt(len);
    }
    out[0] = a[0] * len;
    out[1] = a[1] * len;
    out[2] = a[2] * len;
    return out;
}
function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function cross(out, a, b) {
    let ax = a[0], ay = a[1], az = a[2];
    let bx = b[0], by = b[1], bz = b[2];
    out[0] = ay * bz - az * by;
    out[1] = az * bx - ax * bz;
    out[2] = ax * by - ay * bx;
    return out;
}
function lerp(out, a, b, t) {
    let ax = a[0];
    let ay = a[1];
    let az = a[2];
    out[0] = ax + t * (b[0] - ax);
    out[1] = ay + t * (b[1] - ay);
    out[2] = az + t * (b[2] - az);
    return out;
}
function smoothLerp(out, a, b, decay, dt) {
    const exp = Math.exp(-decay * dt);
    let ax = a[0];
    let ay = a[1];
    let az = a[2];
    out[0] = b[0] + (ax - b[0]) * exp;
    out[1] = b[1] + (ay - b[1]) * exp;
    out[2] = b[2] + (az - b[2]) * exp;
    return out;
}
function transformMat4(out, a, m) {
    let x = a[0], y = a[1], z = a[2];
    let w = m[3] * x + m[7] * y + m[11] * z + m[15];
    w = w || 1.0;
    out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
    out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
    out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
    return out;
}
function scaleRotateMat4(out, a, m) {
    let x = a[0], y = a[1], z = a[2];
    let w = m[3] * x + m[7] * y + m[11] * z + m[15];
    w = w || 1.0;
    out[0] = (m[0] * x + m[4] * y + m[8] * z) / w;
    out[1] = (m[1] * x + m[5] * y + m[9] * z) / w;
    out[2] = (m[2] * x + m[6] * y + m[10] * z) / w;
    return out;
}
function transformMat3(out, a, m) {
    let x = a[0], y = a[1], z = a[2];
    out[0] = x * m[0] + y * m[3] + z * m[6];
    out[1] = x * m[1] + y * m[4] + z * m[7];
    out[2] = x * m[2] + y * m[5] + z * m[8];
    return out;
}
function transformQuat(out, a, q) {
    // benchmarks: https://jsperf.com/quaternion-transform-vec3-implementations-fixed
    let x = a[0], y = a[1], z = a[2];
    let qx = q[0], qy = q[1], qz = q[2], qw = q[3];
    let uvx = qy * z - qz * y;
    let uvy = qz * x - qx * z;
    let uvz = qx * y - qy * x;
    let uuvx = qy * uvz - qz * uvy;
    let uuvy = qz * uvx - qx * uvz;
    let uuvz = qx * uvy - qy * uvx;
    let w2 = qw * 2;
    uvx *= w2;
    uvy *= w2;
    uvz *= w2;
    uuvx *= 2;
    uuvy *= 2;
    uuvz *= 2;
    out[0] = x + uvx + uuvx;
    out[1] = y + uvy + uuvy;
    out[2] = z + uvz + uuvz;
    return out;
}
const angle = function() {
    const tempA = [
        0,
        0,
        0
    ];
    const tempB = [
        0,
        0,
        0
    ];
    return function(a, b) {
        copy(tempA, a);
        copy(tempB, b);
        normalize(tempA, tempA);
        normalize(tempB, tempB);
        let cosine = dot(tempA, tempB);
        if (cosine > 1.0) {
            return 0;
        } else if (cosine < -1.0) {
            return Math.PI;
        } else {
            return Math.acos(cosine);
        }
    };
}();
function exactEquals(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
}
;
class Vec3 extends Array {
    constructor(x = 0, y = x, z = x){
        super(x, y, z);
        return this;
    }
    get x() {
        return this[0];
    }
    get y() {
        return this[1];
    }
    get z() {
        return this[2];
    }
    set x(v) {
        this[0] = v;
    }
    set y(v) {
        this[1] = v;
    }
    set z(v) {
        this[2] = v;
    }
    set(x, y = x, z = x) {
        if (x.length) return this.copy(x);
        set(this, x, y, z);
        return this;
    }
    copy(v) {
        copy(this, v);
        return this;
    }
    add(va, vb) {
        if (vb) add(this, va, vb);
        else add(this, this, va);
        return this;
    }
    sub(va, vb) {
        if (vb) subtract(this, va, vb);
        else subtract(this, this, va);
        return this;
    }
    multiply(v) {
        if (v.length) multiply(this, this, v);
        else scale(this, this, v);
        return this;
    }
    divide(v) {
        if (v.length) divide(this, this, v);
        else scale(this, this, 1 / v);
        return this;
    }
    inverse(v = this) {
        inverse(this, v);
        return this;
    }
    // Can't use 'length' as Array.prototype uses it
    len() {
        return length(this);
    }
    distance(v) {
        if (v) return distance(this, v);
        else return length(this);
    }
    squaredLen() {
        return squaredLength(this);
    }
    squaredDistance(v) {
        if (v) return squaredDistance(this, v);
        else return squaredLength(this);
    }
    negate(v = this) {
        negate(this, v);
        return this;
    }
    cross(va, vb) {
        if (vb) cross(this, va, vb);
        else cross(this, this, va);
        return this;
    }
    scale(v) {
        scale(this, this, v);
        return this;
    }
    normalize() {
        normalize(this, this);
        return this;
    }
    dot(v) {
        return dot(this, v);
    }
    equals(v) {
        return exactEquals(this, v);
    }
    applyMatrix3(mat3) {
        transformMat3(this, this, mat3);
        return this;
    }
    applyMatrix4(mat4) {
        transformMat4(this, this, mat4);
        return this;
    }
    scaleRotateMatrix4(mat4) {
        scaleRotateMat4(this, this, mat4);
        return this;
    }
    applyQuaternion(q) {
        transformQuat(this, this, q);
        return this;
    }
    angle(v) {
        return angle(this, v);
    }
    lerp(v, t) {
        lerp(this, this, v, t);
        return this;
    }
    smoothLerp(v, decay, dt) {
        smoothLerp(this, this, v, decay, dt);
        return this;
    }
    clone() {
        return new Vec3(this[0], this[1], this[2]);
    }
    fromArray(a, o = 0) {
        this[0] = a[o];
        this[1] = a[o + 1];
        this[2] = a[o + 2];
        return this;
    }
    toArray(a = [], o = 0) {
        a[o] = this[0];
        a[o + 1] = this[1];
        a[o + 2] = this[2];
        return a;
    }
    transformDirection(mat4) {
        const x = this[0];
        const y = this[1];
        const z = this[2];
        this[0] = mat4[0] * x + mat4[4] * y + mat4[8] * z;
        this[1] = mat4[1] * x + mat4[5] * y + mat4[9] * z;
        this[2] = mat4[2] * x + mat4[6] * y + mat4[10] * z;
        return this.normalize();
    }
}
;
// TODO: Handle context loss https://www.khronos.org/webgl/wiki/HandlingContextLost
// Not automatic - devs to use these methods manually
// gl.colorMask( colorMask, colorMask, colorMask, colorMask );
// gl.clearColor( r, g, b, a );
// gl.stencilMask( stencilMask );
// gl.stencilFunc( stencilFunc, stencilRef, stencilMask );
// gl.stencilOp( stencilFail, stencilZFail, stencilZPass );
// gl.clearStencil( stencil );
const tempVec3 = /* @__PURE__ */ new Vec3();
let ID = 1;
class Renderer {
    constructor({ canvas = document.createElement('canvas'), width = 300, height = 150, dpr = 1, alpha = false, depth = true, stencil = false, antialias = false, premultipliedAlpha = false, preserveDrawingBuffer = false, powerPreference = 'default', autoClear = true, webgl = 2 } = {}){
        const attributes = {
            alpha,
            depth,
            stencil,
            antialias,
            premultipliedAlpha,
            preserveDrawingBuffer,
            powerPreference
        };
        this.dpr = dpr;
        this.alpha = alpha;
        this.color = true;
        this.depth = depth;
        this.stencil = stencil;
        this.premultipliedAlpha = premultipliedAlpha;
        this.autoClear = autoClear;
        this.id = ID++;
        // Attempt WebGL2 unless forced to 1, if not supported fallback to WebGL1
        if (webgl === 2) this.gl = canvas.getContext('webgl2', attributes);
        this.isWebgl2 = !!this.gl;
        if (!this.gl) this.gl = canvas.getContext('webgl', attributes);
        if (!this.gl) console.error('unable to create webgl context');
        // Attach renderer to gl so that all classes have access to internal state functions
        this.gl.renderer = this;
        // initialise size values
        this.setSize(width, height);
        // gl state stores to avoid redundant calls on methods used internally
        this.state = {};
        this.state.blendFunc = {
            src: this.gl.ONE,
            dst: this.gl.ZERO
        };
        this.state.blendEquation = {
            modeRGB: this.gl.FUNC_ADD
        };
        this.state.cullFace = false;
        this.state.frontFace = this.gl.CCW;
        this.state.depthMask = true;
        this.state.depthFunc = this.gl.LEQUAL;
        this.state.premultiplyAlpha = false;
        this.state.flipY = false;
        this.state.unpackAlignment = 4;
        this.state.framebuffer = null;
        this.state.viewport = {
            x: 0,
            y: 0,
            width: null,
            height: null
        };
        this.state.textureUnits = [];
        this.state.activeTextureUnit = 0;
        this.state.boundBuffer = null;
        this.state.uniformLocations = new Map();
        this.state.currentProgram = null;
        // store requested extensions
        this.extensions = {};
        // Initialise extra format types
        if (this.isWebgl2) {
            this.getExtension('EXT_color_buffer_float');
            this.getExtension('OES_texture_float_linear');
        } else {
            this.getExtension('OES_texture_float');
            this.getExtension('OES_texture_float_linear');
            this.getExtension('OES_texture_half_float');
            this.getExtension('OES_texture_half_float_linear');
            this.getExtension('OES_element_index_uint');
            this.getExtension('OES_standard_derivatives');
            this.getExtension('EXT_sRGB');
            this.getExtension('WEBGL_depth_texture');
            this.getExtension('WEBGL_draw_buffers');
        }
        this.getExtension('WEBGL_compressed_texture_astc');
        this.getExtension('EXT_texture_compression_bptc');
        this.getExtension('WEBGL_compressed_texture_s3tc');
        this.getExtension('WEBGL_compressed_texture_etc1');
        this.getExtension('WEBGL_compressed_texture_pvrtc');
        this.getExtension('WEBKIT_WEBGL_compressed_texture_pvrtc');
        // Create method aliases using extension (WebGL1) or native if available (WebGL2)
        this.vertexAttribDivisor = this.getExtension('ANGLE_instanced_arrays', 'vertexAttribDivisor', 'vertexAttribDivisorANGLE');
        this.drawArraysInstanced = this.getExtension('ANGLE_instanced_arrays', 'drawArraysInstanced', 'drawArraysInstancedANGLE');
        this.drawElementsInstanced = this.getExtension('ANGLE_instanced_arrays', 'drawElementsInstanced', 'drawElementsInstancedANGLE');
        this.createVertexArray = this.getExtension('OES_vertex_array_object', 'createVertexArray', 'createVertexArrayOES');
        this.bindVertexArray = this.getExtension('OES_vertex_array_object', 'bindVertexArray', 'bindVertexArrayOES');
        this.deleteVertexArray = this.getExtension('OES_vertex_array_object', 'deleteVertexArray', 'deleteVertexArrayOES');
        this.drawBuffers = this.getExtension('WEBGL_draw_buffers', 'drawBuffers', 'drawBuffersWEBGL');
        // Store device parameters
        this.parameters = {};
        this.parameters.maxTextureUnits = this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
        this.parameters.maxAnisotropy = this.getExtension('EXT_texture_filter_anisotropic') ? this.gl.getParameter(this.getExtension('EXT_texture_filter_anisotropic').MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0;
    }
    setSize(width, height) {
        this.width = width;
        this.height = height;
        this.gl.canvas.width = width * this.dpr;
        this.gl.canvas.height = height * this.dpr;
        if (!this.gl.canvas.style) return;
        Object.assign(this.gl.canvas.style, {
            width: width + 'px',
            height: height + 'px'
        });
    }
    setViewport(width, height, x = 0, y = 0) {
        if (this.state.viewport.width === width && this.state.viewport.height === height) return;
        this.state.viewport.width = width;
        this.state.viewport.height = height;
        this.state.viewport.x = x;
        this.state.viewport.y = y;
        this.gl.viewport(x, y, width, height);
    }
    setScissor(width, height, x = 0, y = 0) {
        this.gl.scissor(x, y, width, height);
    }
    enable(id) {
        if (this.state[id] === true) return;
        this.gl.enable(id);
        this.state[id] = true;
    }
    disable(id) {
        if (this.state[id] === false) return;
        this.gl.disable(id);
        this.state[id] = false;
    }
    setBlendFunc(src, dst, srcAlpha, dstAlpha) {
        if (this.state.blendFunc.src === src && this.state.blendFunc.dst === dst && this.state.blendFunc.srcAlpha === srcAlpha && this.state.blendFunc.dstAlpha === dstAlpha) return;
        this.state.blendFunc.src = src;
        this.state.blendFunc.dst = dst;
        this.state.blendFunc.srcAlpha = srcAlpha;
        this.state.blendFunc.dstAlpha = dstAlpha;
        if (srcAlpha !== undefined) this.gl.blendFuncSeparate(src, dst, srcAlpha, dstAlpha);
        else this.gl.blendFunc(src, dst);
    }
    setBlendEquation(modeRGB, modeAlpha) {
        modeRGB = modeRGB || this.gl.FUNC_ADD;
        if (this.state.blendEquation.modeRGB === modeRGB && this.state.blendEquation.modeAlpha === modeAlpha) return;
        this.state.blendEquation.modeRGB = modeRGB;
        this.state.blendEquation.modeAlpha = modeAlpha;
        if (modeAlpha !== undefined) this.gl.blendEquationSeparate(modeRGB, modeAlpha);
        else this.gl.blendEquation(modeRGB);
    }
    setCullFace(value) {
        if (this.state.cullFace === value) return;
        this.state.cullFace = value;
        this.gl.cullFace(value);
    }
    setFrontFace(value) {
        if (this.state.frontFace === value) return;
        this.state.frontFace = value;
        this.gl.frontFace(value);
    }
    setDepthMask(value) {
        if (this.state.depthMask === value) return;
        this.state.depthMask = value;
        this.gl.depthMask(value);
    }
    setDepthFunc(value) {
        if (this.state.depthFunc === value) return;
        this.state.depthFunc = value;
        this.gl.depthFunc(value);
    }
    setStencilMask(value) {
        if (this.state.stencilMask === value) return;
        this.state.stencilMask = value;
        this.gl.stencilMask(value);
    }
    setStencilFunc(func, ref, mask) {
        if (this.state.stencilFunc === func && this.state.stencilRef === ref && this.state.stencilFuncMask === mask) return;
        this.state.stencilFunc = func || this.gl.ALWAYS;
        this.state.stencilRef = ref || 0;
        this.state.stencilFuncMask = mask || 0;
        this.gl.stencilFunc(func || this.gl.ALWAYS, ref || 0, mask || 0);
    }
    setStencilOp(stencilFail, depthFail, depthPass) {
        if (this.state.stencilFail === stencilFail && this.state.stencilDepthFail === depthFail && this.state.stencilDepthPass === depthPass) return;
        this.state.stencilFail = stencilFail;
        this.state.stencilDepthFail = depthFail;
        this.state.stencilDepthPass = depthPass;
        this.gl.stencilOp(stencilFail, depthFail, depthPass);
    }
    activeTexture(value) {
        if (this.state.activeTextureUnit === value) return;
        this.state.activeTextureUnit = value;
        this.gl.activeTexture(this.gl.TEXTURE0 + value);
    }
    bindFramebuffer({ target = this.gl.FRAMEBUFFER, buffer = null } = {}) {
        if (this.state.framebuffer === buffer) return;
        this.state.framebuffer = buffer;
        this.gl.bindFramebuffer(target, buffer);
    }
    getExtension(extension, webgl2Func, extFunc) {
        // if webgl2 function supported, return func bound to gl context
        if (webgl2Func && this.gl[webgl2Func]) return this.gl[webgl2Func].bind(this.gl);
        // fetch extension once only
        if (!this.extensions[extension]) {
            this.extensions[extension] = this.gl.getExtension(extension);
        }
        // return extension if no function requested
        if (!webgl2Func) return this.extensions[extension];
        // Return null if extension not supported
        if (!this.extensions[extension]) return null;
        // return extension function, bound to extension
        return this.extensions[extension][extFunc].bind(this.extensions[extension]);
    }
    sortOpaque(a, b) {
        if (a.renderOrder !== b.renderOrder) {
            return a.renderOrder - b.renderOrder;
        } else if (a.program.id !== b.program.id) {
            return a.program.id - b.program.id;
        } else if (a.zDepth !== b.zDepth) {
            return a.zDepth - b.zDepth;
        } else {
            return b.id - a.id;
        }
    }
    sortTransparent(a, b) {
        if (a.renderOrder !== b.renderOrder) {
            return a.renderOrder - b.renderOrder;
        }
        if (a.zDepth !== b.zDepth) {
            return b.zDepth - a.zDepth;
        } else {
            return b.id - a.id;
        }
    }
    sortUI(a, b) {
        if (a.renderOrder !== b.renderOrder) {
            return a.renderOrder - b.renderOrder;
        } else if (a.program.id !== b.program.id) {
            return a.program.id - b.program.id;
        } else {
            return b.id - a.id;
        }
    }
    getRenderList({ scene, camera, frustumCull, sort }) {
        let renderList = [];
        if (camera && frustumCull) camera.updateFrustum();
        // Get visible
        scene.traverse((node)=>{
            if (!node.visible) return true;
            if (!node.draw) return;
            if (frustumCull && node.frustumCulled && camera) {
                if (!camera.frustumIntersectsMesh(node)) return;
            }
            renderList.push(node);
        });
        if (sort) {
            const opaque = [];
            const transparent = []; // depthTest true
            const ui = []; // depthTest false
            renderList.forEach((node)=>{
                // Split into the 3 render groups
                if (!node.program.transparent) {
                    opaque.push(node);
                } else if (node.program.depthTest) {
                    transparent.push(node);
                } else {
                    ui.push(node);
                }
                node.zDepth = 0;
                // Only calculate z-depth if renderOrder unset and depthTest is true
                if (node.renderOrder !== 0 || !node.program.depthTest || !camera) return;
                // update z-depth
                node.worldMatrix.getTranslation(tempVec3);
                tempVec3.applyMatrix4(camera.projectionViewMatrix);
                node.zDepth = tempVec3.z;
            });
            opaque.sort(this.sortOpaque);
            transparent.sort(this.sortTransparent);
            ui.sort(this.sortUI);
            renderList = opaque.concat(transparent, ui);
        }
        return renderList;
    }
    render({ scene, camera, target = null, update = true, sort = true, frustumCull = true, clear }) {
        if (target === null) {
            // make sure no render target bound so draws to canvas
            this.bindFramebuffer();
            this.setViewport(this.width * this.dpr, this.height * this.dpr);
        } else {
            // bind supplied render target and update viewport
            this.bindFramebuffer(target);
            this.setViewport(target.width, target.height);
        }
        if (clear || this.autoClear && clear !== false) {
            // Ensure depth buffer writing is enabled so it can be cleared
            if (this.depth && (!target || target.depth)) {
                this.enable(this.gl.DEPTH_TEST);
                this.setDepthMask(true);
            }
            // Same for stencil
            if (this.stencil || !target || target.stencil) {
                this.enable(this.gl.STENCIL_TEST);
                this.setStencilMask(0xff);
            }
            this.gl.clear((this.color ? this.gl.COLOR_BUFFER_BIT : 0) | (this.depth ? this.gl.DEPTH_BUFFER_BIT : 0) | (this.stencil ? this.gl.STENCIL_BUFFER_BIT : 0));
        }
        // updates all scene graph matrices
        if (update) scene.updateMatrixWorld();
        // Update camera separately, in case not in scene graph
        if (camera) camera.updateMatrixWorld();
        // Get render list - entails culling and sorting
        const renderList = this.getRenderList({
            scene,
            camera,
            frustumCull,
            sort
        });
        renderList.forEach((node)=>{
            node.draw({
                camera
            });
        });
    }
}
// MERGED MODULE: [project]/node_modules/ogl/src/core/Program.js [app-client] (ecmascript)
;
// TODO: upload empty texture if null ? maybe not
// TODO: upload identity matrix if null ?
// TODO: sampler Cube
let ID1 = 1;
// cache of typed arrays used to flatten uniform arrays
const arrayCacheF32 = {};
class Program {
    constructor(gl, { vertex, fragment, uniforms = {}, transparent = false, cullFace = gl.BACK, frontFace = gl.CCW, depthTest = true, depthWrite = true, depthFunc = gl.LEQUAL } = {}){
        if (!gl.canvas) console.error('gl not passed as first argument to Program');
        this.gl = gl;
        this.uniforms = uniforms;
        this.id = ID1++;
        if (!vertex) console.warn('vertex shader not supplied');
        if (!fragment) console.warn('fragment shader not supplied');
        // Store program state
        this.transparent = transparent;
        this.cullFace = cullFace;
        this.frontFace = frontFace;
        this.depthTest = depthTest;
        this.depthWrite = depthWrite;
        this.depthFunc = depthFunc;
        this.blendFunc = {};
        this.blendEquation = {};
        this.stencilFunc = {};
        this.stencilOp = {};
        // set default blendFunc if transparent flagged
        if (this.transparent && !this.blendFunc.src) {
            if (this.gl.renderer.premultipliedAlpha) this.setBlendFunc(this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA);
            else this.setBlendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA);
        }
        // Create empty shaders and attach to program
        this.vertexShader = gl.createShader(gl.VERTEX_SHADER);
        this.fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
        this.program = gl.createProgram();
        gl.attachShader(this.program, this.vertexShader);
        gl.attachShader(this.program, this.fragmentShader);
        // Compile shaders with source
        this.setShaders({
            vertex,
            fragment
        });
    }
    setShaders({ vertex, fragment }) {
        if (vertex) {
            // compile vertex shader and log errors
            this.gl.shaderSource(this.vertexShader, vertex);
            this.gl.compileShader(this.vertexShader);
            if (this.gl.getShaderInfoLog(this.vertexShader) !== '') {
                console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}\nVertex Shader\n${addLineNumbers(vertex)}`);
            }
        }
        if (fragment) {
            // compile fragment shader and log errors
            this.gl.shaderSource(this.fragmentShader, fragment);
            this.gl.compileShader(this.fragmentShader);
            if (this.gl.getShaderInfoLog(this.fragmentShader) !== '') {
                console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}\nFragment Shader\n${addLineNumbers(fragment)}`);
            }
        }
        // compile program and log errors
        this.gl.linkProgram(this.program);
        if (!this.gl.getProgramParameter(this.program, this.gl.LINK_STATUS)) {
            return console.warn(this.gl.getProgramInfoLog(this.program));
        }
        // Get active uniform locations
        this.uniformLocations = new Map();
        let numUniforms = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_UNIFORMS);
        for(let uIndex = 0; uIndex < numUniforms; uIndex++){
            let uniform = this.gl.getActiveUniform(this.program, uIndex);
            this.uniformLocations.set(uniform, this.gl.getUniformLocation(this.program, uniform.name));
            // split uniforms' names to separate array and struct declarations
            const split = uniform.name.match(/(\w+)/g);
            uniform.uniformName = split[0];
            uniform.nameComponents = split.slice(1);
        }
        // Get active attribute locations
        this.attributeLocations = new Map();
        const locations = [];
        const numAttribs = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_ATTRIBUTES);
        for(let aIndex = 0; aIndex < numAttribs; aIndex++){
            const attribute = this.gl.getActiveAttrib(this.program, aIndex);
            const location = this.gl.getAttribLocation(this.program, attribute.name);
            // Ignore special built-in inputs. eg gl_VertexID, gl_InstanceID
            if (location === -1) continue;
            locations[location] = attribute.name;
            this.attributeLocations.set(attribute, location);
        }
        this.attributeOrder = locations.join('');
    }
    setBlendFunc(src, dst, srcAlpha, dstAlpha) {
        this.blendFunc.src = src;
        this.blendFunc.dst = dst;
        this.blendFunc.srcAlpha = srcAlpha;
        this.blendFunc.dstAlpha = dstAlpha;
        if (src) this.transparent = true;
    }
    setBlendEquation(modeRGB, modeAlpha) {
        this.blendEquation.modeRGB = modeRGB;
        this.blendEquation.modeAlpha = modeAlpha;
    }
    setStencilFunc(func, ref, mask) {
        this.stencilRef = ref;
        this.stencilFunc.func = func;
        this.stencilFunc.ref = ref;
        this.stencilFunc.mask = mask;
    }
    setStencilOp(stencilFail, depthFail, depthPass) {
        this.stencilOp.stencilFail = stencilFail;
        this.stencilOp.depthFail = depthFail;
        this.stencilOp.depthPass = depthPass;
    }
    applyState() {
        if (this.depthTest) this.gl.renderer.enable(this.gl.DEPTH_TEST);
        else this.gl.renderer.disable(this.gl.DEPTH_TEST);
        if (this.cullFace) this.gl.renderer.enable(this.gl.CULL_FACE);
        else this.gl.renderer.disable(this.gl.CULL_FACE);
        if (this.blendFunc.src) this.gl.renderer.enable(this.gl.BLEND);
        else this.gl.renderer.disable(this.gl.BLEND);
        if (this.cullFace) this.gl.renderer.setCullFace(this.cullFace);
        this.gl.renderer.setFrontFace(this.frontFace);
        this.gl.renderer.setDepthMask(this.depthWrite);
        this.gl.renderer.setDepthFunc(this.depthFunc);
        if (this.blendFunc.src) this.gl.renderer.setBlendFunc(this.blendFunc.src, this.blendFunc.dst, this.blendFunc.srcAlpha, this.blendFunc.dstAlpha);
        this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB, this.blendEquation.modeAlpha);
        if (this.stencilFunc.func || this.stencilOp.stencilFail) this.gl.renderer.enable(this.gl.STENCIL_TEST);
        else this.gl.renderer.disable(this.gl.STENCIL_TEST);
        this.gl.renderer.setStencilFunc(this.stencilFunc.func, this.stencilFunc.ref, this.stencilFunc.mask);
        this.gl.renderer.setStencilOp(this.stencilOp.stencilFail, this.stencilOp.depthFail, this.stencilOp.depthPass);
    }
    use({ flipFaces = false } = {}) {
        let textureUnit = -1;
        const programActive = this.gl.renderer.state.currentProgram === this.id;
        // Avoid gl call if program already in use
        if (!programActive) {
            this.gl.useProgram(this.program);
            this.gl.renderer.state.currentProgram = this.id;
        }
        // Set only the active uniforms found in the shader
        this.uniformLocations.forEach((location, activeUniform)=>{
            let uniform = this.uniforms[activeUniform.uniformName];
            for (const component of activeUniform.nameComponents){
                if (!uniform) break;
                if (component in uniform) {
                    uniform = uniform[component];
                } else if (Array.isArray(uniform.value)) {
                    break;
                } else {
                    uniform = undefined;
                    break;
                }
            }
            if (!uniform) {
                return warn(`Active uniform ${activeUniform.name} has not been supplied`);
            }
            if (uniform && uniform.value === undefined) {
                return warn(`${activeUniform.name} uniform is missing a value parameter`);
            }
            if (uniform.value.texture) {
                textureUnit = textureUnit + 1;
                // Check if texture needs to be updated
                uniform.value.update(textureUnit);
                return setUniform(this.gl, activeUniform.type, location, textureUnit);
            }
            // For texture arrays, set uniform as an array of texture units instead of just one
            if (uniform.value.length && uniform.value[0].texture) {
                const textureUnits = [];
                uniform.value.forEach((value)=>{
                    textureUnit = textureUnit + 1;
                    value.update(textureUnit);
                    textureUnits.push(textureUnit);
                });
                return setUniform(this.gl, activeUniform.type, location, textureUnits);
            }
            setUniform(this.gl, activeUniform.type, location, uniform.value);
        });
        this.applyState();
        if (flipFaces) this.gl.renderer.setFrontFace(this.frontFace === this.gl.CCW ? this.gl.CW : this.gl.CCW);
    }
    remove() {
        this.gl.deleteProgram(this.program);
    }
}
function setUniform(gl, type, location, value) {
    value = value.length ? flatten(value) : value;
    const setValue = gl.renderer.state.uniformLocations.get(location);
    // Avoid redundant uniform commands
    if (value.length) {
        if (setValue === undefined || setValue.length !== value.length) {
            // clone array to store as cache
            gl.renderer.state.uniformLocations.set(location, value.slice(0));
        } else {
            if (arraysEqual(setValue, value)) return;
            // Update cached array values
            setValue.set ? setValue.set(value) : setArray(setValue, value);
            gl.renderer.state.uniformLocations.set(location, setValue);
        }
    } else {
        if (setValue === value) return;
        gl.renderer.state.uniformLocations.set(location, value);
    }
    switch(type){
        case 5126:
            return value.length ? gl.uniform1fv(location, value) : gl.uniform1f(location, value); // FLOAT
        case 35664:
            return gl.uniform2fv(location, value); // FLOAT_VEC2
        case 35665:
            return gl.uniform3fv(location, value); // FLOAT_VEC3
        case 35666:
            return gl.uniform4fv(location, value); // FLOAT_VEC4
        case 35670:
        case 5124:
        case 35678:
        case 36306:
        case 35680:
        case 36289:
            return value.length ? gl.uniform1iv(location, value) : gl.uniform1i(location, value); // SAMPLER_CUBE
        case 35671:
        case 35667:
            return gl.uniform2iv(location, value); // INT_VEC2
        case 35672:
        case 35668:
            return gl.uniform3iv(location, value); // INT_VEC3
        case 35673:
        case 35669:
            return gl.uniform4iv(location, value); // INT_VEC4
        case 35674:
            return gl.uniformMatrix2fv(location, false, value); // FLOAT_MAT2
        case 35675:
            return gl.uniformMatrix3fv(location, false, value); // FLOAT_MAT3
        case 35676:
            return gl.uniformMatrix4fv(location, false, value); // FLOAT_MAT4
    }
}
function addLineNumbers(string) {
    let lines = string.split('\n');
    for(let i = 0; i < lines.length; i++){
        lines[i] = i + 1 + ': ' + lines[i];
    }
    return lines.join('\n');
}
function flatten(a) {
    const arrayLen = a.length;
    const valueLen = a[0].length;
    if (valueLen === undefined) return a;
    const length = arrayLen * valueLen;
    let value = arrayCacheF32[length];
    if (!value) arrayCacheF32[length] = value = new Float32Array(length);
    for(let i = 0; i < arrayLen; i++)value.set(a[i], i * valueLen);
    return value;
}
function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    for(let i = 0, l = a.length; i < l; i++){
        if (a[i] !== b[i]) return false;
    }
    return true;
}
function setArray(a, b) {
    for(let i = 0, l = a.length; i < l; i++){
        a[i] = b[i];
    }
}
let warnCount = 0;
function warn(message) {
    if (warnCount > 100) return;
    console.warn(message);
    warnCount++;
    if (warnCount > 100) console.warn('More than 100 program warnings - stopping logs.');
}
// MERGED MODULE: [project]/node_modules/ogl/src/core/Mesh.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/ogl/src/core/Transform.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/ogl/src/math/Quat.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/ogl/src/math/functions/QuatFunc.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/ogl/src/math/functions/Vec4Func.js [app-client] (ecmascript)
;
const EPSILON1 = 0.000001;
function copy1(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    return out;
}
function set1(out, x, y, z, w) {
    out[0] = x;
    out[1] = y;
    out[2] = z;
    out[3] = w;
    return out;
}
function add1(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    out[3] = a[3] + b[3];
    return out;
}
function scale1(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    out[3] = a[3] * b;
    return out;
}
function length1(a) {
    let x = a[0];
    let y = a[1];
    let z = a[2];
    let w = a[3];
    return Math.sqrt(x * x + y * y + z * z + w * w);
}
function normalize1(out, a) {
    let x = a[0];
    let y = a[1];
    let z = a[2];
    let w = a[3];
    let len = x * x + y * y + z * z + w * w;
    if (len > 0) {
        len = 1 / Math.sqrt(len);
    }
    out[0] = x * len;
    out[1] = y * len;
    out[2] = z * len;
    out[3] = w * len;
    return out;
}
function dot1(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
}
function lerp1(out, a, b, t) {
    let ax = a[0];
    let ay = a[1];
    let az = a[2];
    let aw = a[3];
    out[0] = ax + t * (b[0] - ax);
    out[1] = ay + t * (b[1] - ay);
    out[2] = az + t * (b[2] - az);
    out[3] = aw + t * (b[3] - aw);
    return out;
}
;
function identity(out) {
    out[0] = 0;
    out[1] = 0;
    out[2] = 0;
    out[3] = 1;
    return out;
}
function setAxisAngle(out, axis, rad) {
    rad = rad * 0.5;
    let s = Math.sin(rad);
    out[0] = s * axis[0];
    out[1] = s * axis[1];
    out[2] = s * axis[2];
    out[3] = Math.cos(rad);
    return out;
}
function multiply1(out, a, b) {
    let ax = a[0], ay = a[1], az = a[2], aw = a[3];
    let bx = b[0], by = b[1], bz = b[2], bw = b[3];
    out[0] = ax * bw + aw * bx + ay * bz - az * by;
    out[1] = ay * bw + aw * by + az * bx - ax * bz;
    out[2] = az * bw + aw * bz + ax * by - ay * bx;
    out[3] = aw * bw - ax * bx - ay * by - az * bz;
    return out;
}
function rotateX(out, a, rad) {
    rad *= 0.5;
    let ax = a[0], ay = a[1], az = a[2], aw = a[3];
    let bx = Math.sin(rad), bw = Math.cos(rad);
    out[0] = ax * bw + aw * bx;
    out[1] = ay * bw + az * bx;
    out[2] = az * bw - ay * bx;
    out[3] = aw * bw - ax * bx;
    return out;
}
function rotateY(out, a, rad) {
    rad *= 0.5;
    let ax = a[0], ay = a[1], az = a[2], aw = a[3];
    let by = Math.sin(rad), bw = Math.cos(rad);
    out[0] = ax * bw - az * by;
    out[1] = ay * bw + aw * by;
    out[2] = az * bw + ax * by;
    out[3] = aw * bw - ay * by;
    return out;
}
function rotateZ(out, a, rad) {
    rad *= 0.5;
    let ax = a[0], ay = a[1], az = a[2], aw = a[3];
    let bz = Math.sin(rad), bw = Math.cos(rad);
    out[0] = ax * bw + ay * bz;
    out[1] = ay * bw - ax * bz;
    out[2] = az * bw + aw * bz;
    out[3] = aw * bw - az * bz;
    return out;
}
function slerp(out, a, b, t) {
    // benchmarks:
    //    http://jsperf.com/quaternion-slerp-implementations
    let ax = a[0], ay = a[1], az = a[2], aw = a[3];
    let bx = b[0], by = b[1], bz = b[2], bw = b[3];
    let omega, cosom, sinom, scale0, scale1;
    // calc cosine
    cosom = ax * bx + ay * by + az * bz + aw * bw;
    // adjust signs (if necessary)
    if (cosom < 0.0) {
        cosom = -cosom;
        bx = -bx;
        by = -by;
        bz = -bz;
        bw = -bw;
    }
    // calculate coefficients
    if (1.0 - cosom > 0.000001) {
        // standard case (slerp)
        omega = Math.acos(cosom);
        sinom = Math.sin(omega);
        scale0 = Math.sin((1.0 - t) * omega) / sinom;
        scale1 = Math.sin(t * omega) / sinom;
    } else {
        // "from" and "to" quaternions are very close
        //  ... so we can do a linear interpolation
        scale0 = 1.0 - t;
        scale1 = t;
    }
    // calculate final values
    out[0] = scale0 * ax + scale1 * bx;
    out[1] = scale0 * ay + scale1 * by;
    out[2] = scale0 * az + scale1 * bz;
    out[3] = scale0 * aw + scale1 * bw;
    return out;
}
function invert(out, a) {
    let a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
    let dot1 = a0 * a0 + a1 * a1 + a2 * a2 + a3 * a3;
    let invDot = dot1 ? 1.0 / dot1 : 0;
    // TODO: Would be faster to return [0,0,0,0] immediately if dot == 0
    out[0] = -a0 * invDot;
    out[1] = -a1 * invDot;
    out[2] = -a2 * invDot;
    out[3] = a3 * invDot;
    return out;
}
function conjugate(out, a) {
    out[0] = -a[0];
    out[1] = -a[1];
    out[2] = -a[2];
    out[3] = a[3];
    return out;
}
function fromMat3(out, m) {
    // Algorithm in Ken Shoemake's article in 1987 SIGGRAPH course notes
    // article "Quaternion Calculus and Fast Animation".
    let fTrace = m[0] + m[4] + m[8];
    let fRoot;
    if (fTrace > 0.0) {
        // |w| > 1/2, may as well choose w > 1/2
        fRoot = Math.sqrt(fTrace + 1.0); // 2w
        out[3] = 0.5 * fRoot;
        fRoot = 0.5 / fRoot; // 1/(4w)
        out[0] = (m[5] - m[7]) * fRoot;
        out[1] = (m[6] - m[2]) * fRoot;
        out[2] = (m[1] - m[3]) * fRoot;
    } else {
        // |w| <= 1/2
        let i = 0;
        if (m[4] > m[0]) i = 1;
        if (m[8] > m[i * 3 + i]) i = 2;
        let j = (i + 1) % 3;
        let k = (i + 2) % 3;
        fRoot = Math.sqrt(m[i * 3 + i] - m[j * 3 + j] - m[k * 3 + k] + 1.0);
        out[i] = 0.5 * fRoot;
        fRoot = 0.5 / fRoot;
        out[3] = (m[j * 3 + k] - m[k * 3 + j]) * fRoot;
        out[j] = (m[j * 3 + i] + m[i * 3 + j]) * fRoot;
        out[k] = (m[k * 3 + i] + m[i * 3 + k]) * fRoot;
    }
    return out;
}
function fromEuler(out, euler, order = 'YXZ') {
    let sx = Math.sin(euler[0] * 0.5);
    let cx = Math.cos(euler[0] * 0.5);
    let sy = Math.sin(euler[1] * 0.5);
    let cy = Math.cos(euler[1] * 0.5);
    let sz = Math.sin(euler[2] * 0.5);
    let cz = Math.cos(euler[2] * 0.5);
    if (order === 'XYZ') {
        out[0] = sx * cy * cz + cx * sy * sz;
        out[1] = cx * sy * cz - sx * cy * sz;
        out[2] = cx * cy * sz + sx * sy * cz;
        out[3] = cx * cy * cz - sx * sy * sz;
    } else if (order === 'YXZ') {
        out[0] = sx * cy * cz + cx * sy * sz;
        out[1] = cx * sy * cz - sx * cy * sz;
        out[2] = cx * cy * sz - sx * sy * cz;
        out[3] = cx * cy * cz + sx * sy * sz;
    } else if (order === 'ZXY') {
        out[0] = sx * cy * cz - cx * sy * sz;
        out[1] = cx * sy * cz + sx * cy * sz;
        out[2] = cx * cy * sz + sx * sy * cz;
        out[3] = cx * cy * cz - sx * sy * sz;
    } else if (order === 'ZYX') {
        out[0] = sx * cy * cz - cx * sy * sz;
        out[1] = cx * sy * cz + sx * cy * sz;
        out[2] = cx * cy * sz - sx * sy * cz;
        out[3] = cx * cy * cz + sx * sy * sz;
    } else if (order === 'YZX') {
        out[0] = sx * cy * cz + cx * sy * sz;
        out[1] = cx * sy * cz + sx * cy * sz;
        out[2] = cx * cy * sz - sx * sy * cz;
        out[3] = cx * cy * cz - sx * sy * sz;
    } else if (order === 'XZY') {
        out[0] = sx * cy * cz - cx * sy * sz;
        out[1] = cx * sy * cz - sx * cy * sz;
        out[2] = cx * cy * sz + sx * sy * cz;
        out[3] = cx * cy * cz + sx * sy * sz;
    }
    return out;
}
const copy2 = copy1;
const set2 = set1;
const add2 = add1;
const scale2 = scale1;
const dot2 = dot1;
const lerp2 = lerp1;
const length2 = length1;
const normalize2 = normalize1;
;
class Quat extends Array {
    constructor(x = 0, y = 0, z = 0, w = 1){
        super(x, y, z, w);
        this.onChange = ()=>{};
        // Keep reference to proxy target to avoid triggering onChange internally
        this._target = this;
        // Return a proxy to trigger onChange when array elements are edited directly
        const triggerProps = [
            '0',
            '1',
            '2',
            '3'
        ];
        return new Proxy(this, {
            set (target, property) {
                const success = Reflect.set(...arguments);
                if (success && triggerProps.includes(property)) target.onChange();
                return success;
            }
        });
    }
    get x() {
        return this[0];
    }
    get y() {
        return this[1];
    }
    get z() {
        return this[2];
    }
    get w() {
        return this[3];
    }
    set x(v) {
        this._target[0] = v;
        this.onChange();
    }
    set y(v) {
        this._target[1] = v;
        this.onChange();
    }
    set z(v) {
        this._target[2] = v;
        this.onChange();
    }
    set w(v) {
        this._target[3] = v;
        this.onChange();
    }
    identity() {
        identity(this._target);
        this.onChange();
        return this;
    }
    set(x, y, z, w) {
        if (x.length) return this.copy(x);
        set2(this._target, x, y, z, w);
        this.onChange();
        return this;
    }
    rotateX(a) {
        rotateX(this._target, this._target, a);
        this.onChange();
        return this;
    }
    rotateY(a) {
        rotateY(this._target, this._target, a);
        this.onChange();
        return this;
    }
    rotateZ(a) {
        rotateZ(this._target, this._target, a);
        this.onChange();
        return this;
    }
    inverse(q = this._target) {
        invert(this._target, q);
        this.onChange();
        return this;
    }
    conjugate(q = this._target) {
        conjugate(this._target, q);
        this.onChange();
        return this;
    }
    copy(q) {
        copy2(this._target, q);
        this.onChange();
        return this;
    }
    normalize(q = this._target) {
        normalize2(this._target, q);
        this.onChange();
        return this;
    }
    multiply(qA, qB) {
        if (qB) {
            multiply1(this._target, qA, qB);
        } else {
            multiply1(this._target, this._target, qA);
        }
        this.onChange();
        return this;
    }
    dot(v) {
        return dot2(this._target, v);
    }
    fromMatrix3(matrix3) {
        fromMat3(this._target, matrix3);
        this.onChange();
        return this;
    }
    fromEuler(euler, isInternal) {
        fromEuler(this._target, euler, euler.order);
        // Avoid infinite recursion
        if (!isInternal) this.onChange();
        return this;
    }
    fromAxisAngle(axis, a) {
        setAxisAngle(this._target, axis, a);
        this.onChange();
        return this;
    }
    slerp(q, t) {
        slerp(this._target, this._target, q, t);
        this.onChange();
        return this;
    }
    fromArray(a, o = 0) {
        this._target[0] = a[o];
        this._target[1] = a[o + 1];
        this._target[2] = a[o + 2];
        this._target[3] = a[o + 3];
        this.onChange();
        return this;
    }
    toArray(a = [], o = 0) {
        a[o] = this[0];
        a[o + 1] = this[1];
        a[o + 2] = this[2];
        a[o + 3] = this[3];
        return a;
    }
}
// MERGED MODULE: [project]/node_modules/ogl/src/math/Mat4.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/ogl/src/math/functions/Mat4Func.js [app-client] (ecmascript)
;
;
const EPSILON2 = 0.000001;
function copy3(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[4] = a[4];
    out[5] = a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[8] = a[8];
    out[9] = a[9];
    out[10] = a[10];
    out[11] = a[11];
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
    return out;
}
function set3(out, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
    out[0] = m00;
    out[1] = m01;
    out[2] = m02;
    out[3] = m03;
    out[4] = m10;
    out[5] = m11;
    out[6] = m12;
    out[7] = m13;
    out[8] = m20;
    out[9] = m21;
    out[10] = m22;
    out[11] = m23;
    out[12] = m30;
    out[13] = m31;
    out[14] = m32;
    out[15] = m33;
    return out;
}
function identity1(out) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = 1;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = 1;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
}
function transpose(out, a) {
    // If we are transposing ourselves we can skip a few steps but have to cache some values
    if (out === a) {
        let a01 = a[1], a02 = a[2], a03 = a[3];
        let a12 = a[6], a13 = a[7];
        let a23 = a[11];
        out[1] = a[4];
        out[2] = a[8];
        out[3] = a[12];
        out[4] = a01;
        out[6] = a[9];
        out[7] = a[13];
        out[8] = a02;
        out[9] = a12;
        out[11] = a[14];
        out[12] = a03;
        out[13] = a13;
        out[14] = a23;
    } else {
        out[0] = a[0];
        out[1] = a[4];
        out[2] = a[8];
        out[3] = a[12];
        out[4] = a[1];
        out[5] = a[5];
        out[6] = a[9];
        out[7] = a[13];
        out[8] = a[2];
        out[9] = a[6];
        out[10] = a[10];
        out[11] = a[14];
        out[12] = a[3];
        out[13] = a[7];
        out[14] = a[11];
        out[15] = a[15];
    }
    return out;
}
function invert1(out, a) {
    let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    let b00 = a00 * a11 - a01 * a10;
    let b01 = a00 * a12 - a02 * a10;
    let b02 = a00 * a13 - a03 * a10;
    let b03 = a01 * a12 - a02 * a11;
    let b04 = a01 * a13 - a03 * a11;
    let b05 = a02 * a13 - a03 * a12;
    let b06 = a20 * a31 - a21 * a30;
    let b07 = a20 * a32 - a22 * a30;
    let b08 = a20 * a33 - a23 * a30;
    let b09 = a21 * a32 - a22 * a31;
    let b10 = a21 * a33 - a23 * a31;
    let b11 = a22 * a33 - a23 * a32;
    // Calculate the determinant
    let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) {
        return null;
    }
    det = 1.0 / det;
    out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
    out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
    out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
    out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
    out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
    out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
    out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
    out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
    out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
    out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
    out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
    out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
    out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
    out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
    out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
    out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
    return out;
}
function determinant(a) {
    let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    let b00 = a00 * a11 - a01 * a10;
    let b01 = a00 * a12 - a02 * a10;
    let b02 = a00 * a13 - a03 * a10;
    let b03 = a01 * a12 - a02 * a11;
    let b04 = a01 * a13 - a03 * a11;
    let b05 = a02 * a13 - a03 * a12;
    let b06 = a20 * a31 - a21 * a30;
    let b07 = a20 * a32 - a22 * a30;
    let b08 = a20 * a33 - a23 * a30;
    let b09 = a21 * a32 - a22 * a31;
    let b10 = a21 * a33 - a23 * a31;
    let b11 = a22 * a33 - a23 * a32;
    // Calculate the determinant
    return b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
}
function multiply2(out, a, b) {
    let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    // Cache only the current line of the second matrix
    let b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[4];
    b1 = b[5];
    b2 = b[6];
    b3 = b[7];
    out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[8];
    b1 = b[9];
    b2 = b[10];
    b3 = b[11];
    out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    b0 = b[12];
    b1 = b[13];
    b2 = b[14];
    b3 = b[15];
    out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
    return out;
}
function translate(out, a, v) {
    let x = v[0], y = v[1], z = v[2];
    let a00, a01, a02, a03;
    let a10, a11, a12, a13;
    let a20, a21, a22, a23;
    if (a === out) {
        out[12] = a[0] * x + a[4] * y + a[8] * z + a[12];
        out[13] = a[1] * x + a[5] * y + a[9] * z + a[13];
        out[14] = a[2] * x + a[6] * y + a[10] * z + a[14];
        out[15] = a[3] * x + a[7] * y + a[11] * z + a[15];
    } else {
        a00 = a[0];
        a01 = a[1];
        a02 = a[2];
        a03 = a[3];
        a10 = a[4];
        a11 = a[5];
        a12 = a[6];
        a13 = a[7];
        a20 = a[8];
        a21 = a[9];
        a22 = a[10];
        a23 = a[11];
        out[0] = a00;
        out[1] = a01;
        out[2] = a02;
        out[3] = a03;
        out[4] = a10;
        out[5] = a11;
        out[6] = a12;
        out[7] = a13;
        out[8] = a20;
        out[9] = a21;
        out[10] = a22;
        out[11] = a23;
        out[12] = a00 * x + a10 * y + a20 * z + a[12];
        out[13] = a01 * x + a11 * y + a21 * z + a[13];
        out[14] = a02 * x + a12 * y + a22 * z + a[14];
        out[15] = a03 * x + a13 * y + a23 * z + a[15];
    }
    return out;
}
function scale3(out, a, v) {
    let x = v[0], y = v[1], z = v[2];
    out[0] = a[0] * x;
    out[1] = a[1] * x;
    out[2] = a[2] * x;
    out[3] = a[3] * x;
    out[4] = a[4] * y;
    out[5] = a[5] * y;
    out[6] = a[6] * y;
    out[7] = a[7] * y;
    out[8] = a[8] * z;
    out[9] = a[9] * z;
    out[10] = a[10] * z;
    out[11] = a[11] * z;
    out[12] = a[12];
    out[13] = a[13];
    out[14] = a[14];
    out[15] = a[15];
    return out;
}
function rotate(out, a, rad, axis) {
    let x = axis[0], y = axis[1], z = axis[2];
    let len = Math.hypot(x, y, z);
    let s, c, t;
    let a00, a01, a02, a03;
    let a10, a11, a12, a13;
    let a20, a21, a22, a23;
    let b00, b01, b02;
    let b10, b11, b12;
    let b20, b21, b22;
    if (Math.abs(len) < EPSILON2) {
        return null;
    }
    len = 1 / len;
    x *= len;
    y *= len;
    z *= len;
    s = Math.sin(rad);
    c = Math.cos(rad);
    t = 1 - c;
    a00 = a[0];
    a01 = a[1];
    a02 = a[2];
    a03 = a[3];
    a10 = a[4];
    a11 = a[5];
    a12 = a[6];
    a13 = a[7];
    a20 = a[8];
    a21 = a[9];
    a22 = a[10];
    a23 = a[11];
    // Construct the elements of the rotation matrix
    b00 = x * x * t + c;
    b01 = y * x * t + z * s;
    b02 = z * x * t - y * s;
    b10 = x * y * t - z * s;
    b11 = y * y * t + c;
    b12 = z * y * t + x * s;
    b20 = x * z * t + y * s;
    b21 = y * z * t - x * s;
    b22 = z * z * t + c;
    // Perform rotation-specific matrix multiplication
    out[0] = a00 * b00 + a10 * b01 + a20 * b02;
    out[1] = a01 * b00 + a11 * b01 + a21 * b02;
    out[2] = a02 * b00 + a12 * b01 + a22 * b02;
    out[3] = a03 * b00 + a13 * b01 + a23 * b02;
    out[4] = a00 * b10 + a10 * b11 + a20 * b12;
    out[5] = a01 * b10 + a11 * b11 + a21 * b12;
    out[6] = a02 * b10 + a12 * b11 + a22 * b12;
    out[7] = a03 * b10 + a13 * b11 + a23 * b12;
    out[8] = a00 * b20 + a10 * b21 + a20 * b22;
    out[9] = a01 * b20 + a11 * b21 + a21 * b22;
    out[10] = a02 * b20 + a12 * b21 + a22 * b22;
    out[11] = a03 * b20 + a13 * b21 + a23 * b22;
    if (a !== out) {
        // If the source and destination differ, copy the unchanged last row
        out[12] = a[12];
        out[13] = a[13];
        out[14] = a[14];
        out[15] = a[15];
    }
    return out;
}
function getTranslation(out, mat) {
    out[0] = mat[12];
    out[1] = mat[13];
    out[2] = mat[14];
    return out;
}
function getScaling(out, mat) {
    let m11 = mat[0];
    let m12 = mat[1];
    let m13 = mat[2];
    let m21 = mat[4];
    let m22 = mat[5];
    let m23 = mat[6];
    let m31 = mat[8];
    let m32 = mat[9];
    let m33 = mat[10];
    out[0] = Math.hypot(m11, m12, m13);
    out[1] = Math.hypot(m21, m22, m23);
    out[2] = Math.hypot(m31, m32, m33);
    return out;
}
function getMaxScaleOnAxis(mat) {
    let m11 = mat[0];
    let m12 = mat[1];
    let m13 = mat[2];
    let m21 = mat[4];
    let m22 = mat[5];
    let m23 = mat[6];
    let m31 = mat[8];
    let m32 = mat[9];
    let m33 = mat[10];
    const x = m11 * m11 + m12 * m12 + m13 * m13;
    const y = m21 * m21 + m22 * m22 + m23 * m23;
    const z = m31 * m31 + m32 * m32 + m33 * m33;
    return Math.sqrt(Math.max(x, y, z));
}
const getRotation = function() {
    const temp = [
        1,
        1,
        1
    ];
    return function(out, mat) {
        let scaling = temp;
        getScaling(scaling, mat);
        let is1 = 1 / scaling[0];
        let is2 = 1 / scaling[1];
        let is3 = 1 / scaling[2];
        let sm11 = mat[0] * is1;
        let sm12 = mat[1] * is2;
        let sm13 = mat[2] * is3;
        let sm21 = mat[4] * is1;
        let sm22 = mat[5] * is2;
        let sm23 = mat[6] * is3;
        let sm31 = mat[8] * is1;
        let sm32 = mat[9] * is2;
        let sm33 = mat[10] * is3;
        let trace = sm11 + sm22 + sm33;
        let S = 0;
        if (trace > 0) {
            S = Math.sqrt(trace + 1.0) * 2;
            out[3] = 0.25 * S;
            out[0] = (sm23 - sm32) / S;
            out[1] = (sm31 - sm13) / S;
            out[2] = (sm12 - sm21) / S;
        } else if (sm11 > sm22 && sm11 > sm33) {
            S = Math.sqrt(1.0 + sm11 - sm22 - sm33) * 2;
            out[3] = (sm23 - sm32) / S;
            out[0] = 0.25 * S;
            out[1] = (sm12 + sm21) / S;
            out[2] = (sm31 + sm13) / S;
        } else if (sm22 > sm33) {
            S = Math.sqrt(1.0 + sm22 - sm11 - sm33) * 2;
            out[3] = (sm31 - sm13) / S;
            out[0] = (sm12 + sm21) / S;
            out[1] = 0.25 * S;
            out[2] = (sm23 + sm32) / S;
        } else {
            S = Math.sqrt(1.0 + sm33 - sm11 - sm22) * 2;
            out[3] = (sm12 - sm21) / S;
            out[0] = (sm31 + sm13) / S;
            out[1] = (sm23 + sm32) / S;
            out[2] = 0.25 * S;
        }
        return out;
    };
}();
function decompose(srcMat, dstRotation, dstTranslation, dstScale) {
    let sx = length([
        srcMat[0],
        srcMat[1],
        srcMat[2]
    ]);
    const sy = length([
        srcMat[4],
        srcMat[5],
        srcMat[6]
    ]);
    const sz = length([
        srcMat[8],
        srcMat[9],
        srcMat[10]
    ]);
    // if determine is negative, we need to invert one scale
    const det = determinant(srcMat);
    if (det < 0) sx = -sx;
    dstTranslation[0] = srcMat[12];
    dstTranslation[1] = srcMat[13];
    dstTranslation[2] = srcMat[14];
    // scale the rotation part
    const _m1 = srcMat.slice();
    const invSX = 1 / sx;
    const invSY = 1 / sy;
    const invSZ = 1 / sz;
    _m1[0] *= invSX;
    _m1[1] *= invSX;
    _m1[2] *= invSX;
    _m1[4] *= invSY;
    _m1[5] *= invSY;
    _m1[6] *= invSY;
    _m1[8] *= invSZ;
    _m1[9] *= invSZ;
    _m1[10] *= invSZ;
    getRotation(dstRotation, _m1);
    dstScale[0] = sx;
    dstScale[1] = sy;
    dstScale[2] = sz;
}
function compose(dstMat, srcRotation, srcTranslation, srcScale) {
    const te = dstMat;
    const x = srcRotation[0], y = srcRotation[1], z = srcRotation[2], w = srcRotation[3];
    const x2 = x + x, y2 = y + y, z2 = z + z;
    const xx = x * x2, xy = x * y2, xz = x * z2;
    const yy = y * y2, yz = y * z2, zz = z * z2;
    const wx = w * x2, wy = w * y2, wz = w * z2;
    const sx = srcScale[0], sy = srcScale[1], sz = srcScale[2];
    te[0] = (1 - (yy + zz)) * sx;
    te[1] = (xy + wz) * sx;
    te[2] = (xz - wy) * sx;
    te[3] = 0;
    te[4] = (xy - wz) * sy;
    te[5] = (1 - (xx + zz)) * sy;
    te[6] = (yz + wx) * sy;
    te[7] = 0;
    te[8] = (xz + wy) * sz;
    te[9] = (yz - wx) * sz;
    te[10] = (1 - (xx + yy)) * sz;
    te[11] = 0;
    te[12] = srcTranslation[0];
    te[13] = srcTranslation[1];
    te[14] = srcTranslation[2];
    te[15] = 1;
    return te;
}
function fromRotationTranslationScale(out, q, v, s) {
    // Quaternion math
    let x = q[0], y = q[1], z = q[2], w = q[3];
    let x2 = x + x;
    let y2 = y + y;
    let z2 = z + z;
    let xx = x * x2;
    let xy = x * y2;
    let xz = x * z2;
    let yy = y * y2;
    let yz = y * z2;
    let zz = z * z2;
    let wx = w * x2;
    let wy = w * y2;
    let wz = w * z2;
    let sx = s[0];
    let sy = s[1];
    let sz = s[2];
    out[0] = (1 - (yy + zz)) * sx;
    out[1] = (xy + wz) * sx;
    out[2] = (xz - wy) * sx;
    out[3] = 0;
    out[4] = (xy - wz) * sy;
    out[5] = (1 - (xx + zz)) * sy;
    out[6] = (yz + wx) * sy;
    out[7] = 0;
    out[8] = (xz + wy) * sz;
    out[9] = (yz - wx) * sz;
    out[10] = (1 - (xx + yy)) * sz;
    out[11] = 0;
    out[12] = v[0];
    out[13] = v[1];
    out[14] = v[2];
    out[15] = 1;
    return out;
}
function fromQuat(out, q) {
    let x = q[0], y = q[1], z = q[2], w = q[3];
    let x2 = x + x;
    let y2 = y + y;
    let z2 = z + z;
    let xx = x * x2;
    let yx = y * x2;
    let yy = y * y2;
    let zx = z * x2;
    let zy = z * y2;
    let zz = z * z2;
    let wx = w * x2;
    let wy = w * y2;
    let wz = w * z2;
    out[0] = 1 - yy - zz;
    out[1] = yx + wz;
    out[2] = zx - wy;
    out[3] = 0;
    out[4] = yx - wz;
    out[5] = 1 - xx - zz;
    out[6] = zy + wx;
    out[7] = 0;
    out[8] = zx + wy;
    out[9] = zy - wx;
    out[10] = 1 - xx - yy;
    out[11] = 0;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 1;
    return out;
}
function perspective(out, fovy, aspect, near, far) {
    let f = 1.0 / Math.tan(fovy / 2);
    let nf = 1 / (near - far);
    out[0] = f / aspect;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = f;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = (far + near) * nf;
    out[11] = -1;
    out[12] = 0;
    out[13] = 0;
    out[14] = 2 * far * near * nf;
    out[15] = 0;
    return out;
}
function ortho(out, left, right, bottom, top, near, far) {
    let lr = 1 / (left - right);
    let bt = 1 / (bottom - top);
    let nf = 1 / (near - far);
    out[0] = -2 * lr;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = -2 * bt;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = 2 * nf;
    out[11] = 0;
    out[12] = (left + right) * lr;
    out[13] = (top + bottom) * bt;
    out[14] = (far + near) * nf;
    out[15] = 1;
    return out;
}
function targetTo(out, eye, target, up) {
    let eyex = eye[0], eyey = eye[1], eyez = eye[2], upx = up[0], upy = up[1], upz = up[2];
    let z0 = eyex - target[0], z1 = eyey - target[1], z2 = eyez - target[2];
    let len = z0 * z0 + z1 * z1 + z2 * z2;
    if (len === 0) {
        // eye and target are in the same position
        z2 = 1;
    } else {
        len = 1 / Math.sqrt(len);
        z0 *= len;
        z1 *= len;
        z2 *= len;
    }
    let x0 = upy * z2 - upz * z1, x1 = upz * z0 - upx * z2, x2 = upx * z1 - upy * z0;
    len = x0 * x0 + x1 * x1 + x2 * x2;
    if (len === 0) {
        // up and z are parallel
        if (upz) {
            upx += 1e-6;
        } else if (upy) {
            upz += 1e-6;
        } else {
            upy += 1e-6;
        }
        x0 = upy * z2 - upz * z1, x1 = upz * z0 - upx * z2, x2 = upx * z1 - upy * z0;
        len = x0 * x0 + x1 * x1 + x2 * x2;
    }
    len = 1 / Math.sqrt(len);
    x0 *= len;
    x1 *= len;
    x2 *= len;
    out[0] = x0;
    out[1] = x1;
    out[2] = x2;
    out[3] = 0;
    out[4] = z1 * x2 - z2 * x1;
    out[5] = z2 * x0 - z0 * x2;
    out[6] = z0 * x1 - z1 * x0;
    out[7] = 0;
    out[8] = z0;
    out[9] = z1;
    out[10] = z2;
    out[11] = 0;
    out[12] = eyex;
    out[13] = eyey;
    out[14] = eyez;
    out[15] = 1;
    return out;
}
function add3(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    out[3] = a[3] + b[3];
    out[4] = a[4] + b[4];
    out[5] = a[5] + b[5];
    out[6] = a[6] + b[6];
    out[7] = a[7] + b[7];
    out[8] = a[8] + b[8];
    out[9] = a[9] + b[9];
    out[10] = a[10] + b[10];
    out[11] = a[11] + b[11];
    out[12] = a[12] + b[12];
    out[13] = a[13] + b[13];
    out[14] = a[14] + b[14];
    out[15] = a[15] + b[15];
    return out;
}
function subtract1(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    out[3] = a[3] - b[3];
    out[4] = a[4] - b[4];
    out[5] = a[5] - b[5];
    out[6] = a[6] - b[6];
    out[7] = a[7] - b[7];
    out[8] = a[8] - b[8];
    out[9] = a[9] - b[9];
    out[10] = a[10] - b[10];
    out[11] = a[11] - b[11];
    out[12] = a[12] - b[12];
    out[13] = a[13] - b[13];
    out[14] = a[14] - b[14];
    out[15] = a[15] - b[15];
    return out;
}
function multiplyScalar(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    out[3] = a[3] * b;
    out[4] = a[4] * b;
    out[5] = a[5] * b;
    out[6] = a[6] * b;
    out[7] = a[7] * b;
    out[8] = a[8] * b;
    out[9] = a[9] * b;
    out[10] = a[10] * b;
    out[11] = a[11] * b;
    out[12] = a[12] * b;
    out[13] = a[13] * b;
    out[14] = a[14] * b;
    out[15] = a[15] * b;
    return out;
}
;
class Mat4 extends Array {
    constructor(m00 = 1, m01 = 0, m02 = 0, m03 = 0, m10 = 0, m11 = 1, m12 = 0, m13 = 0, m20 = 0, m21 = 0, m22 = 1, m23 = 0, m30 = 0, m31 = 0, m32 = 0, m33 = 1){
        super(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33);
        return this;
    }
    get x() {
        return this[12];
    }
    get y() {
        return this[13];
    }
    get z() {
        return this[14];
    }
    get w() {
        return this[15];
    }
    set x(v) {
        this[12] = v;
    }
    set y(v) {
        this[13] = v;
    }
    set z(v) {
        this[14] = v;
    }
    set w(v) {
        this[15] = v;
    }
    set(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
        if (m00.length) return this.copy(m00);
        set3(this, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33);
        return this;
    }
    translate(v, m = this) {
        translate(this, m, v);
        return this;
    }
    rotate(v, axis, m = this) {
        rotate(this, m, v, axis);
        return this;
    }
    scale(v, m = this) {
        scale3(this, m, typeof v === 'number' ? [
            v,
            v,
            v
        ] : v);
        return this;
    }
    add(ma, mb) {
        if (mb) add3(this, ma, mb);
        else add3(this, this, ma);
        return this;
    }
    sub(ma, mb) {
        if (mb) subtract1(this, ma, mb);
        else subtract1(this, this, ma);
        return this;
    }
    multiply(ma, mb) {
        if (!ma.length) {
            multiplyScalar(this, this, ma);
        } else if (mb) {
            multiply2(this, ma, mb);
        } else {
            multiply2(this, this, ma);
        }
        return this;
    }
    identity() {
        identity1(this);
        return this;
    }
    copy(m) {
        copy3(this, m);
        return this;
    }
    fromPerspective({ fov, aspect, near, far } = {}) {
        perspective(this, fov, aspect, near, far);
        return this;
    }
    fromOrthogonal({ left, right, bottom, top, near, far }) {
        ortho(this, left, right, bottom, top, near, far);
        return this;
    }
    fromQuaternion(q) {
        fromQuat(this, q);
        return this;
    }
    setPosition(v) {
        this.x = v[0];
        this.y = v[1];
        this.z = v[2];
        return this;
    }
    inverse(m = this) {
        invert1(this, m);
        return this;
    }
    compose(q, pos, scale1) {
        compose(this, q, pos, scale1);
        return this;
    }
    decompose(q, pos, scale1) {
        decompose(this, q, pos, scale1);
        return this;
    }
    getRotation(q) {
        getRotation(q, this);
        return this;
    }
    getTranslation(pos) {
        getTranslation(pos, this);
        return this;
    }
    getScaling(scale1) {
        getScaling(scale1, this);
        return this;
    }
    getMaxScaleOnAxis() {
        return getMaxScaleOnAxis(this);
    }
    lookAt(eye, target, up) {
        targetTo(this, eye, target, up);
        return this;
    }
    determinant() {
        return determinant(this);
    }
    fromArray(a, o = 0) {
        this[0] = a[o];
        this[1] = a[o + 1];
        this[2] = a[o + 2];
        this[3] = a[o + 3];
        this[4] = a[o + 4];
        this[5] = a[o + 5];
        this[6] = a[o + 6];
        this[7] = a[o + 7];
        this[8] = a[o + 8];
        this[9] = a[o + 9];
        this[10] = a[o + 10];
        this[11] = a[o + 11];
        this[12] = a[o + 12];
        this[13] = a[o + 13];
        this[14] = a[o + 14];
        this[15] = a[o + 15];
        return this;
    }
    toArray(a = [], o = 0) {
        a[o] = this[0];
        a[o + 1] = this[1];
        a[o + 2] = this[2];
        a[o + 3] = this[3];
        a[o + 4] = this[4];
        a[o + 5] = this[5];
        a[o + 6] = this[6];
        a[o + 7] = this[7];
        a[o + 8] = this[8];
        a[o + 9] = this[9];
        a[o + 10] = this[10];
        a[o + 11] = this[11];
        a[o + 12] = this[12];
        a[o + 13] = this[13];
        a[o + 14] = this[14];
        a[o + 15] = this[15];
        return a;
    }
}
// MERGED MODULE: [project]/node_modules/ogl/src/math/Euler.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/ogl/src/math/functions/EulerFunc.js [app-client] (ecmascript)
;
function fromRotationMatrix(out, m, order = 'YXZ') {
    if (order === 'XYZ') {
        out[1] = Math.asin(Math.min(Math.max(m[8], -1), 1));
        if (Math.abs(m[8]) < 0.99999) {
            out[0] = Math.atan2(-m[9], m[10]);
            out[2] = Math.atan2(-m[4], m[0]);
        } else {
            out[0] = Math.atan2(m[6], m[5]);
            out[2] = 0;
        }
    } else if (order === 'YXZ') {
        out[0] = Math.asin(-Math.min(Math.max(m[9], -1), 1));
        if (Math.abs(m[9]) < 0.99999) {
            out[1] = Math.atan2(m[8], m[10]);
            out[2] = Math.atan2(m[1], m[5]);
        } else {
            out[1] = Math.atan2(-m[2], m[0]);
            out[2] = 0;
        }
    } else if (order === 'ZXY') {
        out[0] = Math.asin(Math.min(Math.max(m[6], -1), 1));
        if (Math.abs(m[6]) < 0.99999) {
            out[1] = Math.atan2(-m[2], m[10]);
            out[2] = Math.atan2(-m[4], m[5]);
        } else {
            out[1] = 0;
            out[2] = Math.atan2(m[1], m[0]);
        }
    } else if (order === 'ZYX') {
        out[1] = Math.asin(-Math.min(Math.max(m[2], -1), 1));
        if (Math.abs(m[2]) < 0.99999) {
            out[0] = Math.atan2(m[6], m[10]);
            out[2] = Math.atan2(m[1], m[0]);
        } else {
            out[0] = 0;
            out[2] = Math.atan2(-m[4], m[5]);
        }
    } else if (order === 'YZX') {
        out[2] = Math.asin(Math.min(Math.max(m[1], -1), 1));
        if (Math.abs(m[1]) < 0.99999) {
            out[0] = Math.atan2(-m[9], m[5]);
            out[1] = Math.atan2(-m[2], m[0]);
        } else {
            out[0] = 0;
            out[1] = Math.atan2(m[8], m[10]);
        }
    } else if (order === 'XZY') {
        out[2] = Math.asin(-Math.min(Math.max(m[4], -1), 1));
        if (Math.abs(m[4]) < 0.99999) {
            out[0] = Math.atan2(m[6], m[5]);
            out[1] = Math.atan2(m[8], m[0]);
        } else {
            out[0] = Math.atan2(-m[9], m[10]);
            out[1] = 0;
        }
    }
    return out;
}
;
;
const tmpMat4 = /* @__PURE__ */ new Mat4();
class Euler extends Array {
    constructor(x = 0, y = x, z = x, order = 'YXZ'){
        super(x, y, z);
        this.order = order;
        this.onChange = ()=>{};
        // Keep reference to proxy target to avoid triggering onChange internally
        this._target = this;
        // Return a proxy to trigger onChange when array elements are edited directly
        const triggerProps = [
            '0',
            '1',
            '2'
        ];
        return new Proxy(this, {
            set (target, property) {
                const success = Reflect.set(...arguments);
                if (success && triggerProps.includes(property)) target.onChange();
                return success;
            }
        });
    }
    get x() {
        return this[0];
    }
    get y() {
        return this[1];
    }
    get z() {
        return this[2];
    }
    set x(v) {
        this._target[0] = v;
        this.onChange();
    }
    set y(v) {
        this._target[1] = v;
        this.onChange();
    }
    set z(v) {
        this._target[2] = v;
        this.onChange();
    }
    set(x, y = x, z = x) {
        if (x.length) return this.copy(x);
        this._target[0] = x;
        this._target[1] = y;
        this._target[2] = z;
        this.onChange();
        return this;
    }
    copy(v) {
        this._target[0] = v[0];
        this._target[1] = v[1];
        this._target[2] = v[2];
        this.onChange();
        return this;
    }
    reorder(order) {
        this._target.order = order;
        this.onChange();
        return this;
    }
    fromRotationMatrix(m, order = this.order) {
        fromRotationMatrix(this._target, m, order);
        this.onChange();
        return this;
    }
    fromQuaternion(q, order = this.order, isInternal) {
        tmpMat4.fromQuaternion(q);
        this._target.fromRotationMatrix(tmpMat4, order);
        // Avoid infinite recursion
        if (!isInternal) this.onChange();
        return this;
    }
    fromArray(a, o = 0) {
        this._target[0] = a[o];
        this._target[1] = a[o + 1];
        this._target[2] = a[o + 2];
        return this;
    }
    toArray(a = [], o = 0) {
        a[o] = this[0];
        a[o + 1] = this[1];
        a[o + 2] = this[2];
        return a;
    }
}
;
;
;
;
class Transform {
    constructor(){
        this.parent = null;
        this.children = [];
        this.visible = true;
        this.matrix = new Mat4();
        this.worldMatrix = new Mat4();
        this.matrixAutoUpdate = true;
        this.worldMatrixNeedsUpdate = false;
        this.position = new Vec3();
        this.quaternion = new Quat();
        this.scale = new Vec3(1);
        this.rotation = new Euler();
        this.up = new Vec3(0, 1, 0);
        this.rotation._target.onChange = ()=>this.quaternion.fromEuler(this.rotation, true);
        this.quaternion._target.onChange = ()=>this.rotation.fromQuaternion(this.quaternion, undefined, true);
    }
    setParent(parent, notifyParent = true) {
        if (this.parent && parent !== this.parent) this.parent.removeChild(this, false);
        this.parent = parent;
        if (notifyParent && parent) parent.addChild(this, false);
    }
    addChild(child, notifyChild = true) {
        if (!~this.children.indexOf(child)) this.children.push(child);
        if (notifyChild) child.setParent(this, false);
    }
    removeChild(child, notifyChild = true) {
        if (!!~this.children.indexOf(child)) this.children.splice(this.children.indexOf(child), 1);
        if (notifyChild) child.setParent(null, false);
    }
    updateMatrixWorld(force) {
        if (this.matrixAutoUpdate) this.updateMatrix();
        if (this.worldMatrixNeedsUpdate || force) {
            if (this.parent === null) this.worldMatrix.copy(this.matrix);
            else this.worldMatrix.multiply(this.parent.worldMatrix, this.matrix);
            this.worldMatrixNeedsUpdate = false;
            force = true;
        }
        for(let i = 0, l = this.children.length; i < l; i++){
            this.children[i].updateMatrixWorld(force);
        }
    }
    updateMatrix() {
        this.matrix.compose(this.quaternion, this.position, this.scale);
        this.worldMatrixNeedsUpdate = true;
    }
    traverse(callback) {
        // Return true in callback to stop traversing children
        if (callback(this)) return;
        for(let i = 0, l = this.children.length; i < l; i++){
            this.children[i].traverse(callback);
        }
    }
    decompose() {
        this.matrix.decompose(this.quaternion._target, this.position, this.scale);
        this.rotation.fromQuaternion(this.quaternion);
    }
    lookAt(target, invert = false) {
        if (invert) this.matrix.lookAt(this.position, target, this.up);
        else this.matrix.lookAt(target, this.position, this.up);
        this.matrix.getRotation(this.quaternion._target);
        this.rotation.fromQuaternion(this.quaternion);
    }
}
// MERGED MODULE: [project]/node_modules/ogl/src/math/Mat3.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/ogl/src/math/functions/Mat3Func.js [app-client] (ecmascript)
;
const EPSILON3 = 0.000001;
function fromMat4(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[4];
    out[4] = a[5];
    out[5] = a[6];
    out[6] = a[8];
    out[7] = a[9];
    out[8] = a[10];
    return out;
}
function fromQuat1(out, q) {
    let x = q[0], y = q[1], z = q[2], w = q[3];
    let x2 = x + x;
    let y2 = y + y;
    let z2 = z + z;
    let xx = x * x2;
    let yx = y * x2;
    let yy = y * y2;
    let zx = z * x2;
    let zy = z * y2;
    let zz = z * z2;
    let wx = w * x2;
    let wy = w * y2;
    let wz = w * z2;
    out[0] = 1 - yy - zz;
    out[3] = yx - wz;
    out[6] = zx + wy;
    out[1] = yx + wz;
    out[4] = 1 - xx - zz;
    out[7] = zy - wx;
    out[2] = zx - wy;
    out[5] = zy + wx;
    out[8] = 1 - xx - yy;
    return out;
}
function copy4(out, a) {
    out[0] = a[0];
    out[1] = a[1];
    out[2] = a[2];
    out[3] = a[3];
    out[4] = a[4];
    out[5] = a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[8] = a[8];
    return out;
}
function set4(out, m00, m01, m02, m10, m11, m12, m20, m21, m22) {
    out[0] = m00;
    out[1] = m01;
    out[2] = m02;
    out[3] = m10;
    out[4] = m11;
    out[5] = m12;
    out[6] = m20;
    out[7] = m21;
    out[8] = m22;
    return out;
}
function identity2(out) {
    out[0] = 1;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 1;
    out[5] = 0;
    out[6] = 0;
    out[7] = 0;
    out[8] = 1;
    return out;
}
function transpose1(out, a) {
    // If we are transposing ourselves we can skip a few steps but have to cache some values
    if (out === a) {
        let a01 = a[1], a02 = a[2], a12 = a[5];
        out[1] = a[3];
        out[2] = a[6];
        out[3] = a01;
        out[5] = a[7];
        out[6] = a02;
        out[7] = a12;
    } else {
        out[0] = a[0];
        out[1] = a[3];
        out[2] = a[6];
        out[3] = a[1];
        out[4] = a[4];
        out[5] = a[7];
        out[6] = a[2];
        out[7] = a[5];
        out[8] = a[8];
    }
    return out;
}
function invert2(out, a) {
    let a00 = a[0], a01 = a[1], a02 = a[2];
    let a10 = a[3], a11 = a[4], a12 = a[5];
    let a20 = a[6], a21 = a[7], a22 = a[8];
    let b01 = a22 * a11 - a12 * a21;
    let b11 = -a22 * a10 + a12 * a20;
    let b21 = a21 * a10 - a11 * a20;
    // Calculate the determinant
    let det = a00 * b01 + a01 * b11 + a02 * b21;
    if (!det) {
        return null;
    }
    det = 1.0 / det;
    out[0] = b01 * det;
    out[1] = (-a22 * a01 + a02 * a21) * det;
    out[2] = (a12 * a01 - a02 * a11) * det;
    out[3] = b11 * det;
    out[4] = (a22 * a00 - a02 * a20) * det;
    out[5] = (-a12 * a00 + a02 * a10) * det;
    out[6] = b21 * det;
    out[7] = (-a21 * a00 + a01 * a20) * det;
    out[8] = (a11 * a00 - a01 * a10) * det;
    return out;
}
function determinant1(a) {
    let a00 = a[0], a01 = a[1], a02 = a[2];
    let a10 = a[3], a11 = a[4], a12 = a[5];
    let a20 = a[6], a21 = a[7], a22 = a[8];
    return a00 * (a22 * a11 - a12 * a21) + a01 * (-a22 * a10 + a12 * a20) + a02 * (a21 * a10 - a11 * a20);
}
function multiply3(out, a, b) {
    let a00 = a[0], a01 = a[1], a02 = a[2];
    let a10 = a[3], a11 = a[4], a12 = a[5];
    let a20 = a[6], a21 = a[7], a22 = a[8];
    let b00 = b[0], b01 = b[1], b02 = b[2];
    let b10 = b[3], b11 = b[4], b12 = b[5];
    let b20 = b[6], b21 = b[7], b22 = b[8];
    out[0] = b00 * a00 + b01 * a10 + b02 * a20;
    out[1] = b00 * a01 + b01 * a11 + b02 * a21;
    out[2] = b00 * a02 + b01 * a12 + b02 * a22;
    out[3] = b10 * a00 + b11 * a10 + b12 * a20;
    out[4] = b10 * a01 + b11 * a11 + b12 * a21;
    out[5] = b10 * a02 + b11 * a12 + b12 * a22;
    out[6] = b20 * a00 + b21 * a10 + b22 * a20;
    out[7] = b20 * a01 + b21 * a11 + b22 * a21;
    out[8] = b20 * a02 + b21 * a12 + b22 * a22;
    return out;
}
function translate1(out, a, v) {
    let a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], x = v[0], y = v[1];
    out[0] = a00;
    out[1] = a01;
    out[2] = a02;
    out[3] = a10;
    out[4] = a11;
    out[5] = a12;
    out[6] = x * a00 + y * a10 + a20;
    out[7] = x * a01 + y * a11 + a21;
    out[8] = x * a02 + y * a12 + a22;
    return out;
}
function rotate1(out, a, rad) {
    let a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], s = Math.sin(rad), c = Math.cos(rad);
    out[0] = c * a00 + s * a10;
    out[1] = c * a01 + s * a11;
    out[2] = c * a02 + s * a12;
    out[3] = c * a10 - s * a00;
    out[4] = c * a11 - s * a01;
    out[5] = c * a12 - s * a02;
    out[6] = a20;
    out[7] = a21;
    out[8] = a22;
    return out;
}
function scale4(out, a, v) {
    let x = v[0], y = v[1];
    out[0] = x * a[0];
    out[1] = x * a[1];
    out[2] = x * a[2];
    out[3] = y * a[3];
    out[4] = y * a[4];
    out[5] = y * a[5];
    out[6] = a[6];
    out[7] = a[7];
    out[8] = a[8];
    return out;
}
function normalFromMat4(out, a) {
    let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
    let b00 = a00 * a11 - a01 * a10;
    let b01 = a00 * a12 - a02 * a10;
    let b02 = a00 * a13 - a03 * a10;
    let b03 = a01 * a12 - a02 * a11;
    let b04 = a01 * a13 - a03 * a11;
    let b05 = a02 * a13 - a03 * a12;
    let b06 = a20 * a31 - a21 * a30;
    let b07 = a20 * a32 - a22 * a30;
    let b08 = a20 * a33 - a23 * a30;
    let b09 = a21 * a32 - a22 * a31;
    let b10 = a21 * a33 - a23 * a31;
    let b11 = a22 * a33 - a23 * a32;
    // Calculate the determinant
    let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) {
        return null;
    }
    det = 1.0 / det;
    out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
    out[1] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
    out[2] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
    out[3] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
    out[4] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
    out[5] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
    out[6] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
    out[7] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
    out[8] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
    return out;
}
function projection(out, width, height) {
    out[0] = 2 / width;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = -2 / height;
    out[5] = 0;
    out[6] = -1;
    out[7] = 1;
    out[8] = 1;
    return out;
}
function add4(out, a, b) {
    out[0] = a[0] + b[0];
    out[1] = a[1] + b[1];
    out[2] = a[2] + b[2];
    out[3] = a[3] + b[3];
    out[4] = a[4] + b[4];
    out[5] = a[5] + b[5];
    out[6] = a[6] + b[6];
    out[7] = a[7] + b[7];
    out[8] = a[8] + b[8];
    return out;
}
function subtract2(out, a, b) {
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    out[3] = a[3] - b[3];
    out[4] = a[4] - b[4];
    out[5] = a[5] - b[5];
    out[6] = a[6] - b[6];
    out[7] = a[7] - b[7];
    out[8] = a[8] - b[8];
    return out;
}
function multiplyScalar1(out, a, b) {
    out[0] = a[0] * b;
    out[1] = a[1] * b;
    out[2] = a[2] * b;
    out[3] = a[3] * b;
    out[4] = a[4] * b;
    out[5] = a[5] * b;
    out[6] = a[6] * b;
    out[7] = a[7] * b;
    out[8] = a[8] * b;
    return out;
}
;
class Mat3 extends Array {
    constructor(m00 = 1, m01 = 0, m02 = 0, m10 = 0, m11 = 1, m12 = 0, m20 = 0, m21 = 0, m22 = 1){
        super(m00, m01, m02, m10, m11, m12, m20, m21, m22);
        return this;
    }
    set(m00, m01, m02, m10, m11, m12, m20, m21, m22) {
        if (m00.length) return this.copy(m00);
        set4(this, m00, m01, m02, m10, m11, m12, m20, m21, m22);
        return this;
    }
    translate(v, m = this) {
        translate1(this, m, v);
        return this;
    }
    rotate(v, m = this) {
        rotate1(this, m, v);
        return this;
    }
    scale(v, m = this) {
        scale4(this, m, v);
        return this;
    }
    multiply(ma, mb) {
        if (mb) {
            multiply3(this, ma, mb);
        } else {
            multiply3(this, this, ma);
        }
        return this;
    }
    identity() {
        identity2(this);
        return this;
    }
    copy(m) {
        copy4(this, m);
        return this;
    }
    fromMatrix4(m) {
        fromMat4(this, m);
        return this;
    }
    fromQuaternion(q) {
        fromQuat1(this, q);
        return this;
    }
    fromBasis(vec3a, vec3b, vec3c) {
        this.set(vec3a[0], vec3a[1], vec3a[2], vec3b[0], vec3b[1], vec3b[2], vec3c[0], vec3c[1], vec3c[2]);
        return this;
    }
    inverse(m = this) {
        invert2(this, m);
        return this;
    }
    getNormalMatrix(m) {
        normalFromMat4(this, m);
        return this;
    }
}
;
;
;
let ID2 = 0;
class Mesh extends Transform {
    constructor(gl, { geometry, program, mode = gl.TRIANGLES, frustumCulled = true, renderOrder = 0 } = {}){
        super();
        if (!gl.canvas) console.error('gl not passed as first argument to Mesh');
        this.gl = gl;
        this.id = ID2++;
        this.geometry = geometry;
        this.program = program;
        this.mode = mode;
        // Used to skip frustum culling
        this.frustumCulled = frustumCulled;
        // Override sorting to force an order
        this.renderOrder = renderOrder;
        this.modelViewMatrix = new Mat4();
        this.normalMatrix = new Mat3();
        this.beforeRenderCallbacks = [];
        this.afterRenderCallbacks = [];
    }
    onBeforeRender(f) {
        this.beforeRenderCallbacks.push(f);
        return this;
    }
    onAfterRender(f) {
        this.afterRenderCallbacks.push(f);
        return this;
    }
    draw({ camera } = {}) {
        if (camera) {
            // Add empty matrix uniforms to program if unset
            if (!this.program.uniforms.modelMatrix) {
                Object.assign(this.program.uniforms, {
                    modelMatrix: {
                        value: null
                    },
                    viewMatrix: {
                        value: null
                    },
                    modelViewMatrix: {
                        value: null
                    },
                    normalMatrix: {
                        value: null
                    },
                    projectionMatrix: {
                        value: null
                    },
                    cameraPosition: {
                        value: null
                    }
                });
            }
            // Set the matrix uniforms
            this.program.uniforms.projectionMatrix.value = camera.projectionMatrix;
            this.program.uniforms.cameraPosition.value = camera.worldPosition;
            this.program.uniforms.viewMatrix.value = camera.viewMatrix;
            this.modelViewMatrix.multiply(camera.viewMatrix, this.worldMatrix);
            this.normalMatrix.getNormalMatrix(this.modelViewMatrix);
            this.program.uniforms.modelMatrix.value = this.worldMatrix;
            this.program.uniforms.modelViewMatrix.value = this.modelViewMatrix;
            this.program.uniforms.normalMatrix.value = this.normalMatrix;
        }
        this.beforeRenderCallbacks.forEach((f)=>f && f({
                mesh: this,
                camera
            }));
        // determine if faces need to be flipped - when mesh scaled negatively
        let flipFaces = this.program.cullFace && this.worldMatrix.determinant() < 0;
        this.program.use({
            flipFaces
        });
        this.geometry.draw({
            mode: this.mode,
            program: this.program
        });
        this.afterRenderCallbacks.forEach((f)=>f && f({
                mesh: this,
                camera
            }));
    }
}
// MERGED MODULE: [project]/node_modules/ogl/src/extras/Triangle.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/ogl/src/core/Geometry.js [app-client] (ecmascript)
;
;
const tempVec31 = /* @__PURE__ */ new Vec3();
let ID3 = 1;
let ATTR_ID = 1;
// To stop inifinite warnings
let isBoundsWarned = false;
class Geometry {
    constructor(gl, attributes = {}){
        if (!gl.canvas) console.error('gl not passed as first argument to Geometry');
        this.gl = gl;
        this.attributes = attributes;
        this.id = ID3++;
        // Store one VAO per program attribute locations order
        this.VAOs = {};
        this.drawRange = {
            start: 0,
            count: 0
        };
        this.instancedCount = 0;
        // Unbind current VAO so that new buffers don't get added to active mesh
        this.gl.renderer.bindVertexArray(null);
        this.gl.renderer.currentGeometry = null;
        // Alias for state store to avoid redundant calls for global state
        this.glState = this.gl.renderer.state;
        // create the buffers
        for(let key in attributes){
            this.addAttribute(key, attributes[key]);
        }
    }
    addAttribute(key, attr) {
        this.attributes[key] = attr;
        // Set options
        attr.id = ATTR_ID++; // TODO: currently unused, remove?
        attr.size = attr.size || 1;
        attr.type = attr.type || (attr.data.constructor === Float32Array ? this.gl.FLOAT : attr.data.constructor === Uint16Array ? this.gl.UNSIGNED_SHORT : this.gl.UNSIGNED_INT); // Uint32Array
        attr.target = key === 'index' ? this.gl.ELEMENT_ARRAY_BUFFER : this.gl.ARRAY_BUFFER;
        attr.normalized = attr.normalized || false;
        attr.stride = attr.stride || 0;
        attr.offset = attr.offset || 0;
        attr.count = attr.count || (attr.stride ? attr.data.byteLength / attr.stride : attr.data.length / attr.size);
        attr.divisor = attr.instanced || 0;
        attr.needsUpdate = false;
        attr.usage = attr.usage || this.gl.STATIC_DRAW;
        if (!attr.buffer) {
            // Push data to buffer
            this.updateAttribute(attr);
        }
        // Update geometry counts. If indexed, ignore regular attributes
        if (attr.divisor) {
            this.isInstanced = true;
            if (this.instancedCount && this.instancedCount !== attr.count * attr.divisor) {
                console.warn('geometry has multiple instanced buffers of different length');
                return this.instancedCount = Math.min(this.instancedCount, attr.count * attr.divisor);
            }
            this.instancedCount = attr.count * attr.divisor;
        } else if (key === 'index') {
            this.drawRange.count = attr.count;
        } else if (!this.attributes.index) {
            this.drawRange.count = Math.max(this.drawRange.count, attr.count);
        }
    }
    updateAttribute(attr) {
        const isNewBuffer = !attr.buffer;
        if (isNewBuffer) attr.buffer = this.gl.createBuffer();
        if (this.glState.boundBuffer !== attr.buffer) {
            this.gl.bindBuffer(attr.target, attr.buffer);
            this.glState.boundBuffer = attr.buffer;
        }
        if (isNewBuffer) {
            this.gl.bufferData(attr.target, attr.data, attr.usage);
        } else {
            this.gl.bufferSubData(attr.target, 0, attr.data);
        }
        attr.needsUpdate = false;
    }
    setIndex(value) {
        this.addAttribute('index', value);
    }
    setDrawRange(start, count) {
        this.drawRange.start = start;
        this.drawRange.count = count;
    }
    setInstancedCount(value) {
        this.instancedCount = value;
    }
    createVAO(program) {
        this.VAOs[program.attributeOrder] = this.gl.renderer.createVertexArray();
        this.gl.renderer.bindVertexArray(this.VAOs[program.attributeOrder]);
        this.bindAttributes(program);
    }
    bindAttributes(program) {
        // Link all attributes to program using gl.vertexAttribPointer
        program.attributeLocations.forEach((location, { name, type })=>{
            // If geometry missing a required shader attribute
            if (!this.attributes[name]) {
                console.warn(`active attribute ${name} not being supplied`);
                return;
            }
            const attr = this.attributes[name];
            this.gl.bindBuffer(attr.target, attr.buffer);
            this.glState.boundBuffer = attr.buffer;
            // For matrix attributes, buffer needs to be defined per column
            let numLoc = 1;
            if (type === 35674) numLoc = 2; // mat2
            if (type === 35675) numLoc = 3; // mat3
            if (type === 35676) numLoc = 4; // mat4
            const size = attr.size / numLoc;
            const stride = numLoc === 1 ? 0 : numLoc * numLoc * 4;
            const offset = numLoc === 1 ? 0 : numLoc * 4;
            for(let i = 0; i < numLoc; i++){
                this.gl.vertexAttribPointer(location + i, size, attr.type, attr.normalized, attr.stride + stride, attr.offset + i * offset);
                this.gl.enableVertexAttribArray(location + i);
                // For instanced attributes, divisor needs to be set.
                // For firefox, need to set back to 0 if non-instanced drawn after instanced. Else won't render
                this.gl.renderer.vertexAttribDivisor(location + i, attr.divisor);
            }
        });
        // Bind indices if geometry indexed
        if (this.attributes.index) this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, this.attributes.index.buffer);
    }
    draw({ program, mode = this.gl.TRIANGLES }) {
        if (this.gl.renderer.currentGeometry !== `${this.id}_${program.attributeOrder}`) {
            if (!this.VAOs[program.attributeOrder]) this.createVAO(program);
            this.gl.renderer.bindVertexArray(this.VAOs[program.attributeOrder]);
            this.gl.renderer.currentGeometry = `${this.id}_${program.attributeOrder}`;
        }
        // Check if any attributes need updating
        program.attributeLocations.forEach((location, { name })=>{
            const attr = this.attributes[name];
            if (attr.needsUpdate) this.updateAttribute(attr);
        });
        // For drawElements, offset needs to be multiple of type size
        let indexBytesPerElement = 2;
        if (this.attributes.index?.type === this.gl.UNSIGNED_INT) indexBytesPerElement = 4;
        if (this.isInstanced) {
            if (this.attributes.index) {
                this.gl.renderer.drawElementsInstanced(mode, this.drawRange.count, this.attributes.index.type, this.attributes.index.offset + this.drawRange.start * indexBytesPerElement, this.instancedCount);
            } else {
                this.gl.renderer.drawArraysInstanced(mode, this.drawRange.start, this.drawRange.count, this.instancedCount);
            }
        } else {
            if (this.attributes.index) {
                this.gl.drawElements(mode, this.drawRange.count, this.attributes.index.type, this.attributes.index.offset + this.drawRange.start * indexBytesPerElement);
            } else {
                this.gl.drawArrays(mode, this.drawRange.start, this.drawRange.count);
            }
        }
    }
    getPosition() {
        // Use position buffer, or min/max if available
        const attr = this.attributes.position;
        // if (attr.min) return [...attr.min, ...attr.max];
        if (attr.data) return attr;
        if (isBoundsWarned) return;
        console.warn('No position buffer data found to compute bounds');
        return isBoundsWarned = true;
    }
    computeBoundingBox(attr) {
        if (!attr) attr = this.getPosition();
        const array = attr.data;
        // Data loaded shouldn't haave stride, only buffers
        // const stride = attr.stride ? attr.stride / array.BYTES_PER_ELEMENT : attr.size;
        const stride = attr.size;
        if (!this.bounds) {
            this.bounds = {
                min: new Vec3(),
                max: new Vec3(),
                center: new Vec3(),
                scale: new Vec3(),
                radius: Infinity
            };
        }
        const min = this.bounds.min;
        const max = this.bounds.max;
        const center = this.bounds.center;
        const scale = this.bounds.scale;
        min.set(+Infinity);
        max.set(-Infinity);
        // TODO: check size of position (eg triangle with Vec2)
        for(let i = 0, l = array.length; i < l; i += stride){
            const x = array[i];
            const y = array[i + 1];
            const z = array[i + 2];
            min.x = Math.min(x, min.x);
            min.y = Math.min(y, min.y);
            min.z = Math.min(z, min.z);
            max.x = Math.max(x, max.x);
            max.y = Math.max(y, max.y);
            max.z = Math.max(z, max.z);
        }
        scale.sub(max, min);
        center.add(min, max).divide(2);
    }
    computeBoundingSphere(attr) {
        if (!attr) attr = this.getPosition();
        const array = attr.data;
        // Data loaded shouldn't haave stride, only buffers
        // const stride = attr.stride ? attr.stride / array.BYTES_PER_ELEMENT : attr.size;
        const stride = attr.size;
        if (!this.bounds) this.computeBoundingBox(attr);
        let maxRadiusSq = 0;
        for(let i = 0, l = array.length; i < l; i += stride){
            tempVec31.fromArray(array, i);
            maxRadiusSq = Math.max(maxRadiusSq, this.bounds.center.squaredDistance(tempVec31));
        }
        this.bounds.radius = Math.sqrt(maxRadiusSq);
    }
    remove() {
        for(let key in this.VAOs){
            this.gl.renderer.deleteVertexArray(this.VAOs[key]);
            delete this.VAOs[key];
        }
        for(let key in this.attributes){
            this.gl.deleteBuffer(this.attributes[key].buffer);
            delete this.attributes[key];
        }
    }
}
;
class Triangle extends Geometry {
    constructor(gl, { attributes = {} } = {}){
        Object.assign(attributes, {
            position: {
                size: 2,
                data: new Float32Array([
                    -1,
                    -1,
                    3,
                    -1,
                    -1,
                    3
                ])
            },
            uv: {
                size: 2,
                data: new Float32Array([
                    0,
                    0,
                    2,
                    0,
                    0,
                    2
                ])
            }
        });
        super(gl, attributes);
    }
}
// MERGED MODULE: [project]/node_modules/ogl/src/core/Texture.js [app-client] (ecmascript)
;
// TODO: delete texture
// TODO: use texSubImage2D for updates (video or when loaded)
// TODO: need? encoding = linearEncoding
// TODO: support non-compressed mipmaps uploads
const emptyPixel = new Uint8Array(4);
function isPowerOf2(value) {
    return (value & value - 1) === 0;
}
let ID4 = 1;
class Texture {
    constructor(gl, { image, target = gl.TEXTURE_2D, type = gl.UNSIGNED_BYTE, format = gl.RGBA, internalFormat = format, wrapS = gl.CLAMP_TO_EDGE, wrapT = gl.CLAMP_TO_EDGE, wrapR = gl.CLAMP_TO_EDGE, generateMipmaps = target === (gl.TEXTURE_2D || gl.TEXTURE_CUBE_MAP), minFilter = generateMipmaps ? gl.NEAREST_MIPMAP_LINEAR : gl.LINEAR, magFilter = gl.LINEAR, premultiplyAlpha = false, unpackAlignment = 4, flipY = target == (gl.TEXTURE_2D || gl.TEXTURE_3D) ? true : false, anisotropy = 0, level = 0, width, height = width, length = 1 } = {}){
        this.gl = gl;
        this.id = ID4++;
        this.image = image;
        this.target = target;
        this.type = type;
        this.format = format;
        this.internalFormat = internalFormat;
        this.minFilter = minFilter;
        this.magFilter = magFilter;
        this.wrapS = wrapS;
        this.wrapT = wrapT;
        this.wrapR = wrapR;
        this.generateMipmaps = generateMipmaps;
        this.premultiplyAlpha = premultiplyAlpha;
        this.unpackAlignment = unpackAlignment;
        this.flipY = flipY;
        this.anisotropy = Math.min(anisotropy, this.gl.renderer.parameters.maxAnisotropy);
        this.level = level;
        this.width = width;
        this.height = height;
        this.length = length;
        this.texture = this.gl.createTexture();
        this.store = {
            image: null
        };
        // Alias for state store to avoid redundant calls for global state
        this.glState = this.gl.renderer.state;
        // State store to avoid redundant calls for per-texture state
        this.state = {};
        this.state.minFilter = this.gl.NEAREST_MIPMAP_LINEAR;
        this.state.magFilter = this.gl.LINEAR;
        this.state.wrapS = this.gl.REPEAT;
        this.state.wrapT = this.gl.REPEAT;
        this.state.anisotropy = 0;
    }
    bind() {
        // Already bound to active texture unit
        if (this.glState.textureUnits[this.glState.activeTextureUnit] === this.id) return;
        this.gl.bindTexture(this.target, this.texture);
        this.glState.textureUnits[this.glState.activeTextureUnit] = this.id;
    }
    update(textureUnit = 0) {
        const needsUpdate = !(this.image === this.store.image && !this.needsUpdate);
        // Make sure that texture is bound to its texture unit
        if (needsUpdate || this.glState.textureUnits[textureUnit] !== this.id) {
            // set active texture unit to perform texture functions
            this.gl.renderer.activeTexture(textureUnit);
            this.bind();
        }
        if (!needsUpdate) return;
        this.needsUpdate = false;
        if (this.flipY !== this.glState.flipY) {
            this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, this.flipY);
            this.glState.flipY = this.flipY;
        }
        if (this.premultiplyAlpha !== this.glState.premultiplyAlpha) {
            this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, this.premultiplyAlpha);
            this.glState.premultiplyAlpha = this.premultiplyAlpha;
        }
        if (this.unpackAlignment !== this.glState.unpackAlignment) {
            this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT, this.unpackAlignment);
            this.glState.unpackAlignment = this.unpackAlignment;
        }
        if (this.minFilter !== this.state.minFilter) {
            this.gl.texParameteri(this.target, this.gl.TEXTURE_MIN_FILTER, this.minFilter);
            this.state.minFilter = this.minFilter;
        }
        if (this.magFilter !== this.state.magFilter) {
            this.gl.texParameteri(this.target, this.gl.TEXTURE_MAG_FILTER, this.magFilter);
            this.state.magFilter = this.magFilter;
        }
        if (this.wrapS !== this.state.wrapS) {
            this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_S, this.wrapS);
            this.state.wrapS = this.wrapS;
        }
        if (this.wrapT !== this.state.wrapT) {
            this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_T, this.wrapT);
            this.state.wrapT = this.wrapT;
        }
        if (this.wrapR !== this.state.wrapR) {
            this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_R, this.wrapR);
            this.state.wrapR = this.wrapR;
        }
        if (this.anisotropy && this.anisotropy !== this.state.anisotropy) {
            this.gl.texParameterf(this.target, this.gl.renderer.getExtension('EXT_texture_filter_anisotropic').TEXTURE_MAX_ANISOTROPY_EXT, this.anisotropy);
            this.state.anisotropy = this.anisotropy;
        }
        if (this.image) {
            if (this.image.width) {
                this.width = this.image.width;
                this.height = this.image.height;
            }
            if (this.target === this.gl.TEXTURE_CUBE_MAP) {
                // For cube maps
                for(let i = 0; i < 6; i++){
                    this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, this.level, this.internalFormat, this.format, this.type, this.image[i]);
                }
            } else if (ArrayBuffer.isView(this.image)) {
                // Data texture
                if (this.target === this.gl.TEXTURE_2D) {
                    this.gl.texImage2D(this.target, this.level, this.internalFormat, this.width, this.height, 0, this.format, this.type, this.image);
                } else if (this.target === this.gl.TEXTURE_2D_ARRAY || this.target === this.gl.TEXTURE_3D) {
                    this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, this.image);
                }
            } else if (this.image.isCompressedTexture) {
                // Compressed texture
                for(let level = 0; level < this.image.length; level++){
                    this.gl.compressedTexImage2D(this.target, level, this.internalFormat, this.image[level].width, this.image[level].height, 0, this.image[level].data);
                }
            } else {
                // Regular texture
                if (this.target === this.gl.TEXTURE_2D) {
                    this.gl.texImage2D(this.target, this.level, this.internalFormat, this.format, this.type, this.image);
                } else {
                    this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, this.image);
                }
            }
            if (this.generateMipmaps) {
                // For WebGL1, if not a power of 2, turn off mips, set wrapping to clamp to edge and minFilter to linear
                if (!this.gl.renderer.isWebgl2 && (!isPowerOf2(this.image.width) || !isPowerOf2(this.image.height))) {
                    this.generateMipmaps = false;
                    this.wrapS = this.wrapT = this.gl.CLAMP_TO_EDGE;
                    this.minFilter = this.gl.LINEAR;
                } else {
                    this.gl.generateMipmap(this.target);
                }
            }
            // Callback for when data is pushed to GPU
            this.onUpdate && this.onUpdate();
        } else {
            if (this.target === this.gl.TEXTURE_CUBE_MAP) {
                // Upload empty pixel for each side while no image to avoid errors while image or video loading
                for(let i = 0; i < 6; i++){
                    this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, emptyPixel);
                }
            } else if (this.width) {
                // image intentionally left null for RenderTarget
                if (this.target === this.gl.TEXTURE_2D) {
                    this.gl.texImage2D(this.target, this.level, this.internalFormat, this.width, this.height, 0, this.format, this.type, null);
                } else {
                    this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, null);
                }
            } else {
                // Upload empty pixel if no image to avoid errors while image or video loading
                this.gl.texImage2D(this.target, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, emptyPixel);
            }
        }
        this.store.image = this.image;
    }
}
'use client';
;
;
;
;
const BOLT = `data:image/svg+xml;charset=utf-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><path d="M39 3 12 37h17l-4 24 27-34H35z" fill="#fff"/></svg>')}`;
const RASTER = 560;
const CELL = 4;
const FAR = 1e20;
const ARCS = 5;
const PULSES = 3;
const PIXEL_BUDGET = 4e6;
const hexToRgb = (hex)=>{
    let h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h.replace(/./g, (c)=>c + c);
    const n = parseInt(h.slice(0, 6), 16);
    return Number.isNaN(n) ? [
        1,
        1,
        1
    ] : [
        (n >> 16 & 255) / 255,
        (n >> 8 & 255) / 255,
        (n & 255) / 255
    ];
};
const transformLine = (f, d, v, z, n)=>{
    let k = 0;
    v[0] = 0;
    z[0] = -FAR;
    z[1] = FAR;
    for(let q = 1; q < n; q++){
        let s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
        while(s <= z[k]){
            k--;
            s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
        }
        k++;
        v[k] = q;
        z[k] = s;
        z[k + 1] = FAR;
    }
    k = 0;
    for(let q = 0; q < n; q++){
        while(z[k + 1] < q)k++;
        d[q] = (q - v[k]) * (q - v[k]) + f[v[k]];
    }
};
const transformGrid = (grid, w, h)=>{
    const n = Math.max(w, h);
    const f = new Float64Array(n);
    const d = new Float64Array(n);
    const v = new Int32Array(n);
    const z = new Float64Array(n + 1);
    for(let x = 0; x < w; x++){
        for(let y = 0; y < h; y++)f[y] = grid[y * w + x];
        transformLine(f, d, v, z, h);
        for(let y = 0; y < h; y++)grid[y * w + x] = d[y];
    }
    for(let y = 0; y < h; y++){
        for(let x = 0; x < w; x++)f[x] = grid[y * w + x];
        transformLine(f, d, v, z, w);
        for(let x = 0; x < w; x++)grid[y * w + x] = d[x];
    }
};
const blurLine = (src, dst, offset, stride, n, r)=>{
    const scale = 1 / (2 * r + 1);
    let sum = 0;
    for(let i = 0; i <= r && i < n; i++)sum += src[offset + i * stride];
    for(let i = 0; i < n; i++){
        dst[offset + i * stride] = sum * scale;
        if (i + r + 1 < n) sum += src[offset + (i + r + 1) * stride];
        if (i - r >= 0) sum -= src[offset + (i - r) * stride];
    }
};
const blurGrid = (grid, w, h, r)=>{
    const tmp = new Float32Array(w * h);
    for(let pass = 0; pass < 3; pass++){
        for(let y = 0; y < h; y++)blurLine(grid, tmp, y * w, 1, w, r);
        for(let x = 0; x < w; x++)blurLine(tmp, grid, x, w, h, r);
    }
};
const readCoverage = (data, w, h)=>{
    const coverage = new Float32Array(w * h);
    let clear = 0;
    for(let i = 0; i < w * h; i++)if (data[i * 4 + 3] < 250) clear++;
    if (clear > w * h * 0.01) {
        for(let i = 0; i < w * h; i++)coverage[i] = data[i * 4 + 3] / 255;
        return coverage;
    }
    let r = 0;
    let g = 0;
    let b = 0;
    let n = 0;
    const sample = (i)=>{
        r += data[i * 4];
        g += data[i * 4 + 1];
        b += data[i * 4 + 2];
        n++;
    };
    for(let x = 0; x < w; x++){
        sample(x);
        sample((h - 1) * w + x);
    }
    for(let y = 0; y < h; y++){
        sample(y * w);
        sample(y * w + w - 1);
    }
    r /= n;
    g /= n;
    b /= n;
    for(let i = 0; i < w * h; i++){
        const diff = Math.max(Math.abs(data[i * 4] - r), Math.abs(data[i * 4 + 1] - g), Math.abs(data[i * 4 + 2] - b));
        coverage[i] = Math.min(1, Math.max(0, (diff - 24) / 48));
    }
    return coverage;
};
const sampleField = (shape, x, y)=>{
    const { field, width, height } = shape;
    const cx = Math.min(Math.max(x, 0.5), width - 0.5);
    const cy = Math.min(Math.max(y, 0.5), height - 0.5);
    const x0 = Math.min(Math.floor(cx - 0.5), width - 2);
    const y0 = Math.min(Math.floor(cy - 0.5), height - 2);
    const tx = cx - 0.5 - x0;
    const ty = cy - 0.5 - y0;
    const i = y0 * width + x0;
    const top = field[i] + (field[i + 1] - field[i]) * tx;
    const bottom = field[i + width] + (field[i + width + 1] - field[i + width]) * tx;
    return top + (bottom - top) * ty + Math.hypot(x - cx, y - cy);
};
const traceShape = (image)=>{
    const iw = image.naturalWidth || image.width;
    const ih = image.naturalHeight || image.height;
    if (!iw || !ih) return null;
    const fit = RASTER / Math.max(iw, ih);
    const w = Math.max(2, Math.round(iw * fit));
    const h = Math.max(2, Math.round(ih * fit));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', {
        willReadFrequently: true
    });
    if (!ctx) return null;
    ctx.drawImage(image, 0, 0, w, h);
    const coverage = readCoverage(ctx.getImageData(0, 0, w, h).data, w, h);
    let left = w;
    let top = h;
    let right = -1;
    let bottom = -1;
    for(let y = 0; y < h; y++){
        for(let x = 0; x < w; x++){
            if (coverage[y * w + x] <= 0.01) continue;
            if (x < left) left = x;
            if (x > right) right = x;
            if (y < top) top = y;
            if (y > bottom) bottom = y;
        }
    }
    if (right < 0) return null;
    const logoWidth = right - left + 1;
    const logoHeight = bottom - top + 1;
    const pad = Math.ceil(Math.max(logoWidth, logoHeight) * 0.25) + 2;
    const width = logoWidth + pad * 2;
    const height = logoHeight + pad * 2;
    const outer = new Float32Array(width * height);
    const inner = new Float32Array(width * height);
    for(let y = 0; y < height; y++){
        for(let x = 0; x < width; x++){
            const sx = x - pad + left;
            const sy = y - pad + top;
            const a = sx >= 0 && sy >= 0 && sx < w && sy < h ? coverage[sy * w + sx] : 0;
            const i = y * width + x;
            if (a >= 1) {
                outer[i] = 0;
                inner[i] = FAR;
            } else if (a <= 0) {
                outer[i] = FAR;
                inner[i] = 0;
            } else {
                const e = 0.5 - a;
                outer[i] = e > 0 ? e * e : 0;
                inner[i] = e < 0 ? e * e : 0;
            }
        }
    }
    transformGrid(outer, width, height);
    transformGrid(inner, width, height);
    const field = new Float32Array(width * height);
    for(let i = 0; i < width * height; i++)field[i] = Math.sqrt(outer[i]) - Math.sqrt(inner[i]);
    const points = [];
    for(let y = 1; y < height - 1; y++){
        for(let x = 1; x < width - 1; x++){
            const i = y * width + x;
            const d = field[i];
            if (d > 0) continue;
            if (field[i - 1] <= 0 && field[i + 1] <= 0 && field[i - width] <= 0 && field[i + width] <= 0) continue;
            const gx = field[i + 1] - field[i - 1];
            const gy = field[i + width] - field[i - width];
            const len = Math.hypot(gx, gy) || 1;
            points.push(x + 0.5 - d * gx / len, y + 0.5 - d * gy / len);
        }
    }
    const stride = Math.max(1, Math.ceil(points.length / 2 / 3000)) * 2;
    const edges = [];
    for(let i = 0; i < points.length; i += stride)edges.push(points[i], points[i + 1]);
    const size = Math.max(logoWidth, logoHeight);
    const glowPad = Math.ceil(size * 0.7 / CELL);
    const glowWidth = Math.ceil(logoWidth / CELL) + glowPad * 2;
    const glowHeight = Math.ceil(logoHeight / CELL) + glowPad * 2;
    const tight = new Float32Array(glowWidth * glowHeight);
    for(let y = 0; y < height; y++){
        const gy = Math.floor((y - pad) / CELL) + glowPad;
        for(let x = 0; x < width; x++){
            const gx = Math.floor((x - pad) / CELL) + glowPad;
            tight[gy * glowWidth + gx] += Math.exp(-Math.abs(field[y * width + x]) / 1.5) / (CELL * CELL);
        }
    }
    const wide = tight.slice();
    const tightRadius = Math.max(1, Math.round(size * 0.035 / CELL));
    const wideRadius = Math.max(2, Math.round(size * 0.13 / CELL));
    blurGrid(tight, glowWidth, glowHeight, tightRadius);
    blurGrid(wide, glowWidth, glowHeight, wideRadius);
    const tightNorm = Math.sqrt(2 * Math.PI * (tightRadius * tightRadius + tightRadius)) * CELL / 3;
    const wideNorm = Math.sqrt(2 * Math.PI * (wideRadius * wideRadius + wideRadius)) * CELL / 3;
    const glow = new Float32Array(glowWidth * glowHeight * 2);
    for(let i = 0; i < glowWidth * glowHeight; i++){
        glow[i * 2] = tight[i] * tightNorm;
        glow[i * 2 + 1] = wide[i] * wideNorm;
    }
    return {
        field,
        edges,
        width,
        height,
        pad,
        logoWidth,
        logoHeight,
        glow,
        glowWidth,
        glowHeight,
        glowOffset: pad - glowPad * CELL
    };
};
const spawnArc = (shape, time, focus)=>{
    const { edges, logoWidth, logoHeight } = shape;
    const count = edges.length / 2;
    if (count < 2) return null;
    const size = Math.max(logoWidth, logoHeight);
    let i = Math.floor(Math.random() * count);
    if (focus) {
        let found = false;
        for(let attempt = 0; attempt < 40 && !found; attempt++){
            const j = Math.floor(Math.random() * count);
            if (Math.hypot(edges[j * 2] - focus.x, edges[j * 2 + 1] - focus.y) < focus.radius) {
                i = j;
                found = true;
            }
        }
        if (!found) return null;
    }
    const ax = edges[i * 2];
    const ay = edges[i * 2 + 1];
    for(let attempt = 0; attempt < 24; attempt++){
        const j = Math.floor(Math.random() * count);
        const bx = edges[j * 2];
        const by = edges[j * 2 + 1];
        const len = Math.hypot(bx - ax, by - ay);
        if (len < size * 0.08 || len > size * 0.3) continue;
        const nx = -(by - ay) / len;
        const ny = (bx - ax) / len;
        const bow = len * (0.2 + Math.random() * 0.3);
        const mx = (ax + bx) / 2;
        const my = (ay + by) / 2;
        const left = sampleField(shape, mx + nx * bow, my + ny * bow);
        const right = sampleField(shape, mx - nx * bow, my - ny * bow);
        if (Math.max(left, right) <= 0) continue;
        return {
            ax,
            ay,
            bx,
            by,
            bow: left >= right ? bow : -bow,
            seed: 1 + Math.random() * 60,
            born: time,
            life: 0.35 + Math.random() * 0.45
        };
    }
    return null;
};
const vertex = `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;
const fragment = `#version 300 es
precision highp float;
precision highp int;

uniform sampler2D tFieldFrom;
uniform sampler2D tGlowFrom;
uniform sampler2D tFieldTo;
uniform sampler2D tGlowTo;
uniform vec4 uMapFrom;
uniform vec4 uSizeFrom;
uniform vec4 uMapTo;
uniform vec4 uSizeTo;
uniform float uMorph;
uniform vec2 uResolution;
uniform float uUnit;
uniform float uTime;
uniform float uPresence;
uniform vec3 uHover;
uniform float uHoverRadius;
uniform vec4 uPulses[${PULSES}];
uniform float uPulseBoost;
uniform float uFlash;
uniform vec3 uColor;
uniform vec3 uGlowColor;
uniform float uIntensity;
uniform float uGlow;
uniform float uThickness;
uniform float uStrands;
uniform float uBend;
uniform float uCrackle;
uniform float uFlicker;
uniform float uFill;
uniform float uInk;
uniform vec4 uArcEnds[${ARCS}];
uniform vec4 uArcShape[${ARCS}];

in vec2 vUv;
out vec4 fragColor;

uint scramble(uint x) {
  x ^= x >> 16u;
  x *= 0x7feb352du;
  x ^= x >> 15u;
  x *= 0x846ca68bu;
  x ^= x >> 16u;
  return x;
}

float fieldAt(sampler2D tex, vec4 map, vec4 size, vec2 p) {
  vec2 f = (p - map.xy) / map.z;
  vec2 c = clamp(f, vec2(0.5), size.xy - 0.5);
  return (textureLod(tex, c / size.xy, 0.0).r + length(f - c)) * map.z;
}

vec2 glowAt(sampler2D tex, vec4 map, vec4 size, vec2 p) {
  vec2 f = (p - map.xy) / map.z - map.w;
  return textureLod(tex, f / (size.zw * ${CELL}.0), 0.0).rg;
}

float shape(vec2 p, float k) {
  float to = fieldAt(tFieldTo, uMapTo, uSizeTo, p);
  if (k >= 1.0) return to;
  return mix(fieldAt(tFieldFrom, uMapFrom, uSizeFrom, p), to, k);
}

vec2 aura(vec2 p, float k) {
  vec2 to = glowAt(tGlowTo, uMapTo, uSizeTo, p);
  if (k >= 1.0) return to;
  return mix(glowAt(tGlowFrom, uMapFrom, uSizeFrom, p), to, k);
}

vec4 corner(ivec2 c, uint seed) {
  uint h = scramble(uint(c.x) * 0x8da6b343u + uint(c.y) * 0xd8163841u + seed * 0xcb1ab31fu);
  return vec4(uvec4(h, h >> 8u, h >> 16u, h >> 24u) & 255u) / 127.5 - 1.0;
}

vec2 drift(vec2 p, uint seed, out mat2 jac) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  ivec2 c = ivec2(i);
  vec4 ga = corner(c, seed);
  vec4 gb = corner(c + ivec2(1, 0), seed);
  vec4 gc = corner(c + ivec2(0, 1), seed);
  vec4 gd = corner(c + ivec2(1, 1), seed);
  vec2 fb = f - vec2(1.0, 0.0);
  vec2 fc = f - vec2(0.0, 1.0);
  vec2 fd = f - vec2(1.0);
  vec2 va = vec2(dot(ga.xy, f), dot(ga.zw, f));
  vec2 vb = vec2(dot(gb.xy, fb), dot(gb.zw, fb));
  vec2 vc = vec2(dot(gc.xy, fc), dot(gc.zw, fc));
  vec2 vd = vec2(dot(gd.xy, fd), dot(gd.zw, fd));
  vec2 k = va - vb - vc + vd;
  vec4 g = ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd);
  jac = mat2(
    g.xy + du * (u.yx * k.x + vec2(vb.x - va.x, vc.x - va.x)),
    g.zw + du * (u.yx * k.y + vec2(vb.y - va.y, vc.y - va.y))
  );
  return va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k;
}

float wobble(vec2 p, uint seed) {
  mat2 jac;
  return drift(p, seed, jac).x;
}

vec2 ripple(vec2 p, out float surge) {
  vec2 push = vec2(0.0);
  surge = 0.0;
  float width = uUnit * 10.0;
  for (int i = 0; i < ${PULSES}; i++) {
    vec4 pulse = uPulses[i];
    if (pulse.w <= 0.0) continue;
    vec2 d = p - pulse.xy;
    float dist = length(d);
    float front = (dist - pulse.z * uUnit * 150.0) / width;
    float env = exp(-front * front) * pulse.w * exp(-pulse.z * 1.7) * smoothstep(0.0, uUnit * 8.0, dist);
    push += d / max(dist, 1.0) * env * cos(front * 2.2) * uUnit * 7.5;
    surge += env;
  }
  return push;
}

vec2 wander(vec2 p, float t, uint seed, float reachScale, out mat2 jac, out vec2 sway) {
  vec2 q = p / uUnit;
  mat2 ja;
  mat2 jb;
  mat2 jc;
  mat2 jd;
  vec2 a = drift(q * 0.028 + vec2(t * 0.29, t * 0.21), seed, ja);
  vec2 b = drift(q * 0.085 + a * 0.4 + vec2(t * 0.83, -t * 0.61) + 17.0, seed + 1u, jb);
  vec2 c = drift(p / 9.0 + b * 0.6 + vec2(t * 1.9, t * 1.3) + 5.0, seed + 2u, jc);
  vec2 d = drift(p / 4.1 + vec2(-t * 2.7, t * 2.2) + 11.0, seed + 3u, jd);
  float bendAmp = uBend * 8.0 * reachScale;
  float rippleAmp = uBend * 3.2 * reachScale;
  float crinkleAmp = uCrackle * 1.5 * reachScale;
  jac = ja * (0.028 * bendAmp) + jb * (0.085 * rippleAmp) + jc * (crinkleAmp / 9.0) + jd * (crinkleAmp * 0.35 / 4.1);
  sway = (a * bendAmp + b * rippleAmp) * uUnit;
  return sway + (c + d * 0.35) * crinkleAmp;
}

vec2 glowShape(float line, float spread, float w) {
  float x = abs(line);
  float y = abs(spread);
  return vec2(exp(-x * x / (w * w * 0.5)) + exp(-y / (w * 2.2)) * 0.6, exp(-y / (w * 4.5)) * 0.5);
}

void addArc(vec2 p, vec4 ends, vec4 info, float t, inout vec3 light, inout float energy, inout float hot) {
  if (info.y < 0.002) return;
  vec2 ab = ends.zw - ends.xy;
  float len = max(length(ab), 1.0);
  vec2 dir = ab / len;
  vec2 rel = p - ends.xy;
  float s = dot(rel, dir);
  float h = dot(rel, vec2(-dir.y, dir.x));
  float margin = abs(info.x) + uCrackle * (2.0 + len * 0.08) + uThickness * 12.0 + 10.0;
  if (s < -margin || s > len + margin || abs(h) > margin) return;
  float u = clamp(s / len, 0.0, 1.0);
  float taper = sin(3.14159265 * u);
  float bendSlope = s > 0.0 && s < len ? 3.14159265 / len * cos(3.14159265 * u) : 0.0;
  float beyond = max(-s, 0.0) + max(s - len, 0.0);
  for (int c = 0; c < 2; c++) {
    uint seed = uint(info.z * 131.0) + uint(c) * 29u + 7u;
    float jag = 0.0;
    float jagSlope = 0.0;
    float wave = max(len * 0.3, 14.0);
    float weight = uCrackle * (1.5 + len * 0.05) * (c == 0 ? 1.0 : 1.5);
    for (int o = 0; o < 3; o++) {
      mat2 jac;
      float n = drift(vec2(s / wave + info.z * 3.0, t * (1.4 + float(o) * 1.1)), seed + uint(o), jac).x;
      jag += n * weight;
      jagSlope += jac[0].x * weight / wave;
      wave *= 0.42;
      weight *= 0.4;
    }
    float offset = (info.x + jag) * taper;
    float offsetSlope = (info.x + jag) * bendSlope + jagSlope * taper;
    float across = (h - offset) / sqrt(1.0 + offsetSlope * offsetSlope);
    float gap = length(vec2(beyond, across));
    float w = uThickness * (c == 0 ? 0.9 : 0.6);
    vec2 g = glowShape(gap, gap, w);
    float k = info.y * (c == 0 ? 1.0 : 0.45);
    light += (uColor * g.x + uGlowColor * g.y * uGlow) * k;
    energy += (g.x + g.y * uGlow) * k;
    hot += exp(-gap * gap / (w * w * 0.16)) * k * (c == 0 ? 1.0 : 0.0);
  }
}

void main() {
  vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uResolution;
  float t = uTime;
  vec3 light = vec3(0.0);
  float energy = 0.0;
  float hot = 0.0;

  float surge;
  vec2 pr = p - ripple(p, surge);
  float k = uMorph >= 1.0 ? 1.0 : smoothstep(0.0, 1.0, clamp(uMorph * 1.7 - 0.35 + 0.35 * wobble(p / uUnit * 0.018, 41u), 0.0, 1.0));
  float transit = uMorph >= 1.0 ? 0.0 : sin(3.14159265 * uMorph);
  float base = shape(pr, k);

  vec2 toHover = p - uHover.xy;
  float heat = min(uHover.z * exp(-dot(toHover, toHover) / (uHoverRadius * uHoverRadius)) + surge * 1.4 + transit * 0.5, 2.0);
  float heatCap = min(uHover.z + uPulseBoost * 1.4 + transit * 0.5, 2.0);
  float breath = 1.0 + uFlicker * 0.6 * wobble(vec2(t * 2.1, 7.0), 3u);
  float grow = uPresence;

  float edge = abs(base);
  vec2 halo = aura(pr, k);
  float ink = uInk;
  float bloom = (halo.x * 0.16 + halo.y * 0.08) * (1.0 - ink * 0.65) * uGlow * (1.0 + heat * 1.2);
  float body = smoothstep(0.75, -0.75, base) * uFill * (0.06 + 1.2 * min(halo.x, 1.0)) * (1.0 + heat * 0.5);
  light += uGlowColor * bloom * grow * grow;
  energy += bloom * grow * grow;

  float reachScale = mix(0.15, 1.0, grow) * (1.0 + heat * 0.9);
  float reach = (uUnit * uBend * 16.0 + uCrackle * 3.0) * (1.0 + heatCap * 0.9) + uThickness * 20.0 + 8.0;
  if (edge < reach && grow > 0.0) {
    float fade = smoothstep(reach, reach * 0.55, edge);
    vec2 q = pr / uUnit;
    float count = min(uStrands + heat * 2.5, 6.0);
    float limit = min(uStrands + heatCap * 2.5, 6.0);
    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      if (fi >= limit) break;
      float present = clamp(count - fi, 0.0, 1.0);
      if (present <= 0.0) continue;
      uint seed = uint(i) * 7u + 3u;
      mat2 jac;
      vec2 sway;
      float lead = i == 0 ? 1.0 : 0.0;
      vec2 warped = pr + wander(pr, t * (1.0 + fi * 0.19), seed, reachScale * mix(0.6 + fi * 0.2, 0.7, lead), jac, sway);
      float dw = shape(warped, k);
      vec2 slope = vec2(shape(warped + vec2(1.0, 0.0), k), shape(warped + vec2(0.0, 1.0), k)) - dw;
      float d = dw / max(length(slope + jac * slope), 0.3);
      float spread = shape(pr + sway, k);
      float swell = 0.5 + 0.5 * wobble(q * 0.06 + vec2(t * 0.9, fi * 5.1 - t * 0.6), seed + 8u);
      float w = uThickness * mix(0.5, 1.0, lead) * (0.5 + swell);
      float vis = mix(0.3 + 0.45 * smoothstep(-0.25, 0.2, wobble(q * 0.035 + vec2(t * 0.21, fi * 3.7), seed + 5u)), 1.0, lead);
      float spark = 1.0 - uFlicker * 0.3 * (0.5 + 0.5 * wobble(vec2(t * 6.0, fi * 2.3), seed + 6u));
      float weight = max(vis, heat * 0.85) * spark * fade * present * (0.7 + 0.6 * swell);
      vec2 g = glowShape(d, spread, w) * weight;
      float soft = mix(1.0, mix(0.5, 1.0, lead), ink);
      vec3 stroke = mix(uColor, uGlowColor, ink * (1.0 - lead) * 0.65);
      float haze = uGlow * (1.0 + heat) * (1.0 - ink * 0.7);
      light += stroke * g.x * soft + uGlowColor * g.y * haze;
      energy += g.x * soft + g.y * haze;
      hot += exp(-d * d / (w * w * 0.16)) * lead * weight;
    }
    light *= grow;
    energy *= grow;
  }

  for (int i = 0; i < ${ARCS}; i++) addArc(pr, uArcEnds[i], uArcShape[i], t, light, energy, hot);

  float gain = uIntensity * breath * (1.0 + heat * 0.45) * (1.0 + uFlash * 0.3) * 1.4;
  float alpha = 1.0 - exp(-energy * gain);
  vec3 color = mix(1.0 - exp(-light * gain), alpha * light / max(energy, 1e-4), ink);
  color = mix(color, vec3(alpha), clamp(hot * grow, 0.0, 1.0) * ink * 0.85);
  float tint = (1.0 - exp(-body * gain * 1.2)) * grow * grow * (1.0 - ink * 0.82);
  color += uGlowColor * tint * (1.0 - alpha);
  alpha += tint * (1.0 - alpha);
  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  alpha = clamp(alpha + grain, 0.0, 1.0);
  fragColor = vec4(clamp(color + grain, 0.0, alpha), alpha);
}
`;
const ElectricLogo = ({ src = BOLT, color = '#ecc7ff', glowColor = '#ad6dff', scale = 0.7, intensity = 1, glow = 1, thickness = 1.5, strands = 4, bend = 0.6, crackle = 1.5, arcs = 1, flicker = 0.6, fill = 0, speed = 2.5, interactive = true, cursorIntensity = 0.75, cursorRadius = 100, theme = 'dark', onRender, className = '', style })=>{
    const containerRef = (0, __TURBOPACK__imported__module__71645__32["useRef"])(null);
    const settingsRef = (0, __TURBOPACK__imported__module__71645__32["useRef"])(null);
    const shapeRef = (0, __TURBOPACK__imported__module__71645__32["useRef"])(null);
    (0, __TURBOPACK__imported__module__71645__32["useEffect"])(()=>{
        settingsRef.current = {
            color,
            glowColor,
            scale,
            intensity,
            glow,
            thickness,
            strands,
            bend,
            crackle,
            arcs,
            flicker,
            fill,
            speed,
            interactive,
            cursorIntensity,
            cursorRadius,
            theme,
            onRender
        };
    });
    (0, __TURBOPACK__imported__module__71645__32["useEffect"])(()=>{
        let alive = true;
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.decoding = 'async';
        image.onload = ()=>{
            if (!alive) return;
            let traced = null;
            try {
                traced = traceShape(image);
            } catch  {
                traced = null;
            }
            if (traced) shapeRef.current = traced;
        };
        image.src = src || BOLT;
        return ()=>{
            alive = false;
            image.onload = null;
        };
    }, [
        src
    ]);
    (0, __TURBOPACK__imported__module__71645__32["useEffect"])(()=>{
        const container = containerRef.current;
        if (!container) return undefined;
        const renderer = new Renderer({
            dpr: Math.min(window.devicePixelRatio || 1, 2),
            alpha: true,
            premultipliedAlpha: true,
            antialias: false
        });
        const gl = renderer.gl;
        const gl2 = gl;
        if (!renderer.isWebgl2) {
            gl.getExtension('WEBGL_lose_context')?.loseContext();
            return undefined;
        }
        gl.clearColor(0, 0, 0, 0);
        const canvas = gl.canvas;
        canvas.style.display = 'block';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        container.appendChild(canvas);
        const makeSlot = ()=>({
                shape: null,
                field: new Texture(gl, {
                    image: new Float32Array([
                        1000
                    ]),
                    width: 1,
                    height: 1,
                    internalFormat: gl2.R16F,
                    format: gl2.RED,
                    type: gl.FLOAT,
                    minFilter: gl.LINEAR,
                    magFilter: gl.LINEAR,
                    generateMipmaps: false,
                    flipY: false,
                    unpackAlignment: 1
                }),
                glow: new Texture(gl, {
                    image: new Float32Array([
                        0,
                        0
                    ]),
                    width: 1,
                    height: 1,
                    internalFormat: gl2.RG16F,
                    format: gl2.RG,
                    type: gl.FLOAT,
                    minFilter: gl.LINEAR,
                    magFilter: gl.LINEAR,
                    generateMipmaps: false,
                    flipY: false,
                    unpackAlignment: 1
                })
            });
        const slots = [
            makeSlot(),
            makeSlot()
        ];
        const arcEnds = Array.from({
            length: ARCS * 4
        }, ()=>0);
        const arcShape = Array.from({
            length: ARCS * 4
        }, ()=>0);
        const pulseData = Array.from({
            length: PULSES * 4
        }, ()=>0);
        const uniforms = {
            tFieldFrom: {
                value: slots[1].field
            },
            tGlowFrom: {
                value: slots[1].glow
            },
            tFieldTo: {
                value: slots[0].field
            },
            tGlowTo: {
                value: slots[0].glow
            },
            uMapFrom: {
                value: [
                    0,
                    0,
                    1,
                    0
                ]
            },
            uSizeFrom: {
                value: [
                    1,
                    1,
                    1,
                    1
                ]
            },
            uMapTo: {
                value: [
                    0,
                    0,
                    1,
                    0
                ]
            },
            uSizeTo: {
                value: [
                    1,
                    1,
                    1,
                    1
                ]
            },
            uMorph: {
                value: 1
            },
            uResolution: {
                value: [
                    1,
                    1
                ]
            },
            uUnit: {
                value: 1
            },
            uTime: {
                value: 0
            },
            uPresence: {
                value: 0
            },
            uHover: {
                value: [
                    0,
                    0,
                    0
                ]
            },
            uHoverRadius: {
                value: 120
            },
            uPulses: {
                value: pulseData
            },
            uPulseBoost: {
                value: 0
            },
            uFlash: {
                value: 0
            },
            uColor: {
                value: [
                    1,
                    1,
                    1
                ]
            },
            uGlowColor: {
                value: [
                    0.43,
                    0.48,
                    1
                ]
            },
            uIntensity: {
                value: 1
            },
            uGlow: {
                value: 1
            },
            uThickness: {
                value: 1.8
            },
            uStrands: {
                value: 3
            },
            uBend: {
                value: 1
            },
            uCrackle: {
                value: 1
            },
            uFlicker: {
                value: 0.4
            },
            uFill: {
                value: 0.5
            },
            uInk: {
                value: 0
            },
            uArcEnds: {
                value: arcEnds
            },
            uArcShape: {
                value: arcShape
            }
        };
        const mesh = new Mesh(gl, {
            geometry: new Triangle(gl),
            program: new Program(gl, {
                vertex,
                fragment,
                uniforms,
                depthTest: false,
                depthWrite: false
            })
        });
        const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        const pointer = {
            x: 0,
            y: 0,
            over: false
        };
        const hover = {
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            power: 0
        };
        const sparks = [];
        const pulses = [];
        let target = 0;
        let pending = null;
        let morph = 1;
        let burst = null;
        let progress = 0;
        let ink = 0;
        const hues = [
            [
                1,
                1,
                1
            ],
            [
                1,
                1,
                1
            ]
        ];
        let settled = false;
        let time = 0;
        let width = 1;
        let height = 1;
        let raf = 0;
        let last = performance.now();
        let visible = true;
        const load = (slot, next)=>{
            slot.shape = next;
            slot.field.image = next.field;
            slot.field.width = next.width;
            slot.field.height = next.height;
            slot.field.needsUpdate = true;
            slot.glow.image = next.glow;
            slot.glow.width = next.glowWidth;
            slot.glow.height = next.glowHeight;
            slot.glow.needsUpdate = true;
        };
        const place = (shape, s)=>{
            const fit = Math.max(1e-4, Math.min(width * s.scale / shape.logoWidth, height * s.scale / shape.logoHeight));
            return {
                fit,
                ox: width / 2 - (shape.pad + shape.logoWidth / 2) * fit,
                oy: height / 2 - (shape.pad + shape.logoHeight / 2) * fit,
                unit: Math.max(shape.logoWidth, shape.logoHeight) * fit / 100
            };
        };
        let resizePending = false;
        const applyResize = ()=>{
            width = Math.max(1, container.clientWidth);
            height = Math.max(1, container.clientHeight);
            renderer.dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(PIXEL_BUDGET / (width * height)));
            renderer.setSize(width, height);
            uniforms.uResolution.value = [
                width,
                height
            ];
        };
        const resize = ()=>{
            resizePending = true;
            start();
        };
        const frame = (now)=>{
            raf = 0;
            if (resizePending) {
                resizePending = false;
                applyResize();
            }
            const s = settingsRef.current;
            const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
            last = now;
            const incoming = shapeRef.current;
            if (incoming && incoming !== slots[target].shape) pending = incoming;
            if (pending && morph >= 1) {
                if (slots[target].shape) {
                    target = 1 - target;
                    morph = 0;
                    sparks.length = 0;
                }
                load(slots[target], pending);
                pending = null;
            }
            if (morph < 1) morph = Math.min(1, morph + dt / (pending ? 0.3 : 1.6));
            const to = slots[target].shape;
            const from = morph < 1 ? slots[1 - target].shape : null;
            if (to) progress = Math.min(1, progress + dt / 1.4);
            const presence = progress * progress * (3 - 2 * progress);
            if (to && s) {
                const near = place(to, s);
                const far = from ? place(from, s) : near;
                const blend = morph * morph * (3 - 2 * morph);
                const unit = far.unit + (near.unit - far.unit) * blend;
                const engaged = s.interactive && pointer.over;
                if (engaged && hover.power < 0.01) {
                    hover.x = pointer.x;
                    hover.y = pointer.y;
                    hover.vx = 0;
                    hover.vy = 0;
                }
                hover.vx += ((pointer.x - hover.x) * 120 - hover.vx * 19) * dt;
                hover.vy += ((pointer.y - hover.y) * 120 - hover.vy * 19) * dt;
                hover.x += hover.vx * dt;
                hover.y += hover.vy * dt;
                hover.power += ((engaged ? 1 : 0) - hover.power) * (1 - Math.exp(-dt / (engaged ? 0.3 : 0.55)));
                const motion = reducedMotion ? 0.2 : 1;
                time += dt * s.speed * motion;
                for(let i = sparks.length - 1; i >= 0; i--){
                    if (time - sparks[i].born > sparks[i].life) sparks.splice(i, 1);
                }
                const focus = (spot)=>({
                        x: (spot.x - near.ox) / near.fit,
                        y: (spot.y - near.oy) / near.fit,
                        radius: Math.max(1, s.cursorRadius) / near.fit
                    });
                if (burst && morph >= 1 && s.arcs > 0) {
                    for(let i = 0; i < 3 && sparks.length < ARCS; i++){
                        const spark = spawnArc(to, time, focus(burst));
                        if (spark) sparks.push(spark);
                    }
                }
                burst = null;
                if (!reducedMotion && presence > 0.8 && morph >= 1 && sparks.length < ARCS) {
                    const chance = dt * s.speed * s.arcs;
                    if (Math.random() < chance * 6 * hover.power * s.cursorIntensity) {
                        const spark = spawnArc(to, time, focus(hover));
                        if (spark) sparks.push(spark);
                    } else if (Math.random() < chance * 2.2) {
                        const spark = spawnArc(to, time, null);
                        if (spark) sparks.push(spark);
                    }
                }
                for(let i = 0; i < ARCS; i++){
                    const o = i * 4;
                    const spark = sparks[i];
                    if (!spark) {
                        arcShape[o + 1] = 0;
                        continue;
                    }
                    const k = (time - spark.born) / spark.life;
                    arcEnds[o] = near.ox + spark.ax * near.fit;
                    arcEnds[o + 1] = near.oy + spark.ay * near.fit;
                    arcEnds[o + 2] = near.ox + spark.bx * near.fit;
                    arcEnds[o + 3] = near.oy + spark.by * near.fit;
                    arcShape[o] = spark.bow * near.fit;
                    arcShape[o + 1] = Math.sin(Math.PI * Math.min(1, Math.max(0, k))) * presence;
                    arcShape[o + 2] = spark.seed;
                }
                let boost = 0;
                let flash = 0;
                for(let i = pulses.length - 1; i >= 0; i--){
                    if ((now - pulses[i].born) / 1000 > 2) pulses.splice(i, 1);
                }
                for(let i = 0; i < PULSES; i++){
                    const o = i * 4;
                    const pulse = pulses[i];
                    if (!pulse) {
                        pulseData[o + 3] = 0;
                        continue;
                    }
                    const age = (now - pulse.born) / 1000;
                    pulseData[o] = pulse.x;
                    pulseData[o + 1] = pulse.y;
                    pulseData[o + 2] = age;
                    pulseData[o + 3] = 1;
                    boost = Math.max(boost, Math.exp(-age * 1.7));
                    flash += Math.exp(-age * 7);
                }
                const fromSlot = slots[1 - target];
                uniforms.tFieldTo.value = slots[target].field;
                uniforms.tGlowTo.value = slots[target].glow;
                uniforms.tFieldFrom.value = fromSlot.field;
                uniforms.tGlowFrom.value = fromSlot.glow;
                uniforms.uMapTo.value = [
                    near.ox,
                    near.oy,
                    near.fit,
                    to.glowOffset
                ];
                uniforms.uSizeTo.value = [
                    to.width,
                    to.height,
                    to.glowWidth,
                    to.glowHeight
                ];
                if (from) {
                    uniforms.uMapFrom.value = [
                        far.ox,
                        far.oy,
                        far.fit,
                        from.glowOffset
                    ];
                    uniforms.uSizeFrom.value = [
                        from.width,
                        from.height,
                        from.glowWidth,
                        from.glowHeight
                    ];
                }
                uniforms.uMorph.value = morph;
                uniforms.uUnit.value = unit;
                uniforms.uTime.value = time;
                uniforms.uPresence.value = presence;
                uniforms.uHover.value = [
                    hover.x,
                    hover.y,
                    hover.power * Math.max(0, s.cursorIntensity)
                ];
                uniforms.uHoverRadius.value = Math.max(1, s.cursorRadius);
                uniforms.uPulseBoost.value = boost;
                uniforms.uFlash.value = flash;
                const targets = [
                    hexToRgb(s.color),
                    hexToRgb(s.glowColor)
                ];
                const shift = settled ? 1 - Math.exp(-dt / 0.35) : 1;
                settled = true;
                for(let i = 0; i < 2; i++){
                    for(let c = 0; c < 3; c++)hues[i][c] += (targets[i][c] - hues[i][c]) * shift;
                }
                uniforms.uColor.value = hues[0].slice();
                uniforms.uGlowColor.value = hues[1].slice();
                uniforms.uIntensity.value = s.intensity;
                uniforms.uGlow.value = s.glow;
                uniforms.uThickness.value = s.thickness;
                uniforms.uStrands.value = Math.max(1, Math.min(6, Math.round(s.strands)));
                uniforms.uBend.value = s.bend;
                uniforms.uCrackle.value = s.crackle;
                uniforms.uFlicker.value = reducedMotion ? 0 : s.flicker;
                ink += ((s.theme === 'light' ? 1 : 0) - ink) * (1 - Math.exp(-dt / 0.25));
                uniforms.uFill.value = s.fill;
                uniforms.uInk.value = ink;
                renderer.render({
                    scene: mesh
                });
                s.onRender?.(canvas);
            }
            if (visible) raf = requestAnimationFrame(frame);
        };
        const start = ()=>{
            if (raf || !visible) return;
            last = performance.now();
            raf = requestAnimationFrame(frame);
        };
        const onMove = (e)=>{
            const rect = container.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
            pointer.over = true;
        };
        const onDown = (e)=>{
            onMove(e);
            if (!settingsRef.current?.interactive || reducedMotion) return;
            pulses.push({
                x: pointer.x,
                y: pointer.y,
                born: performance.now()
            });
            if (pulses.length > PULSES) pulses.shift();
            burst = {
                x: pointer.x,
                y: pointer.y
            };
        };
        const onLeave = ()=>{
            pointer.over = false;
        };
        container.addEventListener('pointermove', onMove);
        container.addEventListener('pointerdown', onDown);
        container.addEventListener('pointerleave', onLeave);
        container.addEventListener('pointercancel', onLeave);
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);
        const intersectionObserver = new IntersectionObserver(([entry])=>{
            visible = entry.isIntersecting;
            start();
        });
        intersectionObserver.observe(container);
        resize();
        start();
        return ()=>{
            visible = false;
            cancelAnimationFrame(raf);
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
            container.removeEventListener('pointermove', onMove);
            container.removeEventListener('pointerdown', onDown);
            container.removeEventListener('pointerleave', onLeave);
            container.removeEventListener('pointercancel', onLeave);
            gl.getExtension('WEBGL_lose_context')?.loseContext();
            if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__9["jsx"])("div", {
        ref: containerRef,
        className: `electric-logo ${className}`.trim(),
        style: style
    });
};
const __TURBOPACK__default__export__3 = ElectricLogo;
// MERGED MODULE: [project]/src/components/chromagrid/ChromaGrid.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__10 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__33 = __TURBOPACK__imported__module__71645__;
'use client';
;
;
;
const THEMES2 = {
    dark: {
        '--chroma-frame': 'rgba(38, 35, 46, 0.66)',
        '--chroma-frame-edge': 'rgba(255, 255, 255, 0.08)',
        '--chroma-frame-highlight': 'rgba(255, 255, 255, 0.07)',
        '--chroma-frame-shadow': '0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)',
        '--chroma-tile': 'linear-gradient(180deg, #3a3644 0%, #27242f 100%)',
        '--chroma-tile-edge': 'rgba(255, 255, 255, 0.07)',
        '--chroma-tile-highlight': 'rgba(255, 255, 255, 0.12)',
        '--chroma-tile-shadow': '0 4px 10px -4px rgba(0, 0, 0, 0.7)',
        '--chroma-media-edge': 'rgba(255, 255, 255, 0.06)',
        '--chroma-well': 'rgba(255, 255, 255, 0.08)',
        '--chroma-ink': '#f4f4f5',
        '--chroma-muted': 'rgba(244, 244, 245, 0.55)',
        '--chroma-hover': 'brightness(1.12)',
        '--chroma-press': 'brightness(0.85)'
    },
    light: {
        '--chroma-frame': 'rgba(240, 240, 243, 0.8)',
        '--chroma-frame-edge': 'rgba(24, 24, 27, 0.07)',
        '--chroma-frame-highlight': 'rgba(255, 255, 255, 0.95)',
        '--chroma-frame-shadow': '0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)',
        '--chroma-tile': 'linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)',
        '--chroma-tile-edge': 'rgba(24, 24, 27, 0.08)',
        '--chroma-tile-highlight': 'rgba(255, 255, 255, 1)',
        '--chroma-tile-shadow': '0 4px 10px -5px rgba(24, 24, 27, 0.25)',
        '--chroma-media-edge': 'rgba(24, 24, 27, 0.06)',
        '--chroma-well': 'rgba(24, 24, 27, 0.05)',
        '--chroma-ink': '#27272a',
        '--chroma-muted': 'rgba(39, 39, 42, 0.55)',
        '--chroma-hover': 'brightness(0.97)',
        '--chroma-press': 'brightness(0.92)'
    }
};
const DEFAULT_ITEMS1 = [
    {
        image: 'https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=800&q=80&auto=format&fit=crop',
        title: 'Golden Hour',
        subtitle: 'Sky study',
        accent: '#ff8a4c'
    },
    {
        image: 'https://images.unsplash.com/photo-1520930528075-4ea5ead759f5?w=800&q=80&auto=format&fit=crop',
        title: 'Steel Arches',
        subtitle: 'Sculpture',
        accent: '#ff5a36'
    },
    {
        image: 'https://images.unsplash.com/photo-1511300636408-a63a89df3482?w=800&q=80&auto=format&fit=crop',
        title: 'Black Beach',
        subtitle: 'Landscape',
        accent: '#a98bff'
    },
    {
        image: 'https://images.unsplash.com/photo-1524400968894-6e997a66e03f?w=800&q=80&auto=format&fit=crop',
        title: 'Cloud Front',
        subtitle: 'Weather',
        accent: '#ffb27a'
    },
    {
        image: 'https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=800&q=80&auto=format&fit=crop',
        title: 'Pink Drift',
        subtitle: 'Sky study',
        accent: '#ff7eb6'
    },
    {
        image: 'https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?w=800&q=80&auto=format&fit=crop',
        title: 'Cumulus',
        subtitle: 'Weather',
        accent: '#7cc4ff'
    }
];
const clamp2 = (value, min, max)=>Math.min(max, Math.max(min, value));
const falloffStops = (softness)=>{
    const core = clamp2(1 - softness, 0, 0.95);
    const stops = [];
    for(let i = 0; i <= 12; i++){
        const t = i / 12;
        const u = clamp2((t - core) / Math.max(0.0001, 1 - core), 0, 1);
        const alpha = 1 - u * u * u * (u * (u * 6 - 15) + 10);
        stops.push(`rgba(0, 0, 0, ${alpha.toFixed(3)}) ${(t * 100).toFixed(1)}%`);
    }
    return stops.join(', ');
};
const ChromaGrid = ({ items, columns = 3, minCardWidth = 180, gap = 12, radius = 260, softness = 0.6, damping = 0.45, fadeOut = 0.6, grayscale = 1, dim = 0.12, glow = 0.5, borderGlow = 1, reveal = 'spotlight', aspectRatio = '3 / 2', cardRadius = 22, showInfo = true, frame = false, theme = 'dark', className = '' })=>{
    const rootRef = (0, __TURBOPACK__imported__module__71645__33["useRef"])(null);
    const settingsRef = (0, __TURBOPACK__imported__module__71645__33["useRef"])(null);
    const placeRef = (0, __TURBOPACK__imported__module__71645__33["useRef"])(null);
    const data = items?.length ? items : DEFAULT_ITEMS1;
    settingsRef.current = {
        damping,
        fadeOut,
        spotlight: reveal !== 'card'
    };
    (0, __TURBOPACK__imported__module__71645__33["useEffect"])(()=>{
        const root = rootRef.current;
        if (!root) return undefined;
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        const state = {
            x: 0,
            y: 0,
            tx: 0,
            ty: 0,
            power: 0,
            target: 0,
            primed: false
        };
        let raf = 0;
        let last = 0;
        const place = ()=>{
            const box = root.getBoundingClientRect();
            root.querySelectorAll('[data-chroma-area]').forEach((node)=>{
                const rect = node.getBoundingClientRect();
                node.style.setProperty('--chroma-ox', `${rect.left - box.left}px`);
                node.style.setProperty('--chroma-oy', `${rect.top - box.top}px`);
            });
        };
        placeRef.current = place;
        const frame = (now)=>{
            raf = 0;
            const s = settingsRef.current;
            if (!s) return;
            const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
            last = now;
            const follow = reduce ? 1 : 1 - Math.exp(-dt / Math.max(0.01, s.damping * 0.32));
            state.x += (state.tx - state.x) * follow;
            state.y += (state.ty - state.y) * follow;
            const span = state.target > state.power ? 0.1 : Math.max(0.02, s.fadeOut * 0.35);
            state.power += (state.target - state.power) * (reduce ? 1 : 1 - Math.exp(-dt / span));
            root.style.setProperty('--chroma-x', `${state.x.toFixed(2)}px`);
            root.style.setProperty('--chroma-y', `${state.y.toFixed(2)}px`);
            root.style.setProperty('--chroma-power', state.power.toFixed(4));
            const settled = Math.abs(state.tx - state.x) < 0.1 && Math.abs(state.ty - state.y) < 0.1 && Math.abs(state.target - state.power) < 0.002;
            if (settled) {
                state.power = state.target;
                root.style.setProperty('--chroma-power', state.power.toFixed(4));
                last = 0;
            } else {
                raf = requestAnimationFrame(frame);
            }
        };
        const wake = ()=>{
            if (!raf) raf = requestAnimationFrame(frame);
        };
        const onMove = (event)=>{
            if (!settingsRef.current?.spotlight) return;
            const box = root.getBoundingClientRect();
            state.tx = event.clientX - box.left;
            state.ty = event.clientY - box.top;
            if (!state.primed || state.power < 0.02) {
                state.x = state.tx;
                state.y = state.ty;
                state.primed = true;
            }
            state.target = 1;
            wake();
        };
        const onLeave = ()=>{
            state.target = 0;
            wake();
        };
        const resizeObserver = new ResizeObserver(place);
        resizeObserver.observe(root);
        root.addEventListener('pointermove', onMove);
        root.addEventListener('pointerdown', onMove);
        root.addEventListener('pointerleave', onLeave);
        root.addEventListener('pointercancel', onLeave);
        place();
        return ()=>{
            cancelAnimationFrame(raf);
            resizeObserver.disconnect();
            root.removeEventListener('pointermove', onMove);
            root.removeEventListener('pointerdown', onMove);
            root.removeEventListener('pointerleave', onLeave);
            root.removeEventListener('pointercancel', onLeave);
            placeRef.current = null;
        };
    }, []);
    (0, __TURBOPACK__imported__module__71645__33["useLayoutEffect"])(()=>{
        placeRef.current?.();
    });
    const rootStyle = {
        ...THEMES2[theme] ?? THEMES2.dark,
        '--chroma-cols': Math.max(1, Math.round(columns)),
        '--chroma-min': `${Math.max(80, minCardWidth)}px`,
        '--chroma-gap': `${Math.max(0, gap)}px`,
        '--chroma-r': `${Math.max(20, radius)}px`,
        '--chroma-stops': falloffStops(clamp2(softness, 0, 1)),
        '--chroma-gray': clamp2(grayscale, 0, 1),
        '--chroma-dim': clamp2(dim, 0, 0.9),
        '--chroma-glow': clamp2(glow, 0, 1),
        '--chroma-border': clamp2(borderGlow, 0, 1),
        '--chroma-fade': `${Math.max(0, fadeOut)}s`,
        '--chroma-ratio': aspectRatio,
        '--chroma-radius': `${Math.max(0, cardRadius)}px`
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsxs"])("div", {
        ref: rootRef,
        className: `chroma-grid${frame ? ' has-frame' : ''}${className ? ` ${className}` : ''}`,
        "data-reveal": reveal === 'card' ? 'card' : 'spotlight',
        style: rootStyle,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("div", {
                className: "chroma-grid-inner",
                children: data.map((item, index)=>{
                    const accent = item.accent ?? item.borderColor ?? '#ffffff';
                    const key = `${item.title}-${index}`;
                    const cardStyle = {
                        '--chroma-accent': accent
                    };
                    const body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsxs"])(__TURBOPACK__imported__module__43476__10["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("span", {
                                className: "chroma-wash",
                                "aria-hidden": "true"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsxs"])("div", {
                                className: "chroma-media",
                                "data-chroma-area": "",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("img", {
                                        className: "chroma-mono",
                                        src: item.image,
                                        alt: item.alt ?? item.title ?? '',
                                        loading: "lazy"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("img", {
                                        className: "chroma-color",
                                        src: item.image,
                                        alt: "",
                                        "aria-hidden": "true",
                                        loading: "lazy"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("span", {
                                        className: "chroma-media-rim",
                                        "aria-hidden": "true"
                                    })
                                ]
                            }),
                            showInfo && (item.title || item.subtitle) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsxs"])("div", {
                                className: "chroma-info",
                                children: [
                                    item.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("span", {
                                        className: "chroma-title",
                                        children: item.title
                                    }),
                                    item.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("span", {
                                        className: "chroma-subtitle",
                                        children: item.subtitle
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("span", {
                                className: "chroma-card-rim",
                                "aria-hidden": "true"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("span", {
                                className: "chroma-card-glow",
                                "aria-hidden": "true"
                            })
                        ]
                    });
                    return item.url ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("a", {
                        className: "chroma-card",
                        "data-chroma-area": "",
                        style: cardStyle,
                        href: item.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: body
                    }, key) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("article", {
                        className: "chroma-card",
                        "data-chroma-area": "",
                        style: cardStyle,
                        children: body
                    }, key);
                })
            }),
            frame && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("span", {
                className: "chroma-frame-rim",
                "aria-hidden": "true"
            })
        ]
    });
};
const __TURBOPACK__default__export__4 = ChromaGrid;
// MERGED MODULE: [project]/src/components/starborder/StarBorder.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__11 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__34 = __TURBOPACK__imported__module__71645__;
'use client';
;
;
;
const THEMES3 = {
    dark: {
        surface: '#0c0c0f',
        text: '#fafafa',
        track: 'rgba(255, 255, 255, 0.1)',
        light: '#ffffff'
    },
    light: {
        surface: '#ffffff',
        text: '#18181b',
        track: 'rgba(24, 24, 27, 0.12)',
        light: '#18181b'
    }
};
const HOVERS = [
    'lap',
    'brighten',
    'reveal',
    'none'
];
const BLEED = 48;
const LAP = 0.9;
const TAU = Math.PI * 2;
const WHITE = [
    255,
    255,
    255
];
const clamp3 = (value, min, max)=>Math.min(max, Math.max(min, value));
const wrap = (value, total)=>(value % total + total) % total;
const ease = (t)=>t < 0.5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
const mix = (a, b, t)=>[
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t
    ];
const rgba = (rgb, alpha)=>`rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${clamp3(alpha, 0, 1).toFixed(3)})`;
let colorContext = null;
const toRgb = (color)=>{
    colorContext = colorContext ?? document.createElement('canvas').getContext('2d');
    if (!colorContext) return WHITE;
    colorContext.fillStyle = '#000000';
    colorContext.fillStyle = color;
    const value = String(colorContext.fillStyle);
    if (value.startsWith('#')) {
        const hex = parseInt(value.slice(1, 7), 16);
        return [
            hex >> 16 & 255,
            hex >> 8 & 255,
            hex & 255
        ];
    }
    const parts = value.match(/[\d.]+/g)?.map(Number) ?? WHITE;
    return [
        parts[0],
        parts[1],
        parts[2]
    ];
};
const outline = (width, height, radius)=>{
    const r = Math.max(0, Math.min(radius, width / 2, height / 2));
    const arc = Math.PI * r / 2;
    const across = Math.max(0, width - 2 * r);
    const down = Math.max(0, height - 2 * r);
    const segments = [
        {
            length: across,
            x: r,
            y: 0,
            dx: 1,
            dy: 0,
            angle: null
        },
        {
            length: arc,
            x: width - r,
            y: r,
            dx: 0,
            dy: 0,
            angle: -Math.PI / 2
        },
        {
            length: down,
            x: width,
            y: r,
            dx: 0,
            dy: 1,
            angle: null
        },
        {
            length: arc,
            x: width - r,
            y: height - r,
            dx: 0,
            dy: 0,
            angle: 0
        },
        {
            length: across,
            x: width - r,
            y: height,
            dx: -1,
            dy: 0,
            angle: null
        },
        {
            length: arc,
            x: r,
            y: height - r,
            dx: 0,
            dy: 0,
            angle: Math.PI / 2
        },
        {
            length: down,
            x: 0,
            y: height - r,
            dx: 0,
            dy: -1,
            angle: null
        },
        {
            length: arc,
            x: r,
            y: r,
            dx: 0,
            dy: 0,
            angle: Math.PI
        }
    ];
    return {
        r,
        segments,
        total: Math.max(1, segments.reduce((sum, segment)=>sum + segment.length, 0))
    };
};
const pointAt = (shape, distance, point)=>{
    let s = wrap(distance, shape.total);
    for (const segment of shape.segments){
        if (segment.length > 0 && s <= segment.length) {
            if (segment.angle === null) {
                point.x = segment.x + segment.dx * s;
                point.y = segment.y + segment.dy * s;
                point.nx = segment.dy;
                point.ny = -segment.dx;
            } else {
                const angle = segment.angle + s / shape.r;
                point.nx = Math.cos(angle);
                point.ny = Math.sin(angle);
                point.x = segment.x + point.nx * shape.r;
                point.y = segment.y + point.ny * shape.r;
            }
            return point;
        }
        s -= segment.length;
    }
    return point;
};
const project1 = (shape, px, py)=>{
    let best = Infinity;
    let found = 0;
    let offset = 0;
    shape.segments.forEach((segment)=>{
        if (segment.length > 0) {
            let s = 0;
            let x = 0;
            let y = 0;
            if (segment.angle === null) {
                s = clamp3((px - segment.x) * segment.dx + (py - segment.y) * segment.dy, 0, segment.length);
                x = segment.x + segment.dx * s;
                y = segment.y + segment.dy * s;
            } else {
                let angle = wrap(Math.atan2(py - segment.y, px - segment.x) - segment.angle, TAU);
                if (angle > Math.PI / 2) angle = angle > Math.PI * 1.25 ? 0 : Math.PI / 2;
                s = angle * shape.r;
                x = segment.x + Math.cos(segment.angle + angle) * shape.r;
                y = segment.y + Math.sin(segment.angle + angle) * shape.r;
            }
            const distance = (px - x) ** 2 + (py - y) ** 2;
            if (distance < best) {
                best = distance;
                found = offset + s;
            }
        }
        offset += segment.length;
    });
    return found;
};
const StarBorder = ({ as, children, className = '', style, color, trailColor, duration = 4, thickness = 1, radius = 12, trailLength = 0.3, stars = 1, glow = 0.6, sparkle = false, direction = 'clockwise', hover = 'lap', clickPulse = true, theme = 'dark', backgroundColor, textColor, borderColor, ...rest })=>{
    const tag = as || 'button';
    const Component = tag;
    const rootRef = (0, __TURBOPACK__imported__module__71645__34["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__71645__34["useRef"])(null);
    const wakeRef = (0, __TURBOPACK__imported__module__71645__34["useRef"])(null);
    const palette = THEMES3[theme] ?? THEMES3.dark;
    const light = color ?? palette.light;
    const settings = {
        light: theme === 'light',
        color: light,
        trailColor: trailColor ?? light,
        duration: Math.max(0.3, duration),
        thickness: Math.max(0.5, thickness),
        radius: Math.max(0, radius),
        trailLength: clamp3(trailLength, 0, 1),
        stars: clamp3(Math.round(stars), 1, 6),
        glow: clamp3(glow, 0, 1),
        sparkle,
        direction: direction === 'counterclockwise' ? -1 : 1,
        hover: HOVERS.includes(hover) ? hover : 'lap',
        clickPulse
    };
    const settingsRef = (0, __TURBOPACK__imported__module__71645__34["useRef"])(settings);
    settingsRef.current = settings;
    (0, __TURBOPACK__imported__module__71645__34["useEffect"])(()=>{
        const root = rootRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!root || !canvas || !ctx) return undefined;
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        const point = {
            x: 0,
            y: 0,
            nx: 0,
            ny: -1
        };
        const state = {
            width: 0,
            height: 0,
            dpr: 1,
            phase: 0,
            velocity: 0,
            motion: 0,
            lap: -1,
            time: 0,
            reveal: 0,
            boost: 0,
            flash: 0,
            emit: 0,
            hovered: false,
            focused: false,
            pointerX: 0,
            pointerY: 0,
            visible: true
        };
        const pulses = [];
        const dust = [];
        const colors = {
            key: '',
            head: WHITE,
            tail: WHITE
        };
        let raf = 0;
        let last = performance.now();
        let alive = true;
        let resizePending = false;
        const applyMeasure = ()=>{
            state.width = root.offsetWidth;
            state.height = root.offsetHeight;
            state.dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.max(1, Math.round((state.width + BLEED * 2) * state.dpr));
            canvas.height = Math.max(1, Math.round((state.height + BLEED * 2) * state.dpr));
        };
        const measure = ()=>{
            resizePending = true;
            wake();
        };
        const local = (event)=>{
            const rect = root.getBoundingClientRect();
            const scaleX = rect.width ? state.width / rect.width : 1;
            const scaleY = rect.height ? state.height / rect.height : 1;
            return [
                (event.clientX - rect.left) * scaleX,
                (event.clientY - rect.top) * scaleY
            ];
        };
        const shapeFor = (s)=>outline(Math.max(1, state.width - s.thickness), Math.max(1, state.height - s.thickness), s.radius - s.thickness / 2);
        const stroke = (x1, y1, x2, y2, width, style)=>{
            ctx.lineWidth = width;
            ctx.strokeStyle = style;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        };
        const drawTrail = (s, shape, head, length, sign, intensity, tip = true)=>{
            if (length < 0.5 || intensity <= 0) return;
            const steps = clamp3(Math.ceil(length / 2), 2, 90);
            pointAt(shape, head, point);
            let px = point.x;
            let py = point.y;
            for(let i = 1; i <= steps; i++){
                pointAt(shape, head - sign * length * (i / steps), point);
                const u = 1 - (i - 0.5) / steps;
                const fade = u * u * intensity;
                let tone = mix(colors.tail, colors.head, u);
                if (!s.light) tone = mix(tone, WHITE, u ** 6 * 0.65);
                ctx.lineCap = tip && i === 1 ? 'round' : 'butt';
                stroke(px, py, point.x, point.y, 2 + 6 * s.glow, rgba(tone, fade * (s.light ? 0.1 : 0.2) * s.glow));
                stroke(px, py, point.x, point.y, s.thickness, rgba(tone, fade));
                px = point.x;
                py = point.y;
            }
        };
        const drawHead = (s, x, y, intensity, twinkle)=>{
            if (intensity <= 0) return;
            const tone = colors.head;
            const reach = (12 + 40 * s.glow) * (s.light ? 0.6 : 1);
            const bloom = ctx.createRadialGradient(x, y, 0, x, y, reach);
            const strength = (s.light ? 0.08 : 0.4) * s.glow * intensity;
            bloom.addColorStop(0, rgba(tone, strength));
            bloom.addColorStop(0.2, rgba(tone, strength * 0.4));
            bloom.addColorStop(0.5, rgba(tone, strength * 0.1));
            bloom.addColorStop(1, rgba(tone, 0));
            ctx.fillStyle = bloom;
            ctx.fillRect(x - reach, y - reach, reach * 2, reach * 2);
            if (!s.sparkle) return;
            const size = (1 + s.thickness * 0.6) * (s.light ? 0.85 : 1);
            const core = ctx.createRadialGradient(x, y, 0, x, y, size * 2.2);
            core.addColorStop(0, rgba(s.light ? tone : WHITE, intensity));
            core.addColorStop(s.light ? 0.3 : 0.4, rgba(s.light ? tone : mix(tone, WHITE, 0.5), intensity * 0.9));
            core.addColorStop(s.light ? 0.55 : 1, rgba(tone, s.light ? intensity * 0.12 : 0));
            core.addColorStop(1, rgba(tone, 0));
            ctx.fillStyle = core;
            ctx.beginPath();
            ctx.arc(x, y, size * 2.2, 0, TAU);
            ctx.fill();
            const spike = (3 + 4 * s.glow + s.thickness * 1.5) * twinkle;
            const center = s.light ? tone : WHITE;
            const horizontal = ctx.createLinearGradient(x - spike, y, x + spike, y);
            horizontal.addColorStop(0, rgba(tone, 0));
            horizontal.addColorStop(0.5, rgba(center, intensity * 0.95));
            horizontal.addColorStop(1, rgba(tone, 0));
            stroke(x - spike, y, x + spike, y, s.light ? 0.75 : 1, horizontal);
            const vertical = ctx.createLinearGradient(x, y - spike, x, y + spike);
            vertical.addColorStop(0, rgba(tone, 0));
            vertical.addColorStop(0.5, rgba(center, intensity * 0.95));
            vertical.addColorStop(1, rgba(tone, 0));
            stroke(x, y - spike, x, y + spike, s.light ? 0.75 : 1, vertical);
        };
        const spawnDust = (x, y, nx, ny, speed)=>{
            if (dust.length > 48) return;
            const push = 3 + Math.random() * 10;
            const drift = (Math.random() - 0.5) * 8;
            dust.push({
                x: x + nx * (Math.random() * 3 - 1),
                y: y + ny * (Math.random() * 3 - 1),
                vx: nx * push - ny * drift - speed * -ny * 0.04,
                vy: ny * push + nx * drift - speed * nx * 0.04,
                age: 0,
                life: 0.35 + Math.random() * 0.5,
                size: 0.45 + Math.random() * 0.7,
                seed: Math.random() * TAU
            });
        };
        const draw = (base, shape)=>{
            const s = state.boost > 0.001 ? {
                ...base,
                glow: Math.min(1.5, base.glow + 0.4 * state.boost)
            } : base;
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (state.width < 2 || state.height < 2) return;
            const offset = (BLEED + s.thickness / 2) * state.dpr;
            ctx.setTransform(state.dpr, 0, 0, state.dpr, offset, offset);
            ctx.globalCompositeOperation = s.light ? 'source-over' : 'lighter';
            ctx.lineCap = 'butt';
            const total = shape.total;
            const spacing = total / s.stars;
            const speed = Math.abs(state.motion);
            const sign = state.motion >= 0 ? 1 : -1;
            const span = s.trailLength * s.duration;
            const length = Math.min(speed * span, spacing * 0.92, total * 0.6);
            const intensity = state.reveal * (1 + 0.4 * state.boost + 0.6 * state.flash);
            const ring = state.flash * (s.light ? 0.18 : 0.32) + state.boost * state.reveal * (s.light ? 0.07 : 0.12);
            if (ring > 0.005) {
                ctx.lineWidth = s.thickness + 2 * s.glow;
                ctx.strokeStyle = rgba(colors.head, ring);
                ctx.beginPath();
                ctx.roundRect(0, 0, Math.max(1, state.width - s.thickness), Math.max(1, state.height - s.thickness), Math.max(0, shape.r));
                ctx.stroke();
            }
            const still = clamp3(1 - speed / Math.max(1, total / s.duration * 0.6), 0, 1) * Math.min(1, intensity);
            const rest = (10 + 14 * s.glow + s.thickness * 2) * still;
            for(let i = 0; i < s.stars; i++){
                const head = state.phase + i * spacing;
                drawTrail(s, shape, head, length, sign, Math.min(1, intensity));
                if (still > 0.01) {
                    drawTrail(s, shape, head, rest, 1, still, false);
                    drawTrail(s, shape, head, rest, -1, still, false);
                }
            }
            pulses.forEach((pulse)=>{
                const progress = pulse.age / 0.65;
                const fade = (1 - progress) ** 2;
                const travel = total / 2 * (1 - (1 - Math.min(1, pulse.age / 0.5)) ** 2);
                const tail = Math.min(travel, total * 0.16);
                [
                    1,
                    -1
                ].forEach((way)=>{
                    const front = pulse.origin + way * travel;
                    drawTrail(s, shape, front, tail, way, fade);
                    pointAt(shape, front, point);
                    drawHead(s, point.x, point.y, fade * 0.8, 0.8);
                });
            });
            for(let i = 0; i < s.stars; i++){
                pointAt(shape, state.phase + i * spacing, point);
                const twinkle = 0.82 + 0.18 * Math.sin(state.time * 6.1 + i * 2.3) * Math.sin(state.time * 2.7 + i);
                drawHead(s, point.x, point.y, Math.min(1.3, intensity), twinkle);
            }
            dust.forEach((mote)=>{
                const left = 1 - mote.age / mote.life;
                const shimmer = 0.45 + 0.55 * Math.sin(state.time * 20 + mote.seed);
                const alpha = left * shimmer * state.reveal * (s.light ? 0.35 : 0.9);
                if (alpha <= 0.01) return;
                ctx.fillStyle = rgba(s.light ? colors.head : mix(colors.tail, WHITE, 0.6), alpha);
                ctx.beginPath();
                ctx.arc(mote.x, mote.y, mote.size * (0.6 + 0.4 * left), 0, TAU);
                ctx.fill();
            });
        };
        const frame = (now)=>{
            raf = 0;
            if (resizePending) {
                resizePending = false;
                applyMeasure();
            }
            if (!alive) return;
            const s = settingsRef.current;
            const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
            last = now;
            state.time += dt;
            const key = `${s.color}|${s.trailColor}`;
            if (key !== colors.key) {
                colors.key = key;
                colors.head = toRgb(s.color);
                colors.tail = toRgb(s.trailColor);
            }
            const shape = shapeFor(s);
            const total = shape.total;
            const spacing = total / s.stars;
            const engaged = state.hovered || state.focused;
            const cruise = reduce ? 0 : s.direction * total / s.duration;
            const revealTarget = s.hover === 'reveal' && !engaged ? 0 : 1;
            state.reveal += (revealTarget - state.reveal) * (1 - Math.exp(-dt / (revealTarget > state.reveal ? 0.16 : 0.45)));
            const boostTarget = s.hover === 'brighten' && engaged ? 1 : 0;
            state.boost += (boostTarget - state.boost) * (1 - Math.exp(-dt / (boostTarget > state.boost ? 0.18 : 0.5)));
            state.flash *= Math.exp(-dt / 0.22);
            state.velocity += (cruise - state.velocity) * (1 - Math.exp(-dt / 0.45));
            let extra = 0;
            if (state.lap >= 0) {
                const before = ease(Math.min(1, state.lap / LAP));
                state.lap += dt;
                extra = (ease(Math.min(1, state.lap / LAP)) - before) * total * s.direction;
                if (state.lap >= LAP) state.lap = -1;
            }
            state.motion = state.velocity + extra / dt;
            state.phase = wrap(state.phase + state.velocity * dt + extra, total);
            const pace = Math.abs(state.motion) / Math.max(1, Math.abs(total / s.duration));
            if (s.sparkle && !reduce && state.reveal > 0.05) {
                state.emit += dt * (2 + 6 * Math.min(2, pace)) * s.stars;
                while(state.emit > 1){
                    state.emit -= 1;
                    pointAt(shape, state.phase + Math.floor(Math.random() * s.stars) * spacing, point);
                    spawnDust(point.x, point.y, point.nx, point.ny, state.motion);
                }
            }
            for(let i = dust.length - 1; i >= 0; i--){
                const mote = dust[i];
                mote.age += dt;
                mote.x += mote.vx * dt;
                mote.y += mote.vy * dt;
                mote.vx *= Math.exp(-dt * 2.2);
                mote.vy *= Math.exp(-dt * 2.2);
                if (mote.age >= mote.life) dust.splice(i, 1);
            }
            for(let i = pulses.length - 1; i >= 0; i--){
                pulses[i].age += dt;
                if (pulses[i].age >= 0.65) pulses.splice(i, 1);
            }
            draw(s, shape);
            const settling = Math.abs(revealTarget - state.reveal) > 0.002 || Math.abs(boostTarget - state.boost) > 0.002 || state.flash > 0.01 || pulses.length > 0 || dust.length > 0;
            const moving = Math.abs(state.motion) > 0.05 || cruise !== 0 || state.lap >= 0;
            const showing = state.reveal > 0.002 || revealTarget > 0;
            if (state.visible && (settling || moving && showing || state.hovered)) raf = requestAnimationFrame(frame);
        };
        const wake = ()=>{
            if (raf || !alive || !state.visible) return;
            last = performance.now();
            raf = requestAnimationFrame(frame);
        };
        wakeRef.current = wake;
        const onEnter = (event)=>{
            const s = settingsRef.current;
            [state.pointerX, state.pointerY] = local(event);
            state.hovered = true;
            if (s.hover === 'reveal' && state.reveal < 0.15) {
                state.phase = project1(shapeFor(s), state.pointerX - s.thickness / 2, state.pointerY - s.thickness / 2);
                state.velocity = 0;
            }
            if (s.hover === 'lap' && state.lap < 0 && !reduce) state.lap = 0;
            wake();
        };
        const onLeave = ()=>{
            state.hovered = false;
            wake();
        };
        const pulse = (origin)=>{
            if (!settingsRef.current.clickPulse) return;
            pulses.push({
                origin,
                age: 0
            });
            if (pulses.length > 4) pulses.shift();
            state.flash = 1;
            wake();
        };
        const onDown = (event)=>{
            if (event.button !== 0 && event.pointerType === 'mouse') return;
            const s = settingsRef.current;
            const [x, y] = local(event);
            pulse(project1(shapeFor(s), x - s.thickness / 2, y - s.thickness / 2));
        };
        const onClick = (event)=>{
            if (event.detail === 0) pulse(state.phase);
        };
        const onFocus = ()=>{
            state.focused = root.matches(':focus-visible');
            if (state.focused && settingsRef.current.hover === 'lap' && state.lap < 0 && !reduce) state.lap = 0;
            wake();
        };
        const onBlur = ()=>{
            state.focused = false;
            wake();
        };
        const resizeObserver = new ResizeObserver(measure);
        resizeObserver.observe(root);
        const visibility = new IntersectionObserver((entries)=>{
            state.visible = entries.some((entry)=>entry.isIntersecting);
            if (state.visible) wake();
        });
        visibility.observe(root);
        root.addEventListener('pointerenter', onEnter);
        root.addEventListener('pointerleave', onLeave);
        root.addEventListener('pointerdown', onDown);
        root.addEventListener('click', onClick);
        root.addEventListener('focus', onFocus);
        root.addEventListener('blur', onBlur);
        measure();
        return ()=>{
            alive = false;
            wakeRef.current = null;
            cancelAnimationFrame(raf);
            resizeObserver.disconnect();
            visibility.disconnect();
            root.removeEventListener('pointerenter', onEnter);
            root.removeEventListener('pointerleave', onLeave);
            root.removeEventListener('pointerdown', onDown);
            root.removeEventListener('click', onClick);
            root.removeEventListener('focus', onFocus);
            root.removeEventListener('blur', onBlur);
        };
    }, []);
    (0, __TURBOPACK__imported__module__71645__34["useEffect"])(()=>{
        wakeRef.current?.();
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__11["jsxs"])(Component, {
        ref: rootRef,
        className: `star-border${className ? ` ${className}` : ''}`,
        style: {
            '--star-border-radius': `${settings.radius}px`,
            '--star-border-thickness': `${settings.thickness}px`,
            '--star-border-surface': backgroundColor ?? palette.surface,
            '--star-border-text': textColor ?? palette.text,
            '--star-border-track': borderColor ?? palette.track,
            ...style
        },
        ...tag === 'button' && rest.type === undefined ? {
            type: 'button'
        } : null,
        ...rest,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__11["jsx"])("canvas", {
                ref: canvasRef,
                className: "star-border__light",
                "aria-hidden": "true"
            }),
            children
        ]
    });
};
const __TURBOPACK__default__export__5 = StarBorder;
// MERGED MODULE: [project]/src/components/swarmcursor/SwarmCursor.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__12 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__35 = __TURBOPACK__imported__module__71645__;
'use client';
;
;
;
const MAX_PARTICLES = 2000;
const INTRO_SECONDS = 1.4;
const HIDDEN = 'swarm-cursor-hidden';
const SHAPES1 = {
    dot: 0,
    square: 1,
    streak: 2
};
const CELL1 = 16;
const MAX_COLS = 72;
const MAX_ROWS = 48;
const PRESSURE_STEPS = 12;
const VERTEX = `#version 300 es
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aAgent;
layout(location = 2) in vec4 aLook;
layout(location = 3) in vec2 aExtra;
uniform vec2 uView;
out vec2 vLocal;
out vec2 vHalf;
out float vAlpha;
out float vTint;
out float vSoft;
out float vShape;

void main() {
  vec2 dir = aAgent.zw;
  vec2 side = vec2(-dir.y, dir.x);
  vec2 extent = aLook.xy * 0.5;
  vec2 pad = extent + 1.0 + aExtra.x * 1.5;
  vec2 local = aCorner * pad;
  vec2 center = aAgent.xy - dir * (extent.x - extent.y);
  vec2 pos = center + dir * local.x + side * local.y;
  vLocal = local;
  vHalf = extent;
  vAlpha = aLook.z;
  vTint = aLook.w;
  vSoft = aExtra.x;
  vShape = aExtra.y;
  vec2 clip = pos / uView * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`;
const FRAGMENT = `#version 300 es
precision highp float;
uniform vec3 uColor;
uniform vec3 uAccent;
uniform float uRatio;
in vec2 vLocal;
in vec2 vHalf;
in float vAlpha;
in float vTint;
in float vSoft;
in float vShape;
out vec4 outColor;

void main() {
  float d;
  if (vShape > 0.5 && vShape < 1.5) {
    float corner = vHalf.y * 0.3;
    vec2 q = abs(vLocal) - vHalf + corner;
    d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
  } else {
    vec2 q = vLocal;
    q.x = max(abs(q.x) - (vHalf.x - vHalf.y), 0.0);
    d = length(q) - vHalf.y;
  }
  float edge = 0.6 / uRatio + vSoft;
  float cover = 1.0 - smoothstep(-edge, edge, d);
  float stretch = clamp(1.0 - vHalf.y / max(vHalf.x, 0.001), 0.0, 1.0);
  float head = clamp((vLocal.x + vHalf.x) / max(2.0 * vHalf.x, 0.001), 0.0, 1.0);
  cover *= mix(1.0, 0.12 + 0.88 * head * head, stretch);
  float alpha = cover * vAlpha;
  outColor = vec4(mix(uColor, uAccent, vTint) * alpha, alpha);
}`;
const clamp4 = (value, min, max)=>Math.min(max, Math.max(min, value));
const compile = (gl, type, source)=>{
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
};
const link = (gl)=>{
    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return null;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        return null;
    }
    const uniforms = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for(let i = 0; i < count; i++){
        const info = gl.getActiveUniform(program, i);
        if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
    }
    return {
        program,
        uniforms
    };
};
const random = (seed)=>{
    let state = seed >>> 0 || 1;
    return ()=>{
        state ^= state << 13;
        state ^= state >>> 17;
        state ^= state << 5;
        return (state >>> 0) / 4294967296;
    };
};
const rectField = (x, y, hx, hy, r, out)=>{
    const sx = x < 0 ? -1 : 1;
    const sy = y < 0 ? -1 : 1;
    const qx = Math.abs(x) - (hx - r);
    const qy = Math.abs(y) - (hy - r);
    if (qx > 0 && qy > 0) {
        const l = Math.hypot(qx, qy) || 1;
        out[0] = l - r;
        out[1] = qx / l * sx;
        out[2] = qy / l * sy;
    } else if (qx > qy) {
        out[0] = qx - r;
        out[1] = sx;
        out[2] = 0;
    } else {
        out[0] = qy - r;
        out[1] = 0;
        out[2] = sy;
    }
    return out;
};
const SwarmCursor = ({ count = 800, size = 2.6, shape = 'dot', color, accentColor, spread = 90, speed = 1, swirl = 0.6, tail = 0.5, trail = 0.6, wander = 0.5, depth = 0.7, targets = 'a, button, [data-swarm-target]', idle = 'roam', clickEffect = 'burst', hideCursor = false, intro = true, enabled = true, lightMode = false, dpr, children, className = '', style, ...rest })=>{
    const containerRef = (0, __TURBOPACK__imported__module__71645__35["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__71645__35["useRef"])(null);
    const wakeRef = (0, __TURBOPACK__imported__module__71645__35["useRef"])(null);
    const ink = lightMode ? '#18181b' : '#ffffff';
    const settings = {
        count: Math.round(clamp4(count, 1, MAX_PARTICLES)),
        size: clamp4(size, 0.5, 16),
        shape: SHAPES1[shape] ?? 0,
        color: color || ink,
        accentColor: accentColor || color || ink,
        spread: clamp4(spread, 20, 400),
        speed: clamp4(speed, 0, 4),
        swirl: clamp4(swirl, 0, 1),
        tail: clamp4(tail, 0, 1),
        trail: clamp4(trail, 0, 3),
        wander: clamp4(wander, 0, 2),
        depth: clamp4(depth, 0, 1),
        targets,
        idle,
        clickEffect,
        hideCursor,
        intro,
        enabled,
        lightMode,
        dpr
    };
    const settingsRef = (0, __TURBOPACK__imported__module__71645__35["useRef"])(settings);
    settingsRef.current = settings;
    (0, __TURBOPACK__imported__module__71645__35["useEffect"])(()=>{
        const container = containerRef.current;
        const canvas = canvasRef.current;
        const gl = canvas?.getContext('webgl2', {
            alpha: true,
            premultipliedAlpha: true,
            antialias: false,
            depth: false,
            stencil: false
        });
        if (!container || !canvas || !gl) return undefined;
        const shader = link(gl);
        if (!shader) return undefined;
        const u = shader.uniforms;
        const slots = MAX_PARTICLES + 1;
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        const cornerBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
            -1,
            -1,
            1,
            -1,
            -1,
            1,
            1,
            1
        ]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        const agentData = new Float32Array(slots * 4);
        const lookData = new Float32Array(slots * 4);
        const extraData = new Float32Array(slots * 2);
        const instanced = (location, width, data)=>{
            const buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
            gl.enableVertexAttribArray(location);
            gl.vertexAttribPointer(location, width, gl.FLOAT, false, 0, 0);
            gl.vertexAttribDivisor(location, 1);
            return buffer;
        };
        const agentBuffer = instanced(1, 4, agentData);
        const lookBuffer = instanced(2, 4, lookData);
        const extraBuffer = instanced(3, 2, extraData);
        gl.bindVertexArray(null);
        const probe = document.createElement('canvas').getContext('2d', {
            willReadFrequently: true
        });
        const colorCache = new Map();
        const parse = (value)=>{
            const key = String(value);
            const cached = colorCache.get(key);
            if (cached) return cached;
            let rgb = [
                1,
                1,
                1
            ];
            if (probe) {
                probe.clearRect(0, 0, 1, 1);
                probe.fillStyle = '#000000';
                probe.fillStyle = key;
                probe.fillRect(0, 0, 1, 1);
                const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
                rgb = [
                    r / 255,
                    g / 255,
                    b / 255
                ];
            }
            colorCache.set(key, rgb);
            return rgb;
        };
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        const view = {
            width: 1,
            height: 1,
            ratio: 1
        };
        const px = new Float32Array(MAX_PARTICLES);
        const py = new Float32Array(MAX_PARTICLES);
        const pz = new Float32Array(MAX_PARTICLES);
        const vx = new Float32Array(MAX_PARTICLES);
        const vy = new Float32Array(MAX_PARTICLES);
        const vz = new Float32Array(MAX_PARTICLES);
        const home = new Float32Array(MAX_PARTICLES);
        const heft = new Float32Array(MAX_PARTICLES);
        const bob = new Float32Array(MAX_PARTICLES);
        const bobRate = new Float32Array(MAX_PARTICLES);
        const grain = new Float32Array(MAX_PARTICLES);
        const glint = new Float32Array(MAX_PARTICLES);
        const order = new Int32Array(MAX_PARTICLES);
        const field = [
            0,
            0,
            0
        ];
        let cols = 1;
        let rows = 1;
        let cell = CELL1;
        let flowX = new Float32Array(1);
        let flowY = new Float32Array(1);
        let lastX = new Float32Array(1);
        let lastY = new Float32Array(1);
        let pressure = new Float32Array(1);
        let divergence = new Float32Array(1);
        let curl = new Float32Array(1);
        const pointer = {
            x: 0,
            y: 0,
            inside: false
        };
        const anchor = {
            x: 0,
            y: 0,
            lastX: 0,
            lastY: 0,
            moveX: 0,
            moveY: 0
        };
        const ring = {
            active: false,
            x: 0,
            y: 0,
            hx: 0,
            hy: 0,
            corner: 0,
            spin: 1
        };
        const burst = {
            age: 10
        };
        const ping = {
            age: 10,
            x: 0,
            y: 0
        };
        let hovered = null;
        let time = 0;
        let presence = 1;
        let introClock = settingsRef.current.intro && !reduce ? 0 : 1;
        let raf = 0;
        let last = 0;
        let visible = true;
        let seeded = false;
        let hidden = false;
        let sorted = 0;
        const setHidden = (value)=>{
            if (value === hidden) return;
            hidden = value;
            container.classList.toggle(HIDDEN, value);
        };
        const allocate = ()=>{
            const nextCols = clamp4(Math.round(view.width / CELL1), 8, MAX_COLS);
            const nextRows = clamp4(Math.round(view.height / CELL1), 8, MAX_ROWS);
            cell = Math.max(view.width / nextCols, view.height / nextRows);
            if (nextCols === cols && nextRows === rows) return;
            cols = nextCols;
            rows = nextRows;
            const total = cols * rows;
            flowX = new Float32Array(total);
            flowY = new Float32Array(total);
            lastX = new Float32Array(total);
            lastY = new Float32Array(total);
            pressure = new Float32Array(total);
            divergence = new Float32Array(total);
            curl = new Float32Array(total);
        };
        const sample = (values, x, y)=>{
            let gx = x / cell - 0.5;
            let gy = y / cell - 0.5;
            if (gx < 0) gx = 0;
            else if (gx > cols - 1.001) gx = cols - 1.001;
            if (gy < 0) gy = 0;
            else if (gy > rows - 1.001) gy = rows - 1.001;
            const i = gx | 0;
            const j = gy | 0;
            const fx = gx - i;
            const fy = gy - j;
            const k = i + j * cols;
            return (values[k] * (1 - fx) + values[k + 1] * fx) * (1 - fy) + (values[k + cols] * (1 - fx) + values[k + cols + 1] * fx) * fy;
        };
        const walls = (values, axis)=>{
            for(let j = 1; j < rows - 1; j++){
                const left = j * cols;
                const right = left + cols - 1;
                values[left] = axis === 1 ? -values[left + 1] : values[left + 1];
                values[right] = axis === 1 ? -values[right - 1] : values[right - 1];
            }
            for(let i = 1; i < cols - 1; i++){
                const bottom = i + (rows - 1) * cols;
                values[i] = axis === 2 ? -values[i + cols] : values[i + cols];
                values[bottom] = axis === 2 ? -values[bottom - cols] : values[bottom - cols];
            }
            values[0] = 0.5 * (values[1] + values[cols]);
            values[cols - 1] = 0.5 * (values[cols - 2] + values[2 * cols - 1]);
            values[(rows - 1) * cols] = 0.5 * (values[(rows - 2) * cols] + values[(rows - 1) * cols + 1]);
            values[rows * cols - 1] = 0.5 * (values[rows * cols - 2] + values[(rows - 1) * cols - 1]);
        };
        const stir = (s, dt, ease)=>{
            const radius = s.spread;
            const reach = radius * 2.2;
            const i0 = Math.max(1, Math.floor((anchor.x - reach) / cell));
            const i1 = Math.min(cols - 2, Math.ceil((anchor.x + reach) / cell));
            const j0 = Math.max(1, Math.floor((anchor.y - reach) / cell));
            const j1 = Math.min(rows - 2, Math.ceil((anchor.y + reach) / cell));
            const inv = 1 / (radius * radius * 0.55);
            const moving = Math.hypot(anchor.moveX, anchor.moveY);
            const grab = (1 - Math.exp(-dt * 20)) * clamp4(moving / 240, 0, 1) * presence;
            const whirl = ring.active ? 0 : radius * (0.5 + 4 * (1 - ease)) * (0.35 + 0.65 * s.speed);
            const churn = s.wander * radius * 14 * (0.4 + 0.6 * s.speed);
            const fk = 1.4 / radius;
            const ft = time * 0.75 * (0.4 + 0.6 * s.speed);
            for(let j = j0; j <= j1; j++){
                for(let i = i0; i <= i1; i++){
                    const k = i + j * cols;
                    const x = (i + 0.5) * cell;
                    const y = (j + 0.5) * cell;
                    const rx = x - anchor.x;
                    const ry = y - anchor.y;
                    const d2 = rx * rx + ry * ry;
                    const w = Math.exp(-d2 * inv);
                    if (w < 0.003) continue;
                    const d = Math.sqrt(d2) + 0.001;
                    flowX[k] += (anchor.moveX - flowX[k]) * w * grab;
                    flowY[k] += (anchor.moveY - flowY[k]) * w * grab;
                    const reachOut = Math.min(1, d / (radius * 0.45));
                    flowX[k] += -ry / d * whirl * reachOut * w * dt;
                    flowY[k] += rx / d * whirl * reachOut * w * dt;
                    const a1 = x * fk + ft;
                    const b1 = y * fk * 1.1 - ft * 0.8;
                    const a2 = y * fk * 1.7 + ft * 1.2 + 1.3;
                    const b2 = x * fk * 1.3 - 0.7;
                    const curlX = -Math.sin(a1) * Math.sin(b1) * 1.1 + 1.02 * Math.cos(a2) * Math.cos(b2);
                    const curlY = -(Math.cos(a1) * Math.cos(b1) - 0.78 * Math.sin(a2) * Math.sin(b2));
                    flowX[k] += curlX * churn * w * dt;
                    flowY[k] += curlY * churn * w * dt;
                }
            }
            if (!ring.active) return;
            const band = Math.max(4, radius * 0.16);
            const margin = band + 24;
            const circulate = 230 * (0.4 + 0.6 * s.speed) * ring.spin;
            const r0 = Math.max(1, Math.floor((ring.x - ring.hx - margin) / cell));
            const r1 = Math.min(cols - 2, Math.ceil((ring.x + ring.hx + margin) / cell));
            const c0 = Math.max(1, Math.floor((ring.y - ring.hy - margin) / cell));
            const c1 = Math.min(rows - 2, Math.ceil((ring.y + ring.hy + margin) / cell));
            const rate = 1 - Math.exp(-dt * 6);
            for(let j = c0; j <= c1; j++){
                for(let i = r0; i <= r1; i++){
                    const k = i + j * cols;
                    rectField((i + 0.5) * cell - ring.x, (j + 0.5) * cell - ring.y, ring.hx, ring.hy, ring.corner, field);
                    const off = field[0] - (5 + band * 0.5);
                    const w = Math.exp(-(off * off) / (margin * margin * 0.35));
                    if (w < 0.01) continue;
                    flowX[k] += (-field[2] * circulate - flowX[k]) * w * rate;
                    flowY[k] += (field[1] * circulate - flowY[k]) * w * rate;
                }
            }
        };
        const flow = (s, dt)=>{
            const total = cols * rows;
            for(let j = 1; j < rows - 1; j++){
                for(let i = 1; i < cols - 1; i++){
                    const k = i + j * cols;
                    curl[k] = (flowY[k + 1] - flowY[k - 1] - flowX[k + cols] + flowX[k - cols]) * (0.5 / cell);
                }
            }
            const confine = s.swirl * cell * 9;
            for(let j = 2; j < rows - 2; j++){
                for(let i = 2; i < cols - 2; i++){
                    const k = i + j * cols;
                    const gx = Math.abs(curl[k + 1]) - Math.abs(curl[k - 1]);
                    const gy = Math.abs(curl[k + cols]) - Math.abs(curl[k - cols]);
                    const len = Math.hypot(gx, gy) + 1e-5;
                    flowX[k] += gy / len * curl[k] * confine * dt;
                    flowY[k] -= gx / len * curl[k] * confine * dt;
                }
            }
            lastX.set(flowX);
            lastY.set(flowY);
            const back = dt / cell;
            const fade = Math.exp(-dt / (0.35 + 1.5 * s.swirl));
            for(let j = 1; j < rows - 1; j++){
                for(let i = 1; i < cols - 1; i++){
                    const k = i + j * cols;
                    let x = i - back * lastX[k];
                    let y = j - back * lastY[k];
                    if (x < 0.5) x = 0.5;
                    else if (x > cols - 1.5) x = cols - 1.5;
                    if (y < 0.5) y = 0.5;
                    else if (y > rows - 1.5) y = rows - 1.5;
                    const i0 = x | 0;
                    const j0 = y | 0;
                    const fx = x - i0;
                    const fy = y - j0;
                    const a = i0 + j0 * cols;
                    flowX[k] = ((lastX[a] * (1 - fx) + lastX[a + 1] * fx) * (1 - fy) + (lastX[a + cols] * (1 - fx) + lastX[a + cols + 1] * fx) * fy) * fade;
                    flowY[k] = ((lastY[a] * (1 - fx) + lastY[a + 1] * fx) * (1 - fy) + (lastY[a + cols] * (1 - fx) + lastY[a + cols + 1] * fx) * fy) * fade;
                }
            }
            walls(flowX, 1);
            walls(flowY, 2);
            const h2 = cell * cell;
            for(let j = 1; j < rows - 1; j++){
                for(let i = 1; i < cols - 1; i++){
                    const k = i + j * cols;
                    divergence[k] = (flowX[k + 1] - flowX[k - 1] + flowY[k + cols] - flowY[k - cols]) * (0.5 / cell);
                }
            }
            pressure.fill(0, 0, total);
            walls(divergence, 0);
            for(let step = 0; step < PRESSURE_STEPS; step++){
                for(let j = 1; j < rows - 1; j++){
                    for(let i = 1; i < cols - 1; i++){
                        const k = i + j * cols;
                        pressure[k] = (pressure[k - 1] + pressure[k + 1] + pressure[k - cols] + pressure[k + cols] - h2 * divergence[k]) * 0.25;
                    }
                }
                walls(pressure, 0);
            }
            for(let j = 1; j < rows - 1; j++){
                for(let i = 1; i < cols - 1; i++){
                    const k = i + j * cols;
                    flowX[k] -= (pressure[k + 1] - pressure[k - 1]) * (0.5 / cell);
                    flowY[k] -= (pressure[k + cols] - pressure[k - cols]) * (0.5 / cell);
                }
            }
            walls(flowX, 1);
            walls(flowY, 2);
        };
        const crowd = new Int32Array(MAX_PARTICLES);
        let crowdHeads = new Int32Array(1);
        let crowdRows = 1;
        const push = (n, h)=>{
            const gc = Math.max(1, Math.ceil(view.width / h) + 2);
            const gr = Math.max(1, Math.ceil(view.height / h) + 2);
            if (crowdHeads.length < gc * gr) crowdHeads = new Int32Array(gc * gr);
            crowdHeads.fill(-1, 0, gc * gr);
            crowdRows = gr;
            for(let i = 0; i < n; i++){
                const cx = clamp4(Math.floor(px[i] / h) + 1, 0, gc - 1);
                const cy = clamp4(Math.floor(py[i] / h) + 1, 0, gr - 1);
                const key = cy * gc + cx;
                crowd[i] = crowdHeads[key];
                crowdHeads[key] = i;
            }
            return gc;
        };
        const move = (s, dt, ease)=>{
            const n = s.count;
            const radius = s.spread;
            const loose = 1 - 0.6 * s.tail;
            const gather = 12 * loose * (0.2 + 0.8 * ease);
            const pull = 30 * loose * (0.2 + 0.8 * ease);
            const band = Math.max(4, radius * 0.16);
            const w = view.width;
            const h = view.height;
            const gap = radius * Math.sqrt(Math.PI / Math.max(n, 1)) * 1.6;
            const repel = 4000;
            const gc = push(n, gap);
            for(let i = 0; i < n; i++){
                const x = px[i];
                const y = py[i];
                const k = 10 * (1 - 0.6 * s.tail * heft[i]);
                let ax = (sample(flowX, x, y) - vx[i]) * k;
                let ay = (sample(flowY, x, y) - vy[i]) * k;
                const cx = clamp4(Math.floor(x / gap) + 1, 0, gc - 1);
                const cy = clamp4(Math.floor(y / gap) + 1, 0, crowdRows - 1);
                for(let oy = -1; oy <= 1; oy++){
                    const row = cy + oy;
                    if (row < 0 || row >= crowdRows) continue;
                    for(let ox = -1; ox <= 1; ox++){
                        const col = cx + ox;
                        if (col < 0 || col >= gc) continue;
                        for(let j = crowdHeads[row * gc + col]; j !== -1; j = crowd[j]){
                            if (j === i) continue;
                            const dx = x - px[j];
                            const dy = y - py[j];
                            const d2 = dx * dx + dy * dy;
                            if (d2 >= gap * gap || d2 < 1e-6) continue;
                            const d = Math.sqrt(d2);
                            const q = 1 - d / gap;
                            ax += dx / d * q * q * repel;
                            ay += dy / d * q * q * repel;
                        }
                    }
                }
                if (ring.active) {
                    rectField(x - ring.x, y - ring.y, ring.hx, ring.hy, ring.corner, field);
                    const e = field[0] - (5 + band * home[i] * home[i]);
                    const hold = e > 0 ? 70 : 140;
                    ax -= field[1] * e * hold;
                    ay -= field[2] * e * hold;
                } else {
                    const dx = anchor.x - x;
                    const dy = anchor.y - y;
                    const d = Math.hypot(dx, dy) + 0.001;
                    const over = Math.max(0, d - radius);
                    ax += dx / d * (d * gather + over * pull);
                    ay += dy / d * (d * gather + over * pull);
                }
                if (introClock >= 1) {
                    if (x < 8) ax += (8 - x) * 30;
                    else if (x > w - 8) ax -= (x - w + 8) * 30;
                    if (y < 8) ay += (8 - y) * 30;
                    else if (y > h - 8) ay -= (y - h + 8) * 30;
                }
                const lift = Math.sin(time * bobRate[i] + bob[i]) * radius * (ring.active ? 0.15 : 0.55);
                const az = (lift - pz[i]) * 36 - vz[i] * 9;
                vx[i] += ax * dt;
                vy[i] += ay * dt;
                vz[i] += az * dt;
                px[i] += vx[i] * dt;
                py[i] += vy[i] * dt;
                pz[i] += vz[i] * dt;
            }
        };
        const seed = ()=>{
            const rand = random(7);
            for(let i = 0; i < MAX_PARTICLES; i++){
                home[i] = 0.08 + 0.92 * Math.sqrt(rand());
                heft[i] = rand() * rand();
                bob[i] = rand() * Math.PI * 2;
                bobRate[i] = 0.5 + rand() * 1.1;
                grain[i] = 0.55 + rand() * 0.9;
                glint[i] = rand() * 100;
            }
            seeded = true;
        };
        const place = (gathered)=>{
            const s = settingsRef.current;
            const rand = random(11);
            const reachOut = Math.hypot(view.width, view.height) * 0.5;
            for(let i = 0; i < MAX_PARTICLES; i++){
                const a = rand() * Math.PI * 2;
                const r = gathered ? home[i] * s.spread : (0.35 + 0.65 * Math.sqrt(rand())) * reachOut;
                px[i] = anchor.x + Math.cos(a) * r;
                py[i] = anchor.y + Math.sin(a) * r;
                pz[i] = Math.sin(bob[i]) * s.spread * 0.55;
                vx[i] = 0;
                vy[i] = 0;
                vz[i] = 0;
            }
        };
        const findTarget = ()=>{
            const s = settingsRef.current;
            if (!s.targets || !pointer.inside) return null;
            const rect = container.getBoundingClientRect();
            const element = document.elementFromPoint(rect.left + pointer.x, rect.top + pointer.y);
            if (!element || !container.contains(element)) return null;
            let match = null;
            try {
                match = element.closest(s.targets);
            } catch  {
                match = null;
            }
            return match && container.contains(match) ? match : null;
        };
        const updateAnchor = (s, dt)=>{
            const w = view.width;
            const h = view.height;
            if (hovered && hovered.isConnected) {
                const box = hovered.getBoundingClientRect();
                const frame = container.getBoundingClientRect();
                const radius = parseFloat(getComputedStyle(hovered).borderTopLeftRadius) || 0;
                ring.x = box.left - frame.left + box.width / 2;
                ring.y = box.top - frame.top + box.height / 2;
                ring.hx = box.width / 2;
                ring.hy = box.height / 2;
                ring.corner = Math.min(radius, ring.hx, ring.hy);
                if (!ring.active) {
                    let turning = 0;
                    for(let i = 0; i < s.count; i++)turning += (px[i] - ring.x) * vy[i] - (py[i] - ring.y) * vx[i];
                    ring.spin = turning < 0 ? -1 : 1;
                }
                ring.active = true;
            } else {
                ring.active = false;
            }
            let goal = 1;
            if (pointer.inside) {
                anchor.x = pointer.x;
                anchor.y = pointer.y;
            } else if (s.idle === 'gather') {
                anchor.x = w * 0.5;
                anchor.y = h * 0.5;
            } else if (s.idle === 'hide') {
                goal = 0;
            } else {
                anchor.x = w * (0.5 + 0.3 * Math.sin(time * 0.21) + 0.06 * Math.sin(time * 0.53 + 1.7));
                anchor.y = h * (0.5 + 0.24 * Math.sin(time * 0.29 + 0.8) + 0.05 * Math.sin(time * 0.71));
            }
            if (dt > 0) {
                const moveX = clamp4((anchor.x - anchor.lastX) / dt, -4000, 4000);
                const moveY = clamp4((anchor.y - anchor.lastY) / dt, -4000, 4000);
                const blend = 1 - Math.exp(-dt * 30);
                anchor.moveX += (moveX - anchor.moveX) * blend;
                anchor.moveY += (moveY - anchor.moveY) * blend;
            }
            anchor.lastX = anchor.x;
            anchor.lastY = anchor.y;
            presence += (goal - presence) * (1 - Math.exp(-dt / 0.25));
        };
        const draw = ()=>{
            const s = settingsRef.current;
            const n = s.count;
            const fade = introClock * introClock * (3 - 2 * introClock) * presence;
            const zr = Math.max(s.spread * 0.55, 10);
            if (sorted !== n) {
                for(let a = 0; a < n; a++)order[a] = a;
                sorted = n;
            }
            for(let a = 1; a < n; a++){
                const value = order[a];
                const key = pz[value];
                let b = a - 1;
                while(b >= 0 && pz[order[b]] > key){
                    order[b + 1] = order[b];
                    b--;
                }
                order[b + 1] = value;
            }
            const flash = burst.age < 1.2 ? Math.exp(-burst.age / 0.3) : 0;
            const front = ping.age * 520;
            let written = 0;
            for(let a = 0; a < n; a++){
                const i = order[a];
                const near = clamp4(pz[i] / zr, -1, 1);
                const scale = 1 + s.depth * 0.6 * near;
                const body = s.size * grain[i] * scale;
                const soft = s.depth * s.size * (s.lightMode ? 0.35 : 1.4) * Math.pow(Math.abs(near), 1.6);
                const flat = Math.hypot(vx[i], vy[i]);
                const dx = flat > 0.001 ? vx[i] / flat : 1;
                const dy = flat > 0.001 ? vy[i] / flat : 0;
                let wave = 0;
                if (ping.age < 1.6) {
                    const offset = (Math.hypot(px[i] - ping.x, py[i] - ping.y) - front) / 40;
                    wave = Math.exp(-offset * offset) * (1 - ping.age / 1.6);
                }
                const tint = Math.max(clamp4((flat - 380) / 900, 0, 1), flash, wave);
                const width = body * (1 + wave * 0.8);
                let length = width + Math.min(flat * s.trail * 0.02, body * 14);
                if (s.shape === 2) length = width * 2.6 + Math.min(flat * s.trail * 0.03, body * 18);
                const twinkle = 0.86 + 0.14 * Math.sin(time * 3.1 + glint[i]);
                const dim = 1 - s.depth * 0.45 * Math.max(0, -near);
                const o = written * 4;
                agentData[o] = px[i];
                agentData[o + 1] = py[i];
                agentData[o + 2] = dx;
                agentData[o + 3] = dy;
                lookData[o] = length;
                lookData[o + 1] = width;
                lookData[o + 2] = clamp4(0.95 * dim * (body / (body + soft)) * twinkle * (1 + wave * 0.4), 0, 1) * fade;
                lookData[o + 3] = tint;
                extraData[written * 2] = soft;
                extraData[written * 2 + 1] = s.shape;
                written++;
            }
            if (s.hideCursor && pointer.inside) {
                const o = written * 4;
                agentData[o] = pointer.x;
                agentData[o + 1] = pointer.y;
                agentData[o + 2] = 1;
                agentData[o + 3] = 0;
                lookData[o] = 6;
                lookData[o + 1] = 6;
                lookData[o + 2] = 1;
                lookData[o + 3] = 0;
                extraData[written * 2] = 0;
                extraData[written * 2 + 1] = 0;
                written++;
            }
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            if (!s.enabled || !written) return;
            gl.useProgram(shader.program);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            gl.bindVertexArray(vao);
            gl.bindBuffer(gl.ARRAY_BUFFER, agentBuffer);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, agentData, 0, written * 4);
            gl.bindBuffer(gl.ARRAY_BUFFER, lookBuffer);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, lookData, 0, written * 4);
            gl.bindBuffer(gl.ARRAY_BUFFER, extraBuffer);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, extraData, 0, written * 2);
            gl.uniform2f(u.uView, view.width, view.height);
            gl.uniform3fv(u.uColor, parse(s.color));
            gl.uniform3fv(u.uAccent, parse(s.accentColor));
            gl.uniform1f(u.uRatio, view.ratio);
            gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, written);
            gl.bindVertexArray(null);
        };
        const resize = ()=>{
            const s = settingsRef.current;
            view.width = Math.max(1, container.clientWidth);
            view.height = Math.max(1, container.clientHeight);
            view.ratio = Math.min(s.dpr || window.devicePixelRatio || 1, 2);
            canvas.width = Math.max(1, Math.round(view.width * view.ratio));
            canvas.height = Math.max(1, Math.round(view.height * view.ratio));
            allocate();
            if (!seeded) {
                seed();
                updateAnchor(s, 0);
                if (reduce) {
                    anchor.x = view.width / 2;
                    anchor.y = view.height / 2;
                }
                anchor.lastX = anchor.x;
                anchor.lastY = anchor.y;
                place(introClock >= 1);
            }
            draw();
            wake();
        };
        const frame = (now)=>{
            raf = 0;
            if (!visible || document.hidden) return;
            const s = settingsRef.current;
            const dt = last ? clamp4((now - last) / 1000, 0.001, 1 / 30) : 1 / 60;
            last = now;
            if (!s.enabled || reduce) {
                setHidden(false);
                draw();
                return;
            }
            time += dt;
            burst.age += dt;
            ping.age += dt;
            if (introClock < 1) introClock = Math.min(1, introClock + dt / INTRO_SECONDS);
            const ease = introClock * introClock * (3 - 2 * introClock);
            hovered = findTarget();
            updateAnchor(s, dt);
            setHidden(s.hideCursor && pointer.inside);
            stir(s, dt, ease);
            flow(s, dt);
            move(s, dt / 2, ease);
            move(s, dt / 2, ease);
            draw();
            raf = requestAnimationFrame(frame);
        };
        function wake() {
            if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
        }
        const locate = (event)=>{
            const rect = container.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            return {
                x,
                y,
                inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height
            };
        };
        const onPointerMove = (event)=>{
            const { x, y, inside } = locate(event);
            pointer.x = x;
            pointer.y = y;
            pointer.inside = inside;
        };
        const onPointerDown = (event)=>{
            const s = settingsRef.current;
            const { x, y, inside } = locate(event);
            if (!inside || !s.enabled || reduce || s.clickEffect === 'none') return;
            const reachOut = s.spread * 2.2;
            if (s.clickEffect === 'pulse') {
                ping.x = x;
                ping.y = y;
                ping.age = 0;
            } else {
                burst.age = 0;
            }
            const kick = s.clickEffect === 'pulse' ? 160 : 780;
            for(let i = 0; i < s.count; i++){
                const dx = px[i] - x;
                const dy = py[i] - y;
                const d = Math.hypot(dx, dy) || 1;
                if (d > reachOut) continue;
                const k = (1 - d / reachOut) * kick * (0.6 + 0.4 * grain[i]);
                vx[i] += dx / d * k;
                vy[i] += dy / d * k;
            }
            if (s.clickEffect === 'pulse') return;
            const twist = 520 * (time % 2 < 1 ? 1 : -1);
            const inv = 1 / (s.spread * s.spread);
            for(let j = 1; j < rows - 1; j++){
                for(let i = 1; i < cols - 1; i++){
                    const k = i + j * cols;
                    const rx = (i + 0.5) * cell - x;
                    const ry = (j + 0.5) * cell - y;
                    const d2 = rx * rx + ry * ry;
                    const w = Math.sqrt(d2) / s.spread * Math.exp(-d2 * inv);
                    if (w < 0.003) continue;
                    const d = Math.sqrt(d2) + 0.001;
                    flowX[k] += -ry / d * twist * w;
                    flowY[k] += rx / d * twist * w;
                }
            }
        };
        const onPointerUp = (event)=>{
            if (event.pointerType !== 'mouse') pointer.inside = false;
        };
        const onPointerLeave = ()=>{
            pointer.inside = false;
        };
        const onVisibility = ()=>{
            last = 0;
            wake();
        };
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);
        const intersection = new IntersectionObserver((entries)=>{
            visible = entries.some((entry)=>entry.isIntersecting);
            if (visible) {
                last = 0;
                wake();
            }
        });
        intersection.observe(container);
        window.addEventListener('pointermove', onPointerMove, {
            passive: true
        });
        window.addEventListener('pointerdown', onPointerDown, {
            passive: true
        });
        window.addEventListener('pointerup', onPointerUp, {
            passive: true
        });
        window.addEventListener('pointercancel', onPointerUp, {
            passive: true
        });
        document.documentElement.addEventListener('pointerleave', onPointerLeave);
        document.addEventListener('visibilitychange', onVisibility);
        resize();
        wakeRef.current = wake;
        return ()=>{
            cancelAnimationFrame(raf);
            wakeRef.current = null;
            setHidden(false);
            resizeObserver.disconnect();
            intersection.disconnect();
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('pointercancel', onPointerUp);
            document.documentElement.removeEventListener('pointerleave', onPointerLeave);
            document.removeEventListener('visibilitychange', onVisibility);
            gl.deleteBuffer(cornerBuffer);
            gl.deleteBuffer(agentBuffer);
            gl.deleteBuffer(lookBuffer);
            gl.deleteBuffer(extraBuffer);
            gl.deleteVertexArray(vao);
            gl.deleteProgram(shader.program);
            if (!canvas.isConnected) gl.getExtension('WEBGL_lose_context')?.loseContext();
        };
    }, []);
    (0, __TURBOPACK__imported__module__71645__35["useEffect"])(()=>{
        wakeRef.current?.();
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__12["jsxs"])("div", {
        ref: containerRef,
        className: `swarm-cursor${className ? ` ${className}` : ''}`,
        style: style,
        ...rest,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__12["jsx"])("style", {
                children: `.${HIDDEN}, .${HIDDEN} * { cursor: none !important; }`
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__12["jsx"])("canvas", {
                ref: canvasRef,
                className: "swarm-cursor-canvas",
                "aria-hidden": "true"
            }),
            children ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__12["jsx"])("div", {
                className: "swarm-cursor-content",
                children: children
            }) : null
        ]
    });
};
const __TURBOPACK__default__export__6 = SwarmCursor;
// MERGED MODULE: [project]/src/components/darkveil/DarkVeil.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__13 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__36 = __TURBOPACK__imported__module__71645__;
'use client';
;
;
;
const QUAD_VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;
const FIELD = `#version 300 es
precision highp float;
uniform vec2 uView;
uniform vec2 uScale;
uniform float uZoom;
uniform vec2 uTurn;
uniform float uTime;
uniform float uFlow;
uniform float uWarp;
uniform vec3 uSeed;
uniform vec4 uPointer;
uniform vec2 uDrag;
uniform float uUnfold;
uniform float uDither;
out vec4 outColor;

vec4 sigmoid(vec4 x) {
  return 1.0 / (1.0 + exp(-x));
}

vec4 cppn(vec2 coordinate, vec3 latent) {
  vec4 buf[8];
  buf[6]=vec4(coordinate.x,coordinate.y,latent.x,latent.y);
  buf[7]=vec4(latent.z,sqrt(coordinate.x*coordinate.x+coordinate.y*coordinate.y),0.,0.);
  buf[0]=mat4(vec4(6.5404263,-3.6126034,0.7590882,-1.13613),vec4(2.4582713,3.1660357,1.2219609,0.06276096),vec4(-5.478085,-6.159632,1.8701609,-4.7742867),vec4(6.039214,-5.542865,-0.90925294,3.251348))*buf[6]+mat4(vec4(0.8473259,-5.722911,3.975766,1.6522468),vec4(-0.24321538,0.5839259,-1.7661959,-5.350116),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(0.21808943,1.1243913,-1.7969975,5.0294676);
  buf[1]=mat4(vec4(-3.3522482,-6.0612736,0.55641043,-4.4719114),vec4(0.8631464,1.7432913,5.643898,1.6106541),vec4(2.4941394,-3.5012043,1.7184316,6.357333),vec4(3.310376,8.209261,1.1355612,-1.165539))*buf[6]+mat4(vec4(5.24046,-13.034365,0.009859298,15.870829),vec4(2.987511,3.129433,-0.89023495,-1.6822904),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(-5.9457836,-6.573602,-0.8812491,1.5436668);
  buf[0]=sigmoid(buf[0]);buf[1]=sigmoid(buf[1]);
  buf[2]=mat4(vec4(-15.219568,8.095543,-2.429353,-1.9381982),vec4(-5.951362,4.3115187,2.6393783,1.274315),vec4(-7.3145227,6.7297835,5.2473326,5.9411426),vec4(5.0796127,8.979051,-1.7278991,-1.158976))*buf[6]+mat4(vec4(-11.967154,-11.608155,6.1486754,11.237008),vec4(2.124141,-6.263192,-1.7050359,-0.7021966),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(-4.17164,-3.2281182,-4.576417,-3.6401186);
  buf[3]=mat4(vec4(3.1832156,-13.738922,1.879223,3.233465),vec4(0.64300746,12.768129,1.9141049,0.50990224),vec4(-0.049295485,4.4807224,1.4733979,1.801449),vec4(5.0039253,13.000481,3.3991797,-4.5561905))*buf[6]+mat4(vec4(-0.1285731,7.720628,-3.1425676,4.742367),vec4(0.6393625,3.714393,-0.8108378,-0.39174938),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(-1.1811101,-21.621881,0.7851888,1.2329718);
  buf[2]=sigmoid(buf[2]);buf[3]=sigmoid(buf[3]);
  buf[4]=mat4(vec4(5.214916,-7.183024,2.7228765,2.6592617),vec4(-5.601878,-25.3591,4.067988,0.4602802),vec4(-10.57759,24.286327,21.102104,37.546658),vec4(4.3024497,-1.9625226,2.3458803,-1.372816))*buf[0]+mat4(vec4(-17.6526,-10.507558,2.2587414,12.462782),vec4(6.265566,-502.75443,-12.642513,0.9112289),vec4(-10.983244,20.741234,-9.701768,-0.7635988),vec4(5.383626,1.4819539,-4.1911616,-4.8444734))*buf[1]+mat4(vec4(12.785233,-16.345072,-0.39901125,1.7955981),vec4(-30.48365,-1.8345358,1.4542528,-1.1118771),vec4(19.872723,-7.337935,-42.941723,-98.52709),vec4(8.337645,-2.7312303,-2.2927687,-36.142323))*buf[2]+mat4(vec4(-16.298317,3.5471997,-0.44300047,-9.444417),vec4(57.5077,-35.609753,16.163465,-4.1534753),vec4(-0.07470326,-3.8656476,-7.0901804,3.1523974),vec4(-12.559385,-7.077619,1.490437,-0.8211543))*buf[3]+vec4(-7.67914,15.927437,1.3207729,-1.6686112);
  buf[5]=mat4(vec4(-1.4109162,-0.372762,-3.770383,-21.367174),vec4(-6.2103205,-9.35908,0.92529047,8.82561),vec4(11.460242,-22.348068,13.625772,-18.693201),vec4(-0.3429052,-3.9905605,-2.4626114,-0.45033523))*buf[0]+mat4(vec4(7.3481627,-4.3661838,-6.3037653,-3.868115),vec4(1.5462853,6.5488915,1.9701879,-0.58291394),vec4(6.5858274,-2.2180402,3.7127688,-1.3730392),vec4(-5.7973905,10.134961,-2.3395722,-5.965605))*buf[1]+mat4(vec4(-2.5132585,-6.6685553,-1.4029363,-0.16285264),vec4(-0.37908727,0.53738135,4.389061,-1.3024765),vec4(-0.70647055,2.0111287,-5.1659346,-3.728635),vec4(-13.562562,10.487719,-0.9173751,-2.6487076))*buf[2]+mat4(vec4(-8.645013,6.5546675,-6.3944063,-5.5933375),vec4(-0.57783127,-1.077275,36.91025,5.736769),vec4(14.283112,3.7146652,7.1452246,-4.5958776),vec4(2.7192075,3.6021907,-4.366337,-2.3653464))*buf[3]+vec4(-5.9000807,-4.329569,1.2427121,8.59503);
  buf[4]=sigmoid(buf[4]);buf[5]=sigmoid(buf[5]);
  buf[6]=mat4(vec4(-1.61102,0.7970257,1.4675229,0.20917463),vec4(-28.793737,-7.1390953,1.5025433,4.656581),vec4(-10.94861,39.66238,0.74318546,-10.095605),vec4(-0.7229728,-1.5483948,0.7301322,2.1687684))*buf[0]+mat4(vec4(3.2547753,21.489103,-1.0194173,-3.3100595),vec4(-3.7316632,-3.3792162,-7.223193,-0.23685838),vec4(13.1804495,0.7916005,5.338587,5.687114),vec4(-4.167605,-17.798311,-6.815736,-1.6451967))*buf[1]+mat4(vec4(0.604885,-7.800309,-7.213122,-2.741014),vec4(-3.522382,-0.12359311,-0.5258442,0.43852118),vec4(9.6752825,-22.853785,2.062431,0.099892326),vec4(-4.3196306,-17.730087,2.5184598,5.30267))*buf[2]+mat4(vec4(-6.545563,-15.790176,-6.0438633,-5.415399),vec4(-43.591583,28.551912,-16.00161,18.84728),vec4(4.212382,8.394307,3.0958717,8.657522),vec4(-5.0237565,-4.450633,-4.4768,-5.5010443))*buf[3]+mat4(vec4(1.6985557,-67.05806,6.897715,1.9004834),vec4(1.8680354,2.3915145,2.5231109,4.081538),vec4(11.158006,1.7294737,2.0738268,7.386411),vec4(-4.256034,-306.24686,8.258898,-17.132736))*buf[4]+mat4(vec4(1.6889864,-4.5852966,3.8534803,-6.3482175),vec4(1.3543309,-1.2640043,9.932754,2.9079645),vec4(-5.2770967,0.07150358,-0.13962056,3.3269649),vec4(28.34703,-4.918278,6.1044083,4.085355))*buf[5]+vec4(6.6818056,12.522166,-3.7075126,-4.104386);
  buf[7]=mat4(vec4(-8.265602,-4.7027016,5.098234,0.7509808),vec4(8.6507845,-17.15949,16.51939,-8.884479),vec4(-4.036479,-2.3946867,-2.6055532,-1.9866527),vec4(-2.2167742,-1.8135649,-5.9759874,4.8846445))*buf[0]+mat4(vec4(6.7790847,3.5076547,-2.8191125,-2.7028968),vec4(-5.743024,-0.27844876,1.4958696,-5.0517144),vec4(13.122226,15.735168,-2.9397483,-4.101023),vec4(-14.375265,-5.030483,-6.2599335,2.9848232))*buf[1]+mat4(vec4(4.0950394,-0.94011575,-5.674733,4.755022),vec4(4.3809423,4.8310084,1.7425908,-3.437416),vec4(2.117492,0.16342592,-104.56341,16.949184),vec4(-5.22543,-2.994248,3.8350096,-1.9364246))*buf[2]+mat4(vec4(-5.900337,1.7946124,-13.604192,-3.8060522),vec4(6.6583457,31.911177,25.164474,91.81147),vec4(11.840538,4.1503043,-0.7314397,6.768467),vec4(-6.3967767,4.034772,6.1714606,-0.32874924))*buf[3]+mat4(vec4(3.4992442,-196.91893,-8.923708,2.8142626),vec4(3.4806502,-3.1846354,5.1725626,5.1804223),vec4(-2.4009497,15.585794,1.2863957,2.0252278),vec4(-71.25271,-62.441242,-8.138444,0.50670296))*buf[4]+mat4(vec4(-12.291733,-11.176166,-7.3474145,4.390294),vec4(10.805477,5.6337385,-0.9385842,-4.7348723),vec4(-12.869276,-7.039391,5.3029537,7.5436664),vec4(1.4593618,8.91898,3.5101583,5.840625))*buf[5]+vec4(2.2415268,-6.705987,-0.98861027,-2.117676);
  buf[6]=sigmoid(buf[6]);buf[7]=sigmoid(buf[7]);
  buf[0]=mat4(vec4(1.6794263,1.3817469,2.9625452,0.),vec4(-1.8834411,-1.4806935,-3.5924516,0.),vec4(-1.3279216,-1.0918057,-2.3124623,0.),vec4(0.2662234,0.23235129,0.44178495,0.))*buf[0]+mat4(vec4(-0.6299101,-0.5945583,-0.9125601,0.),vec4(0.17828953,0.18300213,0.18182953,0.),vec4(-2.96544,-2.5819945,-4.9001055,0.),vec4(1.4195864,1.1868085,2.5176322,0.))*buf[1]+mat4(vec4(-1.2584374,-1.0552157,-2.1688404,0.),vec4(-0.7200217,-0.52666044,-1.438251,0.),vec4(0.15345335,0.15196142,0.272854,0.),vec4(0.945728,0.8861938,1.2766753,0.))*buf[2]+mat4(vec4(-2.4218085,-1.968602,-4.35166,0.),vec4(-22.683098,-18.0544,-41.954372,0.),vec4(0.63792,0.5470648,1.1078634,0.),vec4(-1.5489894,-1.3075932,-2.6444845,0.))*buf[3]+mat4(vec4(-0.49252132,-0.39877754,-0.91366625,0.),vec4(0.95609266,0.7923952,1.640221,0.),vec4(0.30616966,0.15693925,0.8639857,0.),vec4(1.1825981,0.94504964,2.176963,0.))*buf[4]+mat4(vec4(0.35446745,0.3293795,0.59547555,0.),vec4(-0.58784515,-0.48177817,-1.0614829,0.),vec4(2.5271258,1.9991658,4.6846647,0.),vec4(0.13042648,0.08864098,0.30187556,0.))*buf[5]+mat4(vec4(-1.7718065,-1.4033192,-3.3355875,0.),vec4(3.1664357,2.638297,5.378702,0.),vec4(-3.1724713,-2.6107926,-5.549295,0.),vec4(-2.851368,-2.249092,-5.3013067,0.))*buf[6]+mat4(vec4(1.5203838,1.2212278,2.8404984,0.),vec4(1.5210563,1.2651345,2.683903,0.),vec4(2.9789467,2.4364579,5.2347264,0.),vec4(2.2270417,1.8825914,3.8028636,0.))*buf[7]+vec4(-1.5468478,-3.6171484,0.24762098,0.);
  buf[0]=sigmoid(buf[0]);
  return vec4(buf[0].x,buf[0].y,buf[0].z,1.);
}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

mat2 rotate(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, s, -s, c);
}

void main() {
  vec2 css = gl_FragCoord.xy * uScale;
  vec2 uv = (css * 2.0 - uView) / uView.y;
  uv.y = -uv.y;
  vec2 anchor = vec2(uView.x / uView.y, -1.0);

  vec2 pointer = vec2(uPointer.x * 2.0 - uView.x, uPointer.y * 2.0 - uView.y) / uView.y;
  vec2 offset = uv - pointer;
  float touch = uPointer.z * exp(-dot(offset, offset) / (uPointer.w * uPointer.w));
  uv = pointer + rotate(touch * 0.6) * offset;
  uv -= uDrag * touch;

  float t = uTime;
  uv = rotate(0.06 * uFlow * sin(t * 0.17)) * uv;
  uv += 0.05 * uFlow * vec2(sin(t * 0.21), cos(t * 0.13));
  uv = anchor + mat2(uTurn.x, uTurn.y, -uTurn.y, uTurn.x) * uv * 2.0 / uZoom;
  uv += uWarp * vec2(sin(uv.y * 6.283 + t * 0.5), cos(uv.x * 6.283 + t * 0.5)) * 0.05;

  vec3 latent = uSeed + 0.1 * uFlow * vec3(sin(0.3 * t), sin(0.69 * t), sin(0.44 * t));
  latent += touch * vec3(0.12, -0.1, 0.16);
  latent.z += uUnfold;

  vec3 veil = cppn(uv, latent).rgb;
  veil += (hash(gl_FragCoord.xy) - 0.5) * uDither;
  outColor = vec4(veil, 1.0);
}`;
const COMPOSITE = `#version 300 es
precision highp float;
uniform sampler2D uField;
uniform vec2 uResolution;
uniform vec2 uTexel;
uniform vec3 uColor;
uniform vec3 uInk;
uniform float uGain;
uniform float uSheen;
uniform float uGlow;
uniform float uPresence;
uniform float uGrain;
uniform float uFade;
uniform float uOpacity;
uniform float uTime;
uniform float uLightMode;
uniform vec4 uLight;
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float smootherstep(float edge, float x) {
  float t = clamp(x / max(edge, 0.0001), 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float level(vec2 uv, float lod) {
  return textureLod(uField, uv, lod).b;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float base = clamp(level(uv, 0.0), 0.0, 1.0);
  float glow = 0.0;
  glow += level(uv, 2.0) * 0.4;
  glow += level(uv, 3.0) * 0.3;
  glow += level(uv, 4.0) * 0.2;
  glow += level(uv, 5.0) * 0.1;

  float dx = level(uv + vec2(uTexel.x, 0.0), 0.0) - level(uv - vec2(uTexel.x, 0.0), 0.0);
  float dy = level(uv + vec2(0.0, uTexel.y), 0.0) - level(uv - vec2(0.0, uTexel.y), 0.0);
  vec2 slope = vec2(dx / (2.0 * uTexel.x) * (uResolution.y / uResolution.x), dy / (2.0 * uTexel.y));
  vec3 normal = normalize(vec3(-slope * 0.12, 1.0));
  vec2 pixel = gl_FragCoord.xy / uResolution.y;
  vec3 toLight = normalize(vec3(uLight.xy - pixel, 0.7));
  vec3 halfway = normalize(toLight + vec3(0.0, 0.0, 1.0));
  float facing = max(dot(normal, halfway), 0.0);
  float sheen = pow(facing, 40.0) * smoothstep(0.08, 0.7, base);
  float near = uLight.z * exp(-dot(uLight.xy - pixel, uLight.xy - pixel) / 0.2);

  float energy = pow(base, 2.2) * uGain * (1.0 + near * 0.4);
  energy += pow(glow, 2.2) * uGlow * uGain;
  energy *= uPresence;
  vec3 light = uColor * energy;
  light += uColor * energy * energy * 0.35;
  vec3 gleam = mix(uColor * 2.0, vec3(1.0), 0.55);
  light += gleam * sheen * uSheen * (0.8 + near * 0.4) * uPresence;

  float edge = uFade * 0.5;
  float mask = smootherstep(edge, uv.x) * smootherstep(edge, 1.0 - uv.x) * smootherstep(edge, uv.y) * smootherstep(edge, 1.0 - uv.y);
  mask *= uOpacity;
  float grain = (hash(gl_FragCoord.xy + fract(uTime * 7.31) * 113.0) - 0.5) * uGrain;
  float dither = (hash(gl_FragCoord.yx + 31.7) - 0.5) / 255.0;

  float peak = max(light.r, max(light.g, light.b));
  if (uLightMode > 0.5) {
    float cover = 1.0 - exp(-peak * 1.6);
    vec3 ink = mix(uInk, uInk * 0.82, smoothstep(0.5, 1.0, cover));
    ink = mix(ink, vec3(1.0), clamp(sheen * uSheen * 1.5, 0.0, 1.0) * 0.8);
    float alpha = clamp(cover * 0.85 * (1.0 + grain) + dither, 0.0, 1.0) * mask;
    outColor = vec4(ink * alpha, alpha);
  } else {
    vec3 color = 1.0 - exp(-light);
    color = pow(color, vec3(1.0 / 2.2));
    color = clamp(color + grain * peak + dither, 0.0, 1.0) * mask;
    outColor = vec4(color, max(color.r, max(color.g, color.b)));
  }
}`;
const INTRO_SECONDS1 = 1.8;
const MAX_FIELD_PIXELS = 900000;
const clamp5 = (value, min, max)=>Math.min(max, Math.max(min, value));
const variationOffsets = (variation)=>{
    const n = Number(variation) || 0;
    if (!n) return [
        0,
        0,
        0
    ];
    const wave = (k)=>{
        const v = Math.sin(n * 12.9898 + k * 78.233) * 43758.5453;
        return v - Math.floor(v) - 0.5;
    };
    return [
        wave(1),
        wave(2),
        wave(3)
    ];
};
const compile1 = (gl, type, source)=>{
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
};
const link1 = (gl, fragmentSource)=>{
    const vertex = compile1(gl, gl.VERTEX_SHADER, QUAD_VERTEX);
    const fragment = compile1(gl, gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return null;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, 'aPosition');
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        return null;
    }
    const uniforms = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for(let i = 0; i < count; i++){
        const info = gl.getActiveUniform(program, i);
        if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
    }
    return {
        program,
        uniforms
    };
};
const DarkVeil = ({ color = '#6b12ff', speed = 0.5, scale = 1, rotation = 0, flow = 1, warp = 0, variation = 0, brightness = 1, sheen = 0, glow = 0.4, grain = 0.03, quality = 0.5, mouseInteraction = true, mouseStrength = 1, intro = true, fade = 0, opacity = 1, lightMode = false, paused = false, dpr, className = '', ...rest })=>{
    const containerRef = (0, __TURBOPACK__imported__module__71645__36["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__71645__36["useRef"])(null);
    const wakeRef = (0, __TURBOPACK__imported__module__71645__36["useRef"])(null);
    const settings = {
        color: String(color),
        speed,
        scale: Math.max(0.1, scale),
        rotation,
        flow: Math.max(0, flow),
        warp: Math.max(0, warp),
        variation,
        brightness: Math.max(0, brightness),
        sheen: Math.max(0, sheen),
        glow: Math.max(0, glow),
        grain: Math.max(0, grain),
        quality: clamp5(quality, 0.25, 1),
        mouseInteraction,
        mouseStrength: Math.max(0, mouseStrength),
        intro,
        fade: clamp5(fade, 0, 1),
        opacity: clamp5(opacity, 0, 1),
        lightMode,
        paused,
        dpr
    };
    const settingsRef = (0, __TURBOPACK__imported__module__71645__36["useRef"])(settings);
    settingsRef.current = settings;
    (0, __TURBOPACK__imported__module__71645__36["useEffect"])(()=>{
        const container = containerRef.current;
        const canvas = canvasRef.current;
        const gl = canvas?.getContext('webgl2', {
            alpha: true,
            premultipliedAlpha: true,
            antialias: false,
            depth: false,
            stencil: false,
            powerPreference: 'high-performance'
        });
        if (!container || !canvas || !gl) return undefined;
        const floatTargets = !!gl.getExtension('EXT_color_buffer_float');
        const fieldProgram = link1(gl, FIELD);
        const compositeProgram = link1(gl, COMPOSITE);
        if (!fieldProgram || !compositeProgram) return undefined;
        const buffer = gl.createBuffer();
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
            -1,
            -1,
            3,
            -1,
            -1,
            3
        ]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        const texture = gl.createTexture();
        const framebuffer = gl.createFramebuffer();
        const target = {
            width: 0,
            height: 0
        };
        const sizeTarget = (width, height)=>{
            if (target.width === width && target.height === height) return;
            target.width = width;
            target.height = height;
            gl.bindTexture(gl.TEXTURE_2D, texture);
            const levels = Math.floor(Math.log2(Math.max(width, height))) + 1;
            gl.texStorage2D(gl.TEXTURE_2D, levels, floatTargets ? gl.RGBA16F : gl.RGBA8, width, height);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
            gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
        };
        const probe = document.createElement('canvas').getContext('2d', {
            willReadFrequently: true
        });
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        const colorCache = new Map();
        const toLinear = (value)=>{
            const cached = colorCache.get(value);
            if (cached) return cached;
            let rgb = [
                1,
                1,
                1
            ];
            if (probe) {
                probe.clearRect(0, 0, 1, 1);
                probe.fillStyle = '#ffffff';
                probe.fillStyle = value;
                probe.fillRect(0, 0, 1, 1);
                const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
                rgb = [
                    r,
                    g,
                    b
                ].map((v)=>Math.pow(v / 255, 2.2));
            }
            colorCache.set(value, rgb);
            return rgb;
        };
        const view = {
            width: 1,
            height: 1,
            fieldWidth: 1,
            fieldHeight: 1
        };
        const pointer = {
            x: 0,
            y: 0,
            inside: false
        };
        const state = {
            clock: 0,
            intro: settingsRef.current.intro && !reduce ? 0 : 1,
            touch: 0,
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            dragX: 0,
            dragY: 0,
            lightX: 0.5,
            lightY: 0.15
        };
        let raf = 0;
        let last = 0;
        let visible = true;
        const render = ()=>{
            const s = settingsRef.current;
            const presence = state.intro * state.intro * state.intro * (state.intro * (state.intro * 6 - 15) + 10);
            gl.bindVertexArray(vao);
            sizeTarget(view.fieldWidth, view.fieldHeight);
            const f = fieldProgram.uniforms;
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
            gl.viewport(0, 0, target.width, target.height);
            gl.useProgram(fieldProgram.program);
            const angle = s.rotation * Math.PI / 180;
            const [sx, sy, sz] = variationOffsets(s.variation);
            gl.uniform2f(f.uView, view.width, view.height);
            gl.uniform2f(f.uScale, view.width / target.width, view.height / target.height);
            gl.uniform1f(f.uZoom, s.scale);
            gl.uniform2f(f.uTurn, Math.cos(angle), Math.sin(angle));
            gl.uniform1f(f.uTime, state.clock);
            gl.uniform1f(f.uFlow, s.flow);
            gl.uniform1f(f.uWarp, s.warp);
            gl.uniform3f(f.uSeed, 0.3948333106474662 + sx, 0.36 + sy, 0.14 + sz);
            gl.uniform4f(f.uPointer, state.x, state.y, state.touch * s.mouseStrength * 0.9, 0.42);
            gl.uniform2f(f.uDrag, state.dragX * 2 / view.height, state.dragY * 2 / view.height);
            gl.uniform1f(f.uUnfold, (1 - presence) * 0.45);
            gl.uniform1f(f.uDither, floatTargets ? 0 : 1 / 255);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            gl.bindTexture(gl.TEXTURE_2D, texture);
            gl.generateMipmap(gl.TEXTURE_2D);
            const c = compositeProgram.uniforms;
            const tint = toLinear(s.color);
            const tone = 0.2126 * tint[0] + 0.7152 * tint[1] + 0.0722 * tint[2];
            const depth = Math.min(1, 0.2 / Math.max(tone, 0.001));
            const ink = tint.map((v)=>Math.pow(Math.min(1, v * depth), 1 / 2.2));
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.useProgram(compositeProgram.program);
            gl.uniform2f(c.uResolution, canvas.width, canvas.height);
            gl.uniform2f(c.uTexel, 1 / target.width, 1 / target.height);
            gl.uniform3fv(c.uColor, tint);
            gl.uniform3fv(c.uInk, ink);
            gl.uniform1f(c.uGain, 1.15 * s.brightness);
            gl.uniform1f(c.uSheen, 0.5 * s.sheen);
            gl.uniform1f(c.uGlow, s.glow);
            gl.uniform1f(c.uPresence, presence);
            gl.uniform1f(c.uGrain, s.grain);
            gl.uniform1f(c.uFade, s.fade);
            gl.uniform1f(c.uOpacity, s.opacity);
            gl.uniform1f(c.uTime, state.clock % 1000);
            gl.uniform1f(c.uLightMode, s.lightMode ? 1 : 0);
            gl.uniform4f(c.uLight, state.lightX * view.width / view.height, 1 - state.lightY, state.touch * s.mouseStrength, 0);
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, texture);
            gl.uniform1i(c.uField, 0);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
        const frame = (now)=>{
            raf = 0;
            if (!visible || document.hidden) return;
            const s = settingsRef.current;
            const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
            last = now;
            const moving = !s.paused && !reduce;
            if (moving) state.clock += dt * s.speed;
            if (!s.intro || reduce) state.intro = 1;
            else if (state.intro < 1) state.intro = Math.min(1, state.intro + dt / INTRO_SECONDS1);
            const engaged = s.mouseInteraction && pointer.inside && !reduce;
            if (engaged && state.touch < 0.01) {
                state.x = pointer.x;
                state.y = pointer.y;
            }
            const follow = 1 - Math.exp(-dt * 9);
            const prevX = state.x;
            const prevY = state.y;
            state.x += (pointer.x - state.x) * follow;
            state.y += (pointer.y - state.y) * follow;
            const velX = (state.x - prevX) / Math.max(dt, 0.001);
            const velY = (state.y - prevY) / Math.max(dt, 0.001);
            const dragBlend = 1 - Math.exp(-dt * 5);
            state.dragX += (clamp5(velX * 0.12, -120, 120) - state.dragX) * dragBlend;
            state.dragY += (clamp5(-velY * 0.12, -120, 120) - state.dragY) * dragBlend;
            state.touch += ((engaged ? 1 : 0) - state.touch) * (1 - Math.exp(-dt * (engaged ? 3 : 1.6)));
            const lightGoalX = engaged ? pointer.x / view.width : 0.5;
            const lightGoalY = engaged ? pointer.y / view.height : 0.15;
            const lightFollow = 1 - Math.exp(-dt * 4);
            state.lightX += (lightGoalX - state.lightX) * lightFollow;
            state.lightY += (lightGoalY - state.lightY) * lightFollow;
            render();
            const settling = state.intro < 1 || Math.abs((engaged ? 1 : 0) - state.touch) > 0.002 || Math.abs(state.dragX) + Math.abs(state.dragY) > 0.05 || Math.abs(pointer.x - state.x) + Math.abs(pointer.y - state.y) > 0.3 || Math.abs(lightGoalX - state.lightX) + Math.abs(lightGoalY - state.lightY) > 0.0005;
            if (moving || settling) raf = requestAnimationFrame(frame);
            else last = 0;
        };
        const wake = ()=>{
            if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
        };
        const resize = ()=>{
            const s = settingsRef.current;
            const width = Math.max(1, container.clientWidth);
            const height = Math.max(1, container.clientHeight);
            const ratio = Math.min(s.dpr || window.devicePixelRatio || 1, 2);
            view.width = width;
            view.height = height;
            canvas.width = Math.max(1, Math.round(width * ratio));
            canvas.height = Math.max(1, Math.round(height * ratio));
            let fieldScale = s.quality;
            if (width * height * fieldScale * fieldScale > MAX_FIELD_PIXELS) {
                fieldScale = Math.sqrt(MAX_FIELD_PIXELS / (width * height));
            }
            view.fieldWidth = Math.max(1, Math.round(width * fieldScale));
            view.fieldHeight = Math.max(1, Math.round(height * fieldScale));
            render();
            wake();
        };
        const onPointerMove = (event)=>{
            const rect = container.getBoundingClientRect();
            pointer.x = event.clientX - rect.left;
            pointer.y = event.clientY - rect.top;
            pointer.inside = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
            wake();
        };
        const onPointerLeave = ()=>{
            pointer.inside = false;
            wake();
        };
        const onVisibility = ()=>{
            last = 0;
            wake();
        };
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);
        const intersection = new IntersectionObserver((entries)=>{
            visible = entries.some((entry)=>entry.isIntersecting);
            if (visible) {
                last = 0;
                wake();
            }
        });
        intersection.observe(container);
        window.addEventListener('pointermove', onPointerMove, {
            passive: true
        });
        document.documentElement.addEventListener('pointerleave', onPointerLeave);
        document.addEventListener('visibilitychange', onVisibility);
        resize();
        let lastQuality = settingsRef.current.quality;
        let lastDpr = settingsRef.current.dpr;
        wakeRef.current = ()=>{
            const s = settingsRef.current;
            if (s.quality !== lastQuality || s.dpr !== lastDpr) {
                lastQuality = s.quality;
                lastDpr = s.dpr;
                resize();
                return;
            }
            if (!raf) render();
            wake();
        };
        return ()=>{
            cancelAnimationFrame(raf);
            wakeRef.current = null;
            resizeObserver.disconnect();
            intersection.disconnect();
            window.removeEventListener('pointermove', onPointerMove);
            document.documentElement.removeEventListener('pointerleave', onPointerLeave);
            document.removeEventListener('visibilitychange', onVisibility);
            gl.deleteTexture(texture);
            gl.deleteFramebuffer(framebuffer);
            gl.deleteProgram(fieldProgram.program);
            gl.deleteProgram(compositeProgram.program);
            gl.deleteBuffer(buffer);
            gl.deleteVertexArray(vao);
            if (!canvas.isConnected) gl.getExtension('WEBGL_lose_context')?.loseContext();
        };
    }, []);
    (0, __TURBOPACK__imported__module__71645__36["useEffect"])(()=>{
        wakeRef.current?.();
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__13["jsx"])("div", {
        ref: containerRef,
        className: `dark-veil-container${className ? ` ${className}` : ''}`,
        ...rest,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__13["jsx"])("canvas", {
            ref: canvasRef,
            className: "dark-veil-canvas",
            "aria-hidden": "true"
        })
    });
};
const __TURBOPACK__default__export__7 = DarkVeil;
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
/* Los tres items del navbar: secciones reales de esta pagina y links que existen. */ const NAV_ITEMS = [
    {
        label: 'How it works',
        description: 'Deposit, claim, receipt.',
        links: [
            {
                label: 'Three steps',
                href: '#steps'
            },
            {
                label: 'What is inside',
                href: '#inside'
            }
        ]
    },
    {
        label: 'Contracts',
        description: 'Read straight from Stellar.',
        links: [
            {
                label: 'Testnet',
                href: 'https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E'
            },
            {
                label: 'Mainnet',
                href: 'https://stellar.expert/explorer/public/contract/CDRLNAL3LHJJ5T7ZGIVZBODQ5GCDDCZP6RGHEZAGKAFNKLE5INLGX6B5'
            }
        ]
    },
    {
        label: 'More',
        description: 'The code and who built it.',
        links: [
            {
                label: 'Repo',
                href: 'https://github.com/rfacuuu/trato'
            },
            {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/nfacundoromero'
            }
        ]
    }
];
/* Las cuatro features en el ChromaGrid. Los colores salen de la paleta de Trato:
   violeta #994dff, glow #8935f7 y lila #ecc7ff, nada de los hex del demo. */ const CHROMA_ITEMS = [
    {
        image: `${base}/landing/features/feature-contract.jpg`,
        title: 'Contract on Stellar',
        subtitle: 'Soroban, the split in basis points that add up to 10,000.',
        accent: '#994dff',
        borderColor: '#8935f7'
    },
    {
        image: `${base}/landing/features/feature-link.jpg`,
        title: 'No account for the client',
        subtitle: 'Open the link, sign a payment, leave with the receipt.',
        accent: '#994dff',
        borderColor: '#8935f7'
    },
    {
        image: `${base}/landing/features/feature-receipt.jpg`,
        title: 'Verifiable receipt',
        subtitle: 'Every payment leaves its transaction and its QR behind.',
        accent: '#994dff',
        borderColor: '#8935f7'
    },
    {
        image: `${base}/landing/features/feature-tests.jpg`,
        title: '36 tests',
        subtitle: 'Contract and vault, with CI on every push.',
        accent: '#994dff',
        borderColor: '#8935f7'
    }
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                className: "lp-nav",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__default__export__2, {
                    logo: `${base}/brand/trato-lockup-blanco.svg`,
                    logoAlt: "Trato",
                    items: NAV_ITEMS,
                    cta: {
                        label: 'Enter the app',
                        href: `${base}/proyectos/`
                    },
                    cardEffect: "fade",
                    openOn: "click",
                    surface: "solid",
                    stagger: 0.12,
                    bounce: 0,
                    menuLabel: false,
                    speed: 1,
                    cardHeight: 176,
                    maxWidth: 800,
                    intro: true
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
                className: "lp-hero",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                        className: "hero-swarm",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__default__export__6, {
                            count: 50,
                            size: 1.6,
                            spread: 80,
                            swirl: 0.24,
                            clickEffect: "burst"
                        })
                    }),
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
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__default__export__5, {
                                    color: "#7c3aed",
                                    trailColor: "#a855f7",
                                    duration: 4,
                                    direction: "clockwise",
                                    stars: 1,
                                    trailLength: 0.3,
                                    thickness: 1,
                                    radius: 12,
                                    glow: 0.6,
                                    hover: "lap",
                                    sparkle: false,
                                    clickPulse: true,
                                    theme: "dark",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                        className: "btn",
                                        href: `${base}/proyectos/`,
                                        children: "Enter the app"
                                    })
                                })
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("section", {
                className: "electrico",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                    style: {
                        width: '100%',
                        height: '480px',
                        position: 'relative'
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__default__export__3, {
                        src: `${base}/brand/trato-simbolo.svg`,
                        color: "#ecc7ff",
                        glowColor: "#8935f7",
                        scale: 0.6,
                        strands: 4,
                        bend: 0.45,
                        crackle: 1.5,
                        arcs: 0.75,
                        speed: 2.5,
                        interactive: true,
                        intensity: 1,
                        glow: 1.1,
                        thickness: 1.5,
                        flicker: 0.6,
                        fill: 0,
                        cursorIntensity: 1.55,
                        cursorRadius: 100
                    })
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
                className: "pasos",
                id: "steps",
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
                className: "adentro",
                id: "inside",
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__default__export__4, {
                        items: CHROMA_ITEMS,
                        columns: 4,
                        minCardWidth: 180,
                        gap: 12,
                        radius: 260,
                        aspectRatio: "1 / 1",
                        cardRadius: 22,
                        showInfo: true,
                        frame: false,
                        softness: 0.6,
                        damping: 0.45,
                        fadeOut: 0.6,
                        grayscale: 0,
                        dim: 0.12,
                        glow: 0.5,
                        borderGlow: 1,
                        reveal: "card"
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
                className: "contratos",
                id: "contracts",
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                        className: "pie-veil",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__default__export__7, {
                            color: "#6b12ff",
                            speed: 0.5,
                            scale: 1,
                            rotation: 0,
                            flow: 1,
                            warp: 0,
                            variation: 0,
                            sheen: 0,
                            glow: 0.4,
                            brightness: 1,
                            grain: 0.03,
                            quality: 0.5,
                            fade: 0,
                            opacity: 1,
                            mouseInteraction: true,
                            mouseStrength: 1,
                            intro: true,
                            lightMode: false
                        })
                    }),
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