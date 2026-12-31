(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[64978,21476, 
31178, 
4035, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/components/AnimatePresence/use-presence.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/context/PresenceContext.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__1 = __TURBOPACK__imported__module__71645__;
"use client";
;
/**
 * @public
 */ const PresenceContext = /* @__PURE__ */ (0, __TURBOPACK__imported__module__71645__1["createContext"])(null);
;
__turbopack_context__.s([
    "f",
    0,
    PresenceContext
], 21476);
"use client";
;
;
/**
 * When a component is the child of `AnimatePresence`, it can use `usePresence`
 * to access information about whether it's still present in the React tree.
 *
 * ```jsx
 * import { usePresence } from "framer-motion"
 *
 * export const Component = () => {
 *   const [isPresent, safeToRemove] = usePresence()
 *
 *   useEffect(() => {
 *     !isPresent && setTimeout(safeToRemove, 1000)
 *   }, [isPresent])
 *
 *   return <div />
 * }
 * ```
 *
 * If `isPresent` is `false`, it means that a component has been removed from the tree,
 * but `AnimatePresence` won't really remove it until `safeToRemove` has been called.
 *
 * @public
 */ function usePresence(subscribe = true) {
    const context = (0, __TURBOPACK__imported__module__71645__["useContext"])(PresenceContext);
    if (context === null) return [
        true,
        null
    ];
    const { isPresent, onExitComplete, register } = context;
    // It's safe to call the following hooks conditionally (after an early return) because the context will always
    // either be null or non-null for the lifespan of the component.
    const id = (0, __TURBOPACK__imported__module__71645__["useId"])();
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        if (subscribe) {
            return register(id);
        }
    }, [
        subscribe
    ]);
    const safeToRemove = (0, __TURBOPACK__imported__module__71645__["useCallback"])(()=>subscribe && onExitComplete && onExitComplete(id), [
        id,
        onExitComplete,
        subscribe
    ]);
    return !isPresent && onExitComplete ? [
        false,
        safeToRemove
    ] : [
        true
    ];
}
/**
 * Similar to `usePresence`, except `useIsPresent` simply returns whether or not the component is present.
 * There is no `safeToRemove` function.
 *
 * ```jsx
 * import { useIsPresent } from "framer-motion"
 *
 * export const Component = () => {
 *   const isPresent = useIsPresent()
 *
 *   useEffect(() => {
 *     !isPresent && console.log("I've been removed!")
 *   }, [isPresent])
 *
 *   return <div />
 * }
 * ```
 *
 * @public
 */ function useIsPresent() {
    return isPresent((0, __TURBOPACK__imported__module__71645__["useContext"])(PresenceContext));
}
function isPresent(context) {
    return context === null ? true : context.isPresent;
}
;
__turbopack_context__.s([
    "f",
    0,
    usePresence
], 64978);
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/context/LayoutGroupContext.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__2 = __TURBOPACK__imported__module__71645__;
"use client";
;
const LayoutGroupContext = /* @__PURE__ */ (0, __TURBOPACK__imported__module__71645__2["createContext"])({});
;
__turbopack_context__.s([
    "f",
    0,
    LayoutGroupContext
], 31178);
// MERGED MODULE: [project]/node_modules/framer-motion/dist/es/context/SwitchLayoutGroupContext.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__3 = __TURBOPACK__imported__module__71645__;
"use client";
;
/**
 * Internal, exported only for usage in Framer
 */ const SwitchLayoutGroupContext = /* @__PURE__ */ (0, __TURBOPACK__imported__module__71645__3["createContext"])({});
;
__turbopack_context__.s([
    "f",
    0,
    SwitchLayoutGroupContext
], 4035);
}),63187,((__turbopack_context__) => {


var __TURBOPACK__imported__module__41327__ = __turbopack_context__.i(41327);
;
/**
 * A press made while drag's code was on its way, for as long as it's held.
 * An element that becomes draggable when the code arrives starts dragging
 * from it, as it would have had the code been there.
 */ let earlyPress;
const press = (event)=>{
    earlyPress = (0, __TURBOPACK__imported__module__41327__["f"])(event) ? event : undefined;
};
const release = ()=>{
    earlyPress = undefined;
};
const events = {
    pointerdown: press,
    pointerup: release,
    pointercancel: release
};
const listen = (method)=>{
    for(const name in events){
        window[method](name, events[name], true);
    }
};
/**
 * Keep the latest press until the returned function is called.
 */ function watchEarlyPresses() {
    if (typeof window === "undefined") return release;
    listen("addEventListener");
    return ()=>{
        listen("removeEventListener");
        release();
    };
}
;
__turbopack_context__.s([
    "V",
    0,
    watchEarlyPresses,
    "j",
    ()=>earlyPress
]);
}),16896,35043, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/optimized-appear/get-appear-id.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/animation/optimized-appear/data-id.mjs [app-client] (ecmascript)
;
const optimizedAppearDataId = "framerAppearId";
const optimizedAppearDataAttribute = "data-framer-appear-id";
;
__turbopack_context__.s([
    "f",
    0,
    optimizedAppearDataAttribute
], 35043);
;
function getOptimisedAppearId(visualElement) {
    return visualElement.props[optimizedAppearDataAttribute];
}
;
__turbopack_context__.s([
    "f",
    0,
    getOptimisedAppearId
], 16896);
}),84015,((__turbopack_context__) => {


var __TURBOPACK__imported__module__65566__ = __turbopack_context__.i(65566);
var __TURBOPACK__imported__module__72590__ = __turbopack_context__.i(72590);
var __TURBOPACK__imported__module__19928__ = __turbopack_context__.i(19928);
;
;
/**
 * Parse Framer's special CSS variable format into a CSS token and a fallback.
 *
 * ```
 * `var(--foo, #fff)` => [`--foo`, '#fff']
 * ```
 *
 * @param current
 */ const splitCSSVariableRegex = // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function parseCSSVariable(current) {
    const match = splitCSSVariableRegex.exec(current);
    if (!match) return [
        , 
    ];
    const [, token1, token2, fallback] = match;
    return [
        `--${token1 ?? token2}`,
        fallback
    ];
}
const maxDepth = 4;
function getVariableValue(current, element, depth = 1) {
    ("TURBOPACK compile-time value", "production") !== "production" && (0, __TURBOPACK__imported__module__65566__["k"])(depth <= maxDepth, `Max CSS variable fallback depth detected in property "${current}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
    const [token, fallback] = parseCSSVariable(current);
    // No CSS variable detected
    if (!token) return;
    // Attempt to read this CSS variable off the element
    const resolved = window.getComputedStyle(element).getPropertyValue(token);
    if (resolved) {
        const trimmed = resolved.trim();
        return (0, __TURBOPACK__imported__module__72590__["f"])(trimmed) ? parseFloat(trimmed) : trimmed;
    }
    return (0, __TURBOPACK__imported__module__19928__["u"])(fallback) ? getVariableValue(fallback, element, depth + 1) : fallback;
}
;
__turbopack_context__.s([
    "f",
    0,
    getVariableValue
]);
}),13337,41327, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/events/event-info.mjs [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/gestures/utils/is-primary-pointer.mjs [app-client] (ecmascript)
;
/**
 * isPrimary is true for every mouse button, so check that a mouse isn't using
 * a secondary one. Every touch point is regarded as its own input, so later
 * concurrent touch points aren't primary.
 *
 * Incomplete PointerEvents, which don't set these, count as primary.
 */ const isPrimaryPointer = (event)=>event.pointerType === "mouse" ? !(event.button > 0) : event.isPrimary !== false;
;
__turbopack_context__.s([
    "f",
    0,
    isPrimaryPointer
], 41327);
;
function extractEventInfo(event) {
    return {
        point: {
            x: event.pageX,
            y: event.pageY
        }
    };
}
const addPointerInfo = (handler)=>(event)=>isPrimaryPointer(event) && handler(event, extractEventInfo(event));
;
__turbopack_context__.s([
    "X",
    0,
    addPointerInfo,
    "j",
    0,
    extractEventInfo
], 13337);
}),60140,24463, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/frameloop/microtask.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__51571__ = __turbopack_context__.i(51571);
;
const microtaskBatcher = /* @__PURE__ */ (0, __TURBOPACK__imported__module__51571__["f"])(queueMicrotask, false);
const microtask = /* @__PURE__ */ (()=>microtaskBatcher.schedule)();
const cancelMicrotask = /* @__PURE__ */ (()=>microtaskBatcher.cancel)();
;
__turbopack_context__.s([
    "f",
    0,
    microtask
], 60140);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/projection/styles/scale-correction.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__19928__ = __turbopack_context__.i(19928);
;
const scaleCorrectors = {};
function addScaleCorrector(correctors) {
    for(const key in correctors){
        scaleCorrectors[key] = correctors[key];
        if ((0, __TURBOPACK__imported__module__19928__["A"])(key)) {
            scaleCorrectors[key].isCSSVariable = true;
        }
    }
}
;
__turbopack_context__.s([
    "f",
    0,
    scaleCorrectors
], 24463);
}),39676,((__turbopack_context__) => {


const isDragging = {
    x: false,
    y: false
};
function isDragActive() {
    return isDragging.x || isDragging.y;
}
;
__turbopack_context__.s([
    "E",
    0,
    isDragActive,
    "x",
    0,
    isDragging
]);
}),33180,((__turbopack_context__) => {


const rootProjectionNode = {
    current: undefined
};
;
__turbopack_context__.s([
    "f",
    0,
    rootProjectionNode
]);
}),42098,((__turbopack_context__) => {


/**
 * Feature base class for extending VisualElement functionality.
 * Features are plugins that can be mounted/unmounted to add behavior
 * like gestures, animations, or layout tracking.
 */ class Feature {
    constructor(node){
        this.isMounted = false;
        this.node = node;
    }
    update() {}
}
;
__turbopack_context__.s([
    "f",
    0,
    Feature
]);
}),89026,((__turbopack_context__) => {


var __TURBOPACK__imported__module__42824__ = __turbopack_context__.i(42824);
;
/**
 * Checks if an element is an SVG element in a way
 * that works across iframes
 */ function isSVGElement(element) {
    return (0, __TURBOPACK__imported__module__42824__["f"])(element) && "ownerSVGElement" in element;
}
;
__turbopack_context__.s([
    "f",
    0,
    isSVGElement
]);
}),86427,85260, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/index.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__70596__ = __turbopack_context__.i(70596);
// MERGED MODULE: [project]/node_modules/motion-utils/dist/es/velocity-per-second.mjs [app-client] (ecmascript)
;
/*
  Convert velocity into velocity per second
*/ /*#__NO_SIDE_EFFECTS__*/ const velocityPerSecond = (velocity, frameDuration)=>frameDuration ? velocity * (1000 / frameDuration) : 0;
;
var __TURBOPACK__imported__module__96173__ = __turbopack_context__.i(96173);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/utils/as-number.mjs [app-client] (ecmascript)
;
const asNumber = (v)=>typeof v === "number" ? v : parseFloat(v);
;
__turbopack_context__.s([
    "f",
    0,
    asNumber
], 85260);
var __TURBOPACK__imported__module__87022__ = __turbopack_context__.i(87022);
;
;
;
;
/**
 * Maximum time between the value of two frames, beyond which we
 * assume the velocity has since been 0.
 */ const MAX_VELOCITY_DELTA = 30;
const isFloat = (value)=>{
    return !isNaN(asNumber(value));
};
const collectMotionValues = {
    current: undefined
};
/**
 * `MotionValue` is used to track the state and velocity of motion values.
 *
 * @public
 */ class MotionValue {
    /**
     * @param init - The initiating value
     * @param config - Optional configuration options
     *
     * -  `transformer`: A function to transform incoming values with.
     */ constructor(init, options){
        /**
         * Tracks whether this value can output a velocity. Currently this is only true
         * if the value is numerical, but we might be able to widen the scope here and support
         * other value types.
         *
         * @internal
         */ this.canTrackVelocity = null;
        this.hasAnimated = false;
        this.setCurrent(init);
        this.owner = options?.owner;
        /**
         * Declare the fields most values gain when they're set, bound or
         * animated. Values gain them in different orders, and reading
         * objects of many shapes is several times slower. `prev` is left
         * out: once it has held undefined, every number written to it
         * needs its own allocation.
         */ this.prevFrameValue = this.changeSubscriber = this.animation = this.events = undefined;
    }
    setCurrent(current) {
        this.current = current;
        this.updatedAt = __TURBOPACK__imported__module__96173__["f"].now();
        if (this.canTrackVelocity === null && current !== undefined) {
            this.canTrackVelocity = isFloat(this.current);
        }
    }
    setPrevFrameValue(prevFrameValue = this.current) {
        this.prevFrameValue = prevFrameValue;
        this.prevUpdatedAt = this.updatedAt;
    }
    /**
     * Adds a function that will be notified when the `MotionValue` is updated.
     *
     * It returns a function that, when called, will cancel the subscription.
     *
     * When calling `onChange` inside a React component, it should be wrapped with the
     * `useEffect` hook. As it returns an unsubscribe function, this should be returned
     * from the `useEffect` function to ensure you don't add duplicate subscribers..
     *
     * ```jsx
     * export const MyComponent = () => {
     *   const x = useMotionValue(0)
     *   const y = useMotionValue(0)
     *   const opacity = useMotionValue(1)
     *
     *   useEffect(() => {
     *     function updateOpacity() {
     *       const maxXY = Math.max(x.get(), y.get())
     *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
     *       opacity.set(newOpacity)
     *     }
     *
     *     const unsubscribeX = x.on("change", updateOpacity)
     *     const unsubscribeY = y.on("change", updateOpacity)
     *
     *     return () => {
     *       unsubscribeX()
     *       unsubscribeY()
     *     }
     *   }, [])
     *
     *   return <motion.div style={{ x }} />
     * }
     * ```
     *
     * @param subscriber - A function that receives the latest value.
     * @returns A function that, when called, will cancel this subscription.
     *
     * @deprecated
     */ onChange(subscription) {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return this.on("change", subscription);
    }
    on(eventName, callback) {
        var _a;
        if (eventName === "change") {
            this.addChangeSubscriber(callback);
            return ()=>this.removeChangeSubscriber(callback);
        }
        return ((_a = this.events || (this.events = {}))[eventName] || (_a[eventName] = new __TURBOPACK__imported__module__70596__["f"]())).add(callback);
    }
    /**
     * on("change"), without making a function to unsubscribe, for
     * subscribers that unsubscribe with removeChangeSubscriber().
     */ addChangeSubscriber(callback) {
        var _a;
        const events = this.events;
        if (!events?.change && !this.changeSubscriber) {
            this.changeSubscriber = callback;
        } else {
            const change = (_a = this.events || (this.events = {})).change || (_a.change = new __TURBOPACK__imported__module__70596__["f"]());
            if (this.changeSubscriber) {
                change.add(this.changeSubscriber);
                this.changeSubscriber = undefined;
            }
            change.add(callback);
        }
    }
    removeChangeSubscriber(callback) {
        if (this.changeSubscriber === callback) {
            this.changeSubscriber = undefined;
        } else {
            this.events?.change?.remove(callback);
        }
        this.stopIfUnobserved();
    }
    /**
     * If we have no more change listeners by the start
     * of the next frame, stop active animations.
     */ stopIfUnobserved() {
        __TURBOPACK__imported__module__87022__["y"].read(()=>{
            if (!this.changeSubscriber && !this.events?.change?.getSize()) {
                this.stop();
            }
        });
    }
    clearListeners() {
        this.changeSubscriber = undefined;
        for(const eventManagers in this.events){
            this.events[eventManagers].clear();
        }
    }
    /**
     * Attaches a passive effect to the `MotionValue`.
     */ attach(passiveEffect, stopPassiveEffect) {
        this.passiveEffect = passiveEffect;
        this.stopPassiveEffect = stopPassiveEffect;
    }
    /**
     * Sets the state of the `MotionValue`.
     *
     * @remarks
     *
     * ```jsx
     * const x = useMotionValue(0)
     * x.set(10)
     * ```
     *
     * @param latest - Latest value to set.
     * @param render - Whether to notify render subscribers. Defaults to `true`
     *
     * @public
     */ set(v) {
        this.passiveEffect ? this.passiveEffect(v, this.boundUpdateAndNotify || (this.boundUpdateAndNotify = (v)=>this.updateAndNotify(v))) : this.updateAndNotify(v);
    }
    setWithVelocity(prev, current, delta) {
        this.set(current);
        this.prev = undefined;
        this.prevFrameValue = prev;
        this.prevUpdatedAt = this.updatedAt - delta;
    }
    /**
     * Set the state of the `MotionValue`, stopping any active animations,
     * effects, and resets velocity to `0`.
     */ jump(v, endAnimation = true) {
        if (endAnimation) {
            /**
             * Stop first, as stopping a running animation can set the
             * value it's showing, which would replace v. Marking the value
             * as updated now skips a JS animation's catch-up tick on stop,
             * which could otherwise complete it.
             */ this.updatedAt = __TURBOPACK__imported__module__96173__["f"].now();
            this.stop();
        }
        this.updateAndNotify(v);
        this.prev = v;
        this.prevUpdatedAt = this.prevFrameValue = undefined;
        this.stopPassiveEffect?.();
    }
    dirty() {
        const { current, changeSubscriber } = this;
        /**
         * One or the other exists. Subscribing during the direct
         * subscriber's call moves it into a new manager, which must not
         * then be notified for the same change.
         */ if (changeSubscriber) {
            changeSubscriber(current);
        } else {
            this.events?.change?.notify(current);
        }
    }
    addDependent(dependent) {
        (this.dependents || (this.dependents = new Set())).add(dependent);
    }
    removeDependent(dependent) {
        this.dependents?.delete(dependent);
    }
    updateAndNotify(v) {
        const currentTime = __TURBOPACK__imported__module__96173__["f"].now();
        /**
         * If we're updating the value during another frame or eventloop
         * than the previous frame, then the we set the previous frame value
         * to current.
         */ const prev = this.prev = this.current;
        if (this.updatedAt !== currentTime) {
            this.prevFrameValue = prev;
            this.prevUpdatedAt = this.updatedAt;
        }
        this.current = v;
        this.updatedAt = currentTime;
        if (this.canTrackVelocity === null && v !== undefined) {
            this.canTrackVelocity = isFloat(v);
        }
        // Update update subscribers
        if (v !== prev) {
            this.dirty();
            this.dependents?.forEach((dependent)=>dependent.dirty());
        }
    }
    /**
     * Returns the latest state of `MotionValue`
     *
     * @returns - The latest state of `MotionValue`
     *
     * @public
     */ get() {
        collectMotionValues.current?.push(this);
        /**
         * A value animating on the compositor isn't updated every frame,
         * so read it from its animation.
         */ const sampled = this.animation?.liveValue?.();
        return sampled === undefined ? this.current : sampled;
    }
    /**
     * The value as last set. Unlike get(), this doesn't read an animation
     * running on the compositor, which renders the value itself.
     */ getCurrent() {
        return this.current;
    }
    /**
     * @public
     */ getPrevious() {
        return this.prev;
    }
    /**
     * Returns the latest velocity of `MotionValue`
     *
     * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
     *
     * @public
     */ getVelocity() {
        const currentTime = __TURBOPACK__imported__module__96173__["f"].now();
        if (!this.canTrackVelocity || this.prevFrameValue === undefined || currentTime - this.updatedAt > MAX_VELOCITY_DELTA) {
            return 0;
        }
        const delta = Math.min(this.updatedAt - this.prevUpdatedAt, MAX_VELOCITY_DELTA);
        return velocityPerSecond(asNumber(this.current) - asNumber(this.prevFrameValue), delta);
    }
    /**
     * Registers a new animation to control this `MotionValue`. Only one
     * animation can drive a `MotionValue` at one time.
     *
     * ```jsx
     * value.start()
     * ```
     *
     * @param animation - A function that starts the provided animation
     */ start(startAnimation) {
        return new Promise((resolve)=>this.run(startAnimation, resolve));
    }
    /**
     * As start(), without making a promise, for animations started
     * internally, which complete through their own controls.
     */ run(startAnimation, onComplete) {
        this.stop();
        this.hasAnimated = true;
        /**
         * Guard against animations that complete before startAnimation
         * has returned.
         */ let isComplete = false;
        let animation;
        // eslint-disable-next-line prefer-const -- read by the callback before assignment when completing synchronously
        animation = startAnimation(()=>{
            isComplete = true;
            this.events?.animationComplete?.notify();
            if (this.animation === animation) this.animation = undefined;
            onComplete?.();
        });
        if (!isComplete) this.animation = animation;
        this.events?.animationStart?.notify();
    }
    /**
     * Stop the currently active animation.
     *
     * @public
     */ stop() {
        if (this.animation) {
            this.animation.stop();
            this.events?.animationCancel?.notify();
        }
        // Assign rather than delete to keep the object's shape stable
        this.animation = undefined;
    }
    /**
     * Returns `true` if this value is currently animating.
     *
     * @public
     */ isAnimating() {
        return !!this.animation;
    }
    /**
     * Destroy and clean up subscribers to this `MotionValue`.
     *
     * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
     * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
     * created a `MotionValue` via the `motionValue` function.
     *
     * @public
     */ destroy() {
        this.dependents?.clear();
        this.events?.destroy?.notify();
        this.clearListeners();
        this.stop();
        this.stopPassiveEffect?.();
    }
}
function motionValue(init, options) {
    return new MotionValue(init, options);
}
;
__turbopack_context__.s([
    "f",
    0,
    motionValue
], 86427);
}),33871,((__turbopack_context__) => {


var __TURBOPACK__imported__module__83411__ = __turbopack_context__.i(83411);
;
/**
 * If the provided value is a MotionValue, this returns the actual value, otherwise just the value itself
 */ function resolveMotionValue(value) {
    return (0, __TURBOPACK__imported__module__83411__["f"])(value) ? value.get() : value;
}
;
__turbopack_context__.s([
    "f",
    0,
    resolveMotionValue
]);
}),80538,((__turbopack_context__) => {


// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/will-change/add-will-change.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__46791__ = __turbopack_context__.i(46791);
// MERGED MODULE: [project]/node_modules/motion-dom/dist/es/value/will-change/is.mjs [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__83411__ = __turbopack_context__.i(83411);
;
function isWillChangeMotionValue(value) {
    return Boolean((0, __TURBOPACK__imported__module__83411__["f"])(value) && value.add);
}
;
;
;
function addValueToWillChange(visualElement, key) {
    const willChange = visualElement.getValue("willChange");
    /**
     * It could be that a user has set willChange to a regular MotionValue,
     * in which case we can't add the value to it.
     */ if (isWillChangeMotionValue(willChange)) {
        return willChange.add(key);
    } else if (!willChange && __TURBOPACK__imported__module__46791__["f"].WillChange) {
        const newWillChange = new __TURBOPACK__imported__module__46791__["f"].WillChange("auto");
        visualElement.addValue("willChange", newWillChange);
        newWillChange.add(key);
    }
}
;
__turbopack_context__.s([
    "f",
    0,
    addValueToWillChange
], 80538);
}),42824,((__turbopack_context__) => {


const isObject = (value)=>typeof value === "object" && value !== null;
;
__turbopack_context__.s([
    "f",
    0,
    isObject
]);
}),38638,((__turbopack_context__) => {


/**
 * Pipe
 * Compose other transformers to run linearily
 * pipe(min(20), max(40))
 * @param  {...functions} transformers
 * @return {function}
 */ const pipe = (...transformers)=>transformers.reduce((a, b)=>(v)=>b(a(v)));
;
__turbopack_context__.s([
    "f",
    0,
    pipe
]);
})]})(),67761,((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "static/chunks/10lk9ju8zp4ic.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport(93413);
    });
});
}),97219,((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "static/chunks/3afb6dp8etuxz.js",
  "static/chunks/2qptz7zzrjbpq.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport(73728);
    });
});
})]);