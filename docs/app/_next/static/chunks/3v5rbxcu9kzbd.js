(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[22016,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    default: null,
    useLinkStatus: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    /**
 * A React component that extends the HTML `<a>` element to provide
 * [prefetching](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#2-prefetching)
 * and client-side navigation. This is the primary way to navigate between routes in Next.js.
 *
 * @remarks
 * - Prefetching is only enabled in production.
 *
 * @see https://nextjs.org/docs/app/api-reference/components/link
 */ default: function() {
        return LinkComponent;
    },
    useLinkStatus: function() {
        return useLinkStatus;
    }
});
const _interop_require_wildcard = __turbopack_context__.r(90809);
const _jsxruntime = __turbopack_context__.r(43476);
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r(71645));
const _formaturl = __turbopack_context__.r(95057);
const _approutercontextsharedruntime = __turbopack_context__.r(8372);
const _usemergedref = __turbopack_context__.r(18581);
const _utils = __turbopack_context__.r(18967);
const _addbasepath = __turbopack_context__.r(5550);
const _routerreducertypes = __turbopack_context__.r(88540);
const _links = __turbopack_context__.r(91949);
const _islocalurl = __turbopack_context__.r(73668);
const _types = __turbopack_context__.r(9396);
function isModifiedEvent(event) {
    const eventTarget = event.currentTarget;
    const target = eventTarget.getAttribute('target');
    return target && target !== '_self' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || // triggers resource download
    event.nativeEvent && event.nativeEvent.which === 2;
}
function linkClicked(e, href, linkInstanceRef, replace, scroll, onNavigate, transitionTypes, prefetchIntent = 'none') {
    if (typeof window !== 'undefined') {
        const { nodeName } = e.currentTarget;
        // anchors inside an svg have a lowercase nodeName
        const isAnchorNodeName = nodeName.toUpperCase() === 'A';
        if (isAnchorNodeName && isModifiedEvent(e) || e.currentTarget.hasAttribute('download')) {
            // ignore click for browser’s default behavior
            return;
        }
        if (!(0, _islocalurl.isLocalURL)(href)) {
            if (replace) {
                // browser default behavior does not replace the history state
                // so we need to do it manually
                e.preventDefault();
                location.replace(href);
            }
            // ignore click for browser’s default behavior
            return;
        }
        e.preventDefault();
        if (onNavigate) {
            let isDefaultPrevented = false;
            onNavigate({
                preventDefault: ()=>{
                    isDefaultPrevented = true;
                }
            });
            if (isDefaultPrevented) {
                return;
            }
        }
        const { navigate } = __turbopack_context__.r(32916);
        navigate(href, replace ? 'replace' : 'push', scroll === false ? _routerreducertypes.ScrollBehavior.NoScroll : _routerreducertypes.ScrollBehavior.Default, linkInstanceRef.current, transitionTypes, prefetchIntent);
    }
}
function formatStringOrUrl(urlObjOrString) {
    if (typeof urlObjOrString === 'string') {
        return urlObjOrString;
    }
    return (0, _formaturl.formatUrl)(urlObjOrString);
}
function LinkComponent(props) {
    const [linkStatus, setOptimisticLinkStatus] = (0, _react.useOptimistic)(_links.IDLE_LINK_STATUS);
    let children;
    const linkInstanceRef = (0, _react.useRef)(null);
    const { href: hrefProp, as: asProp, children: childrenProp, prefetch: prefetchProp = null, passHref, replace, shallow, scroll, onClick, onMouseEnter: onMouseEnterProp, onTouchStart: onTouchStartProp, legacyBehavior = false, onNavigate, transitionTypes, ref: forwardedRef, unstable_dynamicOnHover, ...restProps } = props;
    children = childrenProp;
    if (legacyBehavior && (typeof children === 'string' || typeof children === 'number')) {
        children = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            children: children
        });
    }
    const router = _react.default.useContext(_approutercontextsharedruntime.AppRouterContext);
    const prefetchEnabled = prefetchProp !== false;
    // TODO: it makes no sense to assign a stage when prefetching is disabled.
    let prefetchStage;
    switch(prefetchProp){
        case true:
        case 'prefetch':
            prefetchStage = _types.AppStage.Prefetch;
            break;
        case 'navigation':
            prefetchStage = _types.AppStage.Navigation;
            break;
        case false:
        case 'auto':
        case 'shell':
        case null:
        default:
            prefetchStage = _types.AppStage.Shell;
            break;
    }
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    {
        function createPropError(args) {
            return new Error(`Failed prop type: The prop \`${args.key}\` expects a ${args.expected} in \`<Link>\`, but got \`${args.actual}\` instead.` + (typeof window !== 'undefined' ? "\nOpen your browser's console to view the Component stack trace." : ''));
        }
    /*TURBOPACK member replacement*/ }
    const resolvedHref = asProp || hrefProp;
    const formattedHref = formatStringOrUrl(resolvedHref);
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    // This will return the first child, if multiple are provided it will throw an error
    let child;
    if (legacyBehavior) {
        // TODO(as-any): pre-existing cast, not yet reviewed
        // eslint-disable-next-line @next/internal/no-as-any
        if (children?.$$typeof === Symbol.for('react.lazy')) {
            throw new Error(`\`<Link legacyBehavior>\` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's \`<a>\` tag.`);
        }
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        else {
            child = _react.default.Children.only(children);
        }
    } else {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }
    const childRef = legacyBehavior ? child && typeof child === 'object' && child.ref : forwardedRef;
    // Capture the Owner Stack during render so dev-only warnings emitted later
    // at navigation time can be associated with the JSX that created
    // this <Link>.
    const ownerStack = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : undefined;
    // Use a callback ref to attach an IntersectionObserver to the anchor tag on
    // mount. In the future we will also use this to keep track of all the
    // currently mounted <Link> instances, e.g. so we can re-prefetch them after
    // a revalidation or refresh.
    const observeLinkVisibilityOnMount = _react.default.useCallback((element)=>{
        if (router !== null) {
            linkInstanceRef.current = (0, _links.mountLinkInstance)(element, formattedHref, router, prefetchStage, prefetchEnabled, setOptimisticLinkStatus, ownerStack);
        }
        return ()=>{
            if (linkInstanceRef.current) {
                (0, _links.unmountLinkForCurrentNavigation)(linkInstanceRef.current);
                linkInstanceRef.current = null;
            }
            (0, _links.unmountPrefetchableInstance)(element);
        };
    }, [
        prefetchEnabled,
        formattedHref,
        router,
        prefetchStage,
        setOptimisticLinkStatus,
        ownerStack
    ]);
    const mergedRef = (0, _usemergedref.useMergedRef)(observeLinkVisibilityOnMount, childRef);
    const childProps = {
        ref: mergedRef,
        onClick (e) {
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            if (!legacyBehavior && typeof onClick === 'function') {
                onClick(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onClick === 'function') {
                child.props.onClick(e);
            }
            if (!router) {
                return;
            }
            if (e.defaultPrevented) {
                return;
            }
            // This is only reported to `onRouterTransitionStart`, which is public
            // API, so every value that asks for more than the shell is reported as
            // `'full'`.
            const prefetchIntent = prefetchProp === false ? 'none' : prefetchProp === true || prefetchProp === 'prefetch' || prefetchProp === 'navigation' ? 'full' : 'auto';
            linkClicked(e, formattedHref, linkInstanceRef, replace, scroll, onNavigate, transitionTypes, prefetchIntent);
        },
        onMouseEnter (e) {
            if (!legacyBehavior && typeof onMouseEnterProp === 'function') {
                onMouseEnterProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onMouseEnter === 'function') {
                child.props.onMouseEnter(e);
            }
            if (!router) {
                return;
            }
            if (!prefetchEnabled || ("TURBOPACK compile-time value", "production") === 'development') {
                return;
            }
            const upgradeToDynamicPrefetch = unstable_dynamicOnHover === true;
            (0, _links.onNavigationIntent)(e.currentTarget, upgradeToDynamicPrefetch);
        },
        onTouchStart: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : function onTouchStart(e) {
            if (!legacyBehavior && typeof onTouchStartProp === 'function') {
                onTouchStartProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onTouchStart === 'function') {
                child.props.onTouchStart(e);
            }
            if (!router) {
                return;
            }
            if (!prefetchEnabled) {
                return;
            }
            const upgradeToDynamicPrefetch = unstable_dynamicOnHover === true;
            (0, _links.onNavigationIntent)(e.currentTarget, upgradeToDynamicPrefetch);
        }
    };
    // If the url is absolute, we can bypass the logic to prepend the basePath.
    if ((0, _utils.isAbsoluteUrl)(formattedHref)) {
        childProps.href = formattedHref;
    } else if (!legacyBehavior || passHref || child.type === 'a' && !('href' in child.props)) {
        childProps.href = (0, _addbasepath.addBasePath)(formattedHref);
    }
    let link;
    if (legacyBehavior) {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        link = /*#__PURE__*/ _react.default.cloneElement(child, childProps);
    } else {
        link = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            ...restProps,
            ...childProps,
            children: children
        });
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(LinkStatusContext.Provider, {
        value: linkStatus,
        children: link
    });
}
const LinkStatusContext = /*#__PURE__*/ (0, _react.createContext)(_links.IDLE_LINK_STATUS);
const useLinkStatus = ()=>{
    return (0, _react.useContext)(LinkStatusContext);
};
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),18581,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "useMergedRef", {
    enumerable: true,
    get: function() {
        return useMergedRef;
    }
});
const _react = __turbopack_context__.r(71645);
function useMergedRef(refA, refB) {
    const cleanupA = (0, _react.useRef)(null);
    const cleanupB = (0, _react.useRef)(null);
    // NOTE: In theory, we could skip the wrapping if only one of the refs is non-null.
    // (this happens often if the user doesn't pass a ref to Link/Form/Image)
    // But this can cause us to leak a cleanup-ref into user code (previously via `<Link legacyBehavior>`),
    // and the user might pass that ref into ref-merging library that doesn't support cleanup refs
    // (because it hasn't been updated for React 19)
    // which can then cause things to blow up, because a cleanup-returning ref gets called with `null`.
    // So in practice, it's safer to be defensive and always wrap the ref, even on React 19.
    return (0, _react.useCallback)((current)=>{
        if (current === null) {
            const cleanupFnA = cleanupA.current;
            if (cleanupFnA) {
                cleanupA.current = null;
                cleanupFnA();
            }
            const cleanupFnB = cleanupB.current;
            if (cleanupFnB) {
                cleanupB.current = null;
                cleanupFnB();
            }
        } else {
            if (refA) {
                cleanupA.current = applyRef(refA, current);
            }
            if (refB) {
                cleanupB.current = applyRef(refB, current);
            }
        }
    }, [
        refA,
        refB
    ]);
}
function applyRef(refA, current) {
    if (typeof refA === 'function') {
        const cleanup = refA(current);
        if (typeof cleanup === 'function') {
            return cleanup;
        } else {
            return ()=>refA(null);
        }
    } else {
        refA.current = current;
        return ()=>{
            refA.current = null;
        };
    }
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),95057,((__turbopack_context__, module, exports) => {


// Format function modified from nodejs
// Copyright Joyent, Inc. and other Node contributors.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
// USE OR OTHER DEALINGS IN THE SOFTWARE.
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    formatUrl: null,
    formatWithValidation: null,
    urlObjectKeys: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    formatUrl: function() {
        return formatUrl;
    },
    formatWithValidation: function() {
        return formatWithValidation;
    },
    urlObjectKeys: function() {
        return urlObjectKeys;
    }
});
const _interop_require_wildcard = __turbopack_context__.r(90809);
const _querystring = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r(98183));
const slashedProtocols = /https?|ftp|gopher|file/;
function formatUrl(urlObj) {
    let { auth, hostname } = urlObj;
    let protocol = urlObj.protocol || '';
    let pathname = urlObj.pathname || '';
    let hash = urlObj.hash || '';
    let query = urlObj.query || '';
    let host = false;
    auth = auth ? encodeURIComponent(auth).replace(/%3A/i, ':') + '@' : '';
    if (urlObj.host) {
        host = auth + urlObj.host;
    } else if (hostname) {
        host = auth + (~hostname.indexOf(':') ? `[${hostname}]` : hostname);
        if (urlObj.port) {
            host += ':' + urlObj.port;
        }
    }
    if (query && typeof query === 'object') {
        query = String(_querystring.urlQueryToSearchParams(query));
    }
    let search = urlObj.search || query && `?${query}` || '';
    if (protocol && !protocol.endsWith(':')) protocol += ':';
    if (urlObj.slashes || (!protocol || slashedProtocols.test(protocol)) && host !== false) {
        host = '//' + (host || '');
        if (pathname && pathname[0] !== '/') pathname = '/' + pathname;
    } else if (!host) {
        host = '';
    }
    if (hash && hash[0] !== '#') hash = '#' + hash;
    if (search && search[0] !== '?') search = '?' + search;
    pathname = pathname.replace(/[?#]/g, encodeURIComponent);
    search = search.replace('#', '%23');
    return `${protocol}${host}${pathname}${search}${hash}`;
}
const urlObjectKeys = [
    'auth',
    'hash',
    'host',
    'hostname',
    'href',
    'path',
    'pathname',
    'port',
    'protocol',
    'query',
    'search',
    'slashes'
];
function formatWithValidation(url) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return formatUrl(url);
}
}),73668,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "isLocalURL", {
    enumerable: true,
    get: function() {
        return isLocalURL;
    }
});
const _utils = __turbopack_context__.r(18967);
const _hasbasepath = __turbopack_context__.r(52817);
function isLocalURL(url) {
    // prevent a hydration mismatch on href for url with anchor refs
    if (!(0, _utils.isAbsoluteUrl)(url)) return true;
    try {
        // absolute urls can be local if they are on the same origin
        const locationOrigin = (0, _utils.getLocationOrigin)();
        const resolved = new URL(url, locationOrigin);
        return resolved.origin === locationOrigin && (0, _hasbasepath.hasBasePath)(resolved.pathname);
    } catch (_) {
        return false;
    }
}
}),18967,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    DecodeError: null,
    MiddlewareNotFoundError: null,
    MissingStaticPage: null,
    NormalizeError: null,
    PageNotFoundError: null,
    SP: null,
    ST: null,
    WEB_VITALS: null,
    execOnce: null,
    getDisplayName: null,
    getLocationOrigin: null,
    getURL: null,
    isAbsoluteUrl: null,
    isResSent: null,
    loadGetInitialProps: null,
    normalizeRepeatedSlashes: null,
    stringifyError: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    DecodeError: function() {
        return DecodeError;
    },
    MiddlewareNotFoundError: function() {
        return MiddlewareNotFoundError;
    },
    MissingStaticPage: function() {
        return MissingStaticPage;
    },
    NormalizeError: function() {
        return NormalizeError;
    },
    PageNotFoundError: function() {
        return PageNotFoundError;
    },
    SP: function() {
        return SP;
    },
    ST: function() {
        return ST;
    },
    WEB_VITALS: function() {
        return WEB_VITALS;
    },
    execOnce: function() {
        return execOnce;
    },
    getDisplayName: function() {
        return getDisplayName;
    },
    getLocationOrigin: function() {
        return getLocationOrigin;
    },
    getURL: function() {
        return getURL;
    },
    isAbsoluteUrl: function() {
        return isAbsoluteUrl;
    },
    isResSent: function() {
        return isResSent;
    },
    loadGetInitialProps: function() {
        return loadGetInitialProps;
    },
    normalizeRepeatedSlashes: function() {
        return normalizeRepeatedSlashes;
    },
    stringifyError: function() {
        return stringifyError;
    }
});
const WEB_VITALS = [
    'CLS',
    'FCP',
    'INP',
    'LCP',
    'TTFB'
];
function execOnce(fn) {
    let used = false;
    let result;
    return (...args)=>{
        if (!used) {
            used = true;
            result = fn(...args);
        }
        return result;
    };
}
// Scheme: https://tools.ietf.org/html/rfc3986#section-3.1
// Absolute URL: https://tools.ietf.org/html/rfc3986#section-4.3
const ABSOLUTE_URL_REGEX = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/;
const isAbsoluteUrl = (url)=>{
    // Fast path: an absolute URL must start with a letter (the scheme).
    // Check for a-z and A-Z without the cost of the regex.
    const c = url.charCodeAt(0);
    const isLetter = c >= 65 /* A */  && c <= 90 || c >= 97 /* a */  && c <= 122;
    /* z */ if (!isLetter) {
        return false;
    }
    return ABSOLUTE_URL_REGEX.test(url);
};
function getLocationOrigin() {
    const { protocol, hostname, port } = window.location;
    return `${protocol}//${hostname}${port ? ':' + port : ''}`;
}
function getURL() {
    const { href } = window.location;
    const origin = getLocationOrigin();
    return href.substring(origin.length);
}
function getDisplayName(Component) {
    return typeof Component === 'string' ? Component : Component.displayName || Component.name || 'Unknown';
}
function isResSent(res) {
    return res.finished || res.headersSent;
}
function normalizeRepeatedSlashes(url) {
    const urlParts = url.split('?');
    const urlNoQuery = urlParts[0];
    return urlNoQuery // first we replace any non-encoded backslashes with forward
    // then normalize repeated forward slashes
    .replace(/\\/g, '/').replace(/\/\/+/g, '/') + (urlParts[1] ? `?${urlParts.slice(1).join('?')}` : '');
}
async function loadGetInitialProps(App, ctx) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    // when called from _app `ctx` is nested in `ctx`
    const res = ctx.res || ctx.ctx && ctx.ctx.res;
    if (!App.getInitialProps) {
        if (ctx.ctx && ctx.Component) {
            // @ts-ignore pageProps default
            return {
                pageProps: await loadGetInitialProps(ctx.Component, ctx.ctx)
            };
        }
        return {};
    }
    const props = await App.getInitialProps(ctx);
    if (res && isResSent(res)) {
        return props;
    }
    if (!props) {
        const message = `"${getDisplayName(App)}.getInitialProps()" should resolve to an object. But found "${props}" instead.`;
        throw new Error(message);
    }
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return props;
}
const SP = typeof performance !== 'undefined';
const ST = SP && [
    'mark',
    'measure',
    'getEntriesByName'
].every((method)=>typeof performance[method] === 'function');
class DecodeError extends Error {
}
class NormalizeError extends Error {
}
class PageNotFoundError extends Error {
    constructor(page){
        super();
        this.code = 'ENOENT';
        this.name = 'PageNotFoundError';
        this.message = `Cannot find module for page: ${page}`;
    }
}
class MissingStaticPage extends Error {
    constructor(page, message){
        super();
        this.message = `Failed to load static file for page: ${page} ${message}`;
    }
}
class MiddlewareNotFoundError extends Error {
    constructor(){
        super();
        this.code = 'ENOENT';
        this.message = `Cannot find the middleware module`;
    }
}
function stringifyError(error) {
    return JSON.stringify({
        message: error.message,
        stack: error.stack
    });
}
}),73761,91591, 
78291, 
34428, 
15284, 
81266, 
80246, 
77167, 
((__turbopack_context__) => {


// MERGED MODULE: [project]/src/components/chrome.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/account.js [app-client] (ecmascript)
;
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/create-wonder-icon.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
;
function nearestIconSize(available, wanted) {
    let best;
    for (const size of available){
        if (best === undefined) {
            best = size;
            continue;
        }
        const distance = Math.abs(size - wanted);
        const bestDistance = Math.abs(best - wanted);
        if (distance < bestDistance || distance === bestDistance && size > best) best = size;
    }
    return best;
}
const PIXELS = /^\d+(\.\d+)?(px)?$/;
const DEFAULT_SIZE = 24;
// A size given in other units (1em, 1.5rem, 100%) cannot be matched to a
// drawing, so it uses the 24px one.
function drawingSizeFor(size, available) {
    const pixels = typeof size === 'number' ? size : PIXELS.test(String(size)) ? Number.parseFloat(size) : DEFAULT_SIZE;
    return nearestIconSize(available, pixels);
}
function createWonderIcon(displayName, drawings) {
    const available = Object.keys(drawings).map(Number);
    const Icon = (0, __TURBOPACK__imported__module__71645__["forwardRef"])(function WonderIcon({ size = DEFAULT_SIZE, color, title, children, ...rest }, ref) {
        const drawn = drawingSizeFor(size, available);
        const labelled = Boolean(title || rest['aria-label'] || rest['aria-labelledby']);
        return (0, __TURBOPACK__imported__module__71645__["createElement"])('svg', {
            xmlns: 'http://www.w3.org/2000/svg',
            width: size,
            height: size,
            viewBox: `0 0 ${drawn} ${drawn}`,
            fill: 'none',
            color,
            role: labelled ? 'img' : undefined,
            'aria-hidden': labelled ? undefined : true,
            ...rest,
            ref
        }, title ? (0, __TURBOPACK__imported__module__71645__["createElement"])('title', null, title) : null, ...drawings[drawn].map(([tag, attributes])=>(0, __TURBOPACK__imported__module__71645__["createElement"])(tag, attributes)), children);
    });
    Icon.displayName = displayName;
    return Icon;
}
__turbopack_context__.s([
    "f",
    0,
    createWonderIcon
], 91591);
;
const Account = /* @__PURE__ */ createWonderIcon("Account", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "fillRule": "evenodd",
                "d": "M9 6a1 1 0 1 0-2 0 1 1 0 0 0 2 0m1 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0m3 2a5 5 0 1 0-8.664 3.4A4 4 0 0 1 7.999 9c1.64 0 3.046.989 3.663 2.401A4.98 4.98 0 0 0 13 8m-5.001 2a3 3 0 0 0-2.861 2.099A4.97 4.97 0 0 0 8 13c1.065 0 2.05-.334 2.86-.9A3 3 0 0 0 8 10m6-2a5.99 5.99 0 0 1-2.259 4.69A5.98 5.98 0 0 1 8 14a5.98 5.98 0 0 1-3.742-1.31A6 6 0 1 1 14 8",
                "clipRule": "evenodd"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "fillRule": "evenodd",
                "d": "M11.5 7.996a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0m1 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M16 10a6 6 0 1 0-10.384 4.095 5 5 0 0 1 8.767 0A5.98 5.98 0 0 0 16 10m-6 2.5a4 4 0 0 0-3.615 2.287A5.97 5.97 0 0 0 10.001 16a5.97 5.97 0 0 0 3.614-1.213A4 4 0 0 0 10 12.5m7-2.5c0 2.13-.951 4.039-2.452 5.322A6.98 6.98 0 0 1 10.001 17a6.97 6.97 0 0 1-4.548-1.679A7 7 0 1 1 17 10",
                "clipRule": "evenodd"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "fillRule": "evenodd",
                "d": "M12.001 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6m0 1a2 2 0 1 0 0 4 2 2 0 0 0 0-4M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18m0 12a5 5 0 0 0-4.75 3.438A7.96 7.96 0 0 0 12 20a7.96 7.96 0 0 0 4.749-1.562A5 5 0 0 0 12 15m0-11a8 8 0 0 0-5.562 13.747 6.002 6.002 0 0 1 11.124 0A7.97 7.97 0 0 0 20 12a8 8 0 0 0-8-8",
                "clipRule": "evenodd"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__ = Account;
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/arrow-down.js [app-client] (ecmascript)
;
;
const ArrowDown = /* @__PURE__ */ createWonderIcon("ArrowDown", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M11.354 9.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.707 0l-3-3a.5.5 0 1 1 .707-.708L7.5 11.293V3.5a.5.5 0 0 1 1 0v7.793l2.146-2.147a.5.5 0 0 1 .708 0"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M6.146 12.354a.5.5 0 1 1 .707-.707L9.5 14.293V4.5a.5.5 0 0 1 1 0v9.793l2.646-2.646a.5.5 0 1 1 .707.707l-3.5 3.5a.5.5 0 0 1-.707 0z"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M7.646 14.854a.5.5 0 1 1 .707-.707l3.147 3.146V5.5a.5.5 0 1 1 1 0v11.793l3.146-3.146a.5.5 0 1 1 .707.707l-4 4a.5.5 0 0 1-.707 0z"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__1 = ArrowDown;
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/arrow-up.js [app-client] (ecmascript)
;
;
const ArrowUp = /* @__PURE__ */ createWonderIcon("ArrowUp", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M4.646 6.853a.5.5 0 0 1 0-.707l3-3a.5.5 0 0 1 .707 0l3 3a.5.5 0 0 1-.707.707L8.5 4.707V12.5a.5.5 0 0 1-1 0V4.707L5.353 6.853a.5.5 0 0 1-.707 0"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M13.854 7.646a.5.5 0 0 1-.707.707L10.5 5.707V15.5a.5.5 0 1 1-1 0V5.707L6.854 8.353a.5.5 0 1 1-.707-.707l3.5-3.5a.5.5 0 0 1 .707 0z"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M16.354 9.146a.5.5 0 0 1-.707.707L12.5 6.707V18.5a.5.5 0 1 1-1 0V6.707L8.354 9.853a.5.5 0 0 1-.707-.707l4-4a.5.5 0 0 1 .707 0z"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__2 = ArrowUp;
__turbopack_context__.s([
    "f",
    0,
    ArrowUp
], 78291);
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/folder.js [app-client] (ecmascript)
;
;
const Folder = /* @__PURE__ */ createWonderIcon("Folder", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M12 8H4v1.6c0 .428 0 .72.019.945.017.219.05.331.09.41.096.187.249.34.437.436.078.04.19.072.41.09.224.019.516.019.944.019h4.2c.428 0 .72 0 .945-.019.219-.018.331-.05.41-.09a1 1 0 0 0 .436-.437c.04-.078.072-.19.09-.41C12 10.32 12 10.029 12 9.6zm1 1.6c0 .411 0 .75-.023 1.026-.022.281-.071.54-.195.782a2 2 0 0 1-.874.874c-.242.124-.501.173-.782.195-.275.023-.615.023-1.026.023H5.9c-.411 0-.75 0-1.026-.023-.281-.022-.54-.071-.782-.195a2 2 0 0 1-.874-.874c-.124-.242-.173-.501-.196-.782C3 10.351 3 10.011 3 9.6V6.4c0-.411 0-.75.022-1.026.023-.281.072-.54.196-.782a2 2 0 0 1 .874-.874c.242-.124.501-.173.782-.196C5.149 3.5 5.489 3.5 5.9 3.5h.393a2 2 0 0 1 1.42.51c.044.04.085.08.14.136.064.063.082.082.1.098.17.152.387.242.614.254.024.001.05.002.14.002H10.1c.411 0 .75 0 1.026.022.281.023.54.072.782.196a2 2 0 0 1 .874.874c.124.242.173.501.195.782C13 6.649 13 6.989 13 7.4zM4 7h7.998a8 8 0 0 0-.017-.545c-.018-.219-.05-.33-.09-.41a1 1 0 0 0-.437-.436c-.078-.04-.19-.073-.41-.09A13 13 0 0 0 10.1 5.5H8.707c-.079 0-.137 0-.194-.003a2 2 0 0 1-1.227-.508c-.043-.038-.084-.08-.14-.135l-.1-.098a1 1 0 0 0-.613-.254l-.14-.002H5.9c-.428 0-.72 0-.945.019-.219.017-.33.05-.41.09a1 1 0 0 0-.436.437c-.04.078-.073.19-.09.41C4 5.68 4 5.971 4 6.4z"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M15 9.5H5v2.2c0 .498 0 .842.023 1.109.02.26.06.404.114.508.12.236.31.426.546.546.105.054.248.093.508.115.267.021.61.022 1.109.022h5.4c.498 0 .842 0 1.109-.022.26-.022.404-.061.508-.115.236-.12.426-.31.546-.546.054-.104.093-.248.115-.508.021-.267.022-.61.022-1.109zm1 2.2c0 .482 0 .873-.025 1.19-.027.322-.083.612-.22.881a2.25 2.25 0 0 1-.984.984c-.269.137-.559.193-.881.22-.317.026-.708.025-1.19.025H7.3c-.482 0-.873 0-1.19-.025-.322-.027-.612-.083-.881-.22a2.25 2.25 0 0 1-.984-.984c-.137-.269-.193-.559-.22-.881C4 12.573 4 12.182 4 11.7V7.975c0-.634-.006-1.074.118-1.444a2.25 2.25 0 0 1 1.413-1.413c.37-.124.81-.118 1.444-.118h.318c.585 0 1.147.233 1.56.647.227.226.534.353.854.353H13c.656 0 1.112-.007 1.493.126a2.25 2.25 0 0 1 1.381 1.38c.133.382.126.838.126 1.494zM5 8.5h9.997c-.005-.367-.021-.532-.067-.663a1.25 1.25 0 0 0-.767-.767C13.983 7.007 13.74 7 13 7H9.707a2.2 2.2 0 0 1-1.56-.646A1.2 1.2 0 0 0 7.293 6h-.318c-.715 0-.95.007-1.124.065a1.25 1.25 0 0 0-.786.786C5.007 7.025 5 7.26 5 7.975z"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M19 11H5v4.3c0 .568 0 .965.025 1.273.025.302.071.476.138.608.144.282.374.512.656.656.132.067.306.113.608.138C6.735 18 7.132 18 7.7 18h8.6c.568 0 .965 0 1.273-.025.302-.025.476-.071.608-.138.282-.144.512-.374.656-.656.067-.132.113-.306.138-.608.025-.308.025-.705.025-1.273zm1 4.3c0 .552 0 .996-.03 1.354-.03.365-.092.685-.242.98a2.5 2.5 0 0 1-1.093 1.094c-.296.15-.616.213-.98.243-.36.029-.803.029-1.355.029H7.7c-.552 0-.996 0-1.354-.03-.365-.029-.685-.092-.98-.242a2.5 2.5 0 0 1-1.094-1.093c-.15-.296-.213-.616-.243-.98C4 16.294 4 15.851 4 15.3V8.7c0-.552 0-.996.03-1.354.03-.365.092-.685.242-.98.24-.471.623-.854 1.093-1.094.296-.15.616-.213.98-.243C6.706 5 7.149 5 7.7 5h.475c.465 0 .779-.003 1.08.07.255.06.499.161.723.298.264.162.484.387.813.716l.125.125c.363.363.49.485.629.57q.202.124.434.18c.159.038.334.041.846.041H16.5c.459 0 .828 0 1.128.02.304.021.574.065.829.17a2.5 2.5 0 0 1 1.353 1.353c.105.255.149.525.17.83.02.299.02.668.02 1.127zM5 10h13.998a10 10 0 0 0-.016-.56c-.017-.254-.05-.402-.096-.514a1.5 1.5 0 0 0-.812-.812c-.112-.046-.26-.08-.514-.096C17.304 8 16.974 8 16.5 8h-3.675c-.465 0-.779.003-1.08-.07a2.5 2.5 0 0 1-.722-.298c-.265-.162-.485-.387-.814-.716l-.125-.125c-.363-.363-.49-.485-.629-.57a1.5 1.5 0 0 0-.434-.18C8.862 6.003 8.687 6 8.175 6H7.7c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608C5 7.735 5 8.132 5 8.7z"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__3 = Folder;
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/grid.js [app-client] (ecmascript)
;
;
const Grid = /* @__PURE__ */ createWonderIcon("Grid", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M6.5 5.1c0-.288 0-.474-.012-.616a.6.6 0 0 0-.043-.21.5.5 0 0 0-.218-.22.6.6 0 0 0-.211-.042A9 9 0 0 0 5.4 4h-.3c-.288 0-.474 0-.616.012a.6.6 0 0 0-.21.043.5.5 0 0 0-.22.218.6.6 0 0 0-.042.211A9 9 0 0 0 4 5.1v.3c0 .288 0 .474.012.616.01.135.03.186.043.21a.5.5 0 0 0 .218.22.6.6 0 0 0 .211.042c.142.012.328.012.616.012h.3c.288 0 .474 0 .616-.012a.6.6 0 0 0 .21-.043.5.5 0 0 0 .22-.218.6.6 0 0 0 .042-.211c.012-.142.012-.328.012-.616zm1 .3c0 .272 0 .506-.016.698a1.5 1.5 0 0 1-.147.583 1.5 1.5 0 0 1-.656.656 1.5 1.5 0 0 1-.583.147c-.192.016-.426.016-.698.016h-.3c-.272 0-.506 0-.698-.016a1.5 1.5 0 0 1-.583-.147 1.5 1.5 0 0 1-.656-.656 1.5 1.5 0 0 1-.147-.583C3 5.906 3 5.672 3 5.4v-.3c0-.272 0-.506.016-.698.016-.197.05-.394.147-.583.144-.282.374-.512.656-.656.19-.096.386-.131.583-.147C4.594 3 4.828 3 5.1 3h.3c.272 0 .506 0 .698.016.197.016.394.05.583.147.282.144.512.374.656.656.096.19.131.386.147.583.016.192.016.426.016.698zm-1 5.2c0-.288 0-.474-.012-.616a.6.6 0 0 0-.043-.21.5.5 0 0 0-.218-.22.6.6 0 0 0-.211-.042A9 9 0 0 0 5.4 9.5h-.3c-.288 0-.474 0-.616.012a.6.6 0 0 0-.21.043.5.5 0 0 0-.22.218.6.6 0 0 0-.042.211A9 9 0 0 0 4 10.6v.3c0 .288 0 .474.012.616a.6.6 0 0 0 .043.21.5.5 0 0 0 .218.22.6.6 0 0 0 .211.042c.142.012.328.012.616.012h.3c.288 0 .474 0 .616-.012a.6.6 0 0 0 .21-.043.5.5 0 0 0 .22-.218.6.6 0 0 0 .042-.211c.012-.142.012-.328.012-.616zm1 .3c0 .272 0 .506-.016.698a1.5 1.5 0 0 1-.147.583 1.5 1.5 0 0 1-.656.656 1.5 1.5 0 0 1-.583.147C5.906 13 5.672 13 5.4 13h-.3c-.272 0-.506 0-.698-.016a1.5 1.5 0 0 1-.583-.147 1.5 1.5 0 0 1-.656-.656 1.5 1.5 0 0 1-.147-.583C3 11.406 3 11.172 3 10.9v-.3c0-.272 0-.506.016-.698.016-.197.05-.394.147-.583.144-.282.374-.512.656-.656.19-.096.386-.131.583-.147.192-.016.426-.016.698-.016h.3c.272 0 .506 0 .698.016.197.016.394.05.583.147.282.144.512.374.656.656.096.19.131.386.147.583.016.192.016.426.016.698zM12 5.1c0-.288 0-.474-.012-.616a.6.6 0 0 0-.043-.21.5.5 0 0 0-.218-.22.6.6 0 0 0-.211-.042A9 9 0 0 0 10.9 4h-.3c-.288 0-.474 0-.616.012a.6.6 0 0 0-.21.043.5.5 0 0 0-.22.218.6.6 0 0 0-.042.211A9 9 0 0 0 9.5 5.1v.3c0 .288 0 .474.012.616.01.135.03.186.043.21a.5.5 0 0 0 .218.22.6.6 0 0 0 .211.042c.142.012.328.012.616.012h.3c.288 0 .474 0 .616-.012a.6.6 0 0 0 .21-.043.5.5 0 0 0 .22-.218.6.6 0 0 0 .042-.211C12 5.874 12 5.688 12 5.4zm1 .3c0 .272 0 .506-.016.698a1.5 1.5 0 0 1-.147.583 1.5 1.5 0 0 1-.656.656 1.5 1.5 0 0 1-.583.147c-.192.016-.426.016-.698.016h-.3c-.272 0-.506 0-.698-.016a1.5 1.5 0 0 1-.583-.147 1.5 1.5 0 0 1-.656-.656 1.5 1.5 0 0 1-.147-.583C8.5 5.906 8.5 5.672 8.5 5.4v-.3c0-.272 0-.506.016-.698.016-.197.05-.394.147-.583.144-.282.374-.512.656-.656.19-.096.386-.131.583-.147C10.094 3 10.328 3 10.6 3h.3c.272 0 .506 0 .698.016.197.016.394.05.583.147.282.144.512.374.656.656.096.19.131.386.147.583.016.192.016.426.016.698zm-1 5.2c0-.288 0-.474-.012-.616a.6.6 0 0 0-.043-.21.5.5 0 0 0-.218-.22.6.6 0 0 0-.211-.042A9 9 0 0 0 10.9 9.5h-.3c-.288 0-.474 0-.616.012a.6.6 0 0 0-.21.043.5.5 0 0 0-.22.218.6.6 0 0 0-.042.211 9 9 0 0 0-.012.616v.3c0 .288 0 .474.012.616a.6.6 0 0 0 .043.21.5.5 0 0 0 .218.22.6.6 0 0 0 .211.042c.142.012.328.012.616.012h.3c.288 0 .474 0 .616-.012a.6.6 0 0 0 .21-.043.5.5 0 0 0 .22-.218.6.6 0 0 0 .042-.211c.012-.142.012-.328.012-.616zm1 .3c0 .272 0 .506-.016.698a1.5 1.5 0 0 1-.147.583 1.5 1.5 0 0 1-.656.656 1.5 1.5 0 0 1-.583.147c-.192.016-.426.016-.698.016h-.3c-.272 0-.506 0-.698-.016a1.5 1.5 0 0 1-.583-.147 1.5 1.5 0 0 1-.656-.656 1.5 1.5 0 0 1-.147-.583c-.016-.192-.016-.426-.016-.698v-.3c0-.272 0-.506.016-.698.016-.197.05-.394.147-.583.144-.282.374-.512.656-.656.19-.096.386-.131.583-.147.192-.016.426-.016.698-.016h.3c.272 0 .506 0 .698.016.197.016.394.05.583.147.282.144.512.374.656.656.096.19.131.386.147.583.016.192.016.426.016.698z"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M8.5 6.75c0-.356 0-.599-.013-.787a1.1 1.1 0 0 0-.063-.346 1 1 0 0 0-.541-.54 1.1 1.1 0 0 0-.346-.064C7.35 5 7.107 5 6.75 5c-.356 0-.599 0-.787.013a1.1 1.1 0 0 0-.346.063 1 1 0 0 0-.54.541 1 1 0 0 0-.064.346C5 6.15 5 6.393 5 6.75c0 .356 0 .599.013.787.012.184.036.28.063.346a1 1 0 0 0 .541.54c.067.028.162.052.346.064.188.013.43.013.787.013.356 0 .599 0 .787-.013.184-.012.28-.036.346-.063a1 1 0 0 0 .54-.541 1 1 0 0 0 .064-.346c.013-.188.013-.43.013-.787m1 0c0 .342 0 .624-.016.854a2 2 0 0 1-.136.662 2 2 0 0 1-1.082 1.082 2 2 0 0 1-.662.136c-.23.016-.512.016-.854.016s-.624 0-.854-.016a2 2 0 0 1-.662-.136 2 2 0 0 1-1.082-1.082 2 2 0 0 1-.136-.662C4 7.374 4 7.092 4 6.75s0-.624.016-.854c.016-.235.05-.453.136-.662a2 2 0 0 1 1.082-1.082c.21-.086.427-.12.662-.136C6.126 4 6.408 4 6.75 4s.624 0 .854.016c.235.016.453.05.662.136a2 2 0 0 1 1.082 1.082c.086.21.12.427.136.662.016.23.016.512.016.854m-1 6.5c0-.356 0-.599-.013-.787a1.1 1.1 0 0 0-.063-.346 1 1 0 0 0-.541-.54 1.1 1.1 0 0 0-.346-.064c-.188-.013-.43-.013-.787-.013-.356 0-.599 0-.787.013a1.1 1.1 0 0 0-.346.063 1 1 0 0 0-.54.541 1 1 0 0 0-.064.346C5 12.65 5 12.893 5 13.25c0 .356 0 .599.013.787.012.184.036.28.063.346a1 1 0 0 0 .541.54c.067.028.162.052.346.064.188.013.43.013.787.013.356 0 .599 0 .787-.013.184-.012.28-.036.346-.063a1 1 0 0 0 .54-.541 1 1 0 0 0 .064-.346c.013-.188.013-.43.013-.787m1 0c0 .342 0 .624-.016.854a2 2 0 0 1-.136.662 2 2 0 0 1-1.082 1.082 2 2 0 0 1-.662.136C7.374 16 7.092 16 6.75 16s-.624 0-.854-.016a2 2 0 0 1-.662-.136 2 2 0 0 1-1.082-1.082 2 2 0 0 1-.136-.662C4 13.875 4 13.594 4 13.25s0-.624.016-.854c.016-.235.05-.453.136-.662a2 2 0 0 1 1.082-1.082 2 2 0 0 1 .662-.136c.23-.016.512-.016.854-.016s.624 0 .854.016c.235.016.453.05.662.136a2 2 0 0 1 1.082 1.082c.086.21.12.427.136.662.016.23.016.511.016.854m5.5-6.5c0-.356 0-.599-.013-.787a1.1 1.1 0 0 0-.063-.346 1 1 0 0 0-.541-.54 1.1 1.1 0 0 0-.346-.064C13.85 5 13.607 5 13.25 5c-.356 0-.599 0-.787.013a1.1 1.1 0 0 0-.346.063 1 1 0 0 0-.54.541 1.1 1.1 0 0 0-.064.346c-.013.188-.013.43-.013.787 0 .356 0 .599.013.787.012.184.036.28.063.346a1 1 0 0 0 .541.54c.067.028.162.052.346.064.188.013.43.013.787.013.356 0 .599 0 .787-.013.184-.012.28-.036.346-.063a1 1 0 0 0 .54-.541 1 1 0 0 0 .064-.346C15 7.35 15 7.107 15 6.75m1 0c0 .342 0 .624-.016.854a2 2 0 0 1-.136.662 2 2 0 0 1-1.082 1.082 2 2 0 0 1-.662.136c-.23.016-.511.016-.854.016s-.624 0-.854-.016a2 2 0 0 1-.662-.136 2 2 0 0 1-1.082-1.082 2 2 0 0 1-.136-.662c-.016-.23-.016-.512-.016-.854s0-.624.016-.854a2 2 0 0 1 .136-.662 2 2 0 0 1 1.082-1.082c.21-.086.427-.12.662-.136.23-.016.511-.016.854-.016s.624 0 .854.016c.235.016.453.05.662.136a2 2 0 0 1 1.082 1.082c.086.21.12.427.136.662.016.23.016.512.016.854m-1 6.5c0-.356 0-.599-.013-.787a1.1 1.1 0 0 0-.063-.346 1 1 0 0 0-.541-.54 1.1 1.1 0 0 0-.346-.064c-.188-.013-.43-.013-.787-.013-.356 0-.599 0-.787.013a1.1 1.1 0 0 0-.346.063 1 1 0 0 0-.54.541 1.1 1.1 0 0 0-.064.346c-.013.188-.013.43-.013.787 0 .356 0 .599.013.787.012.184.036.28.063.346a1 1 0 0 0 .541.54c.067.028.162.052.346.064.188.013.43.013.787.013.356 0 .599 0 .787-.013.184-.012.28-.036.346-.063a1 1 0 0 0 .54-.541 1 1 0 0 0 .064-.346c.013-.188.013-.43.013-.787m1 0c0 .342 0 .624-.016.854a2 2 0 0 1-.136.662 2 2 0 0 1-1.082 1.082 2 2 0 0 1-.662.136c-.23.016-.511.016-.854.016s-.624 0-.854-.016a2 2 0 0 1-.662-.136 2 2 0 0 1-1.082-1.082 2 2 0 0 1-.136-.662c-.016-.23-.016-.511-.016-.854s0-.624.016-.854a2 2 0 0 1 .136-.662 2 2 0 0 1 1.082-1.082 2 2 0 0 1 .662-.136c.23-.016.511-.016.854-.016s.624 0 .854.016c.235.016.453.05.662.136a2 2 0 0 1 1.082 1.082c.086.21.12.427.136.662.016.23.016.511.016.854"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M10.5 7.7c0-.568 0-.965-.025-1.273-.025-.302-.071-.476-.138-.608a1.5 1.5 0 0 0-.656-.656c-.132-.067-.306-.113-.608-.138C8.765 5 8.368 5 7.8 5h-.1c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608C5 6.735 5 7.132 5 7.7v.1c0 .568 0 .965.025 1.273.025.302.071.476.138.608.144.282.374.512.656.656.132.067.306.113.608.138.308.025.705.025 1.273.025h.1c.568 0 .965 0 1.273-.025.302-.025.476-.071.608-.138.282-.144.512-.374.656-.656.067-.132.113-.306.138-.608.025-.308.025-.705.025-1.273zm1 .1c0 .552 0 .996-.03 1.354-.03.365-.092.685-.243.98a2.5 2.5 0 0 1-1.092 1.093c-.296.151-.616.214-.98.244-.36.029-.803.029-1.355.029h-.1c-.552 0-.996 0-1.354-.03-.365-.03-.685-.092-.98-.243a2.5 2.5 0 0 1-1.094-1.092c-.15-.296-.213-.616-.243-.98C4 8.794 4 8.351 4 7.8v-.1c0-.552 0-.996.03-1.354.03-.365.092-.685.242-.98.24-.471.623-.854 1.093-1.094.296-.15.616-.213.98-.243C6.706 4 7.149 4 7.7 4h.1c.552 0 .996 0 1.354.03.365.03.685.092.98.242a2.5 2.5 0 0 1 1.093 1.093c.151.296.214.616.244.98.029.36.029.803.029 1.355zm-1 8.4c0-.568 0-.965-.025-1.273-.025-.302-.071-.476-.138-.608a1.5 1.5 0 0 0-.656-.656c-.132-.067-.306-.113-.608-.138-.308-.025-.705-.025-1.273-.025h-.1c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608C5 15.235 5 15.632 5 16.2v.1c0 .568 0 .965.025 1.273.025.302.071.476.138.608.144.282.374.512.656.656.132.067.306.113.608.138C6.735 19 7.132 19 7.7 19h.1c.568 0 .965 0 1.273-.025.302-.025.476-.071.608-.138.282-.144.512-.374.656-.656.067-.132.113-.306.138-.608.025-.308.025-.705.025-1.273zm1 .1c0 .552 0 .996-.03 1.354-.03.365-.092.685-.243.98a2.5 2.5 0 0 1-1.092 1.093c-.296.151-.616.214-.98.244C8.794 20 8.351 20 7.8 20h-.1c-.552 0-.996 0-1.354-.03-.365-.03-.685-.092-.98-.242a2.5 2.5 0 0 1-1.094-1.093c-.15-.296-.213-.616-.243-.98C4 17.294 4 16.851 4 16.3v-.1c0-.552 0-.996.03-1.354.03-.365.092-.685.242-.98a2.5 2.5 0 0 1 1.093-1.093c.296-.151.616-.214.98-.244.36-.029.803-.029 1.355-.029h.1c.552 0 .996 0 1.354.03.365.03.685.092.98.243a2.5 2.5 0 0 1 1.093 1.092c.151.296.214.616.244.98.029.36.029.803.029 1.355zM19 7.7c0-.568 0-.965-.025-1.273-.025-.302-.071-.476-.138-.608a1.5 1.5 0 0 0-.656-.656c-.132-.067-.306-.113-.608-.138C17.265 5 16.868 5 16.3 5h-.1c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608-.025.308-.025.705-.025 1.273v.1c0 .568 0 .965.025 1.273.025.302.071.476.138.608.144.282.374.512.656.656.132.067.306.113.608.138.308.025.705.025 1.273.025h.1c.568 0 .965 0 1.273-.025.302-.025.476-.071.608-.138.282-.144.512-.374.656-.656.067-.132.113-.306.138-.608C19 8.765 19 8.368 19 7.8zm1 .1c0 .552 0 .996-.03 1.354-.03.365-.092.685-.242.98a2.5 2.5 0 0 1-1.093 1.093c-.296.151-.616.214-.98.244-.36.029-.803.029-1.355.029h-.1c-.552 0-.996 0-1.354-.03-.365-.03-.685-.092-.98-.243a2.5 2.5 0 0 1-1.093-1.092c-.151-.296-.214-.616-.244-.98-.029-.36-.029-.803-.029-1.355v-.1c0-.552 0-.996.03-1.354.03-.365.092-.685.243-.98a2.5 2.5 0 0 1 1.092-1.094c.296-.15.616-.213.98-.243C15.206 4 15.649 4 16.2 4h.1c.552 0 .996 0 1.354.03.365.03.685.092.98.242a2.5 2.5 0 0 1 1.093 1.093c.151.296.214.616.244.98.029.36.029.803.029 1.355zm-1 8.4c0-.568 0-.965-.025-1.273-.025-.302-.071-.476-.138-.608a1.5 1.5 0 0 0-.656-.656c-.132-.067-.306-.113-.608-.138-.308-.025-.705-.025-1.273-.025h-.1c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608-.025.308-.025.705-.025 1.273v.1c0 .568 0 .965.025 1.273.025.302.071.476.138.608.144.282.374.512.656.656.132.067.306.113.608.138.308.025.705.025 1.273.025h.1c.568 0 .965 0 1.273-.025.302-.025.476-.071.608-.138.282-.144.512-.374.656-.656.067-.132.113-.306.138-.608.025-.308.025-.705.025-1.273zm1 .1c0 .552 0 .996-.03 1.354-.03.365-.092.685-.242.98a2.5 2.5 0 0 1-1.093 1.093c-.296.151-.616.214-.98.244-.36.029-.803.029-1.355.029h-.1c-.552 0-.996 0-1.354-.03-.365-.03-.685-.092-.98-.242a2.5 2.5 0 0 1-1.093-1.093c-.151-.296-.214-.616-.244-.98-.029-.36-.029-.803-.029-1.355v-.1c0-.552 0-.996.03-1.354.03-.365.092-.685.243-.98a2.5 2.5 0 0 1 1.092-1.093c.296-.151.616-.214.98-.244.36-.029.803-.029 1.355-.029h.1c.552 0 .996 0 1.354.03.365.03.685.092.98.243a2.5 2.5 0 0 1 1.093 1.092c.151.296.214.616.244.98.029.36.029.803.029 1.355z"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__4 = Grid;
var __TURBOPACK__imported__module__22016__ = __turbopack_context__.i(22016);
var __TURBOPACK__imported__module__71645__1 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/src/components/account.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__1 = __TURBOPACK__imported__module__43476__;
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/chevron-left.js [app-client] (ecmascript)
;
;
const ChevronLeft = /* @__PURE__ */ createWonderIcon("ChevronLeft", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M9.354 4.646a.5.5 0 0 0-.707 0l-3 3a.5.5 0 0 0 0 .707l3 3a.5.5 0 0 0 .707-.707L6.707 8l2.647-2.647a.5.5 0 0 0 0-.707"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M10.646 5.646a.5.5 0 0 1 .707.707L7.708 10l3.647 3.646a.5.5 0 0 1-.708.707l-4-4a.5.5 0 0 1 0-.707z"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M13.854 7.354a.5.5 0 0 0-.707-.707l-5 5a.5.5 0 0 0 0 .707l5 5a.5.5 0 0 0 .707-.707L9.207 12z"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__5 = ChevronLeft;
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/copy.js [app-client] (ecmascript)
;
;
const Copy = /* @__PURE__ */ createWonderIcon("Copy", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M12 8.9c0-.428 0-.72-.019-.945-.018-.219-.05-.33-.09-.41a1 1 0 0 0-.437-.436c-.078-.04-.19-.073-.41-.09A13 13 0 0 0 10.1 7H8.9c-.428 0-.72 0-.945.019-.219.017-.33.05-.41.09a1 1 0 0 0-.436.437c-.04.078-.073.19-.09.41C7 8.18 7 8.471 7 8.9v1.2c0 .428 0 .72.019.945.017.219.05.331.09.41.096.187.249.34.437.436.078.04.19.072.41.09.224.019.516.019.944.019h1.2c.428 0 .72 0 .945-.019.219-.018.331-.05.41-.09a1 1 0 0 0 .436-.437c.04-.078.072-.19.09-.41.019-.224.019-.516.019-.944zm-3-3c0-.428 0-.72-.019-.945-.017-.219-.05-.33-.09-.41a1 1 0 0 0-.437-.436c-.078-.04-.19-.073-.41-.09A13 13 0 0 0 7.1 4H5.9c-.428 0-.72 0-.945.019-.219.017-.33.05-.41.09a1 1 0 0 0-.436.437c-.04.078-.073.19-.09.41C4 5.18 4 5.471 4 5.9v1.2c0 .428 0 .72.019.945.017.219.05.33.09.41a1 1 0 0 0 .437.436c.078.04.19.073.41.09C5.18 9 5.471 9 5.9 9H6v-.1c0-.411 0-.75.022-1.026.023-.281.072-.54.196-.782a2 2 0 0 1 .874-.874c.242-.124.501-.173.782-.196C8.149 6 8.489 6 8.9 6H9zm1 .1h.1c.411 0 .75 0 1.026.022.281.023.54.072.782.196a2 2 0 0 1 .874.874c.124.242.173.501.195.782C13 8.149 13 8.489 13 8.9v1.2c0 .411 0 .75-.023 1.026-.022.281-.071.54-.195.782a2 2 0 0 1-.874.874c-.242.124-.501.173-.782.195-.275.023-.615.023-1.026.023H8.9c-.411 0-.75 0-1.026-.023-.281-.022-.54-.071-.782-.195a2 2 0 0 1-.874-.874c-.124-.242-.173-.501-.196-.782C6 10.851 6 10.511 6 10.1V10h-.1c-.411 0-.75 0-1.026-.022-.281-.023-.54-.072-.782-.196a2 2 0 0 1-.874-.874c-.124-.242-.173-.501-.196-.782C3 7.851 3 7.511 3 7.1V5.9c0-.411 0-.75.022-1.026.023-.281.072-.54.196-.782a2 2 0 0 1 .874-.874c.242-.124.501-.173.782-.196C5.149 3 5.489 3 5.9 3h1.2c.411 0 .75 0 1.026.022.281.023.54.072.782.196a2 2 0 0 1 .874.874c.124.242.173.501.196.782C10 5.149 10 5.489 10 5.9z"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M4 9.5V7.7c0-.552 0-.996.03-1.354.03-.365.092-.685.242-.98.24-.471.623-.854 1.093-1.094.296-.15.616-.213.98-.243C6.706 4 7.149 4 7.7 4h1.8c.459 0 .828 0 1.128.02.304.021.574.065.829.17a2.5 2.5 0 0 1 1.353 1.353c.105.255.149.525.17.83.02.299.02.668.02 1.127h-1c0-.473 0-.803-.018-1.06-.017-.254-.05-.402-.096-.514a1.5 1.5 0 0 0-.812-.812c-.112-.046-.26-.08-.514-.096C10.304 5 9.974 5 9.5 5H7.7c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608C5 6.735 5 7.132 5 7.7v1.8c0 .473 0 .803.018 1.06.017.254.05.402.096.514a1.5 1.5 0 0 0 .812.812c.112.046.26.08.513.096C6.697 12 7.027 12 7.5 12v1c-.459 0-.828 0-1.128-.02a2.6 2.6 0 0 1-.829-.17 2.5 2.5 0 0 1-1.353-1.353 2.6 2.6 0 0 1-.17-.83C4 10.329 4 9.96 4 9.5m11 1.2c0-.568 0-.965-.025-1.273-.025-.302-.071-.476-.138-.608a1.5 1.5 0 0 0-.656-.656c-.132-.067-.306-.113-.608-.138C13.265 8 12.868 8 12.3 8h-1.6c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608C8 9.735 8 10.132 8 10.7v1.6c0 .568 0 .965.025 1.273.025.302.071.476.138.608.144.282.374.512.656.656.132.067.306.113.608.138.308.025.705.025 1.273.025h1.6c.568 0 .965 0 1.273-.025.302-.025.476-.071.608-.138.282-.144.512-.374.656-.656.067-.132.113-.306.138-.608.025-.308.025-.705.025-1.273zm1 1.6c0 .552 0 .996-.03 1.354-.03.365-.092.685-.243.98a2.5 2.5 0 0 1-1.092 1.093c-.296.151-.616.214-.98.244-.36.029-.803.029-1.355.029h-1.6c-.552 0-.996 0-1.354-.03-.365-.03-.685-.092-.98-.243a2.5 2.5 0 0 1-1.094-1.092c-.15-.296-.213-.616-.243-.98C7 13.294 7 12.851 7 12.3v-1.6c0-.552 0-.996.03-1.354.03-.365.092-.685.242-.98.24-.471.623-.854 1.093-1.094.296-.15.616-.213.98-.243C9.706 7 10.149 7 10.7 7h1.6c.552 0 .996 0 1.354.03.365.03.685.092.98.242a2.5 2.5 0 0 1 1.093 1.093c.151.296.214.616.244.98.029.36.029.803.029 1.355z"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M15 7.7c0-.568 0-.965-.025-1.273-.025-.302-.071-.476-.138-.608a1.5 1.5 0 0 0-.656-.656c-.132-.067-.306-.113-.608-.138C13.265 5 12.868 5 12.3 5H7.7c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608C5 6.735 5 7.132 5 7.7v4.6c0 .568 0 .965.025 1.273.025.302.071.476.138.608.144.282.374.512.656.656.132.067.306.113.608.138C6.735 15 7.132 15 7.7 15h.8v1h-.8c-.552 0-.996 0-1.354-.03-.365-.03-.685-.092-.98-.243a2.5 2.5 0 0 1-1.094-1.092c-.15-.296-.213-.616-.243-.98C4 13.294 4 12.851 4 12.3V7.7c0-.552 0-.996.03-1.354.03-.365.092-.685.242-.98.24-.471.623-.854 1.093-1.094.296-.15.616-.213.98-.243C6.706 4 7.149 4 7.7 4h4.6c.552 0 .996 0 1.354.03.365.03.685.092.98.242a2.5 2.5 0 0 1 1.093 1.093c.151.296.214.616.244.98.029.36.029.803.029 1.355v.8h-1zm4 4c0-.568 0-.965-.025-1.273-.025-.302-.071-.476-.138-.608a1.5 1.5 0 0 0-.656-.656c-.132-.067-.306-.113-.608-.138C17.265 9 16.868 9 16.3 9h-4.6c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608C9 10.735 9 11.132 9 11.7v4.6c0 .568 0 .965.025 1.273.025.302.071.476.138.608.144.282.374.512.656.656.132.067.306.113.608.138.308.025.705.025 1.273.025h4.6c.568 0 .965 0 1.273-.025.302-.025.476-.071.608-.138.282-.144.512-.374.656-.656.067-.132.113-.306.138-.608.025-.308.025-.705.025-1.273zm1 4.6c0 .552 0 .996-.03 1.354-.03.365-.092.685-.242.98a2.5 2.5 0 0 1-1.093 1.093c-.296.151-.616.214-.98.244-.36.029-.803.029-1.355.029h-4.6c-.552 0-.996 0-1.354-.03-.365-.03-.685-.092-.98-.242a2.5 2.5 0 0 1-1.094-1.093c-.15-.296-.213-.616-.243-.98C8 17.294 8 16.851 8 16.3v-4.6c0-.552 0-.996.03-1.354.03-.365.092-.685.242-.98.24-.471.623-.854 1.093-1.094.296-.15.616-.213.98-.243C10.706 8 11.149 8 11.7 8h4.6c.552 0 .996 0 1.354.03.365.03.685.092.98.242a2.5 2.5 0 0 1 1.093 1.093c.151.296.214.616.244.98.029.36.029.803.029 1.355z"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__6 = Copy;
__turbopack_context__.s([
    "f",
    0,
    Copy
], 34428);
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/external-link.js [app-client] (ecmascript)
;
;
const ExternalLink = /* @__PURE__ */ createWonderIcon("ExternalLink", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M3 10.1V5.9c0-.411 0-.75.022-1.026.023-.281.072-.54.196-.782a2 2 0 0 1 .874-.874c.242-.124.501-.173.782-.196C5.149 3 5.489 3 5.9 3h1.6a.5.5 0 0 1 0 1H5.9c-.428 0-.72 0-.945.019-.219.017-.33.05-.41.09a1 1 0 0 0-.436.437c-.04.078-.073.19-.09.41C4 5.18 4 5.471 4 5.9v4.2c0 .428 0 .72.019.945.017.219.05.331.09.41.096.187.249.34.437.436.078.04.19.072.41.09.224.019.516.019.944.019h4.2c.428 0 .72 0 .945-.019.219-.018.331-.05.41-.09a1 1 0 0 0 .436-.437c.04-.078.072-.19.09-.41.019-.224.019-.516.019-.944V8.5a.5.5 0 0 1 1 0v1.6c0 .411 0 .75-.023 1.026-.022.281-.071.54-.195.782a2 2 0 0 1-.874.874c-.242.124-.501.173-.782.195-.275.023-.615.023-1.026.023H5.9c-.411 0-.75 0-1.026-.023-.281-.022-.54-.071-.782-.195a2 2 0 0 1-.874-.874c-.124-.242-.173-.501-.196-.782C3 10.851 3 10.511 3 10.1m10-3.6a.5.5 0 0 1-1 0V4.707L7.854 8.854a.5.5 0 1 1-.708-.708L11.293 4H9.5a.5.5 0 0 1 0-1h3a.5.5 0 0 1 .5.5z"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M4 12.3V7.7c0-.552 0-.996.03-1.354.03-.365.092-.685.242-.98.24-.471.623-.854 1.093-1.094.296-.15.616-.213.98-.243C6.706 4 7.149 4 7.7 4h1.8a.5.5 0 0 1 0 1H7.7c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608C5 6.735 5 7.132 5 7.7v4.6c0 .568 0 .965.025 1.273.025.302.071.476.138.608.144.282.374.512.656.656.132.067.306.113.608.138C6.735 15 7.132 15 7.7 15h4.6c.568 0 .965 0 1.273-.025.302-.025.476-.071.608-.138.282-.144.512-.374.656-.656.067-.132.113-.306.138-.608.025-.308.025-.705.025-1.273v-1.8a.5.5 0 0 1 1 0v1.8c0 .552 0 .996-.03 1.354-.03.365-.092.685-.243.98a2.5 2.5 0 0 1-1.092 1.093c-.296.151-.616.214-.98.244-.36.029-.803.029-1.355.029H7.7c-.552 0-.996 0-1.354-.03-.365-.03-.685-.092-.98-.243a2.5 2.5 0 0 1-1.094-1.092c-.15-.296-.213-.616-.243-.98C4 13.294 4 12.851 4 12.3m12-3.8a.5.5 0 0 1-1 0V5.707l-5.146 5.147a.5.5 0 1 1-.708-.707L14.293 5H11.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 .5.5z"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M4 16.3V7.7c0-.552 0-.996.03-1.354.03-.365.092-.685.242-.98.24-.471.623-.854 1.093-1.094.296-.15.616-.213.98-.243C6.706 4 7.149 4 7.7 4h3.8a.5.5 0 0 1 0 1H7.7c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608C5 6.735 5 7.132 5 7.7v8.6c0 .568 0 .965.025 1.273.025.302.071.476.138.608.144.282.374.512.656.656.132.067.306.113.608.138C6.735 19 7.132 19 7.7 19h8.6c.568 0 .965 0 1.273-.025.302-.025.476-.071.608-.138.282-.144.512-.374.656-.656.067-.132.113-.306.138-.608.025-.308.025-.705.025-1.273v-3.8a.5.5 0 0 1 1 0v3.8c0 .552 0 .996-.03 1.354-.03.365-.092.685-.242.98a2.5 2.5 0 0 1-1.093 1.093c-.296.151-.616.214-.98.244-.36.029-.803.029-1.355.029H7.7c-.552 0-.996 0-1.354-.03-.365-.03-.685-.092-.98-.242a2.5 2.5 0 0 1-1.094-1.093c-.15-.296-.213-.616-.243-.98C4 17.294 4 16.851 4 16.3m16-6.8a.5.5 0 0 1-1 0V5.707l-6.146 6.147a.5.5 0 1 1-.707-.707L18.293 5H14.5a.5.5 0 0 1 0-1h5a.5.5 0 0 1 .5.5z"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__7 = ExternalLink;
var __TURBOPACK__imported__module__71645__2 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__74080__ = __turbopack_context__.i(74080);
var __TURBOPACK__imported__module__43974__ = __turbopack_context__.i(43974);
var __TURBOPACK__imported__module__1502__ = __turbopack_context__.i(1502);
// MERGED MODULE: [project]/src/lib/use-saldo.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__3 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/src/lib/trato.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__13172__ = __turbopack_context__.i(13172);
var __TURBOPACK__imported__module__64705__ = __turbopack_context__.i(64705);
;
;
const CONTRACT_ID = __TURBOPACK__imported__module__64705__["default"].contractId;
const RPC_URL = __TURBOPACK__imported__module__64705__["default"].rpcUrl;
const TOKEN_SYMBOL = __TURBOPACK__imported__module__64705__["default"].tokenSymbol;
const READ_SOURCE = __TURBOPACK__imported__module__64705__["default"].readSource;
const EXPLORER_CONTRACT = `https://stellar.expert/explorer/testnet/contract/${CONTRACT_ID}`;
const ESTADO_ES = {
    Created: "Creada",
    Paid: "Pagada",
    Closed: "Cerrada",
    Refunded: "Devuelta",
    Expired: "Vencida"
};
function estadoEnCastellano(estado) {
    return ESTADO_ES[estado] ?? estado;
}
function usdc(stroops) {
    const value = BigInt(stroops);
    const whole = (value / 10_000_000n).toLocaleString("es-AR");
    const frac = (value % 10_000_000n).toString().padStart(7, "0").replace(/0+$/, "").padEnd(2, "0");
    return `${whole},${frac}`;
}
function iso(seconds) {
    const n = Number(seconds ?? 0);
    if (!n) return null;
    // En castellano y sin el formato crudo de la máquina.
    return new Date(n * 1000).toLocaleString("es-AR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}
function bytesOf(bytes) {
    if (!bytes) return [];
    const crudo = bytes.data ?? bytes;
    if (Array.isArray(crudo)) return crudo;
    if (crudo instanceof Uint8Array) return Array.from(crudo);
    return [];
}
function hex(bytes) {
    return bytesOf(bytes).map((b)=>b.toString(16).padStart(2, "0")).join("");
}
/**
 * El contrato no tiene campo de nombre: guarda 32 bytes libres. Si ahí hay texto (el nombre del
 * proyecto, rellenado con ceros), lo devolvemos; si no, cadena vacía y la fila cae al hash.
 */ function textoDeBytes(bytes) {
    const datos = bytesOf(bytes);
    let fin = datos.length;
    while(fin > 0 && datos[fin - 1] === 0)fin -= 1;
    if (!fin) return "";
    try {
        const texto = new TextDecoder("utf-8", {
            fatal: true
        }).decode(new Uint8Array(datos.slice(0, fin))).trim();
        return /^[\p{L}\p{N}][\p{L}\p{N} .,'&()\-/]*$/u.test(texto) ? texto : "";
    } catch  {
        return "";
    }
}
async function readToken() {
    const server = new __TURBOPACK__imported__module__13172__.rpc.Server(RPC_URL);
    const account = new __TURBOPACK__imported__module__13172__.Account(READ_SOURCE, "0");
    async function call(contract, method) {
        const tx = new __TURBOPACK__imported__module__13172__.TransactionBuilder(account, {
            fee: "1000000",
            networkPassphrase: __TURBOPACK__imported__module__13172__.Networks.TESTNET
        }).addOperation(contract.call(method)).setTimeout(30).build();
        const sim = await server.simulateTransaction(tx);
        if ("error" in sim && sim.error) throw new Error(String(sim.error));
        const retval = sim.result?.retval;
        if (!retval) throw new Error("the contract returned nothing");
        return __TURBOPACK__imported__module__13172__.scValToNative(retval);
    }
    const address = String(await call(new __TURBOPACK__imported__module__13172__.Contract(CONTRACT_ID), "token"));
    const token = new __TURBOPACK__imported__module__13172__.Contract(address);
    let symbol = "";
    let decimals = 7;
    try {
        symbol = String(await call(token, "symbol"));
    } catch  {
    /* SEP-41 metadata is optional */ }
    try {
        decimals = Number(await call(token, "decimals"));
    } catch  {
    /* keep the default */ }
    return {
        address,
        symbol,
        decimals
    };
}
async function readBalance(address) {
    const token = await readToken();
    const server = new __TURBOPACK__imported__module__13172__.rpc.Server(RPC_URL);
    const account = new __TURBOPACK__imported__module__13172__.Account(READ_SOURCE, "0");
    const tx = new __TURBOPACK__imported__module__13172__.TransactionBuilder(account, {
        fee: "1000000",
        networkPassphrase: __TURBOPACK__imported__module__13172__.Networks.TESTNET
    }).addOperation(new __TURBOPACK__imported__module__13172__.Contract(token.address).call("balance", new __TURBOPACK__imported__module__13172__.Address(address).toScVal())).setTimeout(30).build();
    const sim = await server.simulateTransaction(tx);
    if ("error" in sim && sim.error) throw new Error(String(sim.error));
    const retval = sim.result?.retval;
    if (!retval) throw new Error("el token no devolvió saldo");
    const bruto = BigInt(String(__TURBOPACK__imported__module__13172__.scValToNative(retval)));
    return {
        monto: Number(bruto) / 10 ** token.decimals,
        simbolo: token.symbol,
        bruto: bruto.toString()
    };
}
const TIPOS = {
    created: "creada",
    paid: "pagada",
    claimed: "cobrada",
    closed: "cerrada",
    refunded: "devuelta"
};
function corta(direccion) {
    if (!direccion) return "";
    return direccion.slice(0, 6) + "…" + direccion.slice(-5);
}
async function readActividad(limite = 12, nombres = []) {
    const rpc = async (method, params)=>{
        const r = await fetch(RPC_URL, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                jsonrpc: "2.0",
                id: 1,
                method,
                params
            })
        });
        const json = await r.json();
        if (json.error) throw new Error(json.error.message ?? "rpc error");
        return json.result;
    };
    const latest = await rpc("getLatestLedger", undefined);
    const desde = Math.max(1, Number(latest.sequence) - 5000);
    const res = await rpc("getEvents", {
        startLedger: desde,
        filters: [
            {
                type: "contract",
                contractIds: [
                    CONTRACT_ID
                ]
            }
        ],
        pagination: {
            limit: 200
        }
    });
    // El nombre del proyecto viaja en los 32 bytes de metadata: lo leemos tal cual. Para entregas
    // viejas, que guardaban un sha256, comparamos contra el hash de los nombres que conocemos.
    const porHash = new Map();
    if (nombres.length) {
        const codifica = (texto)=>crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
        for (const nombre of nombres){
            const buffer = await codifica(nombre);
            porHash.set(Array.from(new Uint8Array(buffer)).map((b)=>b.toString(16).padStart(2, "0")).join(""), nombre);
        }
    }
    const proyectos = new Map();
    const filas = [];
    for (const evento of res.events ?? []){
        const decodifica = (xdr)=>__TURBOPACK__imported__module__13172__.scValToNative(__TURBOPACK__imported__module__13172__.xdr.ScVal.fromXDR(xdr, "base64"));
        const temas = (evento.topic ?? []).map(decodifica);
        const tipo = TIPOS[String(temas[0] ?? "")];
        if (!tipo) continue;
        const entrega = Number(temas[1] ?? 0);
        if (!proyectos.has(entrega)) {
            try {
                const vista = await readDelivery(entrega);
                proyectos.set(entrega, vista.metadata_text || porHash.get(vista.metadata_hash) || "");
            } catch  {
                proyectos.set(entrega, "");
            }
        }
        const datos = decodifica(evento.value) ?? {};
        const bruto = datos.price ?? datos.amount ?? 0;
        const quien = String(datos.owner ?? datos.payer ?? datos.collaborator ?? "");
        filas.push({
            tipo,
            entrega,
            proyecto: proyectos.get(entrega) || "",
            monto: usdc(bruto),
            quien: corta(quien),
            hash: String(evento.txHash ?? ""),
            cuando: Number(evento.ledgerClosedAt ? Date.parse(evento.ledgerClosedAt) / 1000 : 0)
        });
    }
    return filas.reverse().slice(0, limite);
}
async function readDelivery(id = 1) {
    const server = new __TURBOPACK__imported__module__13172__.rpc.Server(RPC_URL);
    const contract = new __TURBOPACK__imported__module__13172__.Contract(CONTRACT_ID);
    const account = new __TURBOPACK__imported__module__13172__.Account(READ_SOURCE, "0");
    const tx = new __TURBOPACK__imported__module__13172__.TransactionBuilder(account, {
        fee: "1000000",
        networkPassphrase: __TURBOPACK__imported__module__13172__.Networks.TESTNET
    }).addOperation(contract.call("get_delivery", __TURBOPACK__imported__module__13172__.nativeToScVal(id, {
        type: "u64"
    }))).setTimeout(30).build();
    const sim = await server.simulateTransaction(tx);
    if ("error" in sim && sim.error) throw new Error(String(sim.error));
    const result = sim.result;
    if (!result?.retval) throw new Error("the contract returned nothing for that delivery");
    const raw = __TURBOPACK__imported__module__13172__.scValToNative(result.retval);
    const price = BigInt(String(raw.price ?? 0));
    const claimedBps = Number(raw.claimed_bps ?? 0);
    const status = Array.isArray(raw.status) ? String(raw.status[0]) : String(raw.status ?? "");
    return {
        id: Number(raw.id ?? id),
        status,
        contract: CONTRACT_ID,
        price_usdc: usdc(price),
        price_raw: price.toString(),
        paid_out_usdc: usdc(String(raw.paid_out ?? 0)),
        paid_out_raw: String(raw.paid_out ?? 0),
        claimed_bps: claimedBps,
        claimed_pct: Math.round(claimedBps / 100),
        claimed_count: Number(raw.claimed_count ?? 0),
        splits: (raw.splits ?? []).map((split)=>({
                collaborator: split.collaborator,
                bps: Number(split.bps),
                pct: Number(split.bps) / 100,
                amount_usdc: usdc(price * BigInt(split.bps) / 10000n)
            })),
        owner: String(raw.owner ?? ""),
        payer: raw.payer ? String(raw.payer) : null,
        created_at: iso(raw.created_at) ?? "-",
        paid_at: iso(raw.paid_at),
        closed_at: iso(raw.closed_at),
        metadata_hash: hex(raw.metadata_hash),
        metadata_text: textoDeBytes(raw.metadata_hash)
    };
}
async function readOwnerDeliveries(owner) {
    const tx = new __TURBOPACK__imported__module__13172__.TransactionBuilder(new __TURBOPACK__imported__module__13172__.Account(READ_SOURCE, "0"), {
        fee: __TURBOPACK__imported__module__13172__.BASE_FEE,
        networkPassphrase: __TURBOPACK__imported__module__13172__.Networks.TESTNET
    }).addOperation(new __TURBOPACK__imported__module__13172__.Contract(CONTRACT_ID).call("list_by", new __TURBOPACK__imported__module__13172__.Address(owner).toScVal())).setTimeout(30).build();
    const sim = await new __TURBOPACK__imported__module__13172__.rpc.Server(RPC_URL).simulateTransaction(tx);
    if (!__TURBOPACK__imported__module__13172__.rpc.Api.isSimulationSuccess(sim) || !sim.result) throw new Error("No pude leer la lista en Stellar testnet.");
    return __TURBOPACK__imported__module__13172__.scValToNative(sim.result.retval).map(Number).filter(Number.isSafeInteger);
}
async function readClaimed(id, address) {
    const server = new __TURBOPACK__imported__module__13172__.rpc.Server(RPC_URL);
    const { xdr } = __TURBOPACK__imported__module__13172__;
    const key = xdr.LedgerKey.contractData(new xdr.LedgerKeyContractData({
        contract: new __TURBOPACK__imported__module__13172__.Address(CONTRACT_ID).toScAddress(),
        key: xdr.ScVal.scvVec([
            xdr.ScVal.scvSymbol("Claimed"),
            __TURBOPACK__imported__module__13172__.nativeToScVal(BigInt(id), {
                type: "u64"
            }),
            new __TURBOPACK__imported__module__13172__.Address(address).toScVal()
        ]),
        durability: xdr.ContractDataDurability.persistent()
    }));
    return (await server.getLedgerEntries(key)).entries.length > 0;
}
async function readReputacion(address, limite = 40) {
    const ids = (await readOwnerDeliveries(address)).slice(-limite);
    const vistas = [];
    let fallidas = 0;
    // Una lectura que falla se reintenta una vez antes de darla por perdida: un corte de red no
    // tiene que convertirse en un número distinto.
    const leer = async (id)=>{
        try {
            return await readDelivery(id);
        } catch  {
            await new Promise((listo)=>setTimeout(listo, 400));
            return await readDelivery(id);
        }
    };
    for(let i = 0; i < ids.length; i += 4){
        const lote = await Promise.allSettled(ids.slice(i, i + 4).map((id)=>leer(id)));
        for (const r of lote){
            if (r.status === "fulfilled") vistas.push(r.value);
            else fallidas += 1;
        }
    }
    const cerradas = vistas.filter((d)=>d.status === "Closed");
    const depositadas = vistas.filter((d)=>d.status === "Paid" || d.status === "Closed");
    // Lo cobrado es lo que el contrato dice que salió a los colaboradores (`paid_out`), no el precio
    // de las entregas cerradas: así la ficha, la reputación y el recibo dan el mismo número.
    const totalCobrado = vistas.reduce((suma, d)=>suma + BigInt(d.paid_out_raw), 0n);
    const clientes = new Set(depositadas.map((d)=>d.payer).filter((p)=>Boolean(p)));
    const fechas = vistas.map((d)=>d.created_at).filter((f)=>f && f !== "-").sort();
    return {
        address,
        entregas: vistas.length,
        cerradas: cerradas.length,
        depositadas: depositadas.length,
        cobrado_usdc: usdc(totalCobrado),
        clientes: clientes.size,
        desde: fechas[0] ?? null,
        cerradas_lista: cerradas.sort((a, b)=>b.id - a.id).slice(0, 6).map((d)=>({
                id: d.id,
                nombre: d.metadata_text || `Entrega #${d.id}`,
                monto: d.price_usdc,
                fecha: d.closed_at
            })),
        leidas: vistas.length,
        fallidas
    };
}
async function readColaboracion(address, tope = 240) {
    const vistas = [];
    const paso = 8;
    let vaciasSeguidas = 0;
    for(let base = 1; base <= tope; base += paso){
        const tanda = Array.from({
            length: paso
        }, (_, i)=>base + i).filter((id)=>id <= tope);
        const lote = await Promise.allSettled(tanda.map((id)=>readDelivery(id)));
        let leidas = 0;
        lote.forEach((r)=>{
            if (r.status === "fulfilled") {
                vistas.push(r.value);
                leidas += 1;
            }
        });
        // Dos tandas seguidas sin ninguna entrega quiere decir que ya no hay más: se corta.
        vaciasSeguidas = leidas === 0 ? vaciasSeguidas + 1 : 0;
        if (vaciasSeguidas >= 2) break;
    }
    const mias = vistas.filter((v)=>v.splits.some((s)=>s.collaborator === address));
    const conCobro = [];
    for(let i = 0; i < mias.length; i += 6){
        const tanda = mias.slice(i, i + 6);
        const cobros = await Promise.all(tanda.map((v)=>readClaimed(v.id, address).catch(()=>false)));
        tanda.forEach((v, j)=>{
            const split = v.splits.find((s)=>s.collaborator === address);
            if (split) conCobro.push({
                vista: v,
                bps: split.bps,
                cobrado: cobros[j]
            });
        });
    }
    let cobrado = 0n;
    let porCobrar = 0n;
    let cobradas = 0;
    for (const { vista, bps, cobrado: si } of conCobro){
        // La parte se calcula igual que el contrato; el último en cobrar se lleva el redondeo, así que
        // en una entrega de una sola persona el monto es el precio exacto.
        const parte = bps === 10_000 ? BigInt(vista.price_raw) : BigInt(vista.price_raw) * BigInt(bps) / 10_000n;
        if (si) {
            cobrado += parte;
            cobradas += 1;
        } else if (vista.status === "Paid" || vista.status === "Closed") {
            porCobrar += parte;
        }
    }
    const lista = conCobro.sort((a, b)=>b.vista.id - a.vista.id).slice(0, 6).map(({ vista, bps, cobrado: si })=>({
            id: vista.id,
            nombre: vista.metadata_text || `Entrega #${vista.id}`,
            monto: bps === 10_000 ? vista.price_usdc : usdc(BigInt(vista.price_raw) * BigInt(bps) / 10_000n),
            cobrado: si,
            estado: vista.status
        }));
    return {
        address,
        entregas: conCobro.length,
        cobradas,
        pendientes: conCobro.filter((c)=>!c.cobrado).length,
        cobrado: usdc(cobrado),
        por_cobrar: usdc(porCobrar),
        lista
    };
}
__turbopack_context__.s([
    "$",
    0,
    readReputacion,
    "A",
    0,
    readToken,
    "E",
    0,
    RPC_URL,
    "L",
    0,
    readDelivery,
    "O",
    0,
    readBalance,
    "P",
    0,
    ESTADO_ES,
    "Q",
    0,
    readOwnerDeliveries,
    "X",
    0,
    readColaboracion,
    "_",
    0,
    EXPLORER_CONTRACT,
    "m",
    0,
    readActividad,
    "n",
    0,
    TOKEN_SYMBOL,
    "y",
    0,
    readClaimed,
    "z",
    0,
    CONTRACT_ID
], 15284);
"use client";
;
;
function useSaldo(direccion) {
    const [saldo, setSaldo] = (0, __TURBOPACK__imported__module__71645__3["useState"])({
        monto: null,
        simbolo: "",
        estado: "cargando"
    });
    (0, __TURBOPACK__imported__module__71645__3["useEffect"])(()=>{
        if (!direccion) return;
        let vivo = true;
        setSaldo((previo)=>({
                ...previo,
                estado: "cargando"
            }));
        readBalance(direccion).then((info)=>{
            if (vivo) setSaldo({
                monto: info.monto,
                simbolo: info.simbolo,
                estado: "listo"
            });
        }).catch(()=>{
            if (vivo) setSaldo({
                monto: null,
                simbolo: "",
                estado: "error"
            });
        });
        return ()=>{
            vivo = false;
        };
    }, [
        direccion
    ]);
    return saldo;
}
__turbopack_context__.s([
    "f",
    0,
    useSaldo
], 81266);
// MERGED MODULE: [project]/src/lib/demo.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__47167__ = /*#__PURE__*/ __turbopack_context__.i(47167);
/**
 * The app draws its screens with OpenUI Gateway.
 *
 * There are three ways it gets a model, in this order:
 *  1. A proxy (NEXT_PUBLIC_GATEWAY_PROXY, a Cloudflare Worker in front of Gateway): the key lives in the
 *     Worker and never reaches the browser, so anyone who opens the page gets a live screen.
 *  2. A key the visitor pastes with the "modelo" button: it stays in this browser's localStorage and is
 *     sent straight to Gateway, which allows browser calls.
 *  3. With neither, the screens the model already wrote (src/lib/screens.json), so the page still works.
 */ var __TURBOPACK__imported__module__25121__ = __turbopack_context__.i(25121);
"use client";
;
const SCREENS = __TURBOPACK__imported__module__25121__["default"];
const KEY_STORAGE = "trato.openui.key";
const GATEWAY = __TURBOPACK__imported__module__47167__["default"].env.NEXT_PUBLIC_GATEWAY ?? "https://api.thesys.dev/v1";
const PROXY = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
const MODEL = __TURBOPACK__imported__module__47167__["default"].env.NEXT_PUBLIC_MODEL ?? "google/gemini-3.6-flash-free";
function hasProxy() {
    return Boolean(PROXY);
}
function storedKey() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return window.localStorage.getItem(KEY_STORAGE) ?? "";
}
function saveKey(key) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (key.trim()) window.localStorage.setItem(KEY_STORAGE, key.trim());
    else window.localStorage.removeItem(KEY_STORAGE);
}
function normalize(text) {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function match(question) {
    const text = normalize(question);
    let best = SCREENS[0];
    let bestScore = 0;
    for (const screen of SCREENS){
        const score = screen.words.reduce((total, word)=>text.includes(normalize(word)) ? total + 1 : total, 0);
        if (score > bestScore) {
            best = screen;
            bestScore = score;
        }
    }
    return best;
}
function fallbackScreen(question) {
    return [
        `root = Sheet("Sin modelo conectado", [note, steps, asked], "Demo", "demo")`,
        `note = Note("Esta pantalla no está entre las de ejemplo: para generarla hace falta el modelo.", "warn")`,
        `steps = Steps("Conectalo", ["Tocá un ejemplo de arriba, que ya están generados", "O pegá tu key en la cuenta, arriba a la derecha"])`,
        `asked = Note("Preguntaste: ${question.replace(/["\\]/g, "").slice(0, 90)}", "info")`
    ].join("\n");
}
function endpoint() {
    return ("TURBOPACK compile-time truthy", 1) ? `${PROXY.replace(/\/+$/, "")}/chat/completions` : "TURBOPACK unreachable";
}
function headers() {
    const base = {
        "Content-Type": "application/json"
    };
    // Behind the proxy the key stays on the server: the browser never sees it.
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return base;
}
function body(question, system, stream) {
    return JSON.stringify({
        model: MODEL,
        temperature: 0.4,
        stream,
        messages: [
            {
                role: "system",
                content: system
            },
            {
                role: "user",
                content: question
            }
        ]
    });
}
function readDelta(payload) {
    try {
        const json = JSON.parse(payload);
        return json.choices?.[0]?.delta?.content ?? json.choices?.[0]?.message?.content ?? "";
    } catch  {
        return "";
    }
}
async function generateLive(question, system, onDelta) {
    if (!PROXY && !storedKey()) //TURBOPACK unreachable
    ;
    // Un corte de red en el primer intento no debería costar la pantalla: se reintenta una vez.
    // (Si el worker rechaza el origen, el navegador también lo reporta como error de red.)
    async function pedir() {
        try {
            return await fetch(endpoint(), {
                method: "POST",
                headers: headers(),
                body: body(question, system, true)
            });
        } catch (error) {
            await new Promise((listo)=>setTimeout(listo, 700));
            return fetch(endpoint(), {
                method: "POST",
                headers: headers(),
                body: body(question, system, true)
            });
        }
    }
    const response = await pedir();
    if (!response.ok) {
        const detail = await response.text();
        throw new Error(`${response.status}: ${detail.slice(0, 200)}`);
    }
    const type = response.headers.get("content-type") ?? "";
    if (!response.body || !type.includes("text/event-stream")) {
        const data = await response.json();
        const full = data.choices?.[0]?.message?.content ?? "";
        if (full) onDelta?.(full);
        return full;
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let acc = "";
    for(;;){
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, {
            stream: true
        });
        let newline = buffer.indexOf("\n");
        while(newline >= 0){
            const line = buffer.slice(0, newline).trim();
            buffer = buffer.slice(newline + 1);
            if (line.startsWith("data:")) {
                const payload = line.slice(5).trim();
                if (payload && payload !== "[DONE]") {
                    const delta = readDelta(payload);
                    if (delta) {
                        acc += delta;
                        onDelta?.(acc);
                    }
                }
            }
            newline = buffer.indexOf("\n");
        }
    }
    return acc;
}
async function play(text, onChunk) {
    let index = 0;
    let acc = "";
    while(index < text.length){
        const step = 16 + Math.floor(Math.random() * 26);
        acc += text.slice(index, index + step);
        index += step;
        onChunk(acc);
        await new Promise((resolve)=>setTimeout(resolve, 12));
    }
}
__turbopack_context__.s([
    "G",
    0,
    fallbackScreen,
    "K",
    0,
    generateLive,
    "d",
    0,
    hasProxy,
    "j",
    0,
    saveKey,
    "l",
    0,
    match,
    "m",
    0,
    MODEL,
    "t",
    0,
    play,
    "x",
    0,
    storedKey
], 80246);
// MERGED MODULE: [project]/src/lib/rates.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__4 = __TURBOPACK__imported__module__71645__;
"use client";
;
const PROXY1 = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
const CLAVE = "trato.dolar.v1";
const TTL = 10 * 60 * 1000;
function leerCache() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const crudo = window.sessionStorage.getItem(CLAVE);
        if (!crudo) return null;
        const datos = JSON.parse(crudo);
        return Number.isFinite(datos?.ars) && datos.ars > 0 ? datos : null;
    } catch  {
        return null;
    }
}
function guardarCache(dolar) {
    try {
        window.sessionStorage.setItem(CLAVE, JSON.stringify(dolar));
    } catch  {
    /* sin storage la cotización se vuelve a pedir: no rompe nada */ }
}
function useDolar() {
    const [dolar, setDolar] = (0, __TURBOPACK__imported__module__71645__4["useState"])(null);
    const [estado, setEstado] = (0, __TURBOPACK__imported__module__71645__4["useState"])("cargando");
    (0, __TURBOPACK__imported__module__71645__4["useEffect"])(()=>{
        const cache = leerCache();
        if (cache) {
            setDolar(cache);
            setEstado("listo");
            if (Date.now() - cache.at < TTL) return;
        }
        let vivo = true;
        (async ()=>{
            try {
                const r = await fetch(`${PROXY1.replace(/\/+$/, "")}/rates`, {
                    signal: AbortSignal.timeout(7000)
                });
                if (!r.ok) throw new Error(String(r.status));
                const datos = await r.json();
                if (!Number.isFinite(datos.ars) || Number(datos.ars) <= 0) throw new Error("sin cotización");
                const fresco = {
                    ars: Number(datos.ars),
                    fuente: datos.fuente ?? "dólar blue",
                    at: Date.now(),
                    vieja: Boolean(datos.vieja)
                };
                guardarCache(fresco);
                if (vivo) {
                    setDolar(fresco);
                    setEstado("listo");
                }
            } catch  {
                if (vivo && !cache) setEstado("sin dato");
            }
        })();
        return ()=>{
            vivo = false;
        };
    }, []);
    return {
        dolar,
        estado
    };
}
function aNumero(texto) {
    const limpio = String(texto).trim().replace(/\./g, "").replace(",", ".");
    const n = Number(limpio);
    return Number.isFinite(n) ? n : 0;
}
function pesos(monto, ars) {
    const valor = monto * ars;
    return valor.toLocaleString("es-AR", {
        minimumFractionDigits: valor >= 1000 ? 0 : 2,
        maximumFractionDigits: valor >= 1000 ? 0 : 2
    });
}
/** La cotización que carga Facu en Ajustes. Manda sobre la automática y la usan todas las tarjetas. */ const CLAVE_COTIZACION = "trato.cotizacion.v1";
const COTIZACION_REFERENCIA = 1000;
const EVENTO = "trato:cotizacion";
function leerCotizacion() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const valor = Number(window.localStorage.getItem(CLAVE_COTIZACION));
        return Number.isFinite(valor) && valor > 0 ? valor : null;
    } catch  {
        return null;
    }
}
function guardarCotizacion(ars) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        if (ars && ars > 0) window.localStorage.setItem(CLAVE_COTIZACION, String(Math.round(ars)));
        else window.localStorage.removeItem(CLAVE_COTIZACION);
        window.dispatchEvent(new Event(EVENTO));
    } catch  {
    /* sin storage queda la automática */ }
}
function useCotizacion() {
    const { dolar } = useDolar();
    const [manual, setManual] = (0, __TURBOPACK__imported__module__71645__4["useState"])(null);
    (0, __TURBOPACK__imported__module__71645__4["useEffect"])(()=>{
        const leer = ()=>setManual(leerCotizacion());
        leer();
        window.addEventListener(EVENTO, leer);
        window.addEventListener("storage", leer);
        return ()=>{
            window.removeEventListener(EVENTO, leer);
            window.removeEventListener("storage", leer);
        };
    }, []);
    return {
        ars: manual ?? dolar?.ars ?? COTIZACION_REFERENCIA,
        manual: manual !== null
    };
}
__turbopack_context__.s([
    "I",
    0,
    useCotizacion,
    "S",
    0,
    useDolar,
    "q",
    0,
    guardarCotizacion,
    "r",
    0,
    aNumero,
    "s",
    0,
    pesos
], 77167);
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
const REPO = "https://github.com/rfacuuu/trato";
const PERFIL_NOMBRE = "Facundo";
const PERFIL_COMPLETO = "Facundo Romero";
/** Las iniciales salen del nombre de la persona, nunca del nombre de la cuenta ("Cuenta demo" daba CU). */ function inicialesDe(nombreCompleto) {
    const partes = nombreCompleto.trim().split(/\s+/).filter(Boolean);
    if (partes.length === 0) return "··";
    if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
    return (partes[0][0] + partes[1][0]).toUpperCase();
}
function Account1({ onClose }) {
    const proxy = hasProxy();
    const cuenta = (0, __TURBOPACK__imported__module__1502__["z"])();
    const sesionActual = (0, __TURBOPACK__imported__module__1502__["u"])();
    const [jurado, setJurado] = (0, __TURBOPACK__imported__module__71645__2["useState"])(null);
    const [cambiando, setCambiando] = (0, __TURBOPACK__imported__module__71645__2["useState"])(false);
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>{
        if (sesionActual?.cuenta !== "mia") return;
        let vivo = true;
        void (0, __TURBOPACK__imported__module__1502__["$"])(sesionActual.token).then((valor)=>{
            if (vivo) setJurado(valor);
        });
        return ()=>{
            vivo = false;
        };
    }, [
        sesionActual?.cuenta,
        sesionActual?.token
    ]);
    const { monto, simbolo, estado } = useSaldo(cuenta?.direccion);
    // La reputación de la cuenta va en el encabezado de la hoja: es lo primero que alguien quiere ver.
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>{
        const direccion = cuenta?.direccion;
        if (!direccion) return;
        let vivo = true;
        setRep(null);
        readReputacion(direccion).then((r)=>{
            if (vivo) setRep(r);
        }).catch(()=>{
            if (vivo) setRep(null);
        });
        return ()=>{
            vivo = false;
        };
    }, [
        cuenta?.direccion
    ]);
    const [draft, setDraft] = (0, __TURBOPACK__imported__module__71645__2["useState"])("");
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__71645__2["useState"])(false);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__71645__2["useState"])(false);
    const [rep, setRep] = (0, __TURBOPACK__imported__module__71645__2["useState"])(null);
    const [foto, setFoto] = (0, __TURBOPACK__imported__module__71645__2["useState"])(null);
    const fotoInput = (0, __TURBOPACK__imported__module__71645__2["useRef"])(null);
    // La foto del perfil: la que elija Facu queda guardada en este dispositivo.
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>{
        try {
            setFoto(window.localStorage.getItem("trato.avatar.v1"));
        } catch  {}
    }, []);
    async function elegirFoto(file) {
        try {
            const dataUrl = await new Promise((resolver, rechazar)=>{
                const lector = new FileReader();
                lector.onload = ()=>resolver(String(lector.result));
                lector.onerror = ()=>rechazar(new Error("no se pudo leer"));
                lector.readAsDataURL(file);
            });
            const img = await new Promise((resolver, rechazar)=>{
                const el = new Image();
                el.onload = ()=>resolver(el);
                el.onerror = ()=>rechazar(new Error("no se pudo abrir"));
                el.src = dataUrl;
            });
            const lado = 256;
            const canvas = document.createElement("canvas");
            canvas.width = lado;
            canvas.height = lado;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            const min = Math.min(img.width, img.height);
            ctx.drawImage(img, (img.width - min) / 2, (img.height - min) / 2, min, min, 0, 0, lado, lado);
            const chica = canvas.toDataURL("image/jpeg", 0.82);
            try {
                window.localStorage.setItem("trato.avatar.v1", chica);
            } catch  {}
            setFoto(chica);
        } catch  {
        /* si la foto no se puede leer, queda la que había */ }
    }
    const [moneda, setMoneda] = (0, __TURBOPACK__imported__module__71645__2["useState"])("TST");
    const cotizacion = useCotizacion();
    const [dolarDraft, setDolarDraft] = (0, __TURBOPACK__imported__module__71645__2["useState"])("");
    const [dolarOk, setDolarOk] = (0, __TURBOPACK__imported__module__71645__2["useState"])("");
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>{
        setDolarDraft(String(Math.round(cotizacion.ars)));
    }, [
        cotizacion.ars
    ]);
    const [montado, setMontado] = (0, __TURBOPACK__imported__module__71645__2["useState"])(false);
    // El panel se monta en el body: si queda adentro del header, cualquier z-index o
    // transform de arriba lo agarra de rehén y el fondo no oscurece la barra de abajo.
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>setMontado(true), []);
    // Con el panel abierto, el fondo no scrollea: la pantalla de atrás queda quieta.
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>{
        if (!montado) return;
        const previo = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        function esc(event) {
            if (event.key === "Escape") onClose();
        }
        window.addEventListener("keydown", esc);
        return ()=>{
            document.body.style.overflow = previo;
            window.removeEventListener("keydown", esc);
        };
    }, [
        montado,
        onClose
    ]);
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>{
        setSaved(Boolean(storedKey()));
        let alive = true;
        readToken().then((info)=>{
            if (alive && info.symbol) setMoneda(info.symbol);
        }).catch(()=>{
        /* si la cadena no responde queda la del despliegue */ });
        return ()=>{
            alive = false;
        };
    }, []);
    function salir() {
        saveKey("");
        (0, __TURBOPACK__imported__module__1502__["c"])();
        const base = ("TURBOPACK compile-time value", "/trato/app") ?? "";
        window.location.href = `${base}/`;
    }
    const saldoTexto = estado === "error" ? "sin datos" : monto === null ? "—" : `${monto.toLocaleString("es-AR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })} TST`;
    if (!montado) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__74080__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
        className: "sheet-backdrop",
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
            className: "sheet cuenta",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Tu cuenta",
            onClick: (event)=>event.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("button", {
                    className: "sheet-grab",
                    onClick: onClose,
                    "aria-label": "Cerrar"
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                    className: "perfil-top",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                            className: "perfil-grad"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("button", {
                            className: "perfil-avatar",
                            onClick: ()=>fotoInput.current?.click(),
                            "aria-label": "Cambiar la foto del perfil",
                            children: [
                                foto ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("img", {
                                    src: foto,
                                    alt: "Foto de perfil"
                                }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    children: inicialesDe(PERFIL_COMPLETO)
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "perfil-camara",
                                    "aria-hidden": "true",
                                    children: "＋"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("input", {
                            ref: fotoInput,
                            type: "file",
                            accept: "image/*",
                            hidden: true,
                            onChange: (e)=>{
                                const f = e.target.files?.[0];
                                if (f) void elegirFoto(f);
                                e.target.value = "";
                            }
                        })
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                    className: "perfil-id",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                            className: "perfil-nombre",
                            children: PERFIL_NOMBRE
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("button", {
                            className: "perfil-dir mono",
                            onClick: ()=>void navigator.clipboard.writeText(cuenta?.direccion ?? ""),
                            children: [
                                cuenta ? `${cuenta.nombre} · ${cuenta.direccion.slice(0, 6)}…${cuenta.direccion.slice(-6)}` : "sin cuenta",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(Copy, {
                                    size: 13
                                })
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                    className: "perfil-stats",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                            className: "perfil-stat",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "perfil-ico",
                                    "aria-hidden": "true",
                                    children: "▤"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("b", {
                                    children: rep ? rep.entregas : "–"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "k",
                                    children: "entregas"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                            className: "perfil-stat",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "perfil-ico",
                                    "aria-hidden": "true",
                                    children: "✓"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("b", {
                                    children: rep ? rep.cerradas : "–"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "k",
                                    children: "cierres"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                            className: "perfil-stat",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "perfil-ico",
                                    "aria-hidden": "true",
                                    children: "$"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("b", {
                                    children: rep ? `${rep.cobrado_usdc} TST` : "–"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "k",
                                    children: "cobrado, TST"
                                })
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                    className: "sheet-row",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                            className: "sheet-k",
                            children: "Saldo"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
                            className: "sheet-v row-mark",
                            children: [
                                simbolo === "USDC" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(__TURBOPACK__imported__module__43974__["H"], {
                                    size: 16
                                }) : null,
                                saldoTexto
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                    className: "ajustes",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                            className: "ajustes-titulo",
                            children: "Ajustes"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("label", {
                            className: "ajustes-campo",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "sheet-k",
                                    children: "Cotización del dólar"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
                                    className: "ajustes-fila",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                            className: "ajustes-signo",
                                            children: "$"
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("input", {
                                            className: "ajustes-input",
                                            type: "number",
                                            inputMode: "numeric",
                                            min: 1,
                                            step: 1,
                                            value: dolarDraft,
                                            onChange: (e)=>{
                                                setDolarDraft(e.target.value);
                                                setDolarOk("");
                                            }
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                            className: "ajustes-sufijo",
                                            children: "por TST"
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                            className: "ajustes-pie",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "ajustes-nota",
                                    children: cotizacion.manual ? "La cargaste vos. Todas las tarjetas la usan." : `Automática: $ ${cotizacion.ars.toLocaleString("es-AR")} por TST.`
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("button", {
                                    className: "link",
                                    disabled: !Number(dolarDraft) || Number(dolarDraft) === Math.round(cotizacion.ars),
                                    onClick: ()=>{
                                        guardarCotizacion(Number(dolarDraft));
                                        setDolarOk("Listo, la uso en todas las tarjetas.");
                                    },
                                    children: "Guardar"
                                })
                            ]
                        }),
                        dolarOk ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                            className: "ajustes-ok",
                            role: "status",
                            children: dolarOk
                        }) : null,
                        cotizacion.manual ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("button", {
                            className: "link ajustes-reset",
                            onClick: ()=>{
                                guardarCotizacion(null);
                                setDolarOk("");
                            },
                            children: "Volver a la automática"
                        }) : null
                    ]
                }),
                sesionActual?.cuenta === "mia" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                    className: "jurado-toggle",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
                            className: "jurado-txt",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "sheet-k",
                                    children: "Acceso de jurados"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "jurado-sub",
                                    children: jurado === null ? "…" : jurado ? "Abierto · pueden entrar con su credencial" : "Cerrado · no pueden entrar"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("button", {
                            className: jurado ? "switch on" : "switch",
                            disabled: cambiando || jurado === null,
                            "aria-pressed": Boolean(jurado),
                            "aria-label": "Abrir o cerrar el acceso de jurados",
                            onClick: async ()=>{
                                if (!sesionActual || jurado === null) return;
                                setCambiando(true);
                                const nuevo = await (0, __TURBOPACK__imported__module__1502__["N"])(sesionActual.token, !jurado);
                                setCambiando(false);
                                if (nuevo !== null) setJurado(nuevo);
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("i", {})
                        })
                    ]
                }) : null,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("button", {
                    className: "profile-out",
                    onClick: salir,
                    children: "Salir"
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("button", {
                    className: "tech-toggle",
                    onClick: ()=>setOpen((value)=>!value),
                    "aria-expanded": open,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                            children: "Detalles técnicos"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(ChevronLeft, {
                            size: 16,
                            style: {
                                transform: open ? "rotate(90deg)" : "rotate(-90deg)",
                                transition: "transform .18s"
                            }
                        })
                    ]
                }),
                open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                    className: "tech",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                            className: "sheet-row",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "sheet-k",
                                    children: "Red"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
                                    className: "sheet-v row-mark",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(__TURBOPACK__imported__module__43974__["_"], {
                                            size: 16
                                        }),
                                        "Stellar testnet"
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                            className: "sheet-row",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "sheet-k",
                                    children: "Contrato"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("button", {
                                    className: "sheet-v mono copy-row",
                                    onClick: ()=>void navigator.clipboard.writeText(CONTRACT_ID),
                                    children: [
                                        CONTRACT_ID.slice(0, 6),
                                        "…",
                                        CONTRACT_ID.slice(-6),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(Copy, {
                                            size: 14
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                            className: "sheet-row",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "sheet-k",
                                    children: "Contratos"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
                                    className: "sheet-v row-mark",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(__TURBOPACK__imported__module__43974__["_"], {
                                            size: 16
                                        }),
                                        "Stellar Smart Contracts"
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                            className: "sheet-row",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "sheet-k",
                                    children: "Código"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("a", {
                                    className: "sheet-v row-mark link",
                                    href: REPO,
                                    target: "_blank",
                                    rel: "noopener",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(__TURBOPACK__imported__module__43974__["q"], {
                                            size: 16
                                        }),
                                        "rfacuuu/trato"
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                            className: "sheet-row",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "sheet-k",
                                    children: "Modelo"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                    className: "sheet-v",
                                    children: proxy || saved ? MODEL : "sin conectar"
                                })
                            ]
                        }),
                        proxy ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                            className: "keyline",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("input", {
                                    type: "password",
                                    value: draft,
                                    placeholder: "sk-th-…",
                                    onChange: (event)=>setDraft(event.target.value)
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("button", {
                                    className: "link-btn",
                                    onClick: ()=>{
                                        saveKey(draft);
                                        setSaved(Boolean(draft.trim()));
                                        setDraft("");
                                    },
                                    children: "Guardar"
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("a", {
                            className: "primary-btn",
                            href: EXPLORER_CONTRACT,
                            target: "_blank",
                            rel: "noopener",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(ExternalLink, {
                                    size: 18
                                }),
                                "Ver el contrato"
                            ]
                        })
                    ]
                }) : null
            ]
        })
    }), document.body);
}
var __TURBOPACK__imported__module__1502__1 = __TURBOPACK__imported__module__1502__;
var __TURBOPACK__imported__module__43974__1 = __TURBOPACK__imported__module__43974__;
"use client";
;
;
;
;
;
;
;
const TABS = [
    {
        id: "inicio",
        label: "Inicio",
        Icon: Grid
    },
    {
        id: "enviar",
        label: "Enviar",
        Icon: ArrowUp
    },
    {
        id: "recibir",
        label: "Recibir",
        Icon: ArrowDown
    }
];
/** Aviso de la demo de jurados: dice donde esta parado y devuelve la app a su estado inicial. */ function AvisoDemo() {
    const sesion = (0, __TURBOPACK__imported__module__1502__1["u"])();
    const [oculto, setOculto] = (0, __TURBOPACK__imported__module__71645__1["useState"])(false);
    (0, __TURBOPACK__imported__module__71645__1["useEffect"])(()=>{
        try {
            setOculto(sessionStorage.getItem("trato:aviso-demo") === "oculto");
        } catch  {}
    }, []);
    if (!(0, __TURBOPACK__imported__module__1502__1["U"])(sesion) || oculto) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
        className: "demo-aviso",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                children: "Estás en el acceso de jurados"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                type: "button",
                onClick: ()=>{
                    (0, __TURBOPACK__imported__module__1502__1["t"])();
                    location.reload();
                },
                children: "Reiniciar demo"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                type: "button",
                className: "cerrar",
                "aria-label": "Ocultar el aviso",
                title: "Ocultar el aviso",
                onClick: ()=>{
                    setOculto(true);
                    try {
                        sessionStorage.setItem("trato:aviso-demo", "oculto");
                    } catch  {}
                },
                children: "×"
            })
        ]
    });
}
function Topbar({ hero = false }) {
    const [account, setAccount] = (0, __TURBOPACK__imported__module__71645__1["useState"])(false);
    const [saludo, setSaludo] = (0, __TURBOPACK__imported__module__71645__1["useState"])("Buen día");
    (0, __TURBOPACK__imported__module__71645__1["useEffect"])(()=>{
        const h = new Date().getHours();
        setSaludo(h < 6 ? "Buenas noches" : h < 13 ? "Buen día" : h < 20 ? "Buenas tardes" : "Buenas noches");
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__43476__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(AvisoDemo, {}),
            hero ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("header", {
                className: "topbar hero-top",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "hero-bar",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: "brand",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__43974__1["N"], {
                                    height: 19
                                })
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                className: "avatar",
                                onClick: ()=>setAccount(true),
                                "aria-label": "Cuenta",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Account, {
                                    size: 20
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "hero-greet",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: "hero-hi",
                                children: saludo
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                className: "hero-name",
                                children: "Facundo"
                            })
                        ]
                    })
                ]
            }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("header", {
                className: "topbar grad-top",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                        className: "brand",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__43974__1["N"], {
                            height: 19
                        })
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                        className: "avatar grad-av",
                        onClick: ()=>setAccount(true),
                        "aria-label": "Cuenta",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Account, {
                            size: 20
                        })
                    })
                ]
            }),
            account ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Account1, {
                onClose: ()=>setAccount(false)
            }) : null
        ]
    });
}
function Tabbar({ active, onSelect }) {
    const base = ("TURBOPACK compile-time value", "/trato/app") ?? "";
    function go(tab) {
        if (onSelect) return onSelect(tab);
        window.location.href = tab === "inicio" ? `${base}/` : `${base}/?tab=${tab}`;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("nav", {
        className: "tabbar",
        children: TABS.map(({ id, label, Icon })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__71645__1["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
                        className: active === id ? "tab on" : "tab",
                        onClick: ()=>go(id),
                        "aria-current": active === id ? "page" : undefined,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Icon, {
                                size: 22
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                children: label
                            })
                        ]
                    }),
                    id === "recibir" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__22016__["default"], {
                        className: active === "proyectos" ? "tab on" : "tab",
                        href: "/proyectos",
                        "aria-current": active === "proyectos" ? "page" : undefined,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Folder, {
                                size: 22
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                children: "Proyectos"
                            })
                        ]
                    }) : null
                ]
            }, id))
    });
}
__turbopack_context__.s([
    "d",
    0,
    Topbar,
    "e",
    0,
    Tabbar
], 73761);
})]})(),25121,((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "live",
        "prompt": "¿Cómo va la entrega 1?",
        "hint": "read the chain",
        "words": [
            "entrega",
            "como va",
            "estado",
            "contrato",
            "cadena",
            "testnet",
            "closed"
        ],
        "program": "root = Sheet(\"Entrega #1\", [money, split, facts, note, acts], \"En vivo\", \"Closed\")\nmoney = Money(\"Pagado\", \"150.00 USDC\", \"100% cobrado · 2 colaboradores\")\nsplit = Split(\"Reparto\", [s1, s2])\ns1 = Share(\"GCQGAB…VVXY57\", \"60%\", \"90.00 USDC\")\ns2 = Share(\"GCSOEM…53G4Q7\", \"40%\", \"60.00 USDC\")\nfacts = Facts(\"En cadena\", [f1, f2, f3, f4, f5])\nf1 = Row(\"Estado\", \"Closed\", \"10000 de 10000 bps cobrados\")\nf2 = Row(\"Pagó\", \"GD2W5E…HSKGCB\", \"2026-12-16 20:50:29 UTC\")\nf3 = Row(\"Creada\", \"2026-12-16 20:50:24 UTC\")\nf4 = Row(\"Cerrada\", \"2026-12-16 20:50:44 UTC\")\nf5 = Row(\"Dueño\", \"Facundo Romero\", \"GA5FZO…PWOLO3\")\nnote = Note(\"La entrega ya fue pagada y ambos colaboradores cobraron su parte. No queda saldo pendiente en el contrato.\", \"ok\")\nacts = Actions([b1, b2])\nb1 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E\"), \"primary\")\nb2 = Button(\"Copiar contrato\", @Copy(\"CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E\"), \"secondary\")"
    },
    {
        "id": "draft",
        "prompt": "Le hice la identidad visual a Café La Casona por 800 USDC. 60% para mí, 40% para la ilustradora. Entrego el 20 de diciembre.",
        "hint": "draft a deal",
        "words": [
            "identidad",
            "casona",
            "800",
            "borrador",
            "cliente",
            "ilustradora",
            "logo"
        ],
        "program": "root = Sheet(\"Identidad visual · Café La Casona\", [money, split, terms, call, acts], \"Borrador del trato, todavía no está en cadena\", \"draft\")\nmoney = Money(\"Precio\", \"800.00 USDC\", \"2 personas en el reparto\")\nsplit = Split(\"Cómo se reparte\", [s1, s2])\ns1 = Share(\"Vos (Facundo Romero)\", \"60%\", \"480.00 USDC\")\ns2 = Share(\"Ilustradora\", \"40%\", \"320.00 USDC\")\nterms = Facts(\"Términos\", [t1, t2, t3])\nt1 = Row(\"Entrega\", \"2026-12-20\", \"Hoy es 2026-12-17\")\nt2 = Row(\"Trabajo\", \"Identidad visual para Café La Casona\")\nt3 = Row(\"Red\", \"el contrato\", \"USDC (demo asset, 7 decimals)\")\ncall = Call(\"create_delivery\", \"CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E\", [\"price: 8000000000\", \"splits: 6000 / 4000\"])\nacts = Actions([b1, b2])\nb1 = Button(\"Ajustar el reparto\", @ToAssistant(\"Quiero cambiar el reparto de este trato\"), \"secondary\")\nb2 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E\"), \"ghost\")"
    },
    {
        "id": "split",
        "prompt": "El cliente sumó tres piezas más al brief y ahora el trabajo vale 1200 USDC. ¿Cómo queda el reparto?",
        "hint": "change the deal",
        "words": [
            "piezas",
            "brief",
            "1200",
            "reparto",
            "cambio",
            "sumo",
            "alcance"
        ],
        "program": "root = Sheet(\"Nuevo acuerdo · +3 piezas\", [money, split, facts, call, acts], \"Borrador, todavía no está en cadena\", \"draft\")\nmoney = Money(\"Precio\", \"1200.00 USDC\", \"2 personas en el reparto\")\nsplit = Split(\"Reparto\", [s1, s2])\ns1 = Share(\"GCQGAB…VVXY57\", \"60%\", \"720.00 USDC\")\ns2 = Share(\"GCSOEM…53G4Q7\", \"40%\", \"480.00 USDC\")\nfacts = Facts(\"Detalles\", [f1, f2, f3])\nf1 = Row(\"Brief\", \"Tres piezas más sumadas al trabajo\")\nf2 = Row(\"Fecha\", \"2026-12-17\", \"Hoy, sin fecha de entrega definida\")\nf3 = Row(\"Red\", \"el contrato\", \"USDC (7 decimales)\")\ncall = Call(\"create_delivery\", \"CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E\", [\"price: 12000000000\", \"splits: 6000 / 4000\"])\nacts = Actions([b1, b2])\nb1 = Button(\"Ajustar el reparto\", @ToAssistant(\"Quiero cambiar los porcentajes del reparto\"), \"secondary\")\nb2 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E\"), \"ghost\")"
    },
    {
        "id": "who",
        "prompt": "¿Quién cobró y cuánto?",
        "hint": "who got paid",
        "words": [
            "quien",
            "cobro",
            "cobre",
            "pago",
            "plata",
            "cuanto",
            "colaborador"
        ],
        "program": "root = Sheet(\"Cobros · Entrega #1\", [money, split, facts, note, acts], \"Leída en vivo en Stellar testnet\", \"Closed\")\nmoney = Money(\"Pagado\", \"150.00 USDC\", \"100% cobrado entre 2 cuentas\")\nsplit = Split(\"Quién cobró y cuánto\", [s1, s2])\ns1 = Share(\"GCQGAB…VVXY57\", \"60%\", \"90.00 USDC\")\ns2 = Share(\"GCSOEM…53G4Q7\", \"40%\", \"60.00 USDC\")\nfacts = Facts(\"En cadena\", [f1, f2, f3, f4])\nf1 = Row(\"Cobró 60% (6000 bps)\", \"GCQGABPJQ6QZ7SSEE46BBFJHZKFRNMMVL7DXONULVW4JF47CKKVVXY57\", \"90.00 USDC\")\nf2 = Row(\"Cobró 40% (4000 bps)\", \"GCSOEMMBR4OOWVNRRUUGLYYQ4Y7TD4HORNYJ7ZBTF475BS2QJZ53G4Q7\", \"60.00 USDC\")\nf3 = Row(\"Pagó\", \"GD2W5EX5RI573NY3WJBDMEMZU7K3VHIYZVR3UE3WOOIQTDADUPHSKGCB\", \"2026-12-16 20:50:29 UTC\")\nf4 = Row(\"Cerrada\", \"2026-12-16 20:50:44 UTC\", \"10000 de 10000 bps cobrados\")\nnote = Note(\"Las 2 cuentas del reparto ya cobraron su parte y no queda saldo en el contrato.\", \"ok\")\nacts = Actions([b1, b2])\nb1 = Button(\"Copiar contrato\", @Copy(\"CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E\"), \"secondary\")\nb2 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E\"), \"ghost\")"
    }
];
})]);