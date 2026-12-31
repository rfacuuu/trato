(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,63275,83920, 
15923, 
68514, 
44573, 
49404, 
39386, 
16343, 
72590, 
47507, 
81296, 
75554, 
11485, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/MultiValueAnimation.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__63074__ = __turbopack_context__.i(63074);
var __TURBOPACK__imported__module__96173__ = __turbopack_context__.i(96173);
var __TURBOPACK__imported__module__44618__ = __turbopack_context__.i(44618);
var __TURBOPACK__imported__module__31063__ = __turbopack_context__.i(31063);
var __TURBOPACK__imported__module__14229__ = __turbopack_context__.i(14229);
var __TURBOPACK__imported__module__29462__ = __turbopack_context__.i(29462);
var __TURBOPACK__imported__module__69308__ = __turbopack_context__.i(69308);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/track.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__76959__ = __turbopack_context__.i(76959);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/utils/mix/index.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/utils/mix/complex.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__65566__ = __turbopack_context__.i(65566);
var __TURBOPACK__imported__module__19928__ = __turbopack_context__.i(19928);
var __TURBOPACK__imported__module__79444__ = __turbopack_context__.i(79444);
var __TURBOPACK__imported__module__69577__ = __turbopack_context__.i(69577);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/utils/mix/color.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__65566__1 = __TURBOPACK__imported__module__65566__;
var __TURBOPACK__imported__module__79444__1 = __TURBOPACK__imported__module__79444__;
var __TURBOPACK__imported__module__48393__ = __turbopack_context__.i(48393);
var __TURBOPACK__imported__module__66820__ = __turbopack_context__.i(66820);
var __TURBOPACK__imported__module__8618__ = __turbopack_context__.i(8618);
var __TURBOPACK__imported__module__706__ = __turbopack_context__.i(706);
;
;
;
;
;
;
// Linear color space blending
// Explained https://www.youtube.com/watch?v=LKnqECcg6Gw
// Demonstrated http://codepen.io/osublake/pen/xGVVaN
const mixLinearColor = (from, to, v)=>{
    const fromExpo = from * from;
    const expo = v * (to * to - fromExpo) + fromExpo;
    return expo < 0 ? 0 : Math.sqrt(expo);
};
function asRGBA(value) {
    if (__TURBOPACK__imported__module__79444__1["f"].test(value)) {
        const parsed = __TURBOPACK__imported__module__79444__1["f"].parse(value);
        return "hue" in parsed ? (0, __TURBOPACK__imported__module__48393__["f"])(parsed) : parsed;
    }
    ("TURBOPACK compile-time value", "production") !== "production" && (0, __TURBOPACK__imported__module__65566__1["w"])(false, `'${value}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable");
}
const mixColor = (from, to)=>{
    const fromRGBA = asRGBA(from);
    const toRGBA = asRGBA(to);
    if (!fromRGBA || !toRGBA) {
        return (0, __TURBOPACK__imported__module__8618__["f"])(from, to);
    }
    const blended = {
        ...fromRGBA
    };
    return (v)=>{
        blended.red = mixLinearColor(fromRGBA.red, toRGBA.red, v);
        blended.green = mixLinearColor(fromRGBA.green, toRGBA.green, v);
        blended.blue = mixLinearColor(fromRGBA.blue, toRGBA.blue, v);
        blended.alpha = (0, __TURBOPACK__imported__module__706__["u"])(fromRGBA.alpha, toRGBA.alpha, v);
        return (0, __TURBOPACK__imported__module__66820__["j"])(blended);
    };
};
;
var __TURBOPACK__imported__module__8618__1 = __TURBOPACK__imported__module__8618__;
var __TURBOPACK__imported__module__706__1 = __TURBOPACK__imported__module__706__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/utils/mix/visibility.mjs [app-client] (ecmascript)
;
const invisibleValues = new Set([
    "none",
    "hidden"
]);
/**
 * Returns a function that, when provided a progress value between 0 and 1,
 * will return the "none" or "hidden" string only when the progress is that of
 * the origin or target.
 */ function mixVisibility(origin, target) {
    if (invisibleValues.has(origin)) {
        return (p)=>p <= 0 ? origin : target;
    } else {
        return (p)=>p >= 1 ? target : origin;
    }
}
;
;
;
;
;
;
;
;
;
function getMixer(a) {
    if (typeof a === "number") {
        return __TURBOPACK__imported__module__706__1["B"];
    } else if (typeof a === "string") {
        return (0, __TURBOPACK__imported__module__19928__["u"])(a) ? __TURBOPACK__imported__module__8618__1["f"] : __TURBOPACK__imported__module__79444__["f"].test(a) ? mixColor : mixComplex;
    } else if (Array.isArray(a)) {
        return mixArray;
    } else if (typeof a === "object") {
        return __TURBOPACK__imported__module__79444__["f"].test(a) ? mixColor : mixObject;
    }
    return __TURBOPACK__imported__module__8618__1["f"];
}
function mixArray(a, b) {
    const output = [
        ...a
    ];
    const numValues = output.length;
    const blendValue = a.map((v, i)=>getMixer(v)(v, b[i]));
    return (p)=>{
        for(let i = 0; i < numValues; i++){
            output[i] = blendValue[i](p);
        }
        return output;
    };
}
function mixObject(a, b) {
    const output = {
        ...a,
        ...b
    };
    const blendValue = {};
    for(const key in output){
        if (a[key] !== undefined && b[key] !== undefined) {
            blendValue[key] = getMixer(a[key])(a[key], b[key]);
        }
    }
    return (v)=>{
        for(const key in blendValue){
            output[key] = blendValue[key](v);
        }
        return output;
    };
}
const mixComplex = (origin, target)=>{
    const { values } = (0, __TURBOPACK__imported__module__69577__["L"])(origin);
    const { values: targetValues, split } = (0, __TURBOPACK__imported__module__69577__["L"])(target);
    /**
     * Pair each target value with the next origin value of the same type:
     * numbers with numbers, colors with colors, variables with variables.
     */ const byType = {
        number: [],
        object: [],
        string: []
    };
    values.reverse().forEach((value)=>byType[typeof value].push(value));
    const originValues = targetValues.map((value)=>byType[typeof value].pop());
    if (// Only numbers can be left without a pair, and only in the origin
    !byType.object.length && !byType.string.length && !originValues.includes(undefined)) {
        if (!values.length && !targetValues.length && (invisibleValues.has(origin) || invisibleValues.has(target))) {
            return mixVisibility(origin, target);
        }
        const mixers = targetValues.map((value, i)=>(typeof value === "number" ? __TURBOPACK__imported__module__706__1["V"] : typeof value === "string" ? __TURBOPACK__imported__module__8618__1["f"] : mixColor)(originValues[i], value));
        return (p)=>{
            let output = split[0];
            for(let i = 0; i < mixers.length; i++){
                output += mixers[i](p) + split[i + 1];
            }
            return output;
        };
    } else {
        ("TURBOPACK compile-time value", "production") !== "production" && (0, __TURBOPACK__imported__module__65566__["w"])(true, `Complex values '${origin}' and '${target}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different");
        return (0, __TURBOPACK__imported__module__8618__1["f"])(origin, target);
    }
};
;
var __TURBOPACK__imported__module__60720__ = __turbopack_context__.i(60720);
var __TURBOPACK__imported__module__706__2 = __TURBOPACK__imported__module__706__;
;
;
;
/**
 * A single number with an optional unit, e.g. "50%", "-10px", ".5em".
 * Exponents don't match, so they fall through to the complex mixer.
 */ const unitValue = /^-?(?:\d+(?:\.\d*)?|\.\d+)([a-z%]*)$/iu;
/**
 * Most CSS values Motion mixes are a single number with a unit. Mixing
 * these directly produces the same output as the complex mixer
 * ("25%", "0.33333px") without tokenising both strings.
 */ function mixUnit(from, to) {
    const target = unitValue.test(from) && unitValue.exec(to);
    if (target) {
        const a = parseFloat(from);
        const b = parseFloat(to);
        const unit = target[1];
        return (p)=>(0, __TURBOPACK__imported__module__60720__["f"])((0, __TURBOPACK__imported__module__706__2["u"])(a, b, p)) + unit;
    }
}
/**
 * The last few pairs of strings and their mixers. Elements that animate
 * together often animate between the same strings, and a string's mixer keeps
 * nothing between calls, so they can share one.
 */ const recentMixers = [];
let nextMixer = 0;
function mix(from, to, p) {
    if (typeof from === "number" && typeof to === "number" && typeof p === "number") {
        return (0, __TURBOPACK__imported__module__706__2["u"])(from, to, p);
    }
    if (typeof from === "string" && typeof to === "string") {
        const mixer = mixUnit(from, to);
        if (mixer) return mixer;
        let recent = recentMixers.find((r)=>r.from === from && r.to === to);
        if (!recent) {
            recent = {
                from,
                to,
                mixer: getMixer(from)(from, to)
            };
            recentMixers[nextMixer++ % 4] = recent;
        }
        return recent.mixer;
    }
    return getMixer(from)(from, to);
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__93544__ = __turbopack_context__.i(93544);
var __TURBOPACK__imported__module__32943__ = __turbopack_context__.i(32943);
var __TURBOPACK__imported__module__37025__ = __turbopack_context__.i(37025);
var __TURBOPACK__imported__module__46791__ = __turbopack_context__.i(46791);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/utils/interpolate.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__65566__2 = __TURBOPACK__imported__module__65566__;
var __TURBOPACK__imported__module__76959__1 = __TURBOPACK__imported__module__76959__;
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/progress.mjs [app-client] (ecmascript)
;
/*
  Progress within given range

  Given a lower limit and an upper limit, we return the progress
  (expressed as a number 0-1) represented by the given value, and
  limit that progress to within 0-1.
*/ /*#__NO_SIDE_EFFECTS__*/ const progress = (from, to, value)=>{
    const range = to - from;
    return range ? (value - from) / range : 1;
};
;
__turbopack_context__.s([
    "f",
    0,
    progress
], 83920);
var __TURBOPACK__imported__module__46791__1 = __TURBOPACK__imported__module__46791__;
;
;
/**
 * Outside the loop that calls it, so a mixer without easing doesn't
 * allocate a scope for this closure.
 */ const easeMixer = (mixer, easing)=>(p)=>mixer(easing(p));
function createMixers(output, ease, customMixer) {
    const mixers = [];
    const mixerFactory = __TURBOPACK__imported__module__46791__1["f"].mix || mix;
    const numMixers = output.length - 1;
    for(let i = 0; i < numMixers; i++){
        const mixer = customMixer?.(output[i], output[i + 1]) || mixerFactory(output[i], output[i + 1]);
        const easing = Array.isArray(ease) ? ease[i] : ease;
        mixers.push(easing ? easeMixer(mixer, easing) : mixer);
    }
    return mixers;
}
/**
 * Create a function that maps from a numerical input array to a generic output array.
 *
 * Accepts:
 *   - Numbers
 *   - Colors (hex, hsl, hsla, rgb, rgba)
 *   - Complex (combinations of one or more numbers or strings)
 *
 * ```jsx
 * const mixColor = interpolate([0, 1], ['#fff', '#000'])
 *
 * mixColor(0.5) // 'rgba(128, 128, 128, 1)'
 * ```
 *
 * TODO Revisit this approach once we've moved to data models for values,
 * probably not needed to pregenerate mixer functions.
 *
 * @public
 */ function interpolate(input, output, { clamp: isClamp = true, ease, mixer } = {}) {
    const inputLength = input.length;
    ("TURBOPACK compile-time value", "production") !== "production" && (0, __TURBOPACK__imported__module__65566__2["k"])(inputLength === output.length, "Both input and output ranges must be the same length", "range-length");
    /**
     * If we're only provided a single input, we can just make a function
     * that returns the output.
     */ if (inputLength === 1) return ()=>output[0];
    if (inputLength === 2 && output[0] === output[1]) return ()=>output[1];
    const isZeroDeltaRange = input[0] === input[1];
    // If input runs highest -> lowest, reverse both arrays
    if (input[0] > input[inputLength - 1]) {
        input = [
            ...input
        ].reverse();
        output = [
            ...output
        ].reverse();
    }
    const mixers = createMixers(output, ease, mixer);
    const numMixers = mixers.length;
    return (v)=>{
        if (isClamp) v = (0, __TURBOPACK__imported__module__76959__1["f"])(input[0], input[inputLength - 1], v);
        if (isZeroDeltaRange && v < input[0]) return output[0];
        let i = 0;
        if (numMixers > 1) {
            for(; i < inputLength - 2; i++){
                if (v < input[i + 1]) break;
            }
        }
        return mixers[i](progress(input[i], input[i + 1], v));
    };
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs [app-client] (ecmascript)
;
function defaultOffset(arr) {
    const offset = [
        0
    ];
    const remaining = arr.length - 1;
    /**
     * The same offsets as fillOffset(offset, remaining) makes from [0].
     */ for(let i = 1; i <= remaining; i++)offset.push(i / remaining);
    return offset;
}
;
__turbopack_context__.s([
    "f",
    0,
    defaultOffset
], 15923);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs [app-client] (ecmascript)
;
function convertOffsetToTimes(offset, duration) {
    return offset.map((o)=>o * duration);
}
;
;
;
;
;
;
function defaultEasing(values, easing) {
    return values.map(()=>easing || __TURBOPACK__imported__module__37025__["H"]).splice(0, values.length - 1);
}
function keyframes(options) {
    return createKeyframes(options, mix, interpolate);
}
/**
 * Followers give us exactly two numbers. Supplying just a numeric mixer
 * keeps the CSS mixers and multi-segment interpolation out of their bundle.
 */ function createKeyframes({ duration = 300, keyframes: keyframeValues, times, ease = "easeInOut", mixer: transitionMixer }, createMixer, interpolateValues) {
    /**
     * A mixer only blends values that aren't numbers. Numbers blend as
     * usual, as they do in springs, and so do the progress animations
     * behind layout and path animations, which take the same transition.
     */ const customMixer = typeof keyframeValues[0] === "number" ? undefined : transitionMixer;
    /**
     * Easing functions can be externally defined as strings. Here we convert them
     * into actual functions.
     */ const easingFunctions = (0, __TURBOPACK__imported__module__93544__["f"])(ease) ? ease.map(__TURBOPACK__imported__module__32943__["f"]) : (0, __TURBOPACK__imported__module__32943__["f"])(ease) || __TURBOPACK__imported__module__37025__["H"];
    /**
     * This is the Iterator-spec return value. We ensure it's mutable rather than using a generator
     * to reduce GC during animation.
     */ const state = {
        done: false,
        value: keyframeValues[0]
    };
    /**
     * Two keyframes, or keyframes that hold, move once, then hold, as each
     * value of a sequence does, ease and mix only the pair that moves.
     */ let span = interpolateValues ? -1 : 0;
    if (interpolateValues && !customMixer) {
        for(let i = 1; i < keyframeValues.length; i++){
            if (keyframeValues[i] !== keyframeValues[i - 1]) {
                if (span >= 0) {
                    span = -2;
                    break;
                }
                span = i - 1;
            }
        }
    }
    /**
     * Only use the provided offsets if they're the correct length
     * TODO Maybe we should warn here if there's a length mismatch
     */ const offsets = times && times.length === keyframeValues.length ? times : defaultOffset(keyframeValues);
    if (span >= 0 || !interpolateValues) {
        const from = offsets[span] * duration;
        const to = offsets[span + 1] * duration;
        const origin = keyframeValues[span];
        const target = keyframeValues[span + 1];
        const ease = Array.isArray(easingFunctions) ? easingFunctions[span] : easingFunctions;
        const mixer = (__TURBOPACK__imported__module__46791__["f"].mix || createMixer)(origin, target);
        const last = keyframeValues.length - 2;
        return {
            calculatedDuration: duration,
            next: (t)=>{
                /**
                 * Held keyframes either side of the move are mixed as
                 * interpolate() mixes them, so colours keep its format.
                 */ state.value = span && t < from ? mixer(0) : span < last && (t >= to || !duration) ? typeof target === "number" ? target : mixer(1) : mixer(ease(t >= to || !duration ? 1 : t <= from ? 0 : (t - from) / (to - from)));
                state.done = t >= duration;
                return state;
            }
        };
    }
    /**
     * Create a times array based on the provided 0-1 offsets
     */ const absoluteTimes = convertOffsetToTimes(offsets, duration);
    const mapTimeToKeyframe = interpolateValues(absoluteTimes, keyframeValues, {
        ease: Array.isArray(easingFunctions) ? easingFunctions : defaultEasing(keyframeValues, easingFunctions),
        mixer: customMixer
    });
    return {
        calculatedDuration: duration,
        next: (t)=>{
            state.value = mapTimeToKeyframe(t);
            state.done = t >= duration;
            return state;
        }
    };
}
;
__turbopack_context__.s([
    "f",
    0,
    keyframes
], 68514);
var __TURBOPACK__imported__module__66857__ = __turbopack_context__.i(66857);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__29462__1 = __TURBOPACK__imported__module__29462__;
var __TURBOPACK__imported__module__28409__ = __turbopack_context__.i(28409);
;
;
const transitionTypeMap = {
    decay: __TURBOPACK__imported__module__29462__1["f"],
    inertia: __TURBOPACK__imported__module__29462__1["f"],
    spring: __TURBOPACK__imported__module__28409__["y"]
};
function replaceTransitionType(transition, tween) {
    const { type } = transition;
    if (typeof type === "string") {
        transition.type = type === "tween" || type === "keyframes" ? tween : transitionTypeMap[type];
    }
}
;
__turbopack_context__.s([
    "f",
    0,
    replaceTransitionType
], 44573);
;
;
;
;
;
function initTrack(track, /**
 * Whether a tween's generator can wait until it's first sampled, as
 * when WAAPI plays it. Its durations are its options'.
 */ isLazy) {
    const { options } = track;
    replaceTransitionType(options, keyframes);
    const { type, repeat = 0, repeatDelay = 0, repeatType, velocity = 0 } = options;
    let { keyframes: keyframes$1 } = options;
    const generatorFactory = type || keyframes;
    if (isLazy && generatorFactory === keyframes && repeatType !== "mirror") {
        setDurations(track, options.duration ?? 300, repeat, repeatDelay);
        track.generator = undefined;
        track.mixKeyframes = undefined;
        return;
    }
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    /**
     * This runs again when a spring is flattened to attach it to a
     * timeline, and the keyframes generator blends values itself.
     */ track.mixKeyframes = undefined;
    if (generatorFactory !== keyframes && typeof keyframes$1[0] !== "number") {
        const mixer = options.mixer?.(keyframes$1[0], keyframes$1[1]) || mix(keyframes$1[0], keyframes$1[1]);
        track.mixKeyframes = (t)=>mixer(t / 100);
        keyframes$1 = [
            0,
            100
        ];
    }
    const generator = generatorFactory(keyframes$1 === options.keyframes ? options : {
        ...options,
        keyframes: keyframes$1
    });
    /**
     * A mirror repeat ping pongs between this generator and one that
     * outputs the mirrored (not reversed) animation.
     */ if (repeatType === "mirror") {
        track.mirroredGenerator = generatorFactory({
            ...options,
            keyframes: [
                ...keyframes$1
            ].reverse(),
            velocity: -velocity
        });
    }
    /**
     * A generator without a duration (a spring with repeats) has one
     * worked out here and cached on it.
     */ if (generator.calculatedDuration === null) {
        generator.calculatedDuration = (0, __TURBOPACK__imported__module__66857__["y"])(generator);
    }
    setDurations(track, generator.calculatedDuration, repeat, repeatDelay);
    track.generator = generator;
}
function setDurations(track, calculatedDuration, repeat, repeatDelay) {
    track.calculatedDuration = calculatedDuration;
    track.resolvedDuration = calculatedDuration + repeatDelay;
    track.totalDuration = track.resolvedDuration * (repeat + 1) - repeatDelay;
}
/**
 * The track's state `currentTime` ms after its delay.
 */ function generateTrack(track, currentTime, isInDelayPhase) {
    const { generator, totalDuration, mixKeyframes, mirroredGenerator, resolvedDuration } = track;
    const { keyframes: keyframes1, repeat, repeatType, repeatDelay } = track.options;
    if (isInDelayPhase) {
        const state = track.delayState || (track.delayState = {
            done: false,
            value: undefined
        });
        state.value = keyframes1[0];
        return state;
    }
    let elapsed = currentTime;
    let frameGenerator = generator;
    if (repeat) {
        /**
         * Progress through all iterations, so 2.5 is midway through the
         * third.
         */ const progress = Math.min(currentTime, totalDuration) / resolvedDuration;
        let currentIteration = Math.floor(progress);
        let iterationProgress = progress % 1.0;
        /**
         * If iteration progress is 1 we count that as the end
         * of the previous iteration.
         */ if (!iterationProgress && progress >= 1) {
            iterationProgress = 1;
        }
        iterationProgress === 1 && currentIteration--;
        currentIteration = Math.min(currentIteration, repeat + 1);
        if (currentIteration % 2) {
            if (repeatType === "reverse") {
                iterationProgress = 1 - iterationProgress;
                if (repeatDelay) {
                    iterationProgress -= repeatDelay / resolvedDuration;
                }
            } else if (repeatType === "mirror") {
                frameGenerator = mirroredGenerator;
            }
        }
        elapsed = (0, __TURBOPACK__imported__module__76959__["f"])(0, 1, iterationProgress) * resolvedDuration;
    }
    const state = frameGenerator.next(elapsed);
    if (mixKeyframes) {
        state.value = mixKeyframes(state.value);
    }
    return state;
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__46791__2 = __TURBOPACK__imported__module__46791__;
;
/**
 * If an animation's keyframes resolve, or its first frame renders, more than
 * this long after its start time, it starts from then instead. While we prefer
 * to "start" an animation as soon as it's triggered, this avoids a visual jump
 * into it after main thread work.
 *
 * Manual timing steps frames by however long it likes, so never lags.
 */ const MAX_START_DELAY = 40;
const resolveStartTime = (startTime, now)=>now - startTime > MAX_START_DELAY && !__TURBOPACK__imported__module__46791__2["f"].useManualTiming ? now : startTime;
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__48940__ = __turbopack_context__.i(48940);
var __TURBOPACK__imported__module__96173__1 = __TURBOPACK__imported__module__96173__;
;
;
function baseRecord(kind, animation) {
    return {
        kind,
        animation,
        timestamp: __TURBOPACK__imported__module__96173__1["f"].now(),
        frameTimestamp: __TURBOPACK__imported__module__48940__["f"].timestamp,
        frameIsProcessing: __TURBOPACK__imported__module__48940__["f"].isProcessing
    };
}
/**
 * Whether an inspector is listening.
 */ const isInspected = ()=>Boolean(globalThis.__MOTION_INSPECT__);
/**
 * Notify an optional inspector without adding a public Motion API.
 *
 * The record is a raw firehose: the live animation handle, the concrete
 * animation's internal options object untouched (timing fields in
 * internal milliseconds, name/keyframes/element/motionValue still
 * attached), a timestamp and the raw frameloop state at notify time.
 * All interpretation belongs to the consumer behind
 * globalThis.__MOTION_INSPECT__.
 */ function notifyAnimationStart(animation, options, transition) {
    const notify = globalThis.__MOTION_INSPECT__;
    if (!notify) return;
    try {
        notify({
            ...baseRecord("animation-start", animation),
            options: transition ? {
                ...options,
                ...transition
            } : options
        });
    } catch  {}
}
/**
 * Layout animations drive a projection node's progress rather than a
 * property, so the record forwards the live node itself: it carries the
 * DOM instance, the layout options (layoutId) and the progress handle.
 * Fired inside the frame.update that starts the animation, so nodes
 * animating in the same layout commit share frameTimestamp.
 */ function notifyLayoutAnimationStart(animation, node) {
    const notify = globalThis.__MOTION_INSPECT__;
    if (!notify) return;
    try {
        notify({
            ...baseRecord("layout-animation-start", animation),
            node
        });
    } catch  {}
}
;
__turbopack_context__.s([
    "H",
    0,
    notifyAnimationStart,
    "U",
    0,
    notifyLayoutAnimationStart,
    "W",
    0,
    isInspected
], 49404);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs [app-client] (ecmascript)
;
class WithPromise {
    constructor(){
        this.isResolved = false;
    }
    get finished() {
        return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((resolve)=>{
            this._resolve = resolve;
        }));
    }
    /** @internal */ updateFinished() {
        this._finished = this._resolve = undefined;
        this.isResolved = false;
    }
    /** @internal */ notifyFinished() {
        this.isResolved = true;
        this._resolve?.();
    }
    /**
     * Allows the animation to be awaited.
     *
     * @deprecated Use `finished` instead.
     */ then(onResolve, onReject) {
        return this.finished.then(onResolve, onReject);
    }
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs [app-client] (ecmascript) <locals>
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/transforms/registry.mjs [app-client] (ecmascript)
;
const transformGroups = new WeakMap();
/**
 * Set to markRepaint when the first transform could be held, so a
 * renderer can count repaints without importing the frame loop.
 */ const repaintHook = {};
;
__turbopack_context__.s([
    "Q",
    0,
    transformGroups,
    "a",
    0,
    repaintHook
], 39386);
var __TURBOPACK__imported__module__87022__ = __turbopack_context__.i(87022);
var __TURBOPACK__imported__module__48940__1 = __TURBOPACK__imported__module__48940__;
;
;
;
;
/**
 * Those running on the compositor now, and how many. Layout animations
 * share their layer budget with these.
 */ const accelerated = new Set();
let compositorLayers = 0;
const setCompositorLayer = (layer, isLayer)=>{
    isLayer ? accelerated.add(layer) : accelerated.delete(layer);
    compositorLayers = accelerated.size;
};
/**
 * An element repainted every frame by a style animating on the main thread
 * is rastered again every frame. With a compositor layer for its
 * transforms, each element is rastered on its own; without, they're
 * rastered together. From this many, a layout animation gives one that
 * repaints no layer of its own.
 */ const repaintLimit = 6;
let repainted = new Map();
let repainting = new Map();
const isMany = (elements)=>elements.size >= repaintLimit;
const isHeavy = ()=>isMany(repainting) || isMany(repainted);
/**
 * Whether an element is one of too many repainting elements.
 */ const isRepainting = (element)=>isMany(repainting) && repainting.has(element) || isMany(repainted) && repainted.has(element);
/**
 * The transforms held on the main thread while too many elements repaint.
 */ const held = new Set();
/**
 * Held transforms are only smoother than the compositor's while the main
 * thread gets to render them. So while too many elements repaint, the
 * time between frames is compared with the shortest it has been, which is
 * about a frame of the display, and the time the main thread was busy
 * between frames is split in three: Motion's frame, the browser rendering
 * it (a message posted from a frame is read once it has rendered), and
 * the rest, which is other scripts. A timer that keeps being set finds
 * the total, from how late it runs.
 *
 * If frames are long and other scripts are part of why, transforms are
 * smoother on the compositor. If only rendering is slow, they stay: the
 * main thread still renders elements that repaint together faster than
 * the compositor does apart.
 */ let interval = 1000 / 60;
let average = interval;
let others = 0;
let work = 0;
let lastTime = 0;
let frameEnd = 0;
let workTime = 0;
let busyTime = 0;
let probeTime = 0;
let port;
/**
 * Requested after a frame, so it's the last callback of the next: any
 * that run after Motion's are other scripts, not rendering.
 */ const endFrame = ()=>frameEnd = performance.now();
const probeDelay = 4;
const probe = ()=>{
    const now = performance.now();
    /**
     * Frames stop in a hidden tab, and timers run late there whatever
     * the main thread does.
     */ if (!lastTime || now - frameEnd > 500) return probeTime = 0;
    busyTime += Math.max(now - probeTime - probeDelay - 1, 0);
    probeTime = now;
    setTimeout(probe, probeDelay);
};
/**
 * With up to this many elements repainting, a compositor keeps transforms
 * at the display's rate, and no script can block it. So only more than
 * this holds transforms on the main thread. A phone's compositor draws
 * fewer than a computer's, and past `max` not at the display's rate at
 * all.
 *
 * That's every transform, not only those of the elements that repaint. A
 * layer that moves over an element makes the browser give that element a
 * layer too, so one that repaints is rastered on its own again.
 */ const layerLimits = {
    computer: 2000,
    touch: 100,
    max: 500
};
let touch;
const isTouch = ()=>typeof matchMedia !== "undefined" && (touch || (touch = matchMedia("(pointer:coarse)"))).matches;
const isOver = (limit)=>Math.max(repainting.size, repainted.size) > limit;
const isOverLimit = ()=>isOver(isTouch() ? layerLimits.touch : layerLimits.computer);
/**
 * The more of them a phone's compositor has to draw, the longer other
 * scripts have to block the main thread before it's the faster of the
 * two: past `max` more than a frame, and past twice that it never is.
 */ const isBlocked = (by)=>average > interval * by && others > (isOver(layerLimits.max) && isTouch() ? isOver(layerLimits.max * 2) ? Infinity : interval : Math.max(interval, work) / 4);
/**
 * Whether transforms are on the compositor because the main thread is
 * blocked, and how many frames it has to be free for before they return
 * to it. That doubles each time they do, so work that comes and goes
 * can't move them back and forth every second.
 */ let isAway = false;
let wait = 0;
let calm = 0;
let calmFrames = 30;
const release = (layer)=>layer.schedule(true);
const move = (away)=>{
    isAway = away;
    wait = 12;
    calm = 0;
    if (away) {
        held.forEach(release);
        held.clear();
    } else {
        accelerated.forEach(holdLayer);
    }
};
const judge = ()=>{
    const { timestamp } = __TURBOPACK__imported__module__48940__1["f"];
    /**
     * A frame long after the last is the first since the tab was hidden.
     */ if (lastTime && timestamp - lastTime < 500) {
        average += (Math.min(timestamp - lastTime, 100) - average) * 0.1;
        others += (Math.max(busyTime - workTime, 0) - others) * 0.1;
        work += (workTime - work) * 0.1;
        interval = Math.max(4, Math.min(interval, average));
    }
    lastTime = timestamp;
    busyTime = 0;
    /**
     * Until the message is read, the frame's work is only Motion's.
     */ workTime = (frameEnd = performance.now()) - timestamp;
    if (!port && typeof MessageChannel !== "undefined" && typeof requestAnimationFrame !== "undefined") {
        const channel = new MessageChannel();
        port = channel.port2;
        channel.port1.onmessage = ()=>{
            workTime += performance.now() - frameEnd;
            requestAnimationFrame(endFrame);
        };
    }
    if (!probeTime) {
        probeTime = frameEnd;
        setTimeout(probe, probeDelay);
    }
    port?.postMessage(0);
    if (wait && --wait) return;
    if (!isAway) {
        isBlocked(1.25) ? move(true) : accelerated.forEach(holdLayer);
    } else if (isBlocked(1.1)) {
        calm = 0;
    } else if (++calm >= calmFrames) {
        calmFrames *= 2;
        move(false);
    }
};
/**
 * Whether a transform should stay on the main thread because too many
 * elements repaint. It's told when they stop.
 */ const holdTransforms = (layer)=>!!(repaintHook.mark = markRepaint) && isHeavy() && !isAway && isOverLimit() && !!held.add(layer);
const holdLayer = (layer)=>layer.isScrolling || holdTransforms(layer) && layer.demote(true);
/**
 * A transform that ended while it was held has nothing to return to the
 * compositor. Forgotten, it doesn't keep its element for as long as the
 * others repaint.
 */ const forgetLayer = (layer)=>held.delete(layer);
const nextFrame = ()=>{
    repainted = repainting;
    repainting = new Map();
    /**
     * A value that's still animating repaints its element again, if not
     * on this frame: a colour near its target is a new value only every
     * few frames. So its element still counts, rather than transforms
     * moving to the compositor and back between changes.
     */ repainted.forEach((value, element)=>value?.animation?.state === "running" && repainting.set(element, value));
    /**
     * Transforms held on the main thread move back to the compositor when
     * the elements no longer repaint, or are no longer too many. Nothing
     * is measured until they are again.
     */ if (isHeavy() && isOverLimit()) {
        judge();
    } else {
        move(true);
        isAway = false;
        wait = lastTime = others = work = 0;
        average = interval = 1000 / 60;
        calmFrames = 30;
    }
    repainted.size ? __TURBOPACK__imported__module__87022__["y"].postRender(nextFrame) : lastTime = 0;
};
/**
 * Note that an element repaints this frame, for a value if it's given.
 */ const markRepaint = (element, value)=>{
    if (repainting.has(element)) {
        value && repainting.set(element, value);
        return;
    }
    repainting.size || __TURBOPACK__imported__module__87022__["y"].postRender(nextFrame);
    repainting.set(element, value);
};
;
__turbopack_context__.s([
    "C",
    0,
    isRepainting,
    "D",
    0,
    holdTransforms,
    "O",
    ()=>compositorLayers,
    "o",
    0,
    forgetLayer,
    "x",
    0,
    setCompositorLayer
], 16343);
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
 * One value of a MultiValueAnimation. It's the value's animation (what the motion value
 * holds and stops) and keeps what it takes to sample the value at the
 * animation's time. It has no clock of its own: a control of one value
 * controls the shared animation.
 */ class ValueTrack extends WithPromise {
    constructor(parent, options, value, plan, /** @internal */ onDone){
        super();
        this.parent = parent;
        this.options = options;
        this.value = value;
        this.plan = plan;
        this.onDone = onDone;
        this.name = options.name;
        this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0;
        this.stop = ()=>stopTrack(this);
    }
    /**
     * Set the value, and call the transition's onUpdate.
     */ update(latest) {
        this.value.set(latest);
        this.plan.transition.onUpdate?.(latest);
    }
    /**
     * Keyframes are resolved: work out the generator and durations.
     */ init() {
        this.resolver = undefined;
        if (this.isStopped) return;
        this.isReady = true;
        /**
         * Before its type is replaced with its generator.
         */ if (this.composition) {
            this.canAccelerate = this.composition.canAccelerate(this.options);
        }
        initTrack(this, this.canAccelerate);
        this.parent.onTrackReady(this);
        this.composition && this.parent.state === "running" && joinTrack(this);
    }
    /**
     * Its time in ms, delay included: the shared clock's, or where a
     * native scroll timeline has it.
     */ at(timestamp) {
        return (this.scrollTimeline && this.group?.scrollTime(this)) ?? timeOf(this.parent, this, at(this.parent, timestamp));
    }
    sampleAt(timestamp, resolved) {
        return this.sampleTime(this.at(timestamp), resolved);
    }
    /**
     * Its value at a time in ms, delay included. Past its end that's its
     * final keyframe, unless `sampled`, which reads its generator there
     * too.
     */ sampleTime(t, resolved, sampled) {
        this.generator || initTrack(this);
        const { options, totalDuration } = this;
        t -= options.delay || 0;
        return !sampled && t >= totalDuration && options.type !== __TURBOPACK__imported__module__29462__["f"] ? (0, __TURBOPACK__imported__module__14229__["f"])(options.keyframes, options, resolved ? undefined : options.finalKeyframe) : generateTrack(this, Math.max(t, 0), t < 0).value;
    }
    /**
     * Whether its group runs it on the compositor.
     */ isAccelerated() {
        const { group } = this;
        return group && !group.isJS && this.canAccelerate && !this.isDone && group.tracks.has(this);
    }
    /**
     * A `transform` moves from WAAPI to the main thread, while too many
     * elements repaint.
     */ demote() {
        const { parent } = this;
        if (!this.native) return;
        release1(parent, this);
        this.generator || initTrack(this);
        parent.state === "running" && parent.driver?.start();
    }
    /**
     * And back, from where the clock has it. One that follows a timeline
     * from the main thread stays there, as WAAPI would run it on a clock.
     */ schedule() {
        const { parent, pooled } = this;
        if (this.native || this.isDone || this.isStopped || parent.isStopped || parent.isCancelled || parent.unfollow || !pooled) return;
        try {
            const native = playPooled(this, ...pooled);
            native.playbackRate = parent.playbackSpeed;
            syncNative(parent, native);
        } catch  {}
    }
    /**
     * Write where the compositor has it, and its velocity, to the value.
     */ sync() {
        setNow(this, (timestamp)=>this.sampleAt(timestamp, true));
    }
    /**
     * What a group of animations holds for this value: the shared animation, while
     * the value plays in it.
     */ get grouped() {
        return this.parent;
    }
    /**
     * The value now, while WAAPI plays it and doesn't set it.
     */ liveValue() {
        return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(__TURBOPACK__imported__module__96173__["f"].now()) : undefined;
    }
    get state() {
        return this.isDone ? "finished" : this.isStopped ? "idle" : this.parent.state;
    }
    get startTime() {
        return this.parent.startTime;
    }
    get speed() {
        return this.parent.playbackSpeed;
    }
    set speed(newSpeed) {
        this.parent.speed = newSpeed;
    }
    /**
     * Finish this value now, at its end, or played backwards, its start.
     * Inertia has no target to end at, only where it is by now.
     */ complete() {
        if (this.isDone) return;
        this.update(this.options.type === __TURBOPACK__imported__module__29462__["f"] ? this.sampleAt(__TURBOPACK__imported__module__96173__["f"].now()) : endTrack(this));
        finishTrack(this);
    }
}
/**
 * Join its element's transform group, which composes it from now.
 */ function joinTrack(track) {
    anchor(track.parent, __TURBOPACK__imported__module__96173__["f"].now());
    const group = track.group = track.composition.join(track);
    group.isJS || group.schedule(false);
}
function finishTrack(track) {
    const { parent, group } = track;
    track.isDone || parent.numDone++;
    track.isDone = true;
    track.notifyFinished();
    track.onDone();
    track.pooled && forgetLayer(track);
    track.plan.transition.onComplete?.();
    group && !group.isFinishing && group.release(track);
    (track.native || group) && check(parent);
}
/**
 * Its last keyframe, or played backwards, its first.
 */ function endTrack(track) {
    const { options } = track;
    return (0, __TURBOPACK__imported__module__14229__["f"])(options.keyframes, options, options.finalKeyframe, track.parent.playbackSpeed);
}
function stopTrack(track) {
    if (track.isStopped) return;
    track.parent.state === "idle" || track.options.onStop?.();
    track.isStopped = true;
    track.resolver?.cancel();
    endValue(track);
    removeTrack(track.parent, track);
}
/**
 * What makes a shared animation follow a timeline, held here so that
 * animations that are never attached to one don't carry it.
 */ const timelineSupport = {};
/**
 * Many values animated on one clock, as one animate() call makes them.
 * Time, speed and playback are kept once, and each frame is one loop over
 * the values rather than one animation each.
 */ class MultiValueAnimation extends WithPromise {
    constructor(driver){
        super();
        this.state = "idle";
        /**
         * Playback speed as a factor. 0 would be stopped, -1 reverse and 2 double speed.
         */ /** @internal */ this.playbackSpeed = 1;
        this.tracks = [];
        this.startTime = this.holdTime = null;
        this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0;
        this.options = {
            driver
        };
        this.stop = ()=>this.stopAnimation();
    }
    updateTime(timestamp) {
        // Rounding the time because floating point arithmetic is not always accurate, e.g. 3000.367 - 1000.367 =
        // 2000.0000000000002. This is a problem when we are comparing the currentTime with the duration, for
        // example.
        this.currentTime = this.holdTime ?? Math.round(timestamp - this.startTime) * this.playbackSpeed;
    }
    /**
     * Add a value. Its track joins the clock once init() is called with
     * its keyframes resolved.
     */ add(options, value, plan, onComplete) {
        const track = new ValueTrack(this, options, value, plan, onComplete);
        this.tracks.push(track);
        this.numPending++;
        return track;
    }
    onTrackReady(track, handle = track) {
        notifyAnimationStart(handle, track.options);
        this.numPending--;
        this.js?.start();
        const { calculatedDuration, totalDuration, options } = track;
        if (calculatedDuration > this.calculatedDuration) {
            this.calculatedDuration = calculatedDuration;
        }
        const end = totalDuration + (options.delay || 0);
        if (end > this.totalDuration) this.totalDuration = end;
    }
    /**
     * Start the clock, once every value is added.
     */ start() {
        run(this);
        this.options.autoplay === false ? hold(this) : regroup(this, false, true);
        natives(this, (native)=>syncNative(this, native));
    }
    /**
     * Play a track on WAAPI, pooled with the animation's other WAAPI values:
     * the shared animation controls each one directly, with timing worked out once
     * for the plan.
     */ pool(track, element, timing) {
        /**
         * A `transform` makes a layer, as a group of transforms does, so
         * it follows the same rule while too many elements repaint.
         */ if (track.name === "transform" && !timing[0].pseudoElement) {
            track.pooled = [
                element,
                timing
            ];
            if (holdTransforms(track)) return track.init();
        }
        track.resolver = undefined;
        /**
         * Values of an element that share timing, as one call's
         * compositor values do, play in one WAAPI animation, which costs
         * the browser half as much to start and run as one each. Each
         * starts at once: a value joins the one before it while that's
         * still to start.
         */ const key = poolKey(track, timing);
        let native;
        if (key && last?.[0] === this && last[1] === element && last[2] === key) {
            last[4][track.name] = track.options.keyframes;
            native = last[3];
            shares.set(native, (shares.get(native) || 1) + 1);
            native.effect.setKeyframes(last[4]);
            watch(track.native = native, track);
        } else {
            native = playPooled(track, element, timing);
            /**
             * Others can only join where its keyframes can be set: not
             * before Chrome 84.
             */ if (key && native.effect.setKeyframes) {
                last || queueMicrotask(()=>last = undefined);
                last = [
                    this,
                    element,
                    key,
                    native,
                    played
                ];
            }
        }
        /**
         * Its generator is only made if it's read or interrupted.
         */ const { duration, iterations } = timing[0];
        track.calculatedDuration = track.resolvedDuration = duration;
        track.totalDuration = duration * iterations;
        track.isReady = true;
        this.onTrackReady(track);
        syncNative(this, native);
    }
    /**
     * Run the clock again, for values that move to the main thread.
     */ get js() {
        return this.isOffloaded ? this.driver : undefined;
    }
    tick(timestamp) {
        if (this.startTime === null) return undefined;
        anchor(this, timestamp);
        const { playbackSpeed: speed, holdTime, totalDuration, tracks } = this;
        if (speed) {
            this.startTime = Math.min(this.startTime, speed > 0 ? timestamp : timestamp - totalDuration / speed);
        }
        this.updateTime(timestamp);
        const clockTime = this.currentTime;
        const isForwards = speed >= 0;
        const isUnheld = holdTime === null;
        const isFinished = this.state === "finished" && isUnheld;
        const isRunning = this.state === "running" && isUnheld;
        const currentSpan = span(this);
        let numActive = this.numPending;
        let numOff = 0;
        let hasTime = false;
        for(let i = 0; i < tracks.length; i++){
            const track = tracks[i];
            if (track.isDone || track.isStopped || !track.isReady) continue;
            const { options } = track;
            const delay = options.delay || 0;
            const trackDuration = track.totalDuration;
            const timeWithoutDelay = timeOf(this, track, clockTime, currentSpan) - (isForwards ? delay : -delay);
            const isInDelayPhase = isForwards ? timeWithoutDelay < 0 : timeWithoutDelay > trackDuration;
            const t = isFinished ? trackDuration : Math.max(timeWithoutDelay, 0);
            /**
             * The shared animation reports its first value's time. It's set before
             * any value updates, so a seek from an update stands.
             */ if (!hasTime) {
                hasTime = true;
                this.currentTime = t;
            }
            /**
             * WAAPI plays it, and finishes it.
             */ if (track.native || !isFinished && !this.isCancelling && track.isAccelerated()) {
                numActive++;
                numOff++;
                continue;
            }
            /**
             * A value waiting out its delay holds its first keyframe. Once
             * it's there, nothing changes until the delay ends, unless an
             * onUpdate or a passive effect wants every frame.
             */ if (isInDelayPhase && !isFinished && track.value.get?.() === options.keyframes[0] && !track.plan.transition.onUpdate && !track.value.passiveEffect) {
                numActive++;
                continue;
            }
            track.generator || initTrack(track);
            const state = generateTrack(track, t, isInDelayPhase);
            let { value } = state;
            const done = !isInDelayPhase && (isForwards ? track.calculatedDuration < Infinity ? t >= trackDuration : state.done : t <= 0);
            const isTrackFinished = isFinished || isRunning && done;
            if (isTrackFinished && options.type !== __TURBOPACK__imported__module__29462__["f"]) {
                value = endTrack(track);
            }
            track.update(value);
            if (isTrackFinished) {
                finishTrack(track);
            } else {
                numActive++;
            }
        }
        if (this.numOut) {
            this.tracks = tracks.filter((track)=>!track.isStopped);
            this.numOut = 0;
        }
        this.isOffloaded = numActive > 0 && numActive === numOff;
        if (!numActive && (isRunning || isFinished)) this.finish();
        return undefined;
    }
    finish() {
        teardown(this, "finished");
        check(this);
    }
    stopAnimation() {
        /**
         * Values not yet set this frame are caught up to now.
         */ for (const track of this.tracks){
            track.isStopped || leave(this, track);
        }
        this.isStopped = true;
        endValues(this);
        if (this.state !== "idle") {
            teardown(this);
            fire(this, "onStop");
        }
        leaveGroups(this);
    }
}
/**
 * This animation's time, including delay, at a timestamp.
 */ function at(anim, timestamp) {
    return anim.holdTime ?? Math.round((timestamp - anim.startTime) * anim.playbackSpeed * 10000) / 10000;
}
/**
 * Call a lifecycle callback of each value still in the animation.
 */ function fire(anim, key) {
    for (const track of anim.tracks){
        track.isStopped || track.options[key]?.();
    }
}
/**
 * The WAAPI animation values last started in this task, for others to
 * join: [animation, element, key, native, its keyframes].
 */ let last;
let played;
/**
 * What values must share to play in one WAAPI animation, or "" if it
 * plays alone, as it starts at once: one the compositor can't run, which
 * would hold the others on the main thread, one with keyframe offsets or
 * easings, or one on a pseudo-element.
 */ const poolKey = ({ name, plan, options: { delay, times, keyframes } }, [timing, easing])=>name !== "transform" && name !== "opacity" || timing.pseudoElement || easing || times ? "" : [
        timing.duration,
        timing.easing,
        timing.iterations,
        timing.direction,
        delay,
        /**
         * Keyframe counts that differ would be spaced by the
         * browser over both, and a scroll timeline flattens the
         * easing of only some values.
         */ keyframes.length,
        plan.base.allowFlatten
    ] + "";
/**
 * Shared values can replay or follow a timeline after watch() detaches.
 * Keep their count off the browser animation across those transitions.
 */ const shares = new WeakMap();
/**
 * Make the WAAPI animation of a track.
 */ function playPooled(track, element, [timing, easing]) {
    const { name, keyframes, times, delay } = track.options;
    const frames = played = {
        [name]: keyframes
    };
    if (times) frames.offset = times;
    if (easing) frames.easing = easing;
    const native = (0, __TURBOPACK__imported__module__44618__["t"])(element, frames, {
        ...timing,
        delay
    });
    watch(track.native = native, track);
    return native;
}
/**
 * Start a WAAPI animation from the animation's start time and state.
 */ function syncNative(anim, native) {
    if (anim.isCancelled) return native.cancel();
    if (anim.startTime === null) return;
    if (anim.state === "paused") {
        native.pause();
        native.currentTime = anim.holdTime ?? 0;
    } else {
        native.startTime = anchor(anim, __TURBOPACK__imported__module__96173__["f"].now());
        /**
         * At a speed of 0 it's running, but held. A start time alone
         * would leave it at 0.
         */ anim.holdTime === null || (native.currentTime = anim.holdTime);
    }
}
/**
 * A start time that was given is kept. One the animation picked may
 * have been long ago by the time its keyframes resolve, or its first
 * frame renders, so it starts from then instead. That's decided once,
 * by whichever of WAAPI and the first tick needs it first, so the
 * values WAAPI plays and the clock run from the same time.
 */ function anchor(anim, now) {
    if (anim.startTime === anim.pendingStartTime) {
        anim.startTime = resolveStartTime(anim.startTime, now);
    }
    anim.pendingStartTime = undefined;
    return anim.startTime;
}
/**
 * Apply a control to the tracks on WAAPI. Those on a scroll timeline
 * follow it, so only a cancel reaches them.
 */ function natives(anim, control, all) {
    for (const track of anim.tracks){
        const { native } = track;
        native && !track.isStopped && (all || !track.isScrolling) && control(native, track);
    }
}
/**
 * Set a track's value to where it is now, and its velocity per second,
 * which is none while it's held.
 */ function setNow(track, sample) {
    const now = __TURBOPACK__imported__module__96173__["f"].now();
    const { state, playbackSpeed } = track.parent;
    const current = sample(now);
    track.value.setWithVelocity(state === "running" && playbackSpeed ? sample(now - __TURBOPACK__imported__module__31063__["f"]) : current, current, __TURBOPACK__imported__module__31063__["f"]);
    return current;
}
/**
 * A track's value at a timestamp, from the animation's time.
 */ const valueAt = (track, timestamp)=>track.sampleTime(track.at(timestamp), false, true);
/**
 * A track's time, delay included, at a time of the clock. Following a
 * timeline from JS, the clock runs over the longest value, and each
 * value spans the timeline, as an animation of its own would.
 */ function timeOf(anim, { calculatedDuration, options }, clockTime, currentSpan = span(anim)) {
    return currentSpan ? clockTime * (calculatedDuration + (options.delay || 0)) / currentSpan : clockTime;
}
/**
 * The time the clock runs over while it follows a timeline from JS.
 */ function span(anim) {
    return anim.unfollow && (0, __TURBOPACK__imported__module__63074__["Z"])(anim.iterationDuration);
}
/**
 * Take a track off WAAPI, leaving its value, with velocity, and the
 * style where it was.
 */ function release1(anim, track) {
    const native = track.native;
    const isPseudo = track.options.pseudoElement;
    track.native = undefined;
    watch(native, track, false);
    if (last?.[3] === native) last = undefined;
    /**
     * Values it shares the WAAPI animation with play on without it.
     */ const remaining = (shares.get(native) || 1) - 1;
    const isShared = remaining > 0;
    if (isShared) shares.set(native, remaining);
    isShared && native.effect.setKeyframes(native.effect.getKeyframes().map(({ [track.name]: _, ...keyframe })=>keyframe));
    if (!track.isDone && anim.startTime !== null) {
        const current = setNow(track, (timestamp)=>valueAt(track, timestamp));
        isPseudo || commit(track, current);
    }
    isPseudo || isShared || native.cancel();
}
/**
 * The shared animation is finished once every value still in it is.
 * Its promise resolves then, unless a value was stopped, as with a
 * group of animations.
 */ function check(anim) {
    if (anim.numDone < anim.tracks.length - anim.numOut) return;
    /**
     * WAAPI finished its last values before the animation's next frame.
     */ if (anim.startTime !== null) {
        anim.currentTime = anim.playbackSpeed < 0 ? 0 : anim.totalDuration;
        teardown(anim, "finished");
    }
    anim.isInterrupted || anim.notifyFinished();
}
/**
 * Start, or resume, the clock.
 */ function run(anim) {
    const { driver = __TURBOPACK__imported__module__69308__["f"], startTime } = anim.options;
    if (!anim.driver) {
        anim.driver = driver((timestamp)=>{
            anim.tick(timestamp);
            anim.isOffloaded && anim.driver?.stop();
        });
    }
    fire(anim, "onPlay");
    const now = anim.driver.now();
    if (anim.state === "finished") {
        anim.updateFinished();
        anim.startTime = now + (anim.playbackSpeed < 0 ? anim.calculatedDuration : 0);
    } else if (anim.holdTime !== null) {
        anim.startTime = now - anim.holdTime / (anim.playbackSpeed || 1);
    } else if (!anim.startTime) {
        anim.startTime = startTime ?? (anim.pendingStartTime = now);
    }
    anim.holdTime = null;
    /**
     * Set playState to running only after we've used it in
     * the previous logic.
     */ anim.state = "running";
    anim.driver.start();
}
/**
 * Hold the clock where it is.
 */ function hold(anim) {
    anim.state = "paused";
    anim.updateTime(__TURBOPACK__imported__module__96173__["f"].now());
    anim.holdTime = anim.currentTime;
}
/**
 * The transform groups of its values follow a change to its playback,
 * which a seek may need them to rebuild for. Played, values that left
 * their group join it again.
 */ function regroup(anim, isSeek, isPlay) {
    for (const track of anim.tracks){
        const { group } = track;
        if (!track.composition || !track.isReady || track.isStopped || track.isDone || track.scrollTimeline) {
            continue;
        }
        isPlay ? joinTrack(track) : group && !group.isJS && group.schedule(false, isSeek);
    }
}
/**
 * Stopped or cancelled, its values are no longer animating.
 */ function endValue(track) {
    const { value } = track;
    value.animation === track && (value.animation = undefined);
}
function endValues(anim) {
    anim.tracks.forEach(endValue);
}
function leaveGroups(anim) {
    for (const track of anim.tracks)track.group?.release(track);
}
function teardown(anim, nextState = "idle") {
    anim.state = nextState;
    anim.driver?.stop();
    anim.driver = undefined;
    anim.startTime = anim.holdTime = null;
}
/**
 * Take a track off WAAPI, or the compositor, or catch it up, so its
 * value is where it was stopped.
 */ function leave(anim, track) {
    track.pooled && forgetLayer(track);
    if (track.native) {
        release1(anim, track);
    } else if (track.isAccelerated()) {
        track.sync();
    } else {
        const now = __TURBOPACK__imported__module__96173__["f"].now();
        if (track.isReady && !track.isDone && anim.startTime !== null && track.value.updatedAt !== now) {
            /**
             * Marked as updated now, the value keeps its sample from the
             * previous frame, so the velocity an interrupting animation
             * inherits is measured from there, not from the part of a
             * frame since.
             */ track.value.updatedAt = now;
            track.update(valueAt(track, now));
        }
    }
}
/**
 * A track stopped by another animation of its value. It's sampled
 * now, so the value and its velocity are current.
 */ function removeTrack(anim, track) {
    leave(anim, track);
    track.group?.release(track);
    if (!track.isReady) anim.numPending--;
    if (track.isDone) {
        track.isDone = false;
        anim.numDone--;
    }
    anim.isInterrupted = true;
    anim.numOut++;
    if (anim.numOut === anim.tracks.length) teardown(anim);
}
/**
 * A pooled WAAPI animation's finish: set its value and style to the end,
 * as the animation's fill is removed.
 */ function onNativeFinish() {
    const tracks = this.tracks;
    watch(this);
    if (!tracks[0].options.pseudoElement) {
        for (const track of tracks){
            const keyframe = endTrack(track);
            track.update(keyframe);
            commit(track, keyframe);
        }
        this.cancel();
    }
    /**
     * Not one that another's completion has since stopped.
     */ tracks.forEach((track)=>track.isStopped || finishTrack(track));
}
/**
 * Write a value as its element's inline style, unless the element has
 * unmounted since.
 */ const commit = (track, value)=>{
    const element = track.value.owner.current;
    element && (0, __TURBOPACK__imported__module__44618__["G"])(element, track.name, value);
};
/**
 * A pooled WAAPI animation points at the tracks it plays only while they
 * can finish with it: watch(native, track) adds one, watch(native, track,
 * false) takes one out and watch(native) all of them. WebKit never
 * collects an animation once it has run, nor anything it references
 * (#4034), so it's left pointing at nothing.
 */ function watch(native, track, isOn = true) {
    let tracks = native.tracks || [];
    for (const other of track ? [
        track
    ] : tracks){
        other.pooled && setCompositorLayer(other, !!track && isOn);
    }
    tracks = track ? tracks.filter((other)=>other !== track).concat(isOn ? track : []) : [];
    native.tracks = tracks.length ? tracks : undefined;
    native.onfinish = tracks.length ? onNativeFinish : null;
}
;
__turbopack_context__.s([
    "A",
    0,
    watch,
    "C",
    0,
    teardown,
    "D",
    0,
    ValueTrack,
    "M",
    0,
    natives,
    "P",
    0,
    regroup,
    "Z",
    0,
    leaveGroups,
    "f",
    0,
    endValues,
    "g",
    0,
    run,
    "h",
    0,
    timelineSupport,
    "j",
    0,
    hold,
    "m",
    0,
    MultiValueAnimation,
    "s",
    0,
    syncNative,
    "v",
    0,
    fire
], 63275);
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/is-numerical-string.mjs [app-client] (ecmascript)
;
/**
 * Check if value is a numerical string, ie a string that is purely a number eg "100" or "-100.1"
 */ const isNumericalString = (v)=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(v);
;
__turbopack_context__.s([
    "f",
    0,
    isNumericalString
], 72590);
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/is-zero-value-string.mjs [app-client] (ecmascript)
;
/**
 * Check if the value is a zero value string like "0px" or "0%"
 */ const isZeroValueString = (v)=>/^0[^.\s]+$/u.test(v);
;
__turbopack_context__.s([
    "f",
    0,
    isZeroValueString
], 47507);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs [app-client] (ecmascript)
;
const radToDeg = (rad)=>rad * 180 / Math.PI;
/**
 * The angle of a vector, from 0 to 360 degrees.
 */ const vectorAngle = (y, x)=>{
    const angle = radToDeg(Math.atan2(y, x));
    return angle < 0 ? angle + 360 : angle;
};
const rotate = (v)=>vectorAngle(v[1], v[0]);
const matrix2dParsers = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scaleZ: ()=>1,
    scale: (v)=>(Math.abs(v[0]) + Math.abs(v[3])) / 2,
    rotate,
    rotateZ: rotate,
    skewX: (v)=>radToDeg(Math.atan(v[1])),
    skewY: (v)=>radToDeg(Math.atan(v[2])),
    skew: (v)=>(Math.abs(v[1]) + Math.abs(v[2])) / 2
};
const scaleX = (v)=>Math.hypot(v[0], v[1]);
const scaleY = (v)=>Math.hypot(v[4], v[5]);
const matrix3dParsers = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX,
    scaleY,
    scaleZ: (v)=>Math.hypot(v[8], v[9], v[10]),
    scale: (v)=>(scaleX(v) + scaleY(v)) / 2,
    rotateX: (v)=>vectorAngle(v[6], v[5]),
    rotateY: (v)=>vectorAngle(-v[2], v[0]),
    rotate,
    rotateZ: rotate,
    skewX: (v)=>radToDeg(Math.atan(v[4])),
    skewY: (v)=>radToDeg(Math.atan(v[1])),
    skew: (v)=>(Math.abs(v[1]) + Math.abs(v[4])) / 2
};
function defaultTransformValue(name) {
    return name.includes("scale") ? 1 : 0;
}
function parseValueFromTransform(transform, name) {
    const match = transform !== "none" && transform?.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
    if (!match) return defaultTransformValue(name);
    const valueParser = (match[1] ? matrix3dParsers : matrix2dParsers)[name];
    /**
     * parseFloat skips leading whitespace and stops at trailing whitespace.
     */ const values = match[2].split(",").map((v)=>parseFloat(v));
    return typeof valueParser === "function" ? valueParser(values) : values[valueParser];
}
/**
 * While keyframes are read as one batch, nothing writes styles, so an
 * element's computed transform is read once for all of its values, rather
 * than once for each.
 */ let isBatching = false;
let lastInstance;
let lastTransform;
function batchTransformReads(read) {
    isBatching = true;
    try {
        read();
    } finally{
        isBatching = false;
        lastInstance = lastTransform = undefined;
    }
}
const readTransformValue = (instance, name)=>{
    if (!isBatching || instance !== lastInstance) {
        lastInstance = instance;
        lastTransform = getComputedStyle(instance).transform || "none";
    }
    return parseValueFromTransform(lastTransform, name);
};
;
__turbopack_context__.s([
    "P",
    0,
    defaultTransformValue,
    "g",
    0,
    parseValueFromTransform,
    "i",
    0,
    batchTransformReads,
    "o",
    0,
    readTransformValue
], 81296);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/utils/animatable-none.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__69577__1 = __TURBOPACK__imported__module__69577__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/complex/filter.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__69577__2 = __TURBOPACK__imported__module__69577__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/utils/float-regex.mjs [app-client] (ecmascript)
;
/**
 * A CSS number, including an exponent (1e-7), which is how JavaScript
 * prints small numbers.
 */ const floatRegex = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;
;
;
;
/**
 * Properties that should default to 1 or 100%
 */ const maxDefaults = /* @__PURE__ */ new Set([
    "brightness",
    "contrast",
    "saturate",
    "opacity"
]);
function applyDefaultFilter(v) {
    const [name, value] = v.slice(0, -1).split("(");
    if (name === "drop-shadow") return v;
    const [number] = value.match(floatRegex) || [];
    if (!number) return v;
    const unit = value.replace(number, "");
    let defaultValue = maxDefaults.has(name) ? 1 : 0;
    if (number !== value) defaultValue *= 100;
    return name + "(" + defaultValue + unit + ")";
}
const functionRegex = /\b([a-z-]*)\(.*?\)/gu;
const filter = /* @__PURE__ */ Object.assign({}, __TURBOPACK__imported__module__69577__2["u"], {
    getAnimatableNone: (v)=>{
        const functions = v.match(functionRegex);
        return functions ? functions.map(applyDefaultFilter).join(" ") : v;
    }
});
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/complex/mask.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__69577__3 = __TURBOPACK__imported__module__69577__;
;
const mask = /* @__PURE__ */ Object.assign({}, __TURBOPACK__imported__module__69577__3["u"], {
    getAnimatableNone: (v)=>{
        const parsed = __TURBOPACK__imported__module__69577__3["u"].parse(v);
        const transformer = __TURBOPACK__imported__module__69577__3["u"].createTransformer(v);
        return transformer(parsed.map((v)=>typeof v === "number" ? 0 : typeof v === "object" ? {
                ...v,
                alpha: 1
            } : v));
    }
});
;
;
;
;
/**
 * The last call and its result. animate() on many elements asks for the
 * same none for each one, and parsing the value is the slow part.
 */ let lastKey;
let lastValue;
let lastNone;
function getAnimatableNone(key, value) {
    if (key === lastKey && value === lastValue) return lastNone;
    /**
     * Only filter and mask have their own animatable none. Every other
     * value, colors included, uses the complex one.
     */ lastNone = (key === "filter" || key === "WebkitFilter" ? filter : key === "mask" || key === "WebkitMask" ? mask : __TURBOPACK__imported__module__69577__1["u"]).getAnimatableNone(value);
    lastKey = key;
    lastValue = value;
    return lastNone;
}
;
__turbopack_context__.s([
    "f",
    0,
    getAnimatableNone
], 75554);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs [app-client] (ecmascript)
;
function fillWildcards(keyframes) {
    for(let i = 1; i < keyframes.length; i++){
        keyframes[i] ?? (keyframes[i] = keyframes[i - 1]);
    }
}
;
__turbopack_context__.s([
    "f",
    0,
    fillWildcards
], 11485);
}),84182,62118, 
46124, 
34929, 
68545, 
31259, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/animate/multi-value.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__63074__ = __turbopack_context__.i(63074);
var __TURBOPACK__imported__module__93544__ = __turbopack_context__.i(93544);
var __TURBOPACK__imported__module__32943__ = __turbopack_context__.i(32943);
var __TURBOPACK__imported__module__46791__ = __turbopack_context__.i(46791);
var __TURBOPACK__imported__module__63275__ = __turbopack_context__.i(63275);
var __TURBOPACK__imported__module__14229__ = __turbopack_context__.i(14229);
var __TURBOPACK__imported__module__21012__ = __turbopack_context__.i(21012);
var __TURBOPACK__imported__module__11485__ = __turbopack_context__.i(11485);
var __TURBOPACK__imported__module__55489__ = __turbopack_context__.i(55489);
var __TURBOPACK__imported__module__84784__ = __turbopack_context__.i(84784);
var __TURBOPACK__imported__module__87333__ = __turbopack_context__.i(87333);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs [app-client] (ecmascript)
;
const orchestrationKeys = new Set([
    "when",
    "delay",
    "delayChildren",
    "staggerChildren",
    "staggerDirection",
    "repeat",
    "repeatType",
    "repeatDelay",
    "from",
    "elapsed",
    "out",
    "mixer"
]);
/**
 * Decide whether a transition is defined on a given Transition.
 * This filters out orchestration options and returns true
 * if any options are left.
 */ function isTransitionDefined(transition) {
    for(const key in transition){
        if (!orchestrationKeys.has(key)) return true;
    }
    return false;
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs [app-client] (ecmascript)
;
function makeAnimationInstant(options) {
    options.duration = 0;
    options.type = "keyframes";
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/resolved-options.mjs [app-client] (ecmascript)
;
;
/**
 * Fill in the defaults of a value's options, before its keyframes
 * resolve. animateMotionValue builds a fresh options object per value, so
 * it's completed in place rather than copied.
 */ function fillAnimationDefaults(options) {
    options.autoplay ?? (options.autoplay = true);
    options.delay ?? (options.delay = 0);
    options.type ?? (options.type = "keyframes");
    options.repeat ?? (options.repeat = 0);
    options.repeatDelay ?? (options.repeatDelay = 0);
    options.repeatType ?? (options.repeatType = "loop");
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__46791__1 = __TURBOPACK__imported__module__46791__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs [app-client] (ecmascript)
;
/**
 * A list of values that can be hardware-accelerated.
 *
 * Colors aren't included: WAAPI mixes them in sRGB, but JS animations
 * (and the sampler that estimates a WAAPI value on interrupt) mix them
 * in linear color space, so interrupting one would visibly jump.
 */ const acceleratedValues = new Set([
    "opacity",
    "clipPath",
    "filter",
    "transform"
]);
;
__turbopack_context__.s([
    "f",
    0,
    acceleratedValues
], 62118);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/utils/is-browser-color.mjs [app-client] (ecmascript)
;
const browserColorFunctions = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
const hasBrowserOnlyColors = (keyframes)=>keyframes.some((keyframe)=>typeof keyframe === "string" && browserColorFunctions.test(keyframe));
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/utils/needs-mixer.mjs [app-client] (ecmascript)
;
/**
 * Whether an animation needs its mixer, which WAAPI can't call. Numbers
 * blend as usual, and an animation whose mixer declines every pair runs
 * as it would without one.
 */ const needsMixer = ({ mixer, keyframes })=>mixer && typeof keyframes[0] !== "number" && keyframes.some((keyframe, i)=>i && mixer(keyframes[i - 1], keyframe));
;
;
;
;
;
const colorProperties = new Set([
    "color",
    "backgroundColor",
    "outlineColor",
    "fill",
    "stroke",
    "borderColor",
    "borderTopColor",
    "borderRightColor",
    "borderBottomColor",
    "borderLeftColor"
]);
/**
 * WAAPI runs on the browser's clock, so on a manual clock every animation
 * runs in JS where processFrame can drive it. Set the flag before starting
 * animations: running WAAPI animations stay on the browser's clock.
 */ const supportsWaapi = ()=>!__TURBOPACK__imported__module__46791__1["f"].useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function canAccelerateOptions(options, checkTransformTemplate) {
    const { onUpdate, transformTemplate } = options.motionValue.owner.getProps();
    return !onUpdate && !options.hasOnUpdate && (!checkTransformTemplate || !transformTemplate) && options.type !== "inertia" && !needsMixer(options);
}
function supportsBrowserAnimation(options) {
    const { motionValue, name, repeatDelay, repeatType, damping, keyframes } = options;
    const isAccelerated = Boolean(name && acceleratedValues.has(name));
    /**
     * Most values can't be accelerated at all, so check the name before
     * looking at the element or its props.
     */ if (!isAccelerated && !(name && colorProperties.has(name))) {
        return false;
    }
    const subject = motionValue?.owner?.current;
    /**
     * We use instanceof checks instead of isHTMLElement()/isSVGElement()
     * because we explicitly **don't** want elements in different timing
     * contexts (i.e. popups) to be accelerated, as it's not possible to sync
     * these animations properly with those driven from the main window
     * frameloop.
     */ if (!(subject instanceof HTMLElement) && !(subject instanceof SVGElement)) {
        return false;
    }
    return supportsWaapi() && /**
         * Force WAAPI for color properties with browser-only color formats
         * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
         */ (isAccelerated || hasBrowserOnlyColors(keyframes)) && !repeatDelay && repeatType !== "mirror" && damping !== 0 && canAccelerateOptions(options, name === "transform");
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/utils/supports/memo.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/memo.mjs [app-client] (ecmascript)
;
/*#__NO_SIDE_EFFECTS__*/ function memo(callback) {
    let result;
    return ()=>{
        if (result === undefined) result = callback();
        return result;
    };
}
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/utils/supports/flags.mjs [app-client] (ecmascript)
;
/**
 * Add the ability for test suites to manually set support flags
 * to better test more environments.
 */ const supportsFlags = {};
;
;
;
function memoSupports(callback, supportsFlag) {
    const memoized = memo(callback);
    return ()=>supportsFlags[supportsFlag] ?? memoized();
}
;
;
const supportsLinearEasing = /*@__PURE__*/ memoSupports(()=>{
    try {
        document.createElement("div").animate({
            opacity: 0
        }, {
            easing: "linear(0, 1)"
        });
    } catch (e) {
        return false;
    }
    return true;
}, "linearEasing");
;
var __TURBOPACK__imported__module__97307__ = __turbopack_context__.i(97307);
var __TURBOPACK__imported__module__44573__ = __turbopack_context__.i(44573);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__60855__ = __turbopack_context__.i(60855);
var __TURBOPACK__imported__module__56512__ = __turbopack_context__.i(56512);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs [app-client] (ecmascript)
;
const cubicBezierAsString = ([a, b, c, d])=>`cubic-bezier(${a}, ${b}, ${c}, ${d})`;
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs [app-client] (ecmascript)
;
;
const supportedWaapiEasing = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: /*@__PURE__*/ cubicBezierAsString([
        0,
        0.65,
        0.55,
        1
    ]),
    circOut: /*@__PURE__*/ cubicBezierAsString([
        0.55,
        0,
        1,
        0.45
    ]),
    backIn: /*@__PURE__*/ cubicBezierAsString([
        0.31,
        0.01,
        0.66,
        -0.59
    ]),
    backOut: /*@__PURE__*/ cubicBezierAsString([
        0.33,
        1.53,
        0.69,
        0.99
    ])
};
;
;
;
;
;
;
function mapEasingToNativeEasing(easing, duration) {
    if (!easing) {
        return undefined;
    } else if (typeof easing === "function") {
        return supportsLinearEasing() ? (0, __TURBOPACK__imported__module__56512__["f"])(easing, duration) : "ease-out";
    } else if ((0, __TURBOPACK__imported__module__60855__["f"])(easing)) {
        return cubicBezierAsString(easing);
    } else if (Array.isArray(easing)) {
        return easing.map((segmentEasing)=>mapEasingToNativeEasing(segmentEasing, duration) || supportedWaapiEasing.easeOut);
    } else {
        return supportedWaapiEasing[easing];
    }
}
;
var __TURBOPACK__imported__module__68514__ = __turbopack_context__.i(68514);
var __TURBOPACK__imported__module__28409__ = __turbopack_context__.i(28409);
var __TURBOPACK__imported__module__21748__ = __turbopack_context__.i(21748);
var __TURBOPACK__imported__module__49404__ = __turbopack_context__.i(49404);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/playback.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__63074__1 = __TURBOPACK__imported__module__63074__;
var __TURBOPACK__imported__module__96173__ = __turbopack_context__.i(96173);
var __TURBOPACK__imported__module__21012__1 = __TURBOPACK__imported__module__21012__;
var __TURBOPACK__imported__module__63275__1 = __TURBOPACK__imported__module__63275__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/transforms/retime.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/transforms/TransformAnimation.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__76959__ = __turbopack_context__.i(76959);
var __TURBOPACK__imported__module__93544__1 = __TURBOPACK__imported__module__93544__;
var __TURBOPACK__imported__module__60855__1 = __TURBOPACK__imported__module__60855__;
var __TURBOPACK__imported__module__32943__1 = __TURBOPACK__imported__module__32943__;
var __TURBOPACK__imported__module__87022__ = __turbopack_context__.i(87022);
var __TURBOPACK__imported__module__48940__ = __turbopack_context__.i(48940);
var __TURBOPACK__imported__module__96173__1 = __TURBOPACK__imported__module__96173__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs [app-client] (ecmascript)
;
/**
 * Provided a value and a ValueType, returns the value as that value type.
 */ const getValueAsType = (value, type)=>{
    return type && typeof value === "number" ? type.transform(value) : value;
};
;
__turbopack_context__.s([
    "f",
    0,
    getValueAsType
], 46124);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/maps/number.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/int.mjs [app-client] (ecmascript)
;
const int = {
    test: (v)=>typeof v === "number",
    parse: parseFloat,
    transform: Math.round
};
;
var __TURBOPACK__imported__module__76307__ = __turbopack_context__.i(76307);
var __TURBOPACK__imported__module__65091__ = __turbopack_context__.i(65091);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/maps/transform.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__76307__1 = __TURBOPACK__imported__module__76307__;
var __TURBOPACK__imported__module__65091__1 = __TURBOPACK__imported__module__65091__;
;
;
const transformValueTypes = {
    rotate: __TURBOPACK__imported__module__65091__1["b"],
    /**
     * Internal channel for `transition.path` orientToPath. Composed onto
     * `rotate` at the transform-build sites so the user's `rotate` is
     * never read or overwritten. Not part of `transformPropOrder`.
     */ pathRotation: __TURBOPACK__imported__module__65091__1["b"],
    rotateX: __TURBOPACK__imported__module__65091__1["b"],
    rotateY: __TURBOPACK__imported__module__65091__1["b"],
    rotateZ: __TURBOPACK__imported__module__65091__1["b"],
    scale: __TURBOPACK__imported__module__76307__1["Z"],
    scaleX: __TURBOPACK__imported__module__76307__1["Z"],
    scaleY: __TURBOPACK__imported__module__76307__1["Z"],
    scaleZ: __TURBOPACK__imported__module__76307__1["Z"],
    skew: __TURBOPACK__imported__module__65091__1["b"],
    skewX: __TURBOPACK__imported__module__65091__1["b"],
    skewY: __TURBOPACK__imported__module__65091__1["b"],
    distance: __TURBOPACK__imported__module__65091__1["L"],
    translateX: __TURBOPACK__imported__module__65091__1["L"],
    translateY: __TURBOPACK__imported__module__65091__1["L"],
    translateZ: __TURBOPACK__imported__module__65091__1["L"],
    x: __TURBOPACK__imported__module__65091__1["L"],
    y: __TURBOPACK__imported__module__65091__1["L"],
    z: __TURBOPACK__imported__module__65091__1["L"],
    perspective: __TURBOPACK__imported__module__65091__1["L"],
    transformPerspective: __TURBOPACK__imported__module__65091__1["L"],
    opacity: __TURBOPACK__imported__module__76307__1["_"],
    originX: __TURBOPACK__imported__module__65091__1["v"],
    originY: __TURBOPACK__imported__module__65091__1["v"],
    originZ: __TURBOPACK__imported__module__65091__1["L"]
};
;
;
;
;
;
const numberValueTypes = /* @__PURE__ */ Object.assign({
    // Border props
    borderWidth: __TURBOPACK__imported__module__65091__["L"],
    borderTopWidth: __TURBOPACK__imported__module__65091__["L"],
    borderRightWidth: __TURBOPACK__imported__module__65091__["L"],
    borderBottomWidth: __TURBOPACK__imported__module__65091__["L"],
    borderLeftWidth: __TURBOPACK__imported__module__65091__["L"],
    borderRadius: __TURBOPACK__imported__module__65091__["L"],
    borderTopLeftRadius: __TURBOPACK__imported__module__65091__["L"],
    borderTopRightRadius: __TURBOPACK__imported__module__65091__["L"],
    borderBottomRightRadius: __TURBOPACK__imported__module__65091__["L"],
    borderBottomLeftRadius: __TURBOPACK__imported__module__65091__["L"],
    // Positioning props
    width: __TURBOPACK__imported__module__65091__["L"],
    maxWidth: __TURBOPACK__imported__module__65091__["L"],
    height: __TURBOPACK__imported__module__65091__["L"],
    maxHeight: __TURBOPACK__imported__module__65091__["L"],
    top: __TURBOPACK__imported__module__65091__["L"],
    right: __TURBOPACK__imported__module__65091__["L"],
    bottom: __TURBOPACK__imported__module__65091__["L"],
    left: __TURBOPACK__imported__module__65091__["L"],
    inset: __TURBOPACK__imported__module__65091__["L"],
    insetBlock: __TURBOPACK__imported__module__65091__["L"],
    insetBlockStart: __TURBOPACK__imported__module__65091__["L"],
    insetBlockEnd: __TURBOPACK__imported__module__65091__["L"],
    insetInline: __TURBOPACK__imported__module__65091__["L"],
    insetInlineStart: __TURBOPACK__imported__module__65091__["L"],
    insetInlineEnd: __TURBOPACK__imported__module__65091__["L"],
    // Spacing props
    padding: __TURBOPACK__imported__module__65091__["L"],
    paddingTop: __TURBOPACK__imported__module__65091__["L"],
    paddingRight: __TURBOPACK__imported__module__65091__["L"],
    paddingBottom: __TURBOPACK__imported__module__65091__["L"],
    paddingLeft: __TURBOPACK__imported__module__65091__["L"],
    paddingBlock: __TURBOPACK__imported__module__65091__["L"],
    paddingBlockStart: __TURBOPACK__imported__module__65091__["L"],
    paddingBlockEnd: __TURBOPACK__imported__module__65091__["L"],
    paddingInline: __TURBOPACK__imported__module__65091__["L"],
    paddingInlineStart: __TURBOPACK__imported__module__65091__["L"],
    paddingInlineEnd: __TURBOPACK__imported__module__65091__["L"],
    margin: __TURBOPACK__imported__module__65091__["L"],
    marginTop: __TURBOPACK__imported__module__65091__["L"],
    marginRight: __TURBOPACK__imported__module__65091__["L"],
    marginBottom: __TURBOPACK__imported__module__65091__["L"],
    marginLeft: __TURBOPACK__imported__module__65091__["L"],
    marginBlock: __TURBOPACK__imported__module__65091__["L"],
    marginBlockStart: __TURBOPACK__imported__module__65091__["L"],
    marginBlockEnd: __TURBOPACK__imported__module__65091__["L"],
    marginInline: __TURBOPACK__imported__module__65091__["L"],
    marginInlineStart: __TURBOPACK__imported__module__65091__["L"],
    marginInlineEnd: __TURBOPACK__imported__module__65091__["L"],
    // Typography
    fontSize: __TURBOPACK__imported__module__65091__["L"],
    // Misc
    backgroundPositionX: __TURBOPACK__imported__module__65091__["L"],
    backgroundPositionY: __TURBOPACK__imported__module__65091__["L"]
}, transformValueTypes, {
    zIndex: int,
    // SVG
    fillOpacity: __TURBOPACK__imported__module__76307__["_"],
    strokeOpacity: __TURBOPACK__imported__module__76307__["_"],
    numOctaves: int
});
;
__turbopack_context__.s([
    "f",
    0,
    numberValueTypes
], 34929);
var __TURBOPACK__imported__module__57788__ = __turbopack_context__.i(57788);
;
;
;
;
const translateAlias = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
};
/**
 * Cache of `translateX(`-style openers so each transform function is a few
 * string concatenations rather than a template.
 */ const openers = {};
/**
 * A transform function, e.g. `translateX(10px)` for `x: 10`.
 */ const transformFunction = (key, value, valueAsType = getValueAsType(value, transformValueTypes[key]))=>(openers[key] || (openers[key] = (translateAlias[key] || key) + "(")) + valueAsType + ")";
/**
 * Whether a transform value is at its default, so can be left out.
 */ const isDefaultTransform = (key, value)=>(typeof value === "number" ? value : parseFloat(value)) === (key.startsWith("scale") ? 1 : 0);
/**
 * Build a CSS transform style from individual x/y/scale etc properties.
 *
 * This outputs with a default order of transforms/scales/rotations, this can be customised by
 * providing a transformTemplate function.
 */ function buildTransform(latestValues, transform, transformTemplate, keys = __TURBOPACK__imported__module__57788__["$"]) {
    // The transform string we're going to build into.
    let transformString = "";
    /**
     * Loop over all possible transforms in order, adding the ones that
     * are present to the transform string.
     */ for(let i = 0; i < keys.length; i++){
        const key = keys[i];
        const value = latestValues[key];
        if (value === undefined) continue;
        const valueAsType = transformTemplate && (transform[key] = getValueAsType(value, numberValueTypes[key]));
        if (!isDefaultTransform(key, value)) {
            transformString += (transformString && " ") + transformFunction(key, value, valueAsType || undefined);
        }
    }
    // `pathRotation` composes onto `rotate` as a separate additive term so
    // the user's `rotate` is never clobbered. Deliberately not a slot in
    // `transformPropOrder`.
    const pathRotation = latestValues.pathRotation;
    if (pathRotation) {
        transformString += (transformString && " ") + transformFunction("rotate", pathRotation);
    }
    // If we have a custom `transform` template, pass our transform values and
    // generated transformString to that before returning
    return transformTemplate ? transformTemplate(transform, transformString) : transformString || "none";
}
;
__turbopack_context__.s([
    "P",
    0,
    transformFunction,
    "n",
    0,
    buildTransform,
    "s",
    0,
    isDefaultTransform
], 68545);
var __TURBOPACK__imported__module__57788__1 = __TURBOPACK__imported__module__57788__;
var __TURBOPACK__imported__module__68514__1 = __TURBOPACK__imported__module__68514__;
var __TURBOPACK__imported__module__15923__ = __turbopack_context__.i(15923);
var __TURBOPACK__imported__module__31063__ = __turbopack_context__.i(31063);
var __TURBOPACK__imported__module__44618__ = __turbopack_context__.i(44618);
var __TURBOPACK__imported__module__56512__1 = __TURBOPACK__imported__module__56512__;
var __TURBOPACK__imported__module__16343__ = __turbopack_context__.i(16343);
var __TURBOPACK__imported__module__39386__ = __turbopack_context__.i(39386);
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
 * Does to a group's WAAPI animation what was done to its animations:
 * a pause, a seek, a change of speed. Only an animation with controls
 * can be, so `supportPlayback()` sets it, and a group rebuilds its WAAPI
 * animation where it's not set.
 */ const groupSupport = {};
/**
 * Sample at the interruption sampling rate, up to a cap for long
 * animations.
 */ const maxSamples = 50;
/**
 * One timer for every callback due at the same millisecond, as when many
 * elements' animations end together. Returns a function that cancels it.
 */ const timers = new Map();
const after = (at, now, callback)=>{
    at = Math.ceil(at);
    let due = timers.get(at);
    if (!due) {
        const callbacks = due = new Set();
        timers.set(at, due);
        setTimeout(()=>{
            timers.delete(at);
            callbacks.forEach((callback)=>callback());
        }, at - now);
    }
    due.add(callback);
    return ()=>due.delete(callback);
};
/**
 * The gap between samples: a frame, so no two are needed in one.
 */ const sampleStep = 16;
/**
 * If an outside write, or a seek the WAAPI animation can't follow,
 * happens again within this window, the group is being driven every
 * frame (scrubbing, drag), which is cheaper on the main thread than
 * rebuilding the WAAPI animation every frame.
 */ const churnWindow = 100;
/**
 * The last trace of each easing WAAPI can't run into linear(), with its
 * number of samples, so the elements that share an easing and duration
 * trace it once.
 */ const traced = new WeakMap();
const trace = (ease, samples)=>{
    let last = traced.get(ease);
    if (last?.[0] !== samples) {
        traced.set(ease, last = [
            samples,
            (0, __TURBOPACK__imported__module__56512__1["f"])(ease, samples + 1, 1)
        ]);
    }
    return last[1];
};
/**
 * An easing as WAAPI runs it: a native one by name (excluding CSS
 * cubic-bezier approximations of JS math easings), a bezier by its
 * values, and anything else traced into linear().
 */ const easingAsString = (ease, samples)=>{
    if ((0, __TURBOPACK__imported__module__60855__1["f"])(ease)) return cubicBezierAsString(ease);
    const native = typeof ease === "string" && supportedWaapiEasing[ease];
    return native && native[0] !== "c" ? native : trace((0, __TURBOPACK__imported__module__32943__1["f"])(ease), samples);
};
const byTime = (a, b)=>a - b;
const getOwner = (options)=>options.motionValue.owner;
const getGroup = (element)=>__TURBOPACK__imported__module__39386__["Q"].get(element);
/**
 * Whether an animation has ended, so can leave its group.
 */ const hasEnded = ({ state })=>state === "idle" || state === "finished";
/**
 * Whether a track is held (paused or speed 0) and not on a native scroll
 * timeline.
 */ const isHeld = (track)=>!track.scrollTimeline && (track.parent.holdTime !== null || !track.speed);
/**
 * When a track stops moving, in document time (Infinity if it repeats forever).
 */ const endTime = (track)=>track.startTime + ((track.options.delay || 0) + track.totalDuration) / track.speed;
/**
 * A motion value holds where an animation left it. A value that starts
 * where the element already is isn't written, so the owner's latest
 * values don't have it. Those hold the keys that have no motion value.
 */ const read = (owner, key)=>{
    const value = owner.getValue(key);
    return value ? value.get() : owner.latestValues?.[key];
};
/**
 * Build a transform keyframe string from values in transformPropOrder.
 * Every key is written, even at its default, so each keyframe has the
 * same list of functions and the browser interpolates them one by one.
 */ const toTransform = (values)=>{
    let transform = "";
    for(const key in values){
        transform += transformFunction(key, values[key]) + " ";
    }
    return transform || "none";
};
/**
 * How a value joins its element's group. Only property animations pass
 * this to the shared clock, so an animation of a number or layout
 * progress doesn't bring in the code to compose a transform.
 */ const composition = {
    canAccelerate: canAccelerateTransform,
    join: joinGroup
};
/**
 * The values of an animate() call that join its element's group: its
 * transforms, and, if the call animates one of those, its other
 * compositor values, like opacity, which then share one WAAPI animation.
 * Alone, opacity is quicker to start on an animation of its own.
 */ const getTransformComposition = (name, motionValue, composes)=>(name !== "pathRotation" && __TURBOPACK__imported__module__57788__1["P"].has(name) || composes && name !== "transform" && acceleratedValues.has(name)) && motionValue.owner?.current instanceof HTMLElement && supportsWaapi() && supportsLinearEasing() ? composition : undefined;
function canAccelerateTransform(options) {
    const owner = getOwner(options);
    return(/**
     * A literal transform, or pathRotation, replaces or adds to the
     * transform we'd build. styleEffect builds its own as "none".
     */ (read(owner, "transform") || "none") === "none" && !read(owner, "pathRotation") && /**
         * Layout animations write transform every frame.
         */ !owner.projection?.isProjecting() && /**
         * onUpdate, transformTemplate, inertia and custom mixers stay on
         * the main thread. Mixer is asked last, as it's user code.
         */ canAccelerateOptions(options, true));
}
/**
 * This animation as WAAPI keyframes, if WAAPI can run it: keyframes
 * with easings it has or can trace, that repeat as it does. Over a
 * scroll timeline, the keyframes span the timeline, delay included.
 * Undefined if it can't, so the group runs on the main thread.
 */ function nativeOf(track, isScroll) {
    const { startTime, calculatedDuration, resolvedDuration, totalDuration, options } = track;
    let { speed } = track;
    const { keyframes: keyframes$1, repeat, repeatType, repeatDelay, type, delay } = options;
    const samples = (0, __TURBOPACK__imported__module__76959__["f"])(2, maxSamples, Math.ceil(calculatedDuration / __TURBOPACK__imported__module__31063__["f"]));
    let { ease, times } = options;
    let offsets = times || (0, __TURBOPACK__imported__module__15923__["f"])(keyframes$1);
    let easings;
    if (!(resolvedDuration < Infinity) || !speed || repeatType === "mirror" || isScroll && repeat || offsets.length !== keyframes$1.length || offsets[0] || offsets[offsets.length - 1] !== 1 || offsets.some((o, i)=>i && o <= offsets[i - 1])) {
        return;
    }
    if (type === __TURBOPACK__imported__module__68514__1["f"]) {
        ease ?? (ease = "easeInOut");
        easings = offsets.slice(1).map((_, i)=>easingAsString((0, __TURBOPACK__imported__module__93544__1["f"])(ease) ? ease[i] || "linear" : ease, samples));
    } else {
        /**
         * A spring moves between two keyframes along its own curve,
         * which is traced from its values. One that starts and ends
         * at the same value, which only its velocity moves, or that
         * moves between values that aren't numbers, is sampled.
         */ const from = parseFloat(keyframes$1[0]);
        const range = parseFloat(keyframes$1[1]) - from;
        if (!(Math.abs(range) > 0)) return;
        offsets = [
            0,
            1
        ];
        easings = [
            (0, __TURBOPACK__imported__module__56512__1["f"])((p)=>(parseFloat(track.sampleTime(delay + p * calculatedDuration, true)) - from) / range, samples + 1, 1)
        ];
    }
    /**
     * A repeat delay holds the last keyframe for its share of each
     * iteration, and the animation ends with its last iteration, before
     * that one's delay. A reversed iteration starts back straight after
     * the hold, and then holds the first keyframe. WAAPI reverses a whole
     * iteration, hold included, so half the hold goes at each end of it,
     * and the animation starts half a hold in.
     */ let values = keyframes$1;
    let start = startTime + delay / speed;
    let duration = repeat ? resolvedDuration : totalDuration;
    let iterations = repeat + 1;
    const isReversed = repeatType === "reverse";
    const prepend = ()=>{
        offsets.unshift(0);
        values = [
            values[0],
            ...values
        ];
        easings.unshift("linear");
    };
    if (isScroll) {
        /**
         * Over a scroll timeline, the delay holds the first keyframe for its
         * share of the timeline.
         */ if (delay) {
            const share = totalDuration / (delay + totalDuration);
            offsets = offsets.map((o)=>1 - share + o * share);
            prepend();
        }
        start = duration = 0;
        iterations = speed = 1;
    } else if (repeat && repeatDelay) {
        const share = calculatedDuration / resolvedDuration;
        const lead = isReversed ? (1 - share) / 2 : 0;
        offsets = [
            ...offsets.map((o)=>lead + o * share),
            1
        ];
        values = [
            ...values,
            values[values.length - 1]
        ];
        easings.push("linear");
        if (isReversed) {
            prepend();
            start -= lead * resolvedDuration / speed;
        }
        iterations -= 1 - share - lead;
    }
    return [
        start,
        duration,
        iterations,
        /**
         * Over a scroll timeline nothing repeats, as checked above.
         */ repeat && isReversed ? "alternate" : "normal",
        speed,
        offsets,
        values,
        easings
    ];
}
/**
 * What the last group composed, and from what, as the elements of one
 * call usually compose the same keyframes. Kept until the end of the
 * frame.
 */ let lastComposed;
const isSameList = (a, b)=>a.length === b.length && a.every((v, i)=>v === b[i]);
/**
 * Groups that build straight after the current task build in one
 * microtask, rather than one each.
 */ let builds;
/**
 * How long before it starts a WAAPI animation is built.
 */ const buildAhead = 100;
const buildSoon = (build)=>{
    builds || queueMicrotask(()=>{
        const queue = builds;
        builds = undefined;
        queue.forEach((build)=>build());
    });
    (builds || (builds = [])).push(build);
};
/**
 * Add an animation to its element's group, made if there isn't one.
 */ function joinGroup(track) {
    const owner = getOwner(track.options);
    const group = getGroup(owner.current) || createGroup(owner);
    group.tracks.add(track);
    return group;
}
function createGroup(owner) {
    const element = owner.current;
    const tracks = new Set();
    /**
     * Transforms that aren't animating, as built into the WAAPI animation.
     */ let statics = {};
    /**
     * The transforms in the WAAPI animation, in order.
     */ let keys = [];
    /**
     * Its other compositor values, like opacity, which share its WAAPI
     * animation rather than having one each.
     */ let extras = [];
    /**
     * Every value it has composed, which it writes back as inline styles
     * when the WAAPI animation stops.
     */ const committed = new Set();
    const built = new Map();
    /**
     * Builds the WAAPI animation shortly before it starts.
     */ let wakeTimer;
    const wake = ()=>schedule(true);
    /**
     * Each group waiting to build has a timer of its own. Waking several
     * at once, or from one queue of them all, costs more per frame.
     */ const sleep = (delay)=>{
        clearTimeout(wakeTimer);
        delay === undefined || (wakeTimer = setTimeout(wake, delay));
    };
    /**
     * How long after it was last built to build it, while waiting.
     */ let buildAt;
    /**
     * The WAAPI animation, when it starts relative to when the group was
     * built and how long it runs.
     */ let native;
    let scrollAnimation;
    let nativeStart = 0;
    let nativeLength = 0;
    let needsBuild = false;
    let isScheduled = false;
    /**
     * A WAAPI animation composed from animations with different timing
     * runs on past the end of each of them but the last, which finish on a timer without
     * rebuilding it.
     */ let cancelEnd;
    let isComposed = false;
    let isEndOnly = false;
    /**
     * Animations have ended that the WAAPI animation still plays, so it
     * can't be retimed for the others.
     */ let isStale = false;
    let isEnded = false;
    let hasChurned = false;
    let lastChurn = -Infinity;
    const has = (key)=>{
        for (const track of tracks)if (track.name === key) return true;
    };
    /**
     * Write the transform as an inline style, from the motion values, as
     * the renderer would.
     */ const commit = ()=>{
        const values = {};
        let hasTransform;
        for (const key of __TURBOPACK__imported__module__57788__1["$"]){
            const value = read(owner, key);
            if (value !== undefined) hasTransform = values[key] = value;
        }
        committed.forEach((key)=>{
            const value = read(owner, key);
            if (value !== undefined) (0, __TURBOPACK__imported__module__44618__["G"])(element, key, value);
        });
        /**
         * Without transform motion values, the element's own transform,
         * as from a stylesheet, is left alone.
         */ hasTransform !== undefined && (0, __TURBOPACK__imported__module__44618__["G"])(element, "transform", buildTransform(values, {}));
    };
    /**
     * Cancel the WAAPI animation and remove its handlers, as WebKit never
     * collects an animation once it has run, nor anything its handlers
     * reference (#4034). By default the transform is committed first. The
     * renderer writes its own version on its next render.
     */ const stop = (shouldCommit = true)=>{
        shouldCommit && commit();
        clearTimeout(wakeTimer);
        cancelEnd?.();
        buildAt = undefined;
        if (native) {
            native.onfinish = native.oncancel = null;
            native.cancel();
            native = scrollAnimation = undefined;
            group.isScrolling = false;
            (0, __TURBOPACK__imported__module__16343__["x"])(group, false);
        }
    };
    /**
     * The transforms that aren't animating, and those held, as statics.
     * Those at their default are left out. Returns the animating ones.
     */ const readStatics = (now)=>{
        const byKey = {};
        statics = {};
        extras = [];
        for (const track of tracks){
            const { name } = track;
            byKey[name] = track;
            if (!__TURBOPACK__imported__module__57788__1["P"].has(name)) {
                extras.push(name);
                committed.add(name);
                isHeld(track) && (statics[name] = track.sampleAt(now));
            }
        }
        keys = __TURBOPACK__imported__module__57788__1["$"].filter((key)=>{
            const track = byKey[key];
            if (track && !isHeld(track)) return true;
            const value = statics[key] = track ? track.sampleAt(now) : read(owner, key);
            return value !== undefined && !isDefaultTransform(key, value);
        });
        return byKey;
    };
    /**
     * Empty keyframe lists for the transform, if there are transforms,
     * and each other value.
     */ const listsFor = ()=>{
        const props = keys.length ? {
            transform: []
        } : {};
        for (const key of extras)props[key] = [];
        return props;
    };
    /**
     * A WAAPI animation that starts by setting its startTime.
     */ const create = (keyframes, options)=>{
        const animation = (0, __TURBOPACK__imported__module__44618__["o"])(element, keyframes, options);
        /**
         * Something else cancelled it, so carry on on the main thread.
         */ animation.oncancel = ()=>native === animation && demote();
        native || (0, __TURBOPACK__imported__module__16343__["x"])(group, true);
        return native = animation;
    };
    /**
     * The keyframes of the composed transform, if every moving animation
     * shares its timing: when it starts, its duration, speed and repeats.
     * Each keyframe is at an offset one of them has, where the others
     * either have one too, or hold, and each span between keyframes has
     * the easing of the animations that move over it. Returns undefined
     * if they can't be composed.
     */ const compose = (byKey, isScroll)=>{
        const natives = {};
        let shared;
        let isSpread = false;
        const offsets = [];
        const all = keys.concat(extras);
        /**
         * The longest of the values on each spring's curve. Springs from
         * rest follow one curve however far they move, and the one that
         * comes to rest last has the others follow its easing, and end
         * with it.
         */ const curves = {};
        for (const key of all){
            const track = byKey[key];
            if (!track || isHeld(track)) continue;
            const keyframes = nativeOf(track, isScroll);
            if (!keyframes) return;
            natives[key] = keyframes;
            const { curve } = track.options;
            if (curve && !(curves[curve]?.[1] >= keyframes[1])) {
                curves[curve] = keyframes;
            }
        }
        for(const key in natives){
            const keyframes = natives[key];
            const longest = curves[byKey[key].options.curve];
            if (longest) {
                keyframes[1] = longest[1];
                keyframes[7] = longest[7];
            }
            if (shared) {
                if (keyframes[2] !== shared[2] || keyframes[3] !== shared[3] || keyframes[4] !== shared[4]) {
                    return;
                }
                isSpread || (isSpread = Math.abs(keyframes[0] - shared[0]) > 1 || Math.abs(keyframes[1] - shared[1]) > 1);
            }
            shared || (shared = keyframes);
        }
        /**
         * Nothing moves.
         */ if (!shared) return null;
        let { 0: start, 1: length, 2: iterations, 3: direction, 4: speed } = shared;
        /**
         * Animations played once that start or end at different times
         * share one timeline, from the first start to the last end. Each
         * holds its first keyframe before it starts and its last after it
         * ends.
         */ const list = Object.values(natives);
        if (isSpread) {
            if (iterations !== 1 || !(speed > 0)) return;
            start = Math.min(...list.map((keyframes)=>keyframes[0]));
            length = Math.max(...list.map(([from, duration])=>(from - start) * speed + duration));
            /**
             * Not across a gap where nothing moves, which would hold a
             * layer through it.
             */ let end = start;
            for (const [from, duration] of [
                ...list
            ].sort((a, b)=>a[0] - b[0])){
                if (from > end + 1) return;
                end = Math.max(end, from + duration / speed);
            }
            for (const keyframes of list){
                const lead = (keyframes[0] - start) * speed;
                keyframes[5] = keyframes[5].map((offset)=>(lead + offset * keyframes[1]) / length);
            }
        }
        for (const keyframes of list){
            for (const offset of keyframes[5]){
                offsets.includes(offset) || offsets.push(offset);
            }
        }
        offsets.sort(byTime);
        /**
         * Every value has a keyframe at every offset, as when they share
         * their timing, so each span has the easing of the values that
         * move over it, if they agree.
         */ if (list.every((keyframes)=>keyframes[5].length === offsets.length)) {
            const easing = [];
            const props = listsFor();
            let fits = true;
            for(let i = 0; i < offsets.length; i++){
                const values = {};
                let ease;
                for (const key of all){
                    const keyframes = natives[key];
                    const value = keyframes ? keyframes[6][i] : statics[key];
                    if (keyframes && value !== keyframes[6][i + 1]) {
                        if (ease && ease !== keyframes[7][i]) fits = false;
                        ease = keyframes[7][i];
                    }
                    props[key] ? props[key].push(value) : values[key] = value;
                }
                props.transform?.push(toTransform(values));
                i < offsets.length - 1 && easing.push(ease || "linear");
            }
            if (fits) {
                return [
                    start,
                    length,
                    iterations,
                    direction,
                    speed,
                    offsets,
                    props,
                    easing
                ];
            }
        }
        const canSample = iterations === 1 && !isScroll;
        const timeAt = (offset)=>start + offset * length / speed;
        /**
         * The index of a value's keyframe at an offset or, if it has none,
         * of the span it's in: -1 before it starts, its last after it ends.
         */ const indexAt = (kfOffsets, offset)=>{
            const last = kfOffsets.length - 1;
            const index = kfOffsets.indexOf(offset);
            return index >= 0 || offset > kfOffsets[last] ? index >= 0 ? index : last : kfOffsets.findIndex((o)=>o > offset) - 1;
        };
        const isMovingAt = (kfValues, index)=>index >= 0 && index < kfValues.length - 1 && kfValues[index] !== kfValues[index + 1];
        /**
         * The easing of each span between offsets, if every value that
         * moves over it has one it can follow exactly: its own, over a
         * span it moves across whole, or linear, which splits exactly
         * anywhere. These must agree. Undefined if not, so it's sampled
         * rather than traced: Safari runs an animation with a linear()
         * easing on the main thread.
         */ const eases = offsets.slice(1).map((end, i)=>{
            let ease = "linear";
            let found;
            let isExact = true;
            for(const key in natives){
                const { 5: kfOffsets, 6: kfValues, 7: kfEases } = natives[key];
                const index = indexAt(kfOffsets, offsets[i]);
                if (!isMovingAt(kfValues, index)) continue;
                const own = kfEases[index];
                if ((kfOffsets[index] !== offsets[i] || kfOffsets[index + 1] !== end) && (isScroll || own !== "linear") || found && found !== own) {
                    isExact = false;
                }
                ease = found = own;
            }
            if (isExact) return ease;
        });
        /**
         * Spans that can't be followed exactly are sampled, as keyframes
         * the browser runs linearly between. Once, rather than until the
         * first value ends, so the WAAPI animation is built only once.
         * Half as densely as that would, as every keyframe adds to the
         * cost of building it and of each frame, and the straight lines
         * between them stay close to the curves.
         */ let unfitLength = 0;
        eases.forEach((ease, i)=>ease === undefined && (unfitLength += offsets[i + 1] - offsets[i]));
        if (unfitLength && !canSample) return;
        const step = Math.max(2 * sampleStep * speed / length, 2 * unfitLength / maxSamples);
        const keyframeOffsets = [];
        const easing = [];
        const props = listsFor();
        /**
         * Adds the keyframe at an offset, in the span of a row, or returns
         * true if a sampled value can't join the keyframes.
         */ const add = (offset, i, isSample)=>{
            const values = {};
            for (const key of all){
                let value = statics[key];
                if (natives[key]) {
                    const { 5: kfOffsets, 6: kfValues } = natives[key];
                    const index = indexAt(kfOffsets, offsets[i]);
                    value = kfValues[Math.max(index, 0)];
                    if (isMovingAt(kfValues, index) && (isSample || kfOffsets[index] !== offset)) {
                        const own = value;
                        value = byKey[key].sampleAt(timeAt(offset));
                        if (typeof value !== typeof own) return true;
                    }
                }
                props[key] ? props[key].push(value) : values[key] = value;
            }
            props.transform?.push(toTransform(values));
            keyframeOffsets.push(offset);
        };
        for(let i = 0; i < offsets.length; i++){
            if (add(offsets[i], i)) return;
            if (i < eases.length) {
                const ease = eases[i];
                if (ease === undefined) {
                    for(let o = offsets[i] + step; o < offsets[i + 1] - step / 2; o += step){
                        easing.push("linear");
                        if (add(o, i, true)) return;
                    }
                }
                easing.push(ease || "linear");
            }
        }
        isComposed = isSpread;
        return [
            start,
            length,
            iterations,
            direction,
            speed,
            keyframeOffsets,
            props,
            easing
        ];
    };
    /**
     * The keyframes compose() makes, or those the last group made in this
     * frame, if it made them from the same values. Animations with the same
     * plan differ only by these inputs.
     */ const composeShared = (byKey, now)=>{
        const inputs = [
            now,
            keys + "",
            extras + ""
        ];
        for (const key of keys.concat(extras)){
            const track = byKey[key];
            if (track && !isHeld(track)) {
                const { delay, velocity, times, keyframes } = track.options;
                inputs.push(track.plan, track.startTime, track.speed, delay, velocity, times + "", keyframes.length, ...keyframes);
            } else {
                inputs.push(statics[key]);
            }
        }
        let composed;
        if (lastComposed && isSameList(lastComposed[0], inputs)) {
            [, composed, isComposed] = lastComposed;
        } else {
            composed = compose(byKey);
            if (!composed) return composed;
            lastComposed || __TURBOPACK__imported__module__87022__["y"].postRender(()=>lastComposed = undefined);
            lastComposed = [
                inputs,
                composed,
                isComposed
            ];
        }
        /**
         * Building replaces its keyframe lists, so it's given its own set.
         */ const copy = [
            ...composed
        ];
        copy[6] = {
            ...composed[6]
        };
        return copy;
    };
    /**
     * Animations whose timing isn't shared, as when one interrupts
     * another part way through, are sampled together from now until the
     * first of them ends, as keyframes the browser runs linearly between.
     * The rest are rebuilt then, from where they are. A loop that starts
     * again in that time is sampled either side of the jump (an iteration
     * ends at, not before, its boundary), so it doesn't play as a quick
     * sweep. Returns undefined if nothing finite
     * moves.
     */ const sample = (byKey, now)=>{
        let end = Infinity;
        const times = [];
        const moving = [];
        for (const track of tracks){
            if (track.speed < 0) return;
            if (isHeld(track)) continue;
            moving.push(track);
            end = Math.min(end, endTime(track));
        }
        if (!(end < Infinity)) return;
        const duration = end - now;
        const step = Math.max(sampleStep, duration / maxSamples);
        for(let t = now; t < end; t += step)times.push(t);
        times.push(end);
        for (const track of moving){
            const { startTime, speed, resolvedDuration, options } = track;
            const { delay, repeat, repeatType } = options;
            if (!repeat || repeatType !== "loop") continue;
            const start = startTime + delay / speed;
            const cycle = resolvedDuration / speed;
            for(let t = start + cycle * Math.ceil((now - start) / cycle); t < end; t += cycle){
                t > now && times.push(t, t + 0.01);
            }
        }
        times.sort(byTime);
        const at = (key, t)=>{
            const track = byKey[key];
            return track && !isHeld(track) ? track.sampleAt(t) : statics[key];
        };
        const props = listsFor();
        for (const t of times){
            const values = {};
            for (const key of keys)values[key] = at(key, t);
            props.transform?.push(toTransform(values));
            for (const key of extras)props[key].push(at(key, t));
        }
        return [
            now,
            duration,
            1,
            "normal",
            1,
            times.map((t)=>(t - now) / duration),
            props
        ];
    };
    /**
     * Replace the WAAPI animation with one built from now. Returns
     * undefined if the animations can't be composed.
     */ const animate = (now)=>{
        isStale = false;
        built.clear();
        for (const track of tracks){
            built.set(track, [
                track.at(now),
                track.speed,
                isHeld(track)
            ]);
        }
        const byKey = readStatics(now);
        isComposed = false;
        let composed = composeShared(byKey, now);
        composed === undefined && (composed = sample(byKey, now));
        stop(false);
        /**
         * Everything is held, so hold it with an inline style instead.
         */ if (composed === null) {
            commit();
            return true;
        }
        if (!composed) return;
        let [start, duration, iterations, direction, speed, offsets, props, easing] = composed;
        let endDelay = 0;
        /**
         * Played once, it's built from when it starts to move until it
         * stops, as a sequence segment, holding its last keyframe until
         * the animations end.
         */ if (iterations === 1 && speed > 0) {
            const lists = Object.values(props);
            const row = (i)=>lists.map((list)=>list[i]) + "";
            let first = 0;
            let last = offsets.length - 1;
            while(first < last && row(first + 1) === row(first))first++;
            while(last > first && row(last - 1) === row(last))last--;
            if (first < last) {
                const from = offsets[first];
                const span = offsets[last] - from;
                start += from * duration / speed;
                endDelay = (1 - offsets[last]) * duration;
                duration *= span;
                offsets = offsets.slice(first, last + 1).map((offset)=>(offset - from) / span);
                for(const key in props){
                    props[key] = props[key].slice(first, last + 1);
                }
                easing && (easing = easing.slice(first, last));
                /**
                 * Until shortly before then, it isn't built, so a stagger or
                 * sequence doesn't make every element a compositor layer at
                 * once. Its motion values hold where it starts, for the
                 * renderer to write. Builds due in the same window run
                 * together, 100-200ms early, so a stagger changes layout
                 * once per batch rather than once per frame.
                 */ const wait = Math.floor((start - buildAhead) / buildAhead) * buildAhead - now;
                if (wait > 0) {
                    tracks.forEach((track)=>track.sync());
                    sleep(buildAt = wait);
                    return true;
                }
            }
        }
        /**
         * Only what moves is animated, and what doesn't is held with an
         * inline style. A transform that doesn't move, even at its
         * default, would make the element a containing block. If nothing
         * moves, the empty animation still finishes the animations.
         */ let keyframes = null;
        let hasHeld = false;
        for(const key in props){
            const values = props[key];
            values.some((v)=>v !== values[0]) ? (keyframes || (keyframes = {}))[key] = values : hasHeld = true;
        }
        hasHeld && commit();
        if (keyframes && offsets.length > 2) {
            keyframes.offset = offsets;
            easing?.some((e)=>e !== "linear") && (keyframes.easing = easing);
        }
        nativeStart = start - now;
        nativeLength = duration * iterations + endDelay;
        const animation = create(keyframes, {
            duration,
            iterations,
            direction,
            endDelay,
            easing: offsets.length > 2 ? "linear" : easing?.[0] || "linear",
            fill: "both"
        });
        speed !== 1 && (animation.playbackRate = speed);
        animation.startTime = __TURBOPACK__imported__module__96173__1["f"].now() + nativeStart;
        /**
         * Rebuild anything that carries on past its end.
         */ if (iterations < Infinity) animation.onfinish = wake;
        return true;
    };
    /**
     * Build one WAAPI animation on a native scroll timeline every
     * animation follows. Each animation runs from its start to its end
     * over the timeline, as one followed from JS does.
     */ const buildScroll = (timeline)=>{
        built.clear();
        const composed = compose(readStatics(__TURBOPACK__imported__module__96173__1["f"].now()), true);
        stop(false);
        if (!composed) return composed === null ? commit() : demote(true);
        const props = composed[6];
        props.offset = composed[5];
        props.easing = composed[7];
        const animation = create(props, {
            duration: 1000,
            fill: "both"
        });
        animation.timeline = timeline.timeline;
        timeline.onAttach ? timeline.onAttach(animation) : animation.play();
        scrollAnimation = animation;
        group.isScrolling = true;
        /**
         * If it was held before it joined its timeline, the end of that
         * hold has nothing to return.
         */ (0, __TURBOPACK__imported__module__16343__["o"])(group);
    };
    /**
     * If no animations are left, write where they got to and cancel the
     * WAAPI animation. Returns whether the group ended.
     */ const end = ()=>{
        if (tracks.size) return false;
        isEnded = true;
        (0, __TURBOPACK__imported__module__16343__["o"])(group);
        /**
         * The element may have a newer group if this one was detached
         * (see handOffElementState).
         */ getGroup(element) === group && __TURBOPACK__imported__module__39386__["Q"].delete(element);
        group.isJS || stop();
        return true;
    };
    const build = ()=>{
        const now = __TURBOPACK__imported__module__96173__1["f"].now();
        /**
         * Finish the animations that have reached their end, which the
         * WAAPI animation has already rendered.
         */ if (!group.isJS) {
            group.isFinishing = true;
            tracks.forEach((track)=>{
                if (track.state !== "running" || track.scrollTimeline) return;
                const { speed } = track;
                /**
                 * Played backwards, it finishes at its start.
                 */ if (!(speed > 0 ? endTime(track) <= now + 1 : speed < 0 && track.at(now) <= 1)) {
                    return;
                }
                track.complete();
                /**
                 * From now it's checked for outside writes like any other
                 * static transform. If the WAAPI animation never rendered
                 * it (it was instant), rebuild with its value.
                 */ statics[track.name] = read(owner, track.name);
                built.has(track) || (needsBuild = true);
            });
            group.isFinishing = false;
        }
        isScheduled = false;
        if (isEnded) return;
        tracks.forEach((track)=>hasEnded(track) && tracks.delete(track));
        if (end()) return;
        let timeline = false;
        for (const track of tracks){
            const { scrollTimeline } = track;
            if (!track.canAccelerate || timeline !== false && scrollTimeline !== timeline) {
                return demote(true);
            }
            timeline = scrollTimeline;
        }
        /**
         * While too many elements repaint every frame, it stays on the
         * main thread, unless it's on a scroll timeline.
         */ if (!timeline && (0, __TURBOPACK__imported__module__16343__["D"])(group)) return demote(true);
        /**
         * Everything that kept the group on the main thread has finished,
         * so move the remaining animations back to the compositor.
         */ if (group.isJS) {
            group.isJS = false;
            needsBuild = true;
        }
        const shouldBuild = needsBuild;
        const churned = hasChurned;
        const endOnly = isEndOnly && native;
        needsBuild = hasChurned = isEndOnly = false;
        if (timeline) return buildScroll(timeline);
        /**
         * If only an animation reached its end, which the WAAPI animation
         * holds, it carries on as it is.
         */ isStale || (isStale = !!endOnly);
        if (!endOnly && (shouldBuild || isStale || !groupSupport.retime?.(tracks, built, native, buildAt, nativeStart, nativeLength, sleep, now, churned))) {
            if (churned) {
                if (now - lastChurn < churnWindow) return demote();
                lastChurn = now;
            }
            /**
             * Timing that isn't shared runs on the main thread until it
             * is again, as when a value joining a loop ends.
             */ if (!animate(now)) return demote(true);
        } else if (buildAt !== undefined && !churned) {
            /**
             * Still waiting to build, so the values still hold where
             * they start.
             */ return;
        }
        arm(now);
        /**
         * Held animations don't move, so set their motion values to where
         * they're held, as a JSAnimation would on its next tick. Pausing
         * and seeking schedule this, so it's once however many there are.
         */ tracks.forEach((track)=>isHeld(track) && track.sync());
    };
    /**
     * Wake when the first animation to end before the last does, to
     * finish it.
     */ const arm = (now)=>{
        cancelEnd?.();
        if (!native || !isComposed) return;
        let next = Infinity;
        let last = 0;
        for (const track of tracks){
            if (isHeld(track) || track.speed <= 0) continue;
            const end = endTime(track);
            end > now + 1 && (next = Math.min(next, end));
            last = Math.max(last, end);
        }
        next < last - 1 && (cancelEnd = after(next, now, ()=>{
            const wasScheduled = isScheduled;
            schedule(false);
            isEndOnly = !wasScheduled;
        }));
    };
    const schedule = (build_, isChurn)=>{
        if (isEnded) return;
        isEndOnly = false;
        needsBuild || (needsBuild = build_);
        hasChurned || (hasChurned = !!isChurn);
        /**
         * Build in this frame's render step, so it's in place before
         * anything reads the DOM in postRender, or straight after the
         * current task outside of a frame.
         */ if (!isScheduled) {
            isScheduled = true;
            __TURBOPACK__imported__module__48940__["f"].isProcessing ? __TURBOPACK__imported__module__87022__["y"].render(build, false, true) : buildSoon(build);
        }
    };
    const demote = (canReturn)=>{
        if (group.isJS || isEnded) return;
        /**
         * Unless only another animation is holding the group on the
         * main thread, these animations stay there until they end.
         */ tracks.forEach((track)=>{
            track.isAccelerated() && track.sync();
            canReturn || (track.canAccelerate = false);
        });
        group.isJS = true;
        built.clear();
        stop();
        /**
         * Paused animations tick too, as a JSAnimation does, so one
         * paused before its first frame still renders it.
         */ tracks.forEach((track)=>hasEnded(track) || track.parent.js?.start());
        /**
         * Values on a native scroll timeline follow it from JS instead.
         */ tracks.forEach((track)=>track.scrollTimeline && track.observe());
        return true;
    };
    const group = {
        tracks,
        isJS: false,
        isFinishing: false,
        schedule,
        demote,
        scrollTime (track) {
            const progress = !group.isJS && scrollAnimation?.effect?.getComputedTiming().progress;
            return typeof progress === "number" ? progress * track.iterationDuration * 1000 : undefined;
        },
        /**
         * End the group now, rather than when it next builds, so the
         * element's transform is the caller's again as soon as its last
         * animation is stopped.
         */ release (track) {
            /**
             * Only drop the stopped animation. Others can be idle because
             * they're part way through play(), and are about to run.
             */ hasEnded(track) && tracks.delete(track);
            end() || schedule(true);
        },
        /**
         * An outside write. Rebuild once, but if it keeps happening, move
         * to the main thread.
         */ check () {
            if (group.isJS) return;
            for(const key in statics){
                if (read(owner, key) !== statics[key] && !has(key)) {
                    return schedule(true, true);
                }
            }
        }
    };
    __TURBOPACK__imported__module__39386__["Q"].set(element, group);
    return group;
}
;
__turbopack_context__.s([
    "Z",
    0,
    groupSupport,
    "a",
    0,
    isHeld,
    "j",
    0,
    getTransformComposition
], 31259);
;
/**
 * If every animation of a transform group has been paused, played,
 * seeked or sped up together since its WAAPI animation was built, do
 * the same to it. Returns false if it needs rebuilding instead.
 */ const retime = (tracks, built, native, /**
 * How long after it was last built to build it, while waiting.
 */ buildAt, /**
 * When the WAAPI animation starts, relative to when the group was
 * built, and how long it runs.
 */ nativeStart, nativeLength, /**
 * Build after a delay, or with none, only cancel the build that's
 * waiting.
 */ sleep, now, isSeek)=>{
    let elapsed;
    let rate = 0;
    let last;
    for (const track of tracks){
        last = track;
        const state = built.get(track);
        if (!state) return false;
        const [builtTime, builtSpeed, wasHeld] = state;
        const trackTime = track.at(now);
        const trackHeld = isHeld(track);
        /**
         * With nothing on the compositor, a held animation is set
         * where it's held, so it can be seeked as often as needed.
         */ if (wasHeld) {
            if (trackHeld && (trackTime === builtTime || !native)) continue;
            return false;
        }
        const trackElapsed = (trackTime - builtTime) / builtSpeed;
        const trackRate = trackHeld ? 0 : track.speed / builtSpeed;
        if (elapsed === undefined) {
            elapsed = trackElapsed;
            rate = trackRate;
        } else if (Math.abs(trackElapsed - elapsed) > 1 || trackRate !== rate) {
            return false;
        }
    }
    /**
     * Waiting to build, the values hold where they start, so only
     * when to build changes. Held, there's nothing to build yet.
     */ if (buildAt !== undefined) {
        if (elapsed === undefined || isSeek && rate) return false;
        sleep();
        if (rate < 0) {
            /**
             * Played backwards from before it moves, it never does,
             * so it only finishes, once back at its start.
             */ sleep(last.at(now) / -last.speed + 16);
        } else if (rate) {
            const delay = (buildAt - elapsed) / rate;
            if (delay < 1) return false;
            sleep(delay);
        }
        return true;
    }
    if (elapsed === undefined || !native) return true;
    /**
     * Seeking to before it starts, or past its end, rebuilds. A seek
     * every frame then moves the group to the main thread.
     */ const local = elapsed - nativeStart;
    if (local < 0 && (isSeek || nativeStart <= 0) || local >= nativeLength) {
        return false;
    }
    if (rate) {
        if (native.updatePlaybackRate && native.playState === "running" && Math.abs(Number(native.currentTime) - local) < 20) {
            /**
             * Only the speed changed. Setting playbackRate and
             * startTime restarts a running compositor animation, which
             * can render the underlying value for a frame.
             */ native.playbackRate !== rate && native.updatePlaybackRate(rate);
        } else {
            native.playbackRate !== rate && (native.playbackRate = rate);
            native.startTime = now - local / rate;
        }
    } else {
        /**
         * Hold it without pause(), whose pending pause setting
         * currentTime would end at once, leaving WebKit holding its
         * ready time (see create()).
         */ native.startTime = null;
        native.currentTime = local;
    }
    return true;
};
;
;
;
;
;
;
;
/**
 * Revive values that finished, as a group of animations does when
 * it's played or seeked again.
 */ function revive(anim) {
    for (const track of anim.tracks){
        if (track.isDone) {
            track.isDone = false;
            anim.numDone--;
            track.updateFinished();
        }
    }
}
function setTime(anim, ms, isSeek) {
    revive(anim);
    /**
     * Seeking out of "finished" leaves the animation paused, so play()
     * won't renew finished. Renew it here.
     */ if (anim.state === "finished") anim.updateFinished();
    anim.currentTime = ms;
    const { driver, playbackSpeed } = anim;
    if (driver) {
        if (anim.startTime === null || anim.holdTime !== null || !playbackSpeed) {
            anim.holdTime = ms;
        } else {
            anim.startTime = driver.now() - ms / playbackSpeed;
        }
        driver.start(false);
    } else {
        anim.startTime = 0;
        anim.state = "paused";
        anim.holdTime = ms;
        anim.tick(ms);
    }
    (0, __TURBOPACK__imported__module__63275__1["M"])(anim, (native, track)=>{
        (0, __TURBOPACK__imported__module__63275__1["A"])(native, track);
        native.currentTime = ms;
        anim.holdTime === null && native.play();
    });
    isSeek && (0, __TURBOPACK__imported__module__63275__1["P"])(anim, true);
}
/**
 * The controls of a shared animation.
 */ const animationPlayback = {
    get duration () {
        this.numPending && (0, __TURBOPACK__imported__module__21012__1["f"])();
        return (0, __TURBOPACK__imported__module__63074__1["q"])(this.calculatedDuration);
    },
    get iterationDuration () {
        this.numPending && (0, __TURBOPACK__imported__module__21012__1["f"])();
        let max = 0;
        for (const { calculatedDuration, options } of this.tracks){
            max = Math.max(max, calculatedDuration + (options.delay || 0));
        }
        return (0, __TURBOPACK__imported__module__63074__1["q"])(max);
    },
    play () {
        if (this.isStopped) return;
        if (this.state === "finished") revive(this);
        this.isCancelled = false;
        (0, __TURBOPACK__imported__module__63275__1["g"])(this);
        (0, __TURBOPACK__imported__module__63275__1["M"])(this, (native, track)=>{
            (0, __TURBOPACK__imported__module__63275__1["A"])(native, track);
            native.play();
        });
        (0, __TURBOPACK__imported__module__63275__1["P"])(this, false, true);
    },
    pause () {
        (0, __TURBOPACK__imported__module__63275__1["j"])(this);
        (0, __TURBOPACK__imported__module__63275__1["M"])(this, (native)=>(0, __TURBOPACK__imported__module__63275__1["s"])(this, native));
        (0, __TURBOPACK__imported__module__63275__1["P"])(this);
    },
    complete () {
        if (this.state !== "running") {
            this.play();
        }
        this.state = "finished";
        this.holdTime = null;
        this.js?.start();
        (0, __TURBOPACK__imported__module__63275__1["M"])(this, (native)=>native.finish());
    },
    cancel () {
        this.isCancelling = this.isCancelled = true;
        this.holdTime = null;
        this.startTime = 0;
        this.tick(0);
        (0, __TURBOPACK__imported__module__63275__1["C"])(this);
        (0, __TURBOPACK__imported__module__63275__1["v"])(this, "onCancel");
        (0, __TURBOPACK__imported__module__63275__1["f"])(this);
        this.isCancelling = false;
        (0, __TURBOPACK__imported__module__63275__1["M"])(this, (native)=>{
            (0, __TURBOPACK__imported__module__63275__1["A"])(native);
            native.cancel();
        }, true);
        (0, __TURBOPACK__imported__module__63275__1["Z"])(this);
    },
    get time () {
        this.isOffloaded && this.tick(__TURBOPACK__imported__module__96173__["f"].now());
        return (0, __TURBOPACK__imported__module__63074__1["q"])(this.currentTime);
    },
    set time (newTime){
        setTime(this, (0, __TURBOPACK__imported__module__63074__1["Z"])(newTime), true);
    },
    get speed () {
        return this.playbackSpeed;
    },
    set speed (newSpeed){
        const hasChanged = this.playbackSpeed !== newSpeed && this.driver;
        if (hasChanged) this.updateTime(__TURBOPACK__imported__module__96173__["f"].now());
        this.playbackSpeed = newSpeed;
        if (hasChanged) setTime(this, this.currentTime);
        (0, __TURBOPACK__imported__module__63275__1["M"])(this, (native)=>native.playbackRate = newSpeed);
        (0, __TURBOPACK__imported__module__63275__1["P"])(this);
    },
    /**
     * Follow a timeline. The work is done by what `timelineSupport` holds,
     * which the code that makes animations to attach sets, so that
     * animations that are never attached don't carry it.
     */ attachTimeline (timeline) {
        return __TURBOPACK__imported__module__63275__1["h"].attach(this, timeline);
    },
    follow (timeline) {
        this.unfollow || (this.unfollow = (this.driver?.stop(), timeline.observe(this)));
    }
};
/**
 * The controls of one value. It has no clock of its own: a control of
 * one value controls the shared animation.
 */ const trackPlayback = {
    observe () {
        const timeline = this.scrollTimeline;
        this.scrollTimeline = undefined;
        this.canAccelerate = false;
        timeline && this.parent.follow(timeline);
    },
    get duration () {
        this.isReady || (0, __TURBOPACK__imported__module__21012__1["f"])();
        return (0, __TURBOPACK__imported__module__63074__1["q"])(this.calculatedDuration);
    },
    get iterationDuration () {
        return this.duration + (0, __TURBOPACK__imported__module__63074__1["q"])(this.options.delay || 0);
    },
    get time () {
        return this.parent.time;
    },
    set time (newTime){
        this.parent.time = newTime;
    },
    play () {
        this.parent.play();
    },
    pause () {
        this.parent.pause();
    },
    cancel () {
        this.parent.cancel();
    },
    attachTimeline (timeline) {
        return this.parent.attachTimeline(timeline);
    }
};
const install = (target, controls)=>{
    const descriptors = Object.getOwnPropertyDescriptors(controls);
    for(const key in descriptors)descriptors[key].enumerable = false;
    Object.defineProperties(target, descriptors);
};
let isSupported;
/**
 * Give shared animations their playback controls. Called by the code
 * that hands an animation's controls to its caller, before it does, so
 * that the animations of bundles with no such code don't carry them.
 */ const supportPlayback = ()=>{
    if (isSupported) return;
    isSupported = true;
    install(__TURBOPACK__imported__module__63275__1["m"].prototype, animationPlayback);
    install(__TURBOPACK__imported__module__63275__1["D"].prototype, trackPlayback);
    groupSupport.retime = retime;
};
;
var __TURBOPACK__imported__module__87022__1 = __TURBOPACK__imported__module__87022__;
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
;
;
/**
 * Value transitions differ between subjects by a stagger's delay, or a
 * sequence's times, so a plan is reused for a transition with the same
 * options otherwise.
 */ function isSameTransition(a, b) {
    if (a === b) return true;
    let n = 0;
    for(const key in a){
        if (key !== "delay" && key !== "times" && !isSame(a[key], b[key])) {
            return false;
        }
        n++;
    }
    for(const _ in b)n--;
    return n === 0;
}
/**
 * Sequences make new easing arrays for each value.
 */ const isSame = (a, b)=>a === b || Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i)=>v === b[i]);
function makePlan(name, transition, keyframes, element) {
    const base = {
        ease: "easeOut",
        ...transition,
        name,
        element,
        hasOnUpdate: !!transition.onUpdate
    };
    base.onUpdate = base.onComplete = base.velocity = undefined;
    /**
     * Without a transition for this value, it's given one for its kind.
     */ if (!isTransitionDefined(transition)) {
        Object.assign(base, (0, __TURBOPACK__imported__module__84784__["f"])(name, {
            keyframes
        }));
    }
    base.duration && (base.duration = (0, __TURBOPACK__imported__module__63074__["Z"])(base.duration));
    base.repeatDelay && (base.repeatDelay = (0, __TURBOPACK__imported__module__63074__["Z"])(base.repeatDelay));
    const isInstant = base.type === false || base.duration === 0 && !base.repeatDelay;
    const isSkipped = Boolean(__TURBOPACK__imported__module__46791__["f"].instantAnimations || __TURBOPACK__imported__module__46791__["f"].skipAnimations || element?.shouldSkipAnimations || transition.skipAnimations);
    (isInstant || isSkipped) && makeAnimationInstant(base);
    base.allowFlatten = !transition.type && !transition.ease;
    fillAnimationDefaults(base);
    return {
        transition,
        base,
        isInstant,
        isSkipped,
        isLong: keyframes.length > 2,
        target: keyframes[1]
    };
}
/**
 * The plan's easing as a function, made once for its values on the shared animation.
 */ function planEase(plan) {
    if (!("ease" in plan)) {
        const { ease } = plan.base;
        plan.ease = (0, __TURBOPACK__imported__module__93544__["f"])(ease) ? ease : (0, __TURBOPACK__imported__module__32943__["f"])(ease);
    }
    return plan.ease;
}
function getPlan(ref, name, transition, keyframes, element) {
    const plans = ref.plans || (ref.plans = {});
    let plan = plans[name];
    if (!plan || !isSameTransition(plan.transition, transition) || plan.isLong !== keyframes.length > 2 || plan.target !== keyframes[1] && (plan.target === 0 || keyframes[1] === 0) || plan.base.element?.shouldSkipAnimations !== element?.shouldSkipAnimations) {
        plan = plans[name] = makePlan(name, transition, keyframes, element);
    }
    return plan;
}
/**
 * WAAPI timing and keyframe easing for a value. A tween's is made once
 * for its plan. A generator's depends on the value's own keyframes and
 * velocity.
 */ function waapiTiming(options, ease) {
    const { type, repeat = 0, repeatType, pseudoElement } = options;
    let { duration = 300 } = options;
    if ((0, __TURBOPACK__imported__module__97307__["f"])(type)) {
        /**
         * Without linear() to trace it with, WAAPI runs it as a tween.
         */ if (supportsLinearEasing()) {
            ({ duration, ease } = type.applyToOptions({
                ...options
            }));
        }
    } else if (type !== __TURBOPACK__imported__module__68514__["f"]) {
        return false;
    }
    const easing = mapEasingToNativeEasing(ease === "anticipate" || ease === "backInOut" || ease === "circInOut" ? (0, __TURBOPACK__imported__module__32943__["f"])(ease) : ease, duration);
    const isArray = Array.isArray(easing);
    return [
        {
            duration,
            easing: isArray ? "linear" : easing,
            fill: "both",
            iterations: repeat + 1,
            direction: repeatType === "reverse" ? "alternate" : "normal",
            pseudoElement
        },
        isArray ? easing : undefined
    ];
}
/**
 * Without a subject to read, the origin is the value's own, as the
 * default keyframe resolver reads it, without making one. A value without
 * one is set to its target, which its subscribers are told of.
 */ function resolveNow(target, value) {
    const keyframes = [
        ...target
    ];
    if (keyframes[0] === null) {
        const current = value.get();
        keyframes[0] = current ?? keyframes[keyframes.length - 1];
        current === undefined && value.set(keyframes[0]);
    }
    (0, __TURBOPACK__imported__module__11485__["f"])(keyframes);
    return keyframes;
}
/**
 * A spring from rest follows the same curve over any distance. Only when
 * it's near and slow enough to stop depends on how far it moves. So it's
 * made into an easing over the distance the value moves, which the values
 * of a call that move as far, with the same spring, share. An element's
 * transforms then compose into two keyframes rather than many sampled
 * ones, which the browser parses slowly.
 */ function shareSpring(options, springs) {
    const { keyframes: keyframes$1 } = options;
    const distance = Math.abs(parseFloat(keyframes$1[1]) - parseFloat(keyframes$1[0])) || 100;
    const curve = [
        options.stiffness,
        options.damping,
        options.mass,
        options.duration,
        options.bounce,
        options.visualDuration,
        options.restDelta,
        options.restSpeed
    ] + "";
    const id = curve + distance;
    if (!springs[id]) {
        const easing = (0, __TURBOPACK__imported__module__21748__["f"])(options, distance, __TURBOPACK__imported__module__28409__["y"]);
        springs[id] = {
            ease: easing.ease,
            duration: (0, __TURBOPACK__imported__module__63074__["Z"])(easing.duration),
            type: __TURBOPACK__imported__module__68514__["f"],
            curve
        };
    }
    Object.assign(options, springs[id]);
}
function resolve(track, parent, value, element, springs) {
    const { options } = track;
    const onResolved = (keyframes$1, finalKeyframe)=>{
        const { name, type, velocity, delay } = options;
        /**
         * A value that can't animate between these keyframes is set to
         * its target.
         */ const canAnimateValue = (0, __TURBOPACK__imported__module__55489__["f"])(keyframes$1, name, type, velocity);
        if (!canAnimateValue) {
            if (__TURBOPACK__imported__module__46791__["f"].instantAnimations || !delay) {
                track.update((0, __TURBOPACK__imported__module__14229__["f"])(keyframes$1, options, finalKeyframe));
            }
            keyframes$1[0] = keyframes$1[keyframes$1.length - 1];
            makeAnimationInstant(options);
            options.repeat = 0;
        }
        options.finalKeyframe = finalKeyframe;
        options.keyframes = keyframes$1;
        springs && canAnimateValue && shareSpring(options, springs);
        if (canAnimateValue && !track.composition && supportsBrowserAnimation(options)) {
            (0, __TURBOPACK__imported__module__44573__["f"])(options, __TURBOPACK__imported__module__68514__["f"]);
            const { plan } = track;
            const timing = options.type === __TURBOPACK__imported__module__68514__["f"] ? plan.waapi ?? (plan.waapi = waapiTiming(options, plan.base.ease)) : waapiTiming(options, plan.base.ease);
            if (track.isStopped || parent.isStopped) return;
            if (timing) {
                try {
                    return parent.pool(track, value.owner.current, timing);
                } catch  {}
            }
        }
        track.init();
    };
    const KeyframeResolver$1 = element && (element.KeyframeResolver || __TURBOPACK__imported__module__21012__["p"]);
    if (KeyframeResolver$1) {
        const resolver = new KeyframeResolver$1(options.keyframes, onResolved, options.name, value, element);
        track.resolver = resolver;
        resolver.scheduleResolve();
    } else {
        onResolved(resolveNow(options.keyframes, value));
    }
}
/**
 * Add a value to the caller's shared clock. Without one, give the
 * value a clock of its own and start it here.
 */ const startValueAnimation = (shared, name, value, target, transition = {}, getComposition, element, composes, /**
 * It carries on from an optimised appear animation, so it's never
 * set straight to its target, and reads its origin from its value
 * rather than the element.
 */ isHandoff)=>(onComplete)=>{
        const ref = shared || {};
        const valueTransition = (0, __TURBOPACK__imported__module__87333__["f"])(transition, name) || {};
        const keyframes = Array.isArray(target) ? target : [
            null,
            target
        ];
        const plan = getPlan(ref, name, valueTransition, keyframes, element);
        const { base } = plan;
        /**
     * Delay inherits from the root transition, unlike the rest.
     */ const delay = plan.isSkipped ? 0 : -((transition.elapsed || 0) - (0, __TURBOPACK__imported__module__63074__["Z"])(valueTransition.delay || transition.delay || 0));
        /**
     * Support deprecated way to set initial value. Prefer keyframe
     * syntax.
     */ if (base.from !== undefined) keyframes[0] = base.from;
        /**
     * Set straight to the target, without an animation.
     */ if ((plan.isSkipped || plan.isInstant && !delay) && !isHandoff && value.get() !== undefined) {
            const finalKeyframe = (0, __TURBOPACK__imported__module__14229__["f"])(keyframes, valueTransition);
            if (finalKeyframe !== undefined) {
                __TURBOPACK__imported__module__87022__1["y"].update(()=>{
                    value.set(finalKeyframe);
                    valueTransition.onUpdate?.(finalKeyframe);
                    onComplete();
                    valueTransition.onComplete?.();
                });
                return;
            }
        }
        const velocity = "velocity" in valueTransition ? valueTransition.velocity : value.getVelocity();
        /**
     * Transforms and other compositor values on an HTML element join
     * its group, which plays them in one WAAPI animation.
     */ const composition = getComposition?.(name, value, composes);
        /**
     * An inspector controls the animations it is told of, including
     * those of components, which hand out no controls otherwise. It
     * runs on development builds, so that production builds of
     * components stay without the code.
     */ ("TURBOPACK compile-time value", "production") !== "production" && (0, __TURBOPACK__imported__module__49404__["W"])() && supportPlayback();
        const parent = ref.animation || (ref.animation = new __TURBOPACK__imported__module__63275__["m"](base.driver));
        const parentOptions = parent.options;
        if (base.autoplay === false) parentOptions.autoplay = false;
        parentOptions.startTime ?? (parentOptions.startTime = base.startTime);
        /**
     * Then, or if it must start now, its origin is its value's.
     */ const resolveElement = isHandoff || base.isSync ? undefined : element;
        const options = {
            ...base,
            element: resolveElement,
            ease: composition ? base.ease : planEase(plan),
            keyframes,
            times: valueTransition.times,
            delay,
            velocity,
            motionValue: value
        };
        /**
     * A spring from rest is made into an easing once its keyframes
     * are read.
     */ const { type } = options;
        const springs = composition && (type === "spring" || type === __TURBOPACK__imported__module__28409__["y"]) && !velocity && (ref.springs || (ref.springs = {}));
        const track = parent.add(options, value, plan, onComplete);
        track.composition = composition;
        resolve(track, parent, value, resolveElement, springs);
        shared || parent.start();
        return track;
    };
;
__turbopack_context__.s([
    "f",
    0,
    startValueAnimation
], 84182);
}),69308,19928, 
3069, 
76307, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/drivers/frame.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__96173__ = __turbopack_context__.i(96173);
var __TURBOPACK__imported__module__48940__ = __turbopack_context__.i(48940);
var __TURBOPACK__imported__module__87022__ = __turbopack_context__.i(87022);
;
;
;
const frameloopDriver = (update)=>{
    const passTimestamp = ({ timestamp })=>update(timestamp);
    return {
        start: (keepAlive = true)=>__TURBOPACK__imported__module__87022__["y"].update(passTimestamp, keepAlive),
        stop: ()=>(0, __TURBOPACK__imported__module__87022__["Y"])(passTimestamp),
        /**
         * If we're processing this frame we can use the
         * framelocked timestamp to keep things in sync.
         */ now: ()=>__TURBOPACK__imported__module__48940__["f"].isProcessing ? __TURBOPACK__imported__module__48940__["f"].timestamp : __TURBOPACK__imported__module__96173__["f"].now()
    };
};
;
__turbopack_context__.s([
    "f",
    0,
    frameloopDriver
], 69308);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs [app-client] (ecmascript)
;
const checkStringStartsWith = (token)=>(key)=>typeof key === "string" && key.startsWith(token);
const isCSSVariableName = /*@__PURE__*/ checkStringStartsWith("--");
const startsAsVariableToken = /*@__PURE__*/ checkStringStartsWith("var(--");
const isCSSVariableToken = (value)=>{
    const startsWithToken = startsAsVariableToken(value);
    if (!startsWithToken) return false;
    // Ensure any comments are stripped from the value as this can harm performance of the regex.
    return singleCssVariableRegex.test(value.split("/*")[0].trim());
};
const singleCssVariableRegex = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
/**
 * Check if a value contains a CSS variable anywhere (e.g. inside calc()).
 * Unlike isCSSVariableToken which checks if the value IS a var() token,
 * this checks if the value CONTAINS var() somewhere in the string.
 */ function containsCSSVariable(value) {
    if (typeof value !== "string") return false;
    // Strip comments to avoid false positives
    return value.split("/*")[0].includes("var(--");
}
;
__turbopack_context__.s([
    "A",
    0,
    isCSSVariableName,
    "t",
    0,
    containsCSSVariable,
    "u",
    0,
    isCSSVariableToken
], 19928);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs [app-client] (ecmascript)
;
const singleColorRegex = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;
;
__turbopack_context__.s([
    "f",
    0,
    singleColorRegex
], 3069);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/numbers/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__76959__ = __turbopack_context__.i(76959);
;
const test = (v)=>typeof v === "number";
const number = {
    test,
    parse: parseFloat,
    transform: (v)=>v
};
const alpha = {
    test,
    parse: parseFloat,
    transform: (v)=>(0, __TURBOPACK__imported__module__76959__["f"])(0, 1, v)
};
const scale = {
    test,
    parse: parseFloat,
    transform: (v)=>v,
    default: 1
};
;
__turbopack_context__.s([
    "H",
    0,
    number,
    "Z",
    0,
    scale,
    "_",
    0,
    alpha
], 76307);
}),21012,44493, 
97307, 
55489, 
84784, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__72590__ = __turbopack_context__.i(72590);
var __TURBOPACK__imported__module__47507__ = __turbopack_context__.i(47507);
var __TURBOPACK__imported__module__81296__ = __turbopack_context__.i(81296);
var __TURBOPACK__imported__module__69577__ = __turbopack_context__.i(69577);
var __TURBOPACK__imported__module__75554__ = __turbopack_context__.i(75554);
var __TURBOPACK__imported__module__11485__ = __turbopack_context__.i(11485);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__81296__1 = __TURBOPACK__imported__module__81296__;
var __TURBOPACK__imported__module__57788__ = __turbopack_context__.i(57788);
var __TURBOPACK__imported__module__76307__ = __turbopack_context__.i(76307);
var __TURBOPACK__imported__module__65091__ = __turbopack_context__.i(65091);
;
;
;
;
const isNumOrPxType = (v)=>v === __TURBOPACK__imported__module__76307__["H"] || v === __TURBOPACK__imported__module__65091__["L"];
const transformKeys = new Set([
    "x",
    "y",
    "z"
]);
const nonTranslationalTransformKeys = /* @__PURE__ */ __TURBOPACK__imported__module__57788__["$"].filter((key)=>!transformKeys.has(key));
/**
 * Reset any bounding box-changing transforms so the element can be
 * measured. Returns the values to restore. Values already at their
 * default don't change the box, so they're left alone: an element with
 * only `rotate: 0` doesn't need to be re-rendered before measuring.
 */ function removeNonTranslationalTransform(visualElement) {
    const removedTransforms = [];
    nonTranslationalTransformKeys.forEach((key)=>{
        const value = visualElement.getValue(key);
        if (value !== undefined) {
            const current = value.get();
            const reset = (0, __TURBOPACK__imported__module__81296__1["P"])(key);
            if (current === reset) return;
            removedTransforms.push([
                key,
                current
            ]);
            value.set(reset);
        }
    });
    return removedTransforms;
}
/**
 * Values that can only be measured from the bounding box. Elements with
 * these values need bounding box-changing transforms removed first.
 */ const boxDependentValues = new Set([
    "bottom",
    "right"
]);
/**
 * Computed width/height is already in pixels and unaffected by
 * transforms. It's "auto" for elements without a layout box (e.g. inline),
 * in which case we fall back to measuring the bounding box.
 */ function measureDimension(computed, measureBox, axis, paddingStart, paddingEnd, boxSizing) {
    const px = parseFloat(computed);
    if (!isNaN(px)) return px;
    const { min, max } = measureBox()[axis];
    const size = max - min;
    return boxSizing === "border-box" ? size : size - parseFloat(paddingStart) - parseFloat(paddingEnd);
}
const transformX = ({ transform })=>(0, __TURBOPACK__imported__module__81296__1["g"])(transform, "x");
const transformY = ({ transform })=>(0, __TURBOPACK__imported__module__81296__1["g"])(transform, "y");
const positionalValues = {
    // Dimensions
    width: ({ width, paddingLeft = "0", paddingRight = "0", boxSizing }, measureBox)=>measureDimension(width, measureBox, "x", paddingLeft, paddingRight, boxSizing),
    height: ({ height, paddingTop = "0", paddingBottom = "0", boxSizing }, measureBox)=>measureDimension(height, measureBox, "y", paddingTop, paddingBottom, boxSizing),
    top: ({ top })=>parseFloat(top),
    left: ({ left })=>parseFloat(left),
    bottom: ({ top }, measureBox)=>{
        const { y } = measureBox();
        return parseFloat(top) + (y.max - y.min);
    },
    right: ({ left }, measureBox)=>{
        const { x } = measureBox();
        return parseFloat(left) + (x.max - x.min);
    },
    // Transform, including translate longform names
    x: transformX,
    y: transformY,
    translateX: transformX,
    translateY: transformY
};
;
__turbopack_context__.s([
    "D",
    0,
    isNumOrPxType,
    "f",
    0,
    boxDependentValues,
    "k",
    0,
    positionalValues,
    "l",
    0,
    removeNonTranslationalTransform
], 44493);
var __TURBOPACK__imported__module__87022__ = __turbopack_context__.i(87022);
;
;
;
;
;
;
;
const toResolve = new Set();
let isScheduled = false;
let anyNeedsMeasurement = false;
let isForced = false;
function measureAllKeyframes() {
    if (anyNeedsMeasurement) {
        const resolversToMeasure = [];
        const elementsToMeasure = new Set();
        const elementsToUntransform = new Set();
        toResolve.forEach((resolver)=>{
            if (!resolver.needsMeasurement) return;
            resolversToMeasure.push(resolver);
            elementsToMeasure.add(resolver.element);
            if (boxDependentValues.has(resolver.name)) {
                elementsToUntransform.add(resolver.element);
            }
        });
        const transformsToRestore = new Map();
        /**
         * Write pass
         * Values measured from the bounding box need bounding box-changing
         * transforms removed first. Values read from computed style don't.
         */ elementsToUntransform.forEach((element)=>{
            const removedTransforms = removeNonTranslationalTransform(element);
            if (!removedTransforms.length) return;
            transformsToRestore.set(element, removedTransforms);
            element.render();
        });
        // Read
        resolversToMeasure.forEach((resolver)=>resolver.measureInitialState());
        // Write
        elementsToMeasure.forEach((element)=>{
            element.render();
            const restore = transformsToRestore.get(element);
            if (restore) {
                restore.forEach(([key, value])=>{
                    element.getValue(key)?.set(value);
                });
            }
        });
        // Read
        resolversToMeasure.forEach((resolver)=>resolver.measureEndState());
        // Write
        resolversToMeasure.forEach((resolver)=>{
            if (resolver.suspendedScrollY !== undefined) {
                window.scrollTo(0, resolver.suspendedScrollY);
            }
        });
    }
    anyNeedsMeasurement = false;
    isScheduled = false;
    toResolve.forEach((resolver)=>resolver.complete(isForced));
    toResolve.clear();
}
function readAllKeyframes() {
    (0, __TURBOPACK__imported__module__81296__["i"])(()=>toResolve.forEach((resolver)=>{
            resolver.readKeyframes();
            if (resolver.needsMeasurement) {
                anyNeedsMeasurement = true;
            }
        }));
}
function flushKeyframeResolvers() {
    isForced = true;
    readAllKeyframes();
    measureAllKeyframes();
    isForced = false;
}
/**
 * Normalise a value read from the subject into an animation origin: a
 * number read as a string ("0", "200") becomes a number, and a value
 * that isn't animatable (e.g. "none") but whose target is becomes an
 * animatable zero in the shape of the target.
 */ function readOrigin(value, name, target) {
    if (typeof value === "string") {
        if ((0, __TURBOPACK__imported__module__72590__["f"])(value) || (0, __TURBOPACK__imported__module__47507__["f"])(value)) {
            return parseFloat(value);
        } else if (!__TURBOPACK__imported__module__69577__["u"].test(value) && __TURBOPACK__imported__module__69577__["u"].test(target)) {
            return (0, __TURBOPACK__imported__module__75554__["f"])(name, target);
        }
    }
    return value ?? undefined;
}
/**
 * Give a value its origin without telling its subscribers, so nothing
 * is written. The node that renders it still learns of it, as it
 * writes a shared style like `transform` from every key's latest value.
 */ function setOrigin(motionValue, origin, element, name) {
    motionValue.setCurrent(origin);
    if (name && element?.latestValues) element.latestValues[name] = origin;
}
class KeyframeResolver {
    constructor(unresolvedKeyframes, onComplete, name, motionValue, element, isAsync = false){
        this.state = "pending";
        /**
         * Track whether this resolver needs to perform a measurement
         * to resolve its keyframes.
         */ this.needsMeasurement = false;
        this.unresolvedKeyframes = [
            ...unresolvedKeyframes
        ];
        this.onComplete = onComplete;
        this.name = name;
        this.motionValue = motionValue;
        this.element = element;
        this.isAsync = isAsync;
    }
    scheduleResolve() {
        this.state = "scheduled";
        if (this.isAsync) {
            toResolve.add(this);
            if (!isScheduled) {
                isScheduled = true;
                __TURBOPACK__imported__module__87022__["y"].read(readAllKeyframes);
                __TURBOPACK__imported__module__87022__["y"].resolveKeyframes(measureAllKeyframes);
            }
        } else {
            this.readKeyframes();
            this.complete();
        }
    }
    readKeyframes() {
        const { unresolvedKeyframes, name, element, motionValue } = this;
        // If initial keyframe is null we need to read it from the DOM
        if (unresolvedKeyframes[0] === null) {
            const currentValue = motionValue?.get();
            // TODO: This doesn't work if the final keyframe is a wildcard
            const finalKeyframe = unresolvedKeyframes[unresolvedKeyframes.length - 1];
            if (currentValue !== undefined) {
                unresolvedKeyframes[0] = currentValue;
            } else if (element && name) {
                const valueAsRead = readOrigin(element.readValue(name, finalKeyframe), name, finalKeyframe);
                if (valueAsRead !== undefined) {
                    unresolvedKeyframes[0] = valueAsRead;
                }
            }
            if (unresolvedKeyframes[0] === undefined) {
                unresolvedKeyframes[0] = finalKeyframe;
            }
            /**
             * A value made ahead of this read starts where the subject
             * already is, so it isn't written back to it. Writing a style
             * changes the style attribute, which on a page with rules
             * that match on it makes the browser restyle the element and
             * everything inside it.
             *
             * A value that never leaves its origin is written now, as no
             * later change would write it, and what was read isn't always
             * what the subject shows (originX reads as 0 with no
             * transform-origin set).
             */ if (motionValue && currentValue === undefined) {
                const origin = unresolvedKeyframes[0];
                unresolvedKeyframes.some((keyframe)=>keyframe !== null && keyframe !== origin) ? setOrigin(motionValue, origin, element, name) : motionValue.set(origin);
            }
        }
        (0, __TURBOPACK__imported__module__11485__["f"])(unresolvedKeyframes);
    }
    measureInitialState() {}
    measureEndState() {}
    complete(isForcedComplete = false) {
        this.state = "complete";
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, isForcedComplete);
        toResolve.delete(this);
    }
    cancel() {
        if (this.state === "scheduled") {
            toResolve.delete(this);
            this.state = "pending";
        }
    }
    resume() {
        if (this.state === "pending") this.scheduleResolve();
    }
}
;
__turbopack_context__.s([
    "f",
    0,
    flushKeyframeResolvers,
    "p",
    0,
    KeyframeResolver
], 21012);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__65566__ = __turbopack_context__.i(65566);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs [app-client] (ecmascript)
;
function isGenerator(type) {
    return typeof type === "function" && "applyToOptions" in type;
}
;
__turbopack_context__.s([
    "f",
    0,
    isGenerator
], 97307);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__69577__1 = __TURBOPACK__imported__module__69577__;
;
/**
 * Check if a value is animatable. Examples:
 *
 * ✅: 100, "100px", "#fff"
 * ❌: "block", "url(2.jpg)"
 * @param value
 *
 * @internal
 */ const isAnimatable = (value, name)=>{
    // If the list of keys that might be non-animatable grows, replace with Set
    if (name === "zIndex") return false;
    // If it's a number or a keyframes array, we can animate it. We might at some point
    // need to do a deep isAnimatable check of keyframes, or let Popmotion handle this,
    // but for now lets leave it like this for performance reasons
    if (typeof value === "number" || Array.isArray(value)) return true;
    if (typeof value === "string" && // It's animatable if we have a string
    (__TURBOPACK__imported__module__69577__1["u"].test(value) || value === "0") && // And it contains numbers and/or colors
    !value.startsWith("url(") // Unless it starts with "url("
    ) {
        return true;
    }
    return false;
};
;
;
;
;
function hasKeyframesChanged(keyframes) {
    const current = keyframes[0];
    if (keyframes.length === 1) return true;
    for(let i = 0; i < keyframes.length; i++){
        if (keyframes[i] !== current) return true;
    }
}
function canAnimate(keyframes, name, type, velocity) {
    /**
     * Check if we're able to animate between the start and end keyframes,
     * and throw a warning if we're attempting to animate between one that's
     * animatable and another that isn't.
     */ const originKeyframe = keyframes[0];
    if (originKeyframe === null) {
        return false;
    }
    /**
     * These aren't traditionally animatable but we do support them.
     * In future we could look into making this more generic or replacing
     * this function with mix() === mixImmediate
     */ if (name === "display" || name === "visibility") return true;
    const targetKeyframe = keyframes[keyframes.length - 1];
    const isOriginAnimatable = isAnimatable(originKeyframe, name);
    const isTargetAnimatable = isAnimatable(targetKeyframe, name);
    // Always skip if any of these are true
    if (!isOriginAnimatable || !isTargetAnimatable) {
        // Only build the message when we're going to warn
        isOriginAnimatable !== isTargetAnimatable && ("TURBOPACK compile-time value", "production") !== "production" && (0, __TURBOPACK__imported__module__65566__["w"])(false, `You are trying to animate ${name} from "${originKeyframe}" to "${targetKeyframe}". "${isOriginAnimatable ? targetKeyframe : originKeyframe}" is not an animatable value.`, "value-not-animatable");
        return false;
    }
    return hasKeyframesChanged(keyframes) || (type === "spring" || isGenerator(type)) && velocity;
}
;
__turbopack_context__.s([
    "f",
    0,
    canAnimate
], 55489);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__57788__1 = __TURBOPACK__imported__module__57788__;
;
const underDampedSpring = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
};
const criticallyDampedSpring = (target)=>({
        type: "spring",
        stiffness: 550,
        damping: target === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10
    });
const keyframesTransition = {
    type: "keyframes",
    duration: 0.8
};
/**
 * Default easing curve is a slightly shallower version of
 * the default browser easing curve.
 */ const ease = {
    type: "keyframes",
    ease: [
        0.25,
        0.1,
        0.35,
        1
    ],
    duration: 0.3
};
const getDefaultTransition = (valueKey, { keyframes })=>{
    if (keyframes.length > 2) {
        return keyframesTransition;
    } else if (__TURBOPACK__imported__module__57788__1["P"].has(valueKey)) {
        return valueKey.startsWith("scale") ? criticallyDampedSpring(keyframes[1]) : underDampedSpring;
    }
    return ease;
};
;
__turbopack_context__.s([
    "f",
    0,
    getDefaultTransition
], 84784);
}),87333,53034, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs [app-client] (ecmascript)
;
/**
 * If `transition` has `inherit: true`, shallow-merge it with
 * `parentTransition` (child keys win) and strip the `inherit` key.
 * Otherwise return `transition` unchanged.
 */ function resolveTransition(transition, parentTransition) {
    if (transition?.inherit && parentTransition) {
        const { inherit: _, ...rest } = transition;
        return {
            ...parentTransition,
            ...rest
        };
    }
    return transition;
}
;
__turbopack_context__.s([
    "f",
    0,
    resolveTransition
], 53034);
;
function getValueTransition(transition, key) {
    const valueTransition = transition?.[key] ?? transition?.["default"] ?? transition;
    if (valueTransition !== transition) {
        return resolveTransition(valueTransition, transition);
    }
    return valueTransition;
}
;
__turbopack_context__.s([
    "f",
    0,
    getValueTransition
], 87333);
}),44618,34474, 
31063, 
14229, 
76959, 
56512, 
66857, 
21748, 
28409, 
29462, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/effects/style/output.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs [app-client] (ecmascript)
;
const isCSSVar = (name)=>name.startsWith("--");
;
__turbopack_context__.s([
    "f",
    0,
    isCSSVar
], 34474);
;
/**
 * The style effect's output to an element. Animations hand their values to
 * these rather than writing styles or starting WAAPI animations themselves.
 */ /**
 * Write a style, or a CSS variable, as an inline style.
 */ function setStyle(element, name, value) {
    isCSSVar(name) ? element.style.setProperty(name, value) : element.style[name] = value;
}
/**
 * Start a WAAPI animation of an element's styles.
 */ const animateStyle = (element, keyframes, options)=>element.animate(keyframes, options);
/**
 * Make a WAAPI animation of an element's styles that starts when its
 * startTime is set. Playing it first, as element.animate() does, would
 * leave WebKit holding that play's ready time once startTime ends the
 * play, and it uses that for the next updatePlaybackRate(), so the
 * animation would jump.
 */ const createStyleAnimation = (element, keyframes, options)=>new Animation(new KeyframeEffect(element, keyframes, options));
;
__turbopack_context__.s([
    "G",
    0,
    setStyle,
    "o",
    0,
    createStyleAnimation,
    "t",
    0,
    animateStyle
], 44618);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/utils/sample-delta.mjs [app-client] (ecmascript)
;
/**
 * 10ms is chosen here as it strikes a balance between smooth
 * results (more than one keyframe per frame at 60fps) and
 * keyframe quantity.
 */ const sampleDelta = 10; //ms
;
__turbopack_context__.s([
    "f",
    0,
    sampleDelta
], 31063);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs [app-client] (ecmascript)
;
function getFinalKeyframe(keyframes, { repeat, repeatType = "loop" }, finalKeyframe, speed = 1) {
    /**
     * The first and last keyframes that aren't null, and how many there
     * are. Found in one pass rather than filtering into a new array, as
     * this runs for every value of every animation.
     */ let first;
    let last;
    let numResolved = 0;
    for(let i = 0; i < keyframes.length; i++){
        const keyframe = keyframes[i];
        if (keyframe !== null) {
            if (!numResolved++) first = keyframe;
            last = keyframe;
        }
    }
    const useFirstKeyframe = speed < 0 || repeat && repeatType !== "loop" && repeat % 2 === 1;
    const index = useFirstKeyframe ? 0 : numResolved - 1;
    return !index || finalKeyframe === undefined ? index ? last : first : finalKeyframe;
}
;
__turbopack_context__.s([
    "f",
    0,
    getFinalKeyframe
], 14229);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/generators/inertia.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/generators/spring.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__63074__ = __turbopack_context__.i(63074);
var __TURBOPACK__imported__module__65566__ = __turbopack_context__.i(65566);
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/clamp.mjs [app-client] (ecmascript)
;
const clamp = (min, max, v)=>{
    if (v > max) return max;
    if (v < min) return min;
    return v;
};
;
__turbopack_context__.s([
    "f",
    0,
    clamp
], 76959);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs [app-client] (ecmascript)
;
const generateLinearEasing = (easing, duration, resolution = 10 // as milliseconds
)=>{
    let points = "";
    const numPoints = Math.max(Math.round(duration / resolution), 2);
    for(let i = 0; i < numPoints; i++){
        points += Math.round(easing(i / (numPoints - 1)) * 10000) / 10000 + ", ";
    }
    return `linear(${points.substring(0, points.length - 2)})`;
};
;
__turbopack_context__.s([
    "f",
    0,
    generateLinearEasing
], 56512);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/generators/utils/calc-duration.mjs [app-client] (ecmascript)
;
/**
 * Implement a practical max duration for keyframe generation
 * to prevent infinite loops
 */ const maxGeneratorDuration = 20000;
function calcGeneratorDuration(generator, timeStep = 50, maxDuration = maxGeneratorDuration, keyframes) {
    let duration = 0;
    let state = generator.next(duration);
    keyframes?.push(state.value);
    while(!state.done && duration < maxDuration){
        duration += timeStep;
        state = generator.next(duration);
        keyframes?.push(state.value);
    }
    return duration >= maxDuration ? Infinity : duration;
}
;
__turbopack_context__.s([
    "y",
    0,
    calcGeneratorDuration,
    "z",
    0,
    maxGeneratorDuration
], 66857);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__63074__1 = __TURBOPACK__imported__module__63074__;
;
;
/**
 * Create a progress => progress easing function from a generator.
 */ function createGeneratorEasing(options, scale = 100, createGenerator) {
    /**
     * The easing is generated over 0 - scale, but velocity is in the
     * value's own units, so scale it to match. Otherwise an interrupted
     * spring hands off the wrong speed, or direction. Keyframes with
     * units (colours, filters, mixed units) give NaN, which is falsy,
     * so their velocity passes through unscaled.
     */ const { keyframes: k, velocity: v } = options;
    const delta = k && k[k.length - 1] - k[0];
    const generator = createGenerator({
        ...options,
        velocity: v && delta ? v * scale / delta : v,
        keyframes: [
            0,
            scale
        ]
    });
    const duration = Math.min(calcGeneratorDuration(generator), maxGeneratorDuration);
    return {
        type: "keyframes",
        ease: (progress)=>{
            return generator.next(duration * progress).value / scale;
        },
        duration: (0, __TURBOPACK__imported__module__63074__1["q"])(duration)
    };
}
;
__turbopack_context__.s([
    "f",
    0,
    createGeneratorEasing
], 21748);
;
;
;
;
// Default spring physics
const defaultStiffness = 100;
const defaultDamping = 10;
const defaultMass = 1.0;
// Default duration/bounce-based options
const defaultDuration = 800; // in ms
const defaultBounce = 0.3;
const defaultVisualDuration = 0.3; // in seconds
// Rest thresholds
const restSpeedGranular = 0.01;
const restSpeedDefault = 2;
const restDeltaGranular = 0.005;
const restDeltaDefault = 0.5;
// Limits
const minDuration = 0.01; // in seconds
const maxDuration = 10.0; // in seconds
const minDamping = 0.05;
/**
 * Maps bounce to a damping ratio as SwiftUI does: 0 is critically damped, and
 * it approaches undamped towards 1 and infinitely overdamped towards -1. Both
 * ends are limited so the spring still moves and settles.
 */ const bounceToDampingRatio = (bounce)=>bounce < 0 ? 1 / Math.max(1 + bounce, minDamping) : Math.max(1 - bounce, minDamping);
/**
 * Scales an overdamped spring's undamped frequency so that, at its defining
 * time, it has as far left to go as the critically damped spring that's
 * criticalFreqTime radians in by then. A negative bounce then changes the
 * shape of the curve, not when it arrives. 1 at a damping ratio of 1, so
 * there's no jump at a bounce of 0.
 *
 * Solved by Newton on the remaining distance (times fast - slow), which is
 * convex from criticalFreqTime onwards. criticalFreqTime is always below the
 * answer, so it converges from below without overshooting.
 */ function overdampedFreqScale(dampingRatio, criticalFreqTime) {
    if (!(dampingRatio > 1)) return 1;
    const root = Math.sqrt(dampingRatio * dampingRatio - 1);
    const slow = dampingRatio - root;
    const fast = dampingRatio + root;
    const target = 2 * root * Math.exp(-criticalFreqTime) * (1 + criticalFreqTime);
    return approximateRoot((freqTime)=>fast * Math.exp(-slow * freqTime) - slow * Math.exp(-fast * freqTime) - target, (freqTime)=>Math.exp(-fast * freqTime) - Math.exp(-slow * freqTime), criticalFreqTime) / criticalFreqTime;
}
function calcAngularFreq(undampedFreq, dampingRatio) {
    return undampedFreq * Math.sqrt(1 - dampingRatio * dampingRatio);
}
const rootIterations = 12;
function approximateRoot(envelope, derivative, initialGuess) {
    let result = initialGuess;
    for(let i = 1; i < rootIterations; i++){
        result = result - envelope(result) / derivative(result);
    }
    return result;
}
/**
 * This is ported from the Framer implementation of duration-based spring resolution.
 */ const safeMin = 0.001;
/**
 * Assumes zero initial velocity and the default mass: duration springs start
 * from rest so they end exactly at their duration. Only resolves without
 * valid physics. Returns NaN physics when the root search doesn't converge.
 */ function findSpring({ duration = defaultDuration, bounce = defaultBounce }) {
    let envelope;
    let derivative;
    ("TURBOPACK compile-time value", "production") !== "production" && (0, __TURBOPACK__imported__module__65566__["w"])(duration <= (0, __TURBOPACK__imported__module__63074__["Z"])(maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
    const dampingRatio = bounceToDampingRatio(bounce);
    duration = clamp(minDuration, maxDuration, (0, __TURBOPACK__imported__module__63074__["q"])(duration));
    if (dampingRatio < 1) {
        /**
         * Underdamped spring
         */ envelope = (undampedFreq)=>{
            const exponentialDecay = undampedFreq * dampingRatio;
            const delta = exponentialDecay * duration;
            const b = calcAngularFreq(undampedFreq, dampingRatio);
            const c = Math.exp(-delta);
            return safeMin - exponentialDecay / b * c;
        };
        derivative = (undampedFreq)=>{
            const exponentialDecay = undampedFreq * dampingRatio;
            const delta = exponentialDecay * duration;
            const e = dampingRatio * dampingRatio * undampedFreq * undampedFreq * duration;
            const f = Math.exp(-delta);
            const g = calcAngularFreq(undampedFreq * undampedFreq, dampingRatio);
            const factor = -envelope(undampedFreq) + safeMin > 0 ? -1 : 1;
            return factor * -e * f / g;
        };
    } else {
        /**
         * Critically-damped spring. Overdamped springs reuse this root,
         * scaled below.
         */ envelope = (undampedFreq)=>{
            const a = Math.exp(-undampedFreq * duration);
            const b = undampedFreq * duration + 1;
            return -safeMin + a * b;
        };
        derivative = (undampedFreq)=>{
            const a = Math.exp(-undampedFreq * duration);
            const b = -undampedFreq * (duration * duration);
            return a * b;
        };
    }
    const initialGuess = 5 / duration;
    const criticalFreq = approximateRoot(envelope, derivative, initialGuess);
    const undampedFreq = criticalFreq * overdampedFreqScale(dampingRatio, criticalFreq * duration);
    const stiffness = undampedFreq * undampedFreq;
    return {
        stiffness,
        damping: dampingRatio * 2 * Math.sqrt(stiffness),
        duration: (0, __TURBOPACK__imported__module__63074__["Z"])(duration)
    };
}
/**
 * Spring physics must be finite. stiffness and mass are also divisors so must
 * be positive, whereas a damping of 0 is a valid, perpetually oscillating
 * spring. Relational rather than Number.isFinite so numeric strings still
 * coerce.
 */ const isValidPhysics = (value, canBeZero)=>(canBeZero ? value >= 0 : value > 0) && value < Infinity;
/**
 * Returns value if it's usable spring physics, otherwise undefined so callers
 * fall back to the default. An explicit `undefined`, e.g. from a forwarded
 * optional prop, must fall back too. Invalid physics would otherwise resolve
 * to NaN spring values that never report done.
 */ function resolvePhysics(value, canBeZero) {
    if (isValidPhysics(value, canBeZero)) return value;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return undefined;
}
function getSpringOptions(options) {
    /**
     * Resolve physics before choosing between physics- and duration-based
     * resolution, so an invalid stiffness doesn't also silently discard a
     * valid duration/bounce.
     */ const validStiffness = resolvePhysics(options.stiffness);
    const validDamping = resolvePhysics(options.damping, true);
    const validMass = resolvePhysics(options.mass);
    const springOptions = {
        ...options,
        stiffness: validStiffness ?? defaultStiffness,
        damping: validDamping ?? defaultDamping,
        mass: validMass ?? defaultMass,
        isResolvedFromDuration: false,
        // stiffness/damping/mass overrides duration/bounce
        isTimeDefined: (validStiffness ?? validDamping ?? validMass) === undefined && (options.duration !== undefined || options.bounce !== undefined)
    };
    if (springOptions.isTimeDefined) {
        if (options.visualDuration) {
            const dampingRatio = bounceToDampingRatio(options.bounce || 0);
            const root = 2 * Math.PI / (options.visualDuration * 1.2) * overdampedFreqScale(dampingRatio, 2 * Math.PI / 1.2);
            springOptions.stiffness = root * root;
            springOptions.damping = 2 * dampingRatio * Math.sqrt(springOptions.stiffness);
        } else {
            Object.assign(springOptions, findSpring(springOptions));
            springOptions.isResolvedFromDuration = true;
        }
        /**
         * Time options can degenerate: a NaN bounce gives a NaN damping, an
         * infinite visualDuration a 0 stiffness, and findSpring NaN for both
         * when it doesn't converge. Replace the two together, so the
         * relationship duration resolution establishes between them is never
         * left half-overwritten.
         */ if (!isValidPhysics(springOptions.stiffness) || !isValidPhysics(springOptions.damping, true)) {
            springOptions.stiffness = defaultStiffness;
            springOptions.damping = defaultDamping;
        }
    }
    return springOptions;
}
function springGenerator(optionsOrVisualDuration = defaultVisualDuration, bounce = defaultBounce) {
    const options = typeof optionsOrVisualDuration !== "object" ? {
        visualDuration: optionsOrVisualDuration,
        keyframes: [
            0,
            1
        ],
        bounce
    } : optionsOrVisualDuration;
    const origin = options.keyframes[0];
    const target = options.keyframes[options.keyframes.length - 1];
    /**
     * This is the Iterator-spec return value. We ensure it's mutable rather than using a generator
     * to reduce GC during animation.
     */ const state = {
        done: false,
        value: origin
    };
    const { stiffness, damping, mass, duration, isResolvedFromDuration, isTimeDefined } = getSpringOptions(options);
    /**
     * A duration spring must end exactly at its duration, and it's settled
     * from rest by then. Inherited velocity could leave it still moving, so
     * it starts from rest. Every other spring, visualDuration included, ends
     * when it comes to rest, so inherits velocity as its initial condition.
     */ const inheritVelocity = (velocity)=>isResolvedFromDuration ? 0 : -(0, __TURBOPACK__imported__module__63074__["q"])(velocity);
    const dampingRatio = damping / (2 * Math.sqrt(stiffness * mass));
    const undampedAngularFreq = (0, __TURBOPACK__imported__module__63074__["q"])(Math.sqrt(stiffness / mass));
    const decay = dampingRatio * undampedAngularFreq;
    /**
     * Everything that changes when the spring is retargeted: written by
     * retarget() and update(), read by the resolvers. Grouped on one object,
     * like the coefficients (c) below. Writing doubles to object fields
     * measured marginally faster than to captured let variables in optimised
     * code; neither allocates, so this is a grouping choice, not a GC one.
     */ const s = {
        target,
        delta: target - origin,
        velocity: inheritVelocity(options.velocity) || 0,
        restSpeed: 0,
        restDelta: 0
    };
    /**
     * If we're working on a granular scale, use smaller defaults for determining
     * when the spring is finished.
     *
     * These defaults have been selected empirically based on what strikes a good
     * ratio between feeling good and finishing as soon as changes are imperceptible.
     */ const setRestThresholds = ()=>{
        const isGranularScale = Math.abs(s.delta) < 5;
        s.restSpeed = options.restSpeed || (isGranularScale ? restSpeedGranular : restSpeedDefault);
        s.restDelta = options.restDelta || (isGranularScale ? restDeltaGranular : restDeltaDefault);
    };
    setRestThresholds();
    let resolveSpring;
    let resolveVelocity;
    /**
     * Derives the coefficients that depend on origin, target and initial
     * velocity. Called once now and again whenever the spring is retargeted.
     */ let update;
    if (dampingRatio < 1) {
        const angularFreq = calcAngularFreq(undampedAngularFreq, dampingRatio);
        /**
         * A is the position coefficient, sinC/cosC the coefficients of the
         * analytical derivative (px/ms). The exp/sin/cos terms depend only
         * on t, so they're memoized by t independently of the target: a
         * spring retargeted every frame samples the same t each frame and
         * skips the transcendentals entirely.
         */ const c = {
            A: 0,
            sinC: 0,
            cosC: 0,
            t: -1,
            env: 0,
            sin: 0,
            cos: 0
        };
        update = ()=>{
            c.A = (s.velocity + decay * s.delta) / angularFreq;
            c.sinC = decay * c.A + s.delta * angularFreq;
            c.cosC = decay * s.delta - c.A * angularFreq;
        };
        const sample = (t)=>{
            if (t !== c.t) {
                c.t = t;
                c.env = Math.exp(-decay * t);
                c.sin = Math.sin(angularFreq * t);
                c.cos = Math.cos(angularFreq * t);
            }
        };
        // Underdamped spring
        resolveSpring = (t)=>{
            sample(t);
            return s.target - c.env * (c.A * c.sin + s.delta * c.cos);
        };
        resolveVelocity = (t)=>{
            sample(t);
            return c.env * (c.sinC * c.sin + c.cosC * c.cos);
        };
    } else if (dampingRatio === 1) {
        const c = {
            C: 0
        };
        update = ()=>{
            c.C = s.velocity + undampedAngularFreq * s.delta;
        };
        // Critically damped spring
        resolveSpring = (t)=>s.target - Math.exp(-undampedAngularFreq * t) * (s.delta + c.C * t);
        // Analytical derivative of critically damped spring (px/ms)
        resolveVelocity = (t)=>Math.exp(-undampedAngularFreq * t) * (undampedAngularFreq * c.C * t - s.velocity);
    } else {
        /**
         * Overdamped spring: the sum of a slow and a fast decaying
         * exponential, so no term can overflow however heavily it's damped.
         */ const dampedAngularFreq = undampedAngularFreq * Math.sqrt(dampingRatio * dampingRatio - 1);
        const slow = decay - dampedAngularFreq;
        const fast = decay + dampedAngularFreq;
        /**
         * Physics-defined springs keep a non-physical limit: once
         * dampedAngularFreq * t passes 300, both terms decay at the damping
         * rate. Heavily overdamped drag springs (dragElastic: 0,
         * dragTransition) rely on this to settle almost at once rather than
         * creep at stiffness / damping. It only applies when reached within
         * 300ms (a dampedAngularFreq of 1 rad/ms), so it reads as a stiff
         * spring snapping into place: any later and it cuts off a slow spring
         * that's visibly still moving (#1207). Negative bounce needs the
         * exact curve, so time-defined springs are exempt.
         */ const limit = dampedAngularFreq < 1 || isTimeDefined ? Infinity : 300 / dampedAngularFreq;
        const decayAt = (rate, t)=>Math.exp(t > limit ? (decay - rate) * limit - decay * t : -rate * t);
        const c = {
            S: 0,
            F: 0
        };
        update = ()=>{
            const P = (s.velocity + decay * s.delta) / dampedAngularFreq;
            c.S = (s.delta + P) / 2;
            c.F = (s.delta - P) / 2;
        };
        resolveSpring = (t)=>s.target - c.S * decayAt(slow, t) - c.F * decayAt(fast, t);
        // Analytical derivative of overdamped spring (px/ms)
        resolveVelocity = (t)=>slow * c.S * decayAt(slow, t) + fast * c.F * decayAt(fast, t);
    }
    update();
    const calculatedDuration = isResolvedFromDuration ? duration || null : null;
    const generator = {
        calculatedDuration,
        /**
         * Aim the spring at a new target from its current position and
         * velocity, reusing the resolved physics and closures.
         */ retarget: (keyframes, newVelocity)=>{
            s.target = keyframes[keyframes.length - 1];
            s.delta = s.target - keyframes[0];
            s.velocity = inheritVelocity(newVelocity);
            // Default thresholds depend on the scale of the new delta
            if (!(options.restSpeed && options.restDelta)) setRestThresholds();
            // Invalidate any duration lazily cached by JSAnimation
            generator.calculatedDuration = calculatedDuration;
            state.done = false;
            update();
        },
        velocity: (t)=>(0, __TURBOPACK__imported__module__63074__["Z"])(resolveVelocity(t)),
        next: (t)=>{
            const current = resolveSpring(t);
            if (!isResolvedFromDuration) {
                const currentVelocity = (0, __TURBOPACK__imported__module__63074__["Z"])(resolveVelocity(t));
                state.done = Math.abs(currentVelocity) <= s.restSpeed && Math.abs(s.target - current) <= s.restDelta;
            } else {
                state.done = t >= duration;
            }
            state.value = state.done ? s.target : current;
            return state;
        },
        toString: ()=>{
            const easingDuration = Math.min(calcGeneratorDuration(generator), maxGeneratorDuration);
            const easing = generateLinearEasing((progress)=>generator.next(easingDuration * progress).value, easingDuration, 30);
            return easingDuration + "ms " + easing;
        }
    };
    return generator;
}
const spring = /* @__PURE__ */ Object.assign(springGenerator, {
    applyToOptions: (options)=>{
        const generatorOptions = createGeneratorEasing(options, 100, springGenerator);
        options.ease = generatorOptions.ease;
        options.duration = (0, __TURBOPACK__imported__module__63074__["Z"])(generatorOptions.duration);
        options.type = "keyframes";
        return options;
    }
});
;
__turbopack_context__.s([
    "G",
    0,
    getSpringOptions,
    "y",
    0,
    spring
], 28409);
;
function inertia({ keyframes, velocity = 0.0, power = 0.8, timeConstant = 325, bounceDamping = 10, bounceStiffness = 500, modifyTarget, min, max, restDelta = 0.5, restSpeed }) {
    const origin = keyframes[0];
    const state = {
        done: false,
        value: origin
    };
    const isOutOfBounds = (v)=>v < min || v > max;
    const nearestBoundary = (v)=>{
        if (min === undefined) return max;
        if (max === undefined) return min;
        return Math.abs(min - v) < Math.abs(max - v) ? min : max;
    };
    let amplitude = power * velocity;
    const ideal = origin + amplitude;
    const target = modifyTarget ? modifyTarget(ideal) : ideal;
    /**
     * If the target has changed we need to re-calculate the amplitude, otherwise
     * the animation will start from the wrong position.
     */ if (target !== ideal) amplitude = target - origin;
    const calcDelta = (t)=>-amplitude * Math.exp(-t / timeConstant);
    const applyFriction = (t)=>{
        const delta = calcDelta(t);
        state.done = Math.abs(delta) <= restDelta;
        // target + delta can be off from origin by a float error at t = 0
        state.value = state.done ? target : t ? target + delta : origin;
    };
    /**
     * Ideally this would resolve for t in a stateless way, we could
     * do that by always precalculating the animation but as we know
     * this will be done anyway we can assume that spring will
     * be discovered during that.
     */ let timeReachedBoundary;
    let spring$1;
    const checkCatchBoundary = (t)=>{
        if (!isOutOfBounds(state.value)) return;
        timeReachedBoundary = t;
        spring$1 = spring({
            keyframes: [
                state.value,
                nearestBoundary(state.value)
            ],
            /**
             * The friction curve is target + calcDelta(t), so its exact
             * derivative is -calcDelta(t) / timeConstant in units/ms,
             * converted here to the units/second expected by spring.
             */ velocity: -calcDelta(t) / timeConstant * 1000,
            damping: bounceDamping,
            stiffness: bounceStiffness,
            restDelta,
            restSpeed
        });
    };
    checkCatchBoundary(0);
    return {
        calculatedDuration: null,
        next: (t)=>{
            /**
             * We need to resolve the friction to figure out if we need a
             * spring but we don't want to do this twice per frame. So here
             * we flag if we updated for this frame and later if we did
             * we can skip doing it again.
             */ let hasUpdatedFrame = false;
            if (!spring$1 && timeReachedBoundary === undefined) {
                hasUpdatedFrame = true;
                applyFriction(t);
                checkCatchBoundary(t);
            }
            /**
             * If we have a spring and the provided t is beyond the moment the friction
             * animation crossed the min/max boundary, use the spring.
             */ if (timeReachedBoundary !== undefined && t >= timeReachedBoundary) {
                return spring$1.next(t - timeReachedBoundary);
            } else {
                !hasUpdatedFrame && applyFriction(t);
                return state;
            }
        }
    };
}
;
__turbopack_context__.s([
    "f",
    0,
    inertia
], 29462);
}),82774,((__turbopack_context__) => {


function addDomEvent(target, eventName, handler, options = {
    passive: true
}) {
    target.addEventListener(eventName, handler, options);
    return ()=>target.removeEventListener(eventName, handler, options);
}
;
__turbopack_context__.s([
    "f",
    0,
    addDomEvent
]);
}),87022,51571, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/frameloop/frame.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__60830__ = __turbopack_context__.i(60830);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/frameloop/batcher.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__46791__ = __turbopack_context__.i(46791);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/frameloop/order.mjs [app-client] (ecmascript)
;
const stepsOrder = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender"
];
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/frameloop/render-step.mjs [app-client] (ecmascript)
;
function createRenderStep(runNextFrame) {
    /**
     * We create and reuse two queues, one to queue jobs for the current frame
     * and one for the next. We reuse to avoid triggering GC after x frames.
     */ let thisFrame = new Set();
    let nextFrame = new Set();
    /**
     * Track whether we're currently processing jobs in this step. This way
     * we can decide whether to schedule new jobs for this frame or next.
     */ let isProcessing = false;
    let flushNextFrame = false;
    /**
     * The callback currently running. If it schedules itself with `immediate`
     * it's left in place, so as before it doesn't run again this step.
     */ let running;
    /**
     * A set of processes which were marked keepAlive when scheduled.
     * A keepAlive process is always also held by a frame queue until
     * it's cancelled, so a Set has the same lifetime semantics as a
     * WeakSet here while being considerably faster to query every frame.
     */ const toKeepAlive = new Set();
    /**
     * Set by process() before any callback runs.
     */ let latestFrameData;
    function triggerCallback(callback) {
        if (toKeepAlive.has(callback)) {
            nextFrame.add(callback);
            runNextFrame();
        }
        /**
         * Like the browser's own frame callbacks, one that throws mustn't
         * stop the others, or this step would stay marked as processing and
         * no more frames would run. The error is rethrown in a microtask so
         * it's still reported.
         */ try {
            ;
            (running = callback)(latestFrameData);
        } catch (error) {
            queueMicrotask(()=>{
                throw error;
            });
        }
    }
    const step = {
        /**
         * Schedule a process to run on the next frame.
         */ schedule: (callback, keepAlive, immediate)=>{
            const addToCurrentFrame = immediate && isProcessing;
            const queue = addToCurrentFrame ? thisFrame : nextFrame;
            if (keepAlive) toKeepAlive.add(callback);
            /**
             * A callback scheduled with `immediate` during processing may
             * already have run this step (for instance, a value it reads was
             * changed by a later callback). Re-adding moves it to the end of
             * the queue, so it runs again. The running callback is excluded,
             * so one that re-schedules itself can't loop forever.
             */ addToCurrentFrame && callback !== running && queue.delete(callback);
            queue.add(callback);
            return callback;
        },
        /**
         * Cancel the provided callback from running on the next frame.
         */ cancel: (callback)=>{
            nextFrame.delete(callback);
            toKeepAlive.delete(callback);
        },
        /**
         * Execute all schedule callbacks.
         */ process: (frameData)=>{
            latestFrameData = frameData;
            /**
             * If we're already processing we've probably been triggered by a flushSync
             * inside an existing process. Instead of executing, mark flushNextFrame
             * as true and ensure we flush the following frame at the end of this one.
             */ if (isProcessing) {
                flushNextFrame = true;
                return;
            }
            // Most steps have nothing to run in most frames
            if (!nextFrame.size) return;
            isProcessing = true;
            // Swap this frame and the next to avoid GC
            const prevFrame = thisFrame;
            thisFrame = nextFrame;
            nextFrame = prevFrame;
            // Execute this frame
            thisFrame.forEach(triggerCallback);
            // Clear the frame so no callbacks remain. This is to avoid
            // memory leaks should this render step not run for a while.
            thisFrame.clear();
            running = undefined;
            isProcessing = false;
            if (flushNextFrame) {
                flushNextFrame = false;
                step.process(frameData);
            }
        }
    };
    return step;
}
;
;
;
;
const maxElapsed = 40;
function createRenderBatcher(scheduleNextBatch, allowKeepAlive, state = {
    delta: 0.0,
    timestamp: 0.0,
    isProcessing: false
}) {
    let runNextFrame = false;
    let useDefaultElapsed = true;
    const flagRunNextFrame = ()=>runNextFrame = true;
    const steps = {};
    const schedule = {};
    for (const key of stepsOrder){
        const step = steps[key] = createRenderStep(flagRunNextFrame);
        schedule[key] = (process, keepAlive, immediate)=>{
            if (!runNextFrame) wake();
            return step.schedule(process, keepAlive, immediate);
        };
    }
    const processBatch = ()=>{
        const useManualTiming = __TURBOPACK__imported__module__46791__["f"].useManualTiming;
        const timestamp = useManualTiming ? state.timestamp : performance.now();
        runNextFrame = false;
        if (!useManualTiming) {
            state.delta = useDefaultElapsed ? 1000 / 60 : Math.max(Math.min(timestamp - state.timestamp, maxElapsed), 1);
        }
        state.timestamp = timestamp;
        state.isProcessing = true;
        // steps' keys are in stepsOrder
        for(const key in steps)steps[key].process(state);
        state.isProcessing = false;
        if (runNextFrame && allowKeepAlive) {
            useDefaultElapsed = false;
            scheduleNextBatch(processBatch);
        }
    };
    const wake = ()=>{
        runNextFrame = true;
        useDefaultElapsed = true;
        if (!state.isProcessing) {
            scheduleNextBatch(processBatch);
        }
    };
    const cancel = (process)=>{
        for(const key in steps)steps[key].cancel(process);
    };
    return {
        schedule,
        cancel,
        state,
        steps
    };
}
;
__turbopack_context__.s([
    "f",
    0,
    createRenderBatcher
], 51571);
var __TURBOPACK__imported__module__48940__ = __turbopack_context__.i(48940);
;
;
;
const frameBatcher = /* @__PURE__ */ createRenderBatcher(typeof requestAnimationFrame !== "undefined" ? requestAnimationFrame : __TURBOPACK__imported__module__60830__["f"], true, __TURBOPACK__imported__module__48940__["f"]);
const frame = /* @__PURE__ */ (()=>frameBatcher.schedule)();
const cancelFrame = /* @__PURE__ */ (()=>frameBatcher.cancel)();
const frameSteps = /* @__PURE__ */ (()=>frameBatcher.steps)();
;
__turbopack_context__.s([
    "Y",
    0,
    cancelFrame,
    "q",
    0,
    frameSteps,
    "y",
    0,
    frame
], 87022);
}),96173,46791, 
48940, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/frameloop/sync-time.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/global-config.mjs [app-client] (ecmascript)
;
const MotionGlobalConfig = {};
;
__turbopack_context__.s([
    "f",
    0,
    MotionGlobalConfig
], 46791);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/frameloop/frame-data.mjs [app-client] (ecmascript)
;
/**
 * The frameloop's state, kept apart from the frameloop itself so that
 * reading it doesn't bundle the scheduler.
 */ const frameData = {
    delta: 0.0,
    timestamp: 0.0,
    isProcessing: false
};
;
__turbopack_context__.s([
    "f",
    0,
    frameData
], 48940);
;
;
let now;
function clearTime() {
    now = undefined;
}
/**
 * An eventloop-synchronous alternative to performance.now().
 *
 * Ensures that time measurements remain consistent within a synchronous context.
 * Usually calling performance.now() twice within the same synchronous context
 * will return different values which isn't useful for animations when we're usually
 * trying to sync animations to the same frame.
 */ const time = {
    now: ()=>{
        if (now === undefined) {
            time.set(frameData.isProcessing || MotionGlobalConfig.useManualTiming ? frameData.timestamp : performance.now());
        }
        return now;
    },
    set: (newTime)=>{
        now = newTime;
        queueMicrotask(clearTime);
    }
};
;
__turbopack_context__.s([
    "f",
    0,
    time
], 96173);
}),30162,((__turbopack_context__) => {


const createAxisDelta = ()=>({
        translate: 0,
        scale: 1,
        origin: 0,
        originPoint: 0
    });
const createDelta = ()=>({
        x: createAxisDelta(),
        y: createAxisDelta()
    });
const createAxis = ()=>({
        min: 0,
        max: 0
    });
const createBox = ()=>({
        x: createAxis(),
        y: createAxis()
    });
;
__turbopack_context__.s([
    "$",
    0,
    createDelta,
    "J",
    0,
    createBox
]);
}),47196,27677, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/projection/utils/measure-viewport-box.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs [app-client] (ecmascript)
;
/**
 * Bounding boxes tend to be defined as top, left, right, bottom. For various operations
 * it's easier to consider each axis individually. This function returns a bounding box
 * as a map of single-axis min/max values.
 */ function convertBoundingBoxToBox({ top, left, right, bottom }) {
    return {
        x: {
            min: left,
            max: right
        },
        y: {
            min: top,
            max: bottom
        }
    };
}
function convertBoxToBoundingBox({ x, y }) {
    return {
        top: y.min,
        right: x.max,
        bottom: y.max,
        left: x.min
    };
}
/**
 * Applies a TransformPoint function to a bounding box. TransformPoint is usually a function
 * provided by Framer to allow measured points to be corrected for device scaling. This is used
 * when measuring DOM elements and DOM event points.
 */ function transformBoxPoints(point, transformPoint) {
    if (!transformPoint) return point;
    const topLeft = transformPoint({
        x: point.left,
        y: point.top
    });
    const bottomRight = transformPoint({
        x: point.right,
        y: point.bottom
    });
    return {
        top: topLeft.y,
        left: topLeft.x,
        bottom: bottomRight.y,
        right: bottomRight.x
    };
}
;
__turbopack_context__.s([
    "I",
    0,
    convertBoxToBoundingBox,
    "K",
    0,
    transformBoxPoints,
    "X",
    0,
    convertBoundingBoxToBox
], 27677);
;
/**
 * In its own file so that code without layout animations doesn't share a
 * module, and so a chunk, with the projection geometry.
 */ function measureViewportBox(instance, transformPoint) {
    return convertBoundingBoxToBox(transformBoxPoints(instance.getBoundingClientRect(), transformPoint));
}
;
__turbopack_context__.s([
    "f",
    0,
    measureViewportBox
], 47196);
}),57788,((__turbopack_context__) => {


/**
 * Generate a list of every possible transform key.
 */ const transformPropOrder = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "scaleZ",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY"
];
/**
 * A quick lookup for transform props.
 *
 * `pathRotation` is a transform for routing purposes (skipped from raw
 * style application, wired to the transform composite, flags transform
 * dirty) but is intentionally NOT in `transformPropOrder` — it is
 * composed onto `rotate` at the build sites, not serialized in its own
 * slot, and must stay out of the order-array consumers (parse-transform,
 * unit-conversion, keys-position).
 */ const transformProps = /*@__PURE__*/ (()=>new Set([
        ...transformPropOrder,
        "pathRotation"
    ]))();
;
__turbopack_context__.s([
    "$",
    0,
    transformPropOrder,
    "P",
    0,
    transformProps
]);
}),87046,((__turbopack_context__) => {


const activeScope = {};
/**
 * Register `cleanup` with the active scope, if there is one, so stopping
 * the scope also runs it.
 */ function addToScope(cleanup) {
    activeScope.current?.add(cleanup);
    return cleanup;
}
/**
 * Collect the animation a builder like `animateLayout()` or
 * `animateView()` resolves with. If the scope stops first, the animation
 * is stopped as soon as it starts.
 */ function addBuilderToScope(builder) {
    const scope = activeScope.current;
    if (!scope) return;
    let isStopped = false;
    let stop;
    const remove = scope.add(()=>{
        isStopped = true;
        stop?.();
    });
    builder.then((animation)=>{
        if (!animation) return;
        stop = ()=>animation.stop();
        isStopped ? stop() : animation.finished.then(remove);
    }, remove);
}
/**
 * Bind `callback` to the active scope, so anything it starts later (for
 * instance an animation in an `inView()` callback) is collected too.
 */ const bindToScope = (callback)=>activeScope.current ? activeScope.current.bind(callback) : callback;
;
__turbopack_context__.s([
    "V",
    0,
    activeScope,
    "h",
    0,
    bindToScope,
    "q",
    0,
    addToScope
]);
}),706,((__turbopack_context__) => {


var __TURBOPACK__imported__module__60720__ = __turbopack_context__.i(60720);
;
/*
  Value in range from progress

  Given a lower limit and an upper limit, we return the value within
  that range as expressed by progress (usually a number from 0 to 1)

  So progress = 0.5 would change

  from -------- to

  to

  from ---- to

  E.g. from = 10, to = 20, progress = 0.5 => 15

  @param [number]: Lower limit of range
  @param [number]: Upper limit of range
  @param [number]: The progress between lower and upper limits expressed 0-1
  @return [number]: Value as calculated from progress within range (not limited within range)
*/ const mixNumber = (from, to, progress)=>{
    return from + (to - from) * progress;
};
const createNumberMixer = (from, to)=>(p)=>mixNumber(from, to, p);
/**
 * Numbers inside strings are rounded to five decimal places.
 */ const mixSanitized = (from, to)=>(p)=>(0, __TURBOPACK__imported__module__60720__["f"])(mixNumber(from, to, p));
;
__turbopack_context__.s([
    "B",
    0,
    createNumberMixer,
    "V",
    0,
    mixSanitized,
    "u",
    0,
    mixNumber
]);
}),79444,66820, 
65091, 
69577, 
48393, 
8618, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/color/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__3069__ = __turbopack_context__.i(3069);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/color/hex.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/color/rgba.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__76959__ = __turbopack_context__.i(76959);
var __TURBOPACK__imported__module__76307__ = __turbopack_context__.i(76307);
var __TURBOPACK__imported__module__60720__ = __turbopack_context__.i(60720);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/color/utils.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__3069__1 = __TURBOPACK__imported__module__3069__;
;
/**
 * Returns true if the provided string is a color, ie rgba(0,0,0,0) or #000,
 * but false if a number or multiple colors
 */ const isColorString = (type, testProp)=>(v)=>typeof v === "string" ? v.startsWith(type) && __TURBOPACK__imported__module__3069__1["f"].test(v) : v?.[testProp] !== undefined;
/**
 * The channels of a color string. A percentage is a share of the channel's
 * range, so 50% alpha is 0.5 and 100% red is 255.
 */ const parseChannels = (v, range)=>{
    const channels = v.match(/-?[\d.]+(?:e[-+]?\d+)?%?/gi);
    for(let i = 0; i < channels.length; i++){
        const number = +channels[i];
        // Only a percentage isn't a number
        channels[i] = isNaN(number) ? parseFloat(channels[i]) * (i > 2 ? 1 : range) / 100 : number;
    }
    return channels;
};
;
;
;
;
;
const rgbUnit = {
    test: (v)=>typeof v === "number",
    parse: parseFloat,
    transform: (v)=>Math.round((0, __TURBOPACK__imported__module__76959__["f"])(0, 255, v))
};
const rgbaTransform = ({ red, green, blue, alpha: alpha$1 = 1 })=>"rgba(" + rgbUnit.transform(red) + ", " + rgbUnit.transform(green) + ", " + rgbUnit.transform(blue) + ", " + (0, __TURBOPACK__imported__module__60720__["f"])(__TURBOPACK__imported__module__76307__["_"].transform(alpha$1)) + ")";
const parseRgba = (v)=>{
    const [red, green, blue, alpha = 1] = parseChannels(v, 255);
    return {
        red,
        green,
        blue,
        alpha
    };
};
const rgba = {
    test: /*@__PURE__*/ isColorString("rgb", "red"),
    parse: (v)=>typeof v === "string" ? parseRgba(v) : v,
    transform: rgbaTransform
};
;
__turbopack_context__.s([
    "d",
    0,
    parseRgba,
    "j",
    0,
    rgbaTransform
], 66820);
;
;
/**
 * #FF0000 has two characters per channel, #F00 one, which is doubled.
 */ const channel = (v, i, size)=>{
    const c = v.substring(1 + i * size, 1 + (i + 1) * size);
    return size > 1 ? c : c + c;
};
function parseHex(v) {
    const size = v.length > 5 ? 2 : 1;
    const alpha = channel(v, 3, size);
    return {
        red: parseInt(channel(v, 0, size), 16),
        green: parseInt(channel(v, 1, size), 16),
        blue: parseInt(channel(v, 2, size), 16),
        alpha: alpha ? parseInt(alpha, 16) / 255 : 1
    };
}
const hex = {
    test: /*@__PURE__*/ isColorString("#"),
    parse: parseHex,
    transform: rgbaTransform
};
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/color/hsla.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__76307__1 = __TURBOPACK__imported__module__76307__;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/numbers/units.mjs [app-client] (ecmascript)
;
/*#__NO_SIDE_EFFECTS__*/ const createUnitType = (unit)=>({
        test: (v)=>typeof v === "string" && v.endsWith(unit) && !v.includes(" "),
        parse: parseFloat,
        transform: (v)=>`${v}${unit}`
    });
const degrees = /*@__PURE__*/ createUnitType("deg");
const percent = /*@__PURE__*/ createUnitType("%");
const px = /*@__PURE__*/ createUnitType("px");
const vh = /*@__PURE__*/ createUnitType("vh");
const vw = /*@__PURE__*/ createUnitType("vw");
const progressPercentage = /*@__PURE__*/ (()=>({
        ...percent,
        parse: (v)=>percent.parse(v) / 100,
        transform: (v)=>percent.transform(v * 100)
    }))();
;
__turbopack_context__.s([
    "$",
    0,
    vw,
    "L",
    0,
    px,
    "U",
    0,
    percent,
    "a",
    0,
    vh,
    "b",
    0,
    degrees,
    "v",
    0,
    progressPercentage
], 65091);
var __TURBOPACK__imported__module__60720__1 = __TURBOPACK__imported__module__60720__;
;
;
;
;
const parseHsla = (v)=>{
    const [hue, saturation, lightness, alpha = 1] = parseChannels(v, 100);
    return {
        hue,
        saturation,
        lightness,
        alpha
    };
};
const hslaTransform = ({ hue, saturation, lightness, alpha: alpha$1 = 1 })=>"hsla(" + Math.round(hue) + ", " + percent.transform((0, __TURBOPACK__imported__module__60720__1["f"])(saturation)) + ", " + percent.transform((0, __TURBOPACK__imported__module__60720__1["f"])(lightness)) + ", " + (0, __TURBOPACK__imported__module__60720__1["f"])(__TURBOPACK__imported__module__76307__1["_"].transform(alpha$1)) + ")";
const hsla = {
    test: /*@__PURE__*/ isColorString("hsl", "hue"),
    parse: (v)=>typeof v === "string" ? parseHsla(v) : v,
    transform: hslaTransform
};
;
;
;
;
;
const color = {
    test: (v)=>typeof v === "string" ? __TURBOPACK__imported__module__3069__["f"].test(v) : v?.red !== undefined || v?.hue !== undefined,
    parse: (v)=>typeof v !== "string" ? v : v[0] === "#" ? parseHex(v) : "rR".includes(v[0]) ? parseRgba(v) : parseHsla(v),
    transform: (v)=>typeof v === "string" ? v : "red" in v ? rgbaTransform(v) : hslaTransform(v),
    getAnimatableNone: (v)=>{
        const parsed = color.parse(v);
        parsed.alpha = 0;
        return color.transform(parsed);
    }
};
;
__turbopack_context__.s([
    "f",
    0,
    color
], 79444);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/complex/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__60720__2 = __TURBOPACK__imported__module__60720__;
;
;
/**
 * Matches any number, or a hex color without digits. Every rgb() and hsl()
 * color has a digit, so this finds each value complexRegex does.
 */ const hasValue = /\d|#[a-f]{3}/i;
function test(v) {
    return isNaN(v) && typeof v === "string" && hasComplexValues(v);
}
const SPLIT_TOKEN = "${}";
// this regex consists of the `singleCssVariableRegex|rgbHSLValueRegex|digitRegex`.
// The lookahead skips digits in function names, like the 3 in matrix3d(.
const complexRegex = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
/**
 * Whether analyseComplexValue(value) would find any values, without
 * tokenising the string. CSS variables are resolved before this is
 * used, so it's enough to look for a number or a color.
 */ function hasComplexValues(value) {
    return hasValue.test(value.toString());
}
function analyseComplexValue(value) {
    const values = [];
    const split = value.toString().replace(complexRegex, (token)=>{
        const number = parseFloat(token);
        values.push(!isNaN(number) ? number : color.test(token) ? color.parse(token) : token);
        return SPLIT_TOKEN;
    }).split(SPLIT_TOKEN);
    return {
        values,
        split
    };
}
function parseComplexValue(v) {
    return analyseComplexValue(v).values;
}
function buildTransformer({ split }) {
    return (v)=>{
        let output = split[0];
        for(let i = 1; i < split.length; i++){
            const value = v[i - 1];
            output += (typeof value === "number" ? (0, __TURBOPACK__imported__module__60720__2["f"])(value) : color.transform(value)) + split[i];
        }
        return output;
    };
}
function createTransformer(source) {
    return buildTransformer(analyseComplexValue(source));
}
/**
 * Convert a parsed value to its zero equivalent, but preserve numbers
 * that act as divisors in CSS calc() expressions.
 *
 * analyseComplexValue extracts numbers from CSS strings and puts the
 * surrounding text into a `split` template array. For example:
 *   "calc(var(--gap) / 5)"  →  values: [var(--gap), 5]
 *                               split:  ["calc(", " / ", ")"]
 *
 * When building a zero-equivalent for animation, naively zeroing all
 * numbers turns the divisor into 0 → "calc(var(--gap) / 0)" → NaN.
 * We detect this by checking whether the text preceding a number
 * (split[i]) ends with "/" — the CSS calc division operator.
 */ const convertToZero = (value, splitBefore)=>{
    if (typeof value === "number") {
        return splitBefore?.trim().endsWith("/") ? value : 0;
    }
    return typeof value === "object" ? {
        ...value,
        alpha: 0
    } : value;
};
function getAnimatableNone(v) {
    const info = analyseComplexValue(v);
    const transformer = buildTransformer(info);
    return transformer(info.values.map((value, i)=>convertToZero(value, info.split[i])));
}
const complex = {
    test,
    parse: parseComplexValue,
    createTransformer,
    getAnimatableNone
};
;
__turbopack_context__.s([
    "L",
    0,
    analyseComplexValue,
    "T",
    0,
    hasComplexValues,
    "u",
    0,
    complex,
    "z",
    0,
    buildTransformer
], 69577);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs [app-client] (ecmascript)
;
// Adapted from https://gist.github.com/mjackson/5311256
function hueToRgb(p, q, t) {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
}
function hslaToRgba({ hue, saturation, lightness, alpha }) {
    hue /= 360;
    saturation /= 100;
    lightness /= 100;
    let red = 0;
    let green = 0;
    let blue = 0;
    if (!saturation) {
        red = green = blue = lightness;
    } else {
        const q = lightness < 0.5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
        const p = 2 * lightness - q;
        red = hueToRgb(p, q, hue + 1 / 3);
        green = hueToRgb(p, q, hue);
        blue = hueToRgb(p, q, hue - 1 / 3);
    }
    return {
        red: Math.round(red * 255),
        green: Math.round(green * 255),
        blue: Math.round(blue * 255),
        alpha
    };
}
;
__turbopack_context__.s([
    "f",
    0,
    hslaToRgba
], 48393);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/utils/mix/immediate.mjs [app-client] (ecmascript)
;
function mixImmediate(a, b) {
    return (p)=>p > 0 ? b : a;
}
;
__turbopack_context__.s([
    "f",
    0,
    mixImmediate
], 8618);
}),60720,((__turbopack_context__) => {


// If this number is a decimal, make it just five decimal places
// to avoid exponents
const sanitize = (v)=>Math.round(v * 100000) / 100000;
;
__turbopack_context__.s([
    "f",
    0,
    sanitize
]);
}),83411,((__turbopack_context__) => {


const isMotionValue = (value)=>Boolean(value && value.getVelocity);
;
__turbopack_context__.s([
    "f",
    0,
    isMotionValue
]);
}),32943,91559, 
37025, 
60855, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/easing/utils/map.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__47167__ = /*#__PURE__*/ __turbopack_context__.i(47167);
var __TURBOPACK__imported__module__65566__ = __turbopack_context__.i(65566);
var __TURBOPACK__imported__module__60830__ = __turbopack_context__.i(60830);
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/easing/anticipate.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/easing/back.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/easing/cubic-bezier.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__60830__1 = __TURBOPACK__imported__module__60830__;
;
/*
  Bezier function generator
  This has been modified from Gaëtan Renaudeau's BezierEasing
  https://github.com/gre/bezier-easing/blob/master/src/index.js
  https://github.com/gre/bezier-easing/blob/master/LICENSE

  t is found for a given x with Newton-Raphson, safeguarded by a bisection
  bracket: whenever a Newton step would leave the bracket (near flat parts
  of the curve), it bisects instead. This converges to full precision in
  ~5 iterations on typical curves, so output is smooth rather than snapped
  to a fixed bisection grid. The slope is estimated with a forward
  difference, and the lookup table is omitted, to save bytes.

  x = 0 and x = 1 return exactly 0 and 1. x outside [0, 1] starts outside
  the bracket, so it bisects towards the nearer end and saturates to within
  ~1e-12 of 0 or 1.
  Usage
    const easeOut = cubicBezier(.17,.67,.83,.67);
    const x = easeOut(0.5); // returns 0.627...
*/ // Returns x(t) given t, x1, and x2, or y(t) given t, y1, and y2.
// Bernstein form, so it is exactly 0 at t = 0 and exactly 1 at t = 1.
const calcBezier = (t, a1, a2)=>t * (3 * (1 - t) * ((1 - t) * a1 + t * a2) + t * t);
/*#__NO_SIDE_EFFECTS__*/ function cubicBezier(mX1, mY1, mX2, mY2) {
    // If this is a linear gradient, return linear easing
    if (mX1 === mY1 && mX2 === mY2) return __TURBOPACK__imported__module__60830__1["f"];
    return (x)=>{
        let lowerBound = 0;
        let upperBound = 1;
        let t = x;
        for(let i = 0;; i++){
            // If t is outside the bracket, because x is out of range or a
            // Newton step overshot where the slope is ~0, bisect instead.
            if (!(t >= lowerBound && t <= upperBound)) {
                t = (lowerBound + upperBound) / 2;
            }
            const currentX = calcBezier(t, mX1, mX2) - x;
            if (currentX * currentX < 1e-28 || i === 40) break;
            currentX > 0 ? upperBound = t : lowerBound = t;
            // Newton-Raphson step, with dx/dt from a forward difference
            t -= currentX * 1e-7 / (calcBezier(t + 1e-7, mX1, mX2) - x - currentX);
        }
        return calcBezier(t, mY1, mY2);
    };
}
;
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs [app-client] (ecmascript)
;
// Accepts an easing function and returns a new one that outputs mirrored values for
// the second half of the animation. Turns easeIn into easeInOut.
/*#__NO_SIDE_EFFECTS__*/ const mirrorEasing = (easing)=>(p)=>p <= 0.5 ? easing(2 * p) / 2 : (2 - easing(2 * (1 - p))) / 2;
;
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/easing/modifiers/reverse.mjs [app-client] (ecmascript)
;
// Accepts an easing function and returns a new one that outputs reversed values.
// Turns easeIn into easeOut.
/*#__NO_SIDE_EFFECTS__*/ const reverseEasing = (easing)=>(p)=>1 - easing(1 - p);
;
;
;
;
const backOut = /*@__PURE__*/ cubicBezier(0.33, 1.53, 0.69, 0.99);
const backIn = /*@__PURE__*/ reverseEasing(backOut);
const backInOut = /*@__PURE__*/ mirrorEasing(backIn);
;
;
const anticipate = (p)=>p >= 1 ? 1 : (p *= 2) < 1 ? 0.5 * backIn(p) : 0.5 * (2 - Math.pow(2, -10 * (p - 1)));
;
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/easing/circ.mjs [app-client] (ecmascript)
;
;
;
const circIn = (p)=>1 - Math.sin(Math.acos(p));
const circOut = /* @__PURE__ */ reverseEasing(circIn);
const circInOut = /* @__PURE__ */ mirrorEasing(circIn);
;
__turbopack_context__.s([
    "d",
    0,
    circIn,
    "o",
    0,
    circOut,
    "s",
    0,
    circInOut
], 91559);
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/easing/ease.mjs [app-client] (ecmascript)
;
;
const easeIn = /*@__PURE__*/ cubicBezier(0.42, 0, 1, 1);
const easeOut = /*@__PURE__*/ cubicBezier(0, 0, 0.58, 1);
const easeInOut = /*@__PURE__*/ cubicBezier(0.42, 0, 0.58, 1);
;
__turbopack_context__.s([
    "H",
    0,
    easeInOut,
    "t",
    0,
    easeIn,
    "u",
    0,
    easeOut
], 37025);
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs [app-client] (ecmascript)
;
/*#__NO_SIDE_EFFECTS__*/ const isBezierDefinition = (easing)=>Array.isArray(easing) && typeof easing[0] === "number";
;
__turbopack_context__.s([
    "f",
    0,
    isBezierDefinition
], 60855);
;
;
;
;
;
;
;
;
const easingLookup = {
    linear: __TURBOPACK__imported__module__60830__["f"],
    easeIn: easeIn,
    easeInOut: easeInOut,
    easeOut: easeOut,
    circIn: circIn,
    circInOut: circInOut,
    circOut: circOut,
    backIn: backIn,
    backInOut: backInOut,
    backOut: backOut,
    anticipate: anticipate
};
const easingDefinitionToFunction = (definition)=>{
    if (isBezierDefinition(definition)) {
        // If cubic bezier definition, create bezier curve
        typeof __TURBOPACK__imported__module__47167__["default"] !== "undefined" && ("TURBOPACK compile-time value", "production") !== "production" && (0, __TURBOPACK__imported__module__65566__["k"])(definition.length === 4, `Cubic bezier arrays must contain four numerical values.`, "cubic-bezier-length");
        return cubicBezier(definition[0], definition[1], definition[2], definition[3]);
    } else if (typeof definition === "string") {
        // Else lookup from table
        typeof __TURBOPACK__imported__module__47167__["default"] !== "undefined" && ("TURBOPACK compile-time value", "production") !== "production" && (0, __TURBOPACK__imported__module__65566__["k"])(easingLookup[definition] !== undefined, `Invalid easing type '${definition}'`, "invalid-easing-type");
        return easingLookup[definition];
    }
    return definition;
};
;
__turbopack_context__.s([
    "f",
    0,
    easingDefinitionToFunction
], 32943);
}),60830,((__turbopack_context__) => {


/*#__NO_SIDE_EFFECTS__*/ const noop = (any)=>any;
;
__turbopack_context__.s([
    "f",
    0,
    noop
]);
}),70596,33887, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/subscription-manager.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/array.mjs [app-client] (ecmascript)
;
function addUniqueItem(arr, item) {
    if (arr.indexOf(item) === -1) arr.push(item);
}
function removeItem(arr, item) {
    const index = arr.indexOf(item);
    if (index > -1) arr.splice(index, 1);
}
// Adapted from array-move
function moveItem([...arr], fromIndex, toIndex) {
    const startIndex = fromIndex < 0 ? arr.length + fromIndex : fromIndex;
    if (startIndex >= 0 && startIndex < arr.length) {
        const endIndex = toIndex < 0 ? arr.length + toIndex : toIndex;
        const [item] = arr.splice(fromIndex, 1);
        arr.splice(endIndex, 0, item);
    }
    return arr;
}
;
__turbopack_context__.s([
    "I",
    0,
    addUniqueItem,
    "i",
    0,
    removeItem
], 33887);
;
class SubscriptionManager {
    constructor(){
        this.subscriptions = [];
    }
    add(handler) {
        addUniqueItem(this.subscriptions, handler);
        return ()=>this.remove(handler);
    }
    remove(handler) {
        removeItem(this.subscriptions, handler);
    }
    notify(a, b, c) {
        const numSubscriptions = this.subscriptions.length;
        if (!numSubscriptions) return;
        if (numSubscriptions === 1) {
            /**
             * If there's only a single handler we can just call it without invoking a loop.
             */ this.subscriptions[0](a, b, c);
        } else {
            for(let i = 0; i < numSubscriptions; i++){
                /**
                 * Check whether the handler exists before firing as it's possible
                 * the subscriptions were modified during this loop running.
                 */ const handler = this.subscriptions[i];
                handler && handler(a, b, c);
            }
        }
    }
    getSize() {
        return this.subscriptions.length;
    }
    clear() {
        this.subscriptions.length = 0;
    }
}
;
__turbopack_context__.s([
    "f",
    0,
    SubscriptionManager
], 70596);
}),63074,93544, 
65566, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/time-conversion.mjs [app-client] (ecmascript)
;
/**
 * Converts seconds to milliseconds
 *
 * @param seconds - Time in seconds.
 * @return milliseconds - Converted time in milliseconds.
 */ /*#__NO_SIDE_EFFECTS__*/ const secondsToMilliseconds = (seconds)=>seconds * 1000;
/*#__NO_SIDE_EFFECTS__*/ const millisecondsToSeconds = (milliseconds)=>milliseconds / 1000;
;
__turbopack_context__.s([
    "Z",
    0,
    secondsToMilliseconds,
    "q",
    0,
    millisecondsToSeconds
], 63074);
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/easing/utils/is-easing-array.mjs [app-client] (ecmascript)
;
/*#__NO_SIDE_EFFECTS__*/ const isEasingArray = (ease)=>{
    return Array.isArray(ease) && typeof ease[0] !== "number";
};
;
__turbopack_context__.s([
    "f",
    0,
    isEasingArray
], 93544);
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/errors.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__47167__ = /*#__PURE__*/ __turbopack_context__.i(47167);
;
let warning = ()=>{};
let invariant = ()=>{};
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
;
__turbopack_context__.s([
    "k",
    0,
    invariant,
    "w",
    0,
    warning
], 65566);
})]);})()