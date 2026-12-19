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
}),33204,((__turbopack_context__) => {


// MERGED MODULE: [project]/src/components/shell.tsx [app-client] (ecmascript)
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
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/agent.js [app-client] (ecmascript)
;
;
const Agent = /* @__PURE__ */ createWonderIcon("Agent", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "fillRule": "evenodd",
                "d": "M12.169 5.357c.69-1.152-.365-2.561-1.665-2.222l-6.366 1.66c-1.373.358-1.527 2.246-.23 2.822l1.416.63a.5.5 0 0 1 .287.358l.391 1.957c.269 1.344 2.052 1.653 2.758.477zm-1.413-1.254a.5.5 0 0 1 .555.74l-3.409 5.681a.5.5 0 0 1-.919-.159L6.592 8.41a1.5 1.5 0 0 0-.861-1.076l-1.417-.63a.5.5 0 0 1 .077-.94zM12.5 12a.5.5 0 0 1 0 1h-3a.5.5 0 1 1 0-1z",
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
                "d": "M15.6 6.472c.705-1.175-.405-2.603-1.717-2.21l-8.795 2.64c-1.486.445-1.4 2.577.116 2.903l2.46.527a.5.5 0 0 1 .394.451l.203 2.627c.112 1.457 2.03 1.91 2.782.657zM14.17 5.22a.5.5 0 0 1 .572.736l-4.557 7.596a.5.5 0 0 1-.927-.219l-.203-2.628a1.5 1.5 0 0 0-1.18-1.351l-2.461-.528c-.506-.108-.535-.819-.04-.968zM15.5 15a.5.5 0 1 1 0 1h-4a.5.5 0 0 1 0-1z",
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
                "d": "M19.45 7.123c.745-1.192-.412-2.662-1.746-2.218L5.09 9.11c-1.352.451-1.372 2.357-.03 2.836l3.698 1.32a.5.5 0 0 1 .327.406l.553 4.142c.186 1.393 2.014 1.788 2.758.596zm-1.43-1.27a.5.5 0 0 1 .583.74L11.548 17.88a.5.5 0 0 1-.919-.2l-.553-4.142a1.5 1.5 0 0 0-.982-1.214l-3.697-1.32a.5.5 0 0 1 .01-.945zM19.5 19a.5.5 0 1 1 0 1h-5a.5.5 0 1 1 0-1z",
                "clipRule": "evenodd"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__1 = Agent;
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
const __TURBOPACK__default__export__2 = ArrowDown;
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
const __TURBOPACK__default__export__3 = ArrowUp;
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/check.js [app-client] (ecmascript)
;
;
const Check = /* @__PURE__ */ createWonderIcon("Check", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M12.08 3.23a.5.5 0 1 1 .841.54l-5.7 8.9a.5.5 0 0 1-.803.053l-3.3-3.9a.5.5 0 0 1 .764-.646l2.861 3.383z"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M15.078 4.231a.5.5 0 0 1 .844.538l-7 11a.5.5 0 0 1-.796.063l-4-4.5a.5.5 0 0 1 .748-.664l3.56 4.004z"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M19.082 4.226a.5.5 0 0 1 .836.548l-9.5 14.5a.5.5 0 0 1-.8.05l-5.5-6.5a.5.5 0 0 1 .764-.647l5.066 5.988z"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__4 = Check;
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
const __TURBOPACK__default__export__5 = Folder;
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
const __TURBOPACK__default__export__6 = Grid;
var __TURBOPACK__imported__module__22016__ = __turbopack_context__.i(22016);
var __TURBOPACK__imported__module__18566__ = __turbopack_context__.i(18566);
var __TURBOPACK__imported__module__71645__1 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/src/components/account.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__1 = __TURBOPACK__imported__module__43476__;
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/card.js [app-client] (ecmascript)
;
;
const Card = /* @__PURE__ */ createWonderIcon("Card", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "fillRule": "evenodd",
                "d": "M13 7.5H3v2.1c0 .428 0 .72.019.945.017.219.05.33.09.409a1 1 0 0 0 .437.438c.078.04.19.071.41.09.224.018.516.018.944.018h6.2c.428 0 .72 0 .945-.019.219-.018.331-.05.41-.09a1 1 0 0 0 .436-.437c.04-.078.072-.19.09-.41C13 10.32 13 10.029 13 9.6zm-6.5 2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zM13 6.4c0-.428 0-.72-.019-.945-.018-.219-.05-.331-.09-.41a1 1 0 0 0-.437-.436c-.078-.04-.19-.073-.41-.09a13 13 0 0 0-.944-.02H4.9c-.428 0-.72.001-.945.02-.219.017-.331.05-.41.09a1 1 0 0 0-.436.437c-.04.078-.073.19-.09.409C3 5.68 3 5.972 3 6.4v.1h10zm1 3.2c0 .412 0 .75-.023 1.026-.022.28-.071.54-.195.782a2 2 0 0 1-.874.874c-.242.124-.501.173-.782.196-.275.023-.615.022-1.026.022H4.9c-.411 0-.75 0-1.026-.022-.281-.023-.54-.072-.782-.196a2 2 0 0 1-.874-.874c-.124-.243-.173-.501-.196-.782C2 10.35 2 10.012 2 9.6V6.4c0-.412 0-.75.022-1.026.023-.281.072-.54.196-.782a2 2 0 0 1 .874-.874c.242-.124.501-.173.782-.196C4.149 3.5 4.489 3.5 4.9 3.5h6.2c.411 0 .75 0 1.026.022.281.023.54.072.782.196a2 2 0 0 1 .874.874c.124.242.173.5.195.782C14 5.649 14 5.988 14 6.4z",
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
                "d": "M16 9.5H4v1.8c0 .568 0 .965.025 1.273.025.302.071.476.138.607.144.283.374.513.656.657.132.067.306.113.608.137C5.735 14 6.132 14 6.7 14h6.6c.568 0 .965 0 1.273-.026.302-.024.476-.07.608-.137a1.5 1.5 0 0 0 .655-.657c.067-.131.114-.305.139-.607.025-.308.025-.705.025-1.273zM6.7 6c-.568 0-.965 0-1.273.025-.302.025-.476.07-.608.138a1.5 1.5 0 0 0-.655.656c-.067.132-.114.305-.139.608-.022.27-.024.61-.024 1.073h11.998c0-.464-.002-.803-.024-1.073-.025-.303-.071-.476-.138-.608a1.5 1.5 0 0 0-.656-.656c-.132-.067-.306-.113-.608-.138C14.265 6 13.868 6 13.3 6zM17 11.3c0 .551 0 .995-.03 1.354-.03.364-.092.684-.242.98a2.5 2.5 0 0 1-1.093 1.093c-.296.151-.616.214-.98.243-.36.03-.803.03-1.355.03H6.7c-.552 0-.996 0-1.354-.03-.365-.03-.685-.092-.98-.243a2.5 2.5 0 0 1-1.094-1.093c-.15-.296-.213-.616-.243-.98C3 12.296 3 11.851 3 11.3V8.7c0-.552 0-.996.03-1.355.03-.364.092-.684.242-.98a2.5 2.5 0 0 1 1.093-1.093c.296-.15.616-.213.98-.243.36-.03.803-.03 1.355-.03h6.6c.552 0 .996 0 1.354.03.365.03.685.092.98.243a2.5 2.5 0 0 1 1.093 1.093c.151.296.214.616.244.98C17 7.704 17 8.148 17 8.7zm-8 .2a.5.5 0 0 1 0 1H6a.5.5 0 1 1 0-1z",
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
                "d": "M20 10.5H4v4.3c0 .568 0 .965.025 1.273.025.302.071.476.138.608.144.282.374.512.656.656.132.067.306.113.608.138.308.025.705.025 1.273.025h10.6c.568 0 .965 0 1.273-.025.302-.025.476-.071.608-.138.282-.144.512-.374.656-.656.067-.132.113-.306.138-.608.025-.308.025-.705.025-1.273zm-9.5 4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1 0-1zM20 9.2c0-.568 0-.965-.025-1.273-.025-.302-.071-.476-.138-.608a1.5 1.5 0 0 0-.656-.656c-.132-.067-.306-.113-.608-.138-.308-.025-.705-.025-1.273-.025H6.7c-.568 0-.965 0-1.273.025-.302.025-.476.071-.608.138a1.5 1.5 0 0 0-.656.656c-.067.132-.113.306-.138.608C4 8.235 4 8.632 4 9.2v.3h16zm1 5.6c0 .552 0 .996-.03 1.354-.03.365-.092.685-.242.98a2.5 2.5 0 0 1-1.093 1.093c-.296.151-.616.214-.98.244-.36.029-.803.029-1.355.029H6.7c-.552 0-.996 0-1.354-.03-.365-.03-.685-.092-.98-.242a2.5 2.5 0 0 1-1.094-1.093c-.15-.296-.213-.616-.243-.98C3 15.794 3 15.351 3 14.8V9.2c0-.552 0-.996.03-1.354.03-.365.092-.685.242-.98.24-.471.623-.854 1.093-1.094.296-.15.616-.213.98-.243.36-.029.803-.029 1.355-.029h10.6c.552 0 .996 0 1.354.03.365.03.685.092.98.242a2.5 2.5 0 0 1 1.093 1.093c.151.296.214.616.244.98.029.36.029.803.029 1.355z",
                "clipRule": "evenodd"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__7 = Card;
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
const __TURBOPACK__default__export__8 = Copy;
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
const __TURBOPACK__default__export__9 = ExternalLink;
var __TURBOPACK__imported__module__71645__2 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/src/components/marks.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__2 = __TURBOPACK__imported__module__43476__;
"use client";
;
/** Logo marks. Official files, unmodified: Stellar and USDC come from their own brand kits. */ const base = ("TURBOPACK compile-time value", "/trato/app") ?? "";
function asset(path) {
    return `${base}${path}`;
}
function StellarMark({ size = 20 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("img", {
        className: "mark",
        src: asset("/brand/stellar.svg"),
        width: size,
        height: size,
        alt: "Stellar"
    });
}
function UsdcMark({ size = 20 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("img", {
        className: "mark",
        src: asset("/brand/usdc.svg"),
        width: size,
        height: size,
        alt: "USDC"
    });
}
function GithubMark({ size = 20 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("img", {
        className: "mark",
        src: asset("/brand/github.svg"),
        width: size,
        height: size,
        alt: "GitHub"
    });
}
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
const MODEL = __TURBOPACK__imported__module__47167__["default"].env.NEXT_PUBLIC_MODEL ?? "google/gemini-4-hydrogen-free";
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
    const response = await fetch(endpoint(), {
        method: "POST",
        headers: headers(),
        body: body(question, system, true)
    });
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
// MERGED MODULE: [project]/src/lib/trato.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__47167__1 = __TURBOPACK__imported__module__47167__;
var __TURBOPACK__imported__module__13172__ = __turbopack_context__.i(13172);
;
const CONTRACT_ID = __TURBOPACK__imported__module__47167__1["default"].env.TRATO_CONTRACT_ID ?? "CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV";
const RPC_URL = __TURBOPACK__imported__module__47167__1["default"].env.STELLAR_RPC_URL ?? "https://soroban-testnet.stellar.org";
// Any existing account works as the simulation source: nothing is signed.
const READ_SOURCE = "GA5FZOIFXWIQJXAZBVHPJGQEZNXEQWIW6DB632RLAMPTBFV3Q6PWOLO3";
const EXPLORER_CONTRACT = `https://stellar.expert/explorer/testnet/contract/${CONTRACT_ID}`;
function usdc(stroops) {
    const value = Number(stroops) / 1e7;
    return value.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
function iso(seconds) {
    const n = Number(seconds ?? 0);
    if (!n) return null;
    return new Date(n * 1000).toISOString().replace("T", " ").replace(".000Z", " UTC");
}
function hex(bytes) {
    if (!bytes) return "";
    const data = bytes.data ?? bytes;
    if (!Array.isArray(data)) return "";
    return data.map((b)=>b.toString(16).padStart(2, "0")).join("");
}
async function readDelivery(id = 1) {
    const server = new __TURBOPACK__imported__module__13172__["rpc"].Server(RPC_URL);
    const contract = new __TURBOPACK__imported__module__13172__["Contract"](CONTRACT_ID);
    const account = new __TURBOPACK__imported__module__13172__["Account"](READ_SOURCE, "0");
    const tx = new __TURBOPACK__imported__module__13172__["TransactionBuilder"](account, {
        fee: "1000000",
        networkPassphrase: __TURBOPACK__imported__module__13172__["Networks"].TESTNET
    }).addOperation(contract.call("get_delivery", __TURBOPACK__imported__module__13172__["nativeToScVal"](id, {
        type: "u64"
    }))).setTimeout(30).build();
    const sim = await server.simulateTransaction(tx);
    if ("error" in sim && sim.error) throw new Error(String(sim.error));
    const result = sim.result;
    if (!result?.retval) throw new Error("the contract returned nothing for that delivery");
    const raw = __TURBOPACK__imported__module__13172__["scValToNative"](result.retval);
    const price = BigInt(String(raw.price ?? 0));
    const claimedBps = Number(raw.claimed_bps ?? 0);
    const status = Array.isArray(raw.status) ? String(raw.status[0]) : String(raw.status ?? "");
    return {
        id: Number(raw.id ?? id),
        status,
        contract: CONTRACT_ID,
        price_usdc: usdc(price),
        paid_out_usdc: usdc(String(raw.paid_out ?? 0)),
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
        metadata_hash: hex(raw.metadata_hash)
    };
}
"use client";
;
;
;
;
;
;
const REPO = "https://github.com/rfacuuu/trato";
function Account1({ onClose }) {
    const proxy = hasProxy();
    const [draft, setDraft] = (0, __TURBOPACK__imported__module__71645__2["useState"])("");
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__71645__2["useState"])(Boolean(storedKey()));
    const connected = proxy || saved;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
        className: "sheet-backdrop",
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
            className: "sheet",
            onClick: (event)=>event.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                    className: "sheet-grab"
                }),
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(StellarMark, {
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(StellarMark, {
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
                            children: "Moneda"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
                            className: "sheet-v row-mark",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(UsdcMark, {
                                    size: 16
                                }),
                                "USDC"
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                    className: "sheet-row",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                            className: "sheet-k",
                            children: "Wallet"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
                            className: "sheet-v row-mark",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(Card, {
                                    size: 16
                                }),
                                "no conectada"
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(GithubMark, {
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
                            children: connected ? MODEL : "sin conectar"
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
        })
    });
}
// MERGED MODULE: [project]/src/components/chain.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__3 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__3 = __TURBOPACK__imported__module__71645__;
"use client";
;
;
;
;
;
function ChainStrip() {
    const [delivery, setDelivery] = (0, __TURBOPACK__imported__module__71645__3["useState"])(null);
    (0, __TURBOPACK__imported__module__71645__3["useEffect"])(()=>{
        readDelivery(1).then(setDelivery).catch(()=>setDelivery(null));
    }, []);
    if (!delivery) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("a", {
        className: "chain",
        href: EXPLORER_CONTRACT,
        target: "_blank",
        rel: "noopener",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("span", {
                className: "chain-id",
                children: [
                    "Entrega #",
                    delivery.id
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("span", {
                className: "chain-amount",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])(UsdcMark, {
                        size: 15
                    }),
                    delivery.price_usdc
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                className: delivery.status === "Closed" ? "chain-state ok" : "chain-state",
                children: delivery.status
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])(ExternalLink, {
                size: 14
            })
        ]
    });
}
// MERGED MODULE: [project]/src/components/agent.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__4 = __TURBOPACK__imported__module__43476__;
/** Agent mode: the chat where OpenUI draws each answer as it streams. */ var __TURBOPACK__imported__module__50765__ = __turbopack_context__.i(50765);
var __TURBOPACK__imported__module__71645__4 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__2567__ = __turbopack_context__.i(2567);
// MERGED MODULE: [project]/src/lib/screen.ts [app-client] (ecmascript)
;
/**
 * One place that asks for a screen and streams it back.
 *
 * The agent view, Enviar and Recibir all draw through here, so the generative path stays the one that
 * already worked: OpenUI Gateway through the Worker proxy or a key pasted in the browser, with the
 * saved screens in src/lib/screens.json as the fallback when there is no model.
 */ var __TURBOPACK__imported__module__67876__ = __turbopack_context__.i(67876);
var __TURBOPACK__imported__module__22948__ = __turbopack_context__.i(22948);
"use client";
;
;
;
;
async function systemPrompt() {
    const signatures = Object.entries(__TURBOPACK__imported__module__67876__["default"].components).map(([, value])=>`${value.signature}\n  ${value.description}`).join("\n");
    let delivery = null;
    let deliveryError = null;
    try {
        delivery = await readDelivery(1);
    } catch (error) {
        deliveryError = error instanceof Error ? error.message : String(error);
    }
    return [
        __TURBOPACK__imported__module__22948__["f"].preamble ?? "",
        "## Components",
        signatures,
        "## Rules",
        ...__TURBOPACK__imported__module__22948__["f"].additionalRules,
        "## Examples",
        ...__TURBOPACK__imported__module__22948__["f"].examples,
        "## DATA",
        JSON.stringify({
            today: new Date().toISOString().slice(0, 10),
            network: "Stellar testnet",
            contract_id: CONTRACT_ID,
            delivery,
            delivery_error: deliveryError
        }, null, 2)
    ].join("\n\n");
}
async function drawScreen(question, onDelta) {
    if (hasProxy() || storedKey()) {
        try {
            const program = await generateLive(question, await systemPrompt(), onDelta);
            if (!program.trim()) throw new Error("el modelo no devolvió una pantalla");
            return null;
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            await play(fallbackScreen(question), onDelta);
            return message;
        }
    }
    const screen = match(question);
    const score = screen.words.filter((word)=>question.toLowerCase().includes(word)).length;
    await play((score > 0 ? screen.program : fallbackScreen(question)).trim(), onDelta);
    return null;
}
"use client";
;
;
;
;
;
;
;
function AgentView({ pending, onConsumed }) {
    const [turns, setTurns] = (0, __TURBOPACK__imported__module__71645__4["useState"])([]);
    const [input, setInput] = (0, __TURBOPACK__imported__module__71645__4["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__71645__4["useState"])(false);
    const [streamingId, setStreamingId] = (0, __TURBOPACK__imported__module__71645__4["useState"])(null);
    const [toast, setToast] = (0, __TURBOPACK__imported__module__71645__4["useState"])(null);
    const turnsRef = (0, __TURBOPACK__imported__module__71645__4["useRef"])([]);
    const areaRef = (0, __TURBOPACK__imported__module__71645__4["useRef"])(null);
    const endRef = (0, __TURBOPACK__imported__module__71645__4["useRef"])(null);
    const commit = (0, __TURBOPACK__imported__module__71645__4["useCallback"])((next)=>{
        turnsRef.current = next;
        setTurns(next);
    }, []);
    const patch = (0, __TURBOPACK__imported__module__71645__4["useCallback"])((id, update)=>{
        commit(turnsRef.current.map((turn)=>turn.id === id ? update(turn) : turn));
    }, [
        commit
    ]);
    const flash = (0, __TURBOPACK__imported__module__71645__4["useCallback"])((message)=>{
        setToast(message);
        window.setTimeout(()=>setToast(null), 1800);
    }, []);
    const send = (0, __TURBOPACK__imported__module__71645__4["useCallback"])(async (raw)=>{
        const text = raw.trim();
        if (!text || busy) return;
        const userTurn = {
            id: crypto.randomUUID(),
            role: "user",
            content: text
        };
        const agentTurn = {
            id: crypto.randomUUID(),
            role: "assistant",
            content: ""
        };
        commit([
            ...turnsRef.current,
            userTurn,
            agentTurn
        ]);
        setInput("");
        setBusy(true);
        setStreamingId(agentTurn.id);
        const error = await drawScreen(text, (soFar)=>patch(agentTurn.id, (turn)=>({
                    ...turn,
                    content: soFar
                })));
        if (error) patch(agentTurn.id, (turn)=>({
                ...turn,
                error
            }));
        setBusy(false);
        setStreamingId(null);
    }, [
        busy,
        commit,
        patch
    ]);
    const onAction = (0, __TURBOPACK__imported__module__71645__4["useCallback"])((event)=>{
        const action = event;
        if (action.type === "Copy" && action.params?.text) {
            void navigator.clipboard.writeText(String(action.params.text));
            flash("Copiado");
            return;
        }
        if (action.type === "open_url" && action.params?.url) {
            window.open(String(action.params.url), "_blank", "noopener");
            return;
        }
        const follow = action.humanFriendlyMessage ?? action.params?.message;
        if (action.type === "continue_conversation" && follow) void send(follow);
    }, [
        flash,
        send
    ]);
    (0, __TURBOPACK__imported__module__71645__4["useEffect"])(()=>{
        endRef.current?.scrollIntoView({
            block: "end"
        });
    }, [
        turns
    ]);
    const sendRef = (0, __TURBOPACK__imported__module__71645__4["useRef"])(send);
    sendRef.current = send;
    (0, __TURBOPACK__imported__module__71645__4["useEffect"])(()=>{
        if (!pending) return;
        void sendRef.current(pending);
        onConsumed();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        pending
    ]);
    (0, __TURBOPACK__imported__module__71645__4["useEffect"])(()=>{
        const area = areaRef.current;
        if (!area) return;
        area.style.height = "auto";
        area.style.height = `${Math.min(area.scrollHeight, 120)}px`;
    }, [
        input
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("div", {
        className: "agent",
        children: [
            turns.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("div", {
                className: "starters",
                children: SCREENS.map((screen)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("button", {
                        className: "starter",
                        onClick: ()=>void send(screen.prompt),
                        children: screen.prompt
                    }, screen.id))
            }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("div", {
                className: "transcript",
                children: [
                    turns.map((turn)=>turn.role === "user" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("div", {
                            className: "turn-user",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("div", {
                                className: "bubble",
                                children: turn.content
                            })
                        }, turn.id) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("div", {
                            className: "turn-agent",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("div", {
                                    className: "who",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("span", {
                                            className: streamingId === turn.id ? "dot pulse" : "dot"
                                        }),
                                        streamingId === turn.id ? "generando" : "trato"
                                    ]
                                }),
                                turn.error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("div", {
                                    className: "t-error",
                                    children: [
                                        turn.error,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("span", {
                                            className: "mono",
                                            children: "pantalla de ejemplo; revisá la key del modelo"
                                        })
                                    ]
                                }) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])(__TURBOPACK__imported__module__50765__["V"], {
                                    response: turn.content,
                                    library: __TURBOPACK__imported__module__2567__["f"],
                                    isStreaming: streamingId === turn.id,
                                    onAction: onAction
                                })
                            ]
                        }, turn.id)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("div", {
                        ref: endRef,
                        className: "end-spacer"
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("div", {
                className: "composer",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("textarea", {
                        ref: areaRef,
                        rows: 1,
                        value: input,
                        placeholder: "Le hice el branding a Café La Casona por 800 USDC, 60/40 con la ilustradora…",
                        onChange: (event)=>setInput(event.target.value),
                        onKeyDown: (event)=>{
                            if (event.key === "Enter" && !event.shiftKey) {
                                event.preventDefault();
                                void send(input);
                            }
                        }
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("button", {
                        className: "send",
                        disabled: busy || !input.trim(),
                        onClick: ()=>void send(input),
                        "aria-label": "Enviar",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])(ArrowUp, {
                            size: 20
                        })
                    })
                ]
            }),
            toast ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("div", {
                className: "toast",
                children: toast
            }) : null
        ]
    });
}
// MERGED MODULE: [project]/src/components/enviar.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__5 = __TURBOPACK__imported__module__43476__;
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/close.js [app-client] (ecmascript)
;
;
const Close = /* @__PURE__ */ createWonderIcon("Close", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M10.83 4.465a.5.5 0 0 1 .706.707L8.707 8l2.83 2.829a.5.5 0 0 1-.708.707L8 8.706l-2.828 2.83a.5.5 0 0 1-.707-.707l2.828-2.83-2.828-2.827a.5.5 0 1 1 .707-.707L8 7.293z"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M13.536 5.757a.5.5 0 0 1 .707.707L10.707 10l3.536 3.536a.5.5 0 0 1-.707.707L10 10.707l-3.535 3.536a.5.5 0 0 1-.707-.707L9.293 10 5.758 6.464a.5.5 0 1 1 .707-.707L10 9.292z"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M16.95 6.343a.5.5 0 0 1 .707.707L12.707 12l4.95 4.95a.5.5 0 1 1-.707.707L12 12.707l-4.95 4.95a.5.5 0 1 1-.706-.707L11.293 12l-4.95-4.95a.5.5 0 1 1 .708-.707L12 11.293z"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__10 = Close;
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/plus.js [app-client] (ecmascript)
;
;
const Plus = /* @__PURE__ */ createWonderIcon("Plus", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M7.5 12.5v-4h-4a.5.5 0 0 1 0-1h4v-4a.5.5 0 0 1 1 0v4h4a.5.5 0 0 1 0 1h-4v4a.5.5 0 0 1-1 0"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M9.5 15.5v-5h-5a.5.5 0 0 1 0-1h5v-5a.5.5 0 0 1 1 0v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M11.5 19.5v-7h-7a.5.5 0 0 1 0-1h7v-7a.5.5 0 0 1 1 0v7h7a.5.5 0 0 1 0 1h-7v7a.5.5 0 0 1-1 0"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__11 = Plus;
var __TURBOPACK__imported__module__71645__5 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/src/components/sheet-view.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__6 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__50765__1 = __TURBOPACK__imported__module__50765__;
var __TURBOPACK__imported__module__71645__6 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__2567__1 = __TURBOPACK__imported__module__2567__;
"use client";
;
;
;
;
;
;
function SheetView({ content, streaming, error, onFollow }) {
    const [toast, setToast] = (0, __TURBOPACK__imported__module__71645__6["useState"])(null);
    const slotRef = (0, __TURBOPACK__imported__module__71645__6["useRef"])(null);
    (0, __TURBOPACK__imported__module__71645__6["useEffect"])(()=>{
        if (streaming || !content) return;
        slotRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, [
        streaming,
        content
    ]);
    const onAction = (0, __TURBOPACK__imported__module__71645__6["useCallback"])((event)=>{
        const action = event;
        if (action.type === "Copy" && action.params?.text) {
            void navigator.clipboard.writeText(String(action.params.text));
            setToast("Copiado");
            window.setTimeout(()=>setToast(null), 1600);
            return;
        }
        if (action.type === "open_url" && action.params?.url) {
            window.open(String(action.params.url), "_blank", "noopener");
            return;
        }
        const follow = action.humanFriendlyMessage ?? action.params?.message;
        if (action.type === "continue_conversation" && follow) onFollow(follow);
    }, [
        onFollow
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsxs"])("div", {
        className: "sheet-slot",
        ref: slotRef,
        children: [
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsxs"])("div", {
                className: "t-error",
                children: [
                    error,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])("span", {
                        className: "mono",
                        children: "pantalla de ejemplo; revisá la key del modelo"
                    })
                ]
            }) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])(__TURBOPACK__imported__module__50765__1["V"], {
                response: content,
                library: __TURBOPACK__imported__module__2567__1["f"],
                isStreaming: streaming,
                onAction: onAction
            }),
            toast ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])("div", {
                className: "toast",
                children: toast
            }) : null
        ]
    });
}
function useDrawer() {
    const [content, setContent] = (0, __TURBOPACK__imported__module__71645__6["useState"])("");
    const [streaming, setStreaming] = (0, __TURBOPACK__imported__module__71645__6["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__6["useState"])(null);
    const show = (0, __TURBOPACK__imported__module__71645__6["useCallback"])(async (program)=>{
        setError(null);
        setContent("");
        setStreaming(true);
        await play(program, setContent);
        setStreaming(false);
    }, []);
    const run = (0, __TURBOPACK__imported__module__71645__6["useCallback"])(async (question)=>{
        setError(null);
        setContent("");
        setStreaming(true);
        const message = await drawScreen(question, setContent);
        if (message) setError(message);
        setStreaming(false);
    }, []);
    return {
        content,
        streaming,
        error,
        run,
        show
    };
}
// MERGED MODULE: [project]/src/lib/compose.ts [app-client] (ecmascript)
;
"use client";
;
function short(address) {
    const clean = address.trim();
    if (clean.length <= 14) return clean || "Sin wallet";
    return `${clean.slice(0, 6)}…${clean.slice(-6)}`;
}
function usd(value) {
    return value.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
function quote(text) {
    return text.replace(/["\\]/g, "").slice(0, 90);
}
function draftProgram(input) {
    const price = Number(input.price) || 0;
    const shares = input.parts.map((part, index)=>{
        const pct = Number(part.pct) || 0;
        return {
            name: short(part.wallet) || `Colaborador ${index + 1}`,
            pct,
            amount: usd(price * pct / 100)
        };
    });
    const rows = shares.map((share, index)=>`s${index + 1} = Share("${share.name}", "${share.pct}%", "${share.amount} USDC")`);
    const stroops = Math.round(price * 1e7);
    const bps = shares.map((share)=>share.pct * 100).join(" / ");
    return [
        `root = Sheet("${quote(input.work)}", [money, split, call, acts], "Borrador, todavía no está en cadena", "draft")`,
        `money = Money("Precio", "${usd(price)} USDC", "${shares.length} personas en el reparto")`,
        `split = Split("Reparto", [${shares.map((_, index)=>`s${index + 1}`).join(", ")}])`,
        ...rows,
        `call = Call("create_delivery", "${CONTRACT_ID}", ["price: ${stroops}", "splits: ${bps}"])`,
        `acts = Actions([b1, b2])`,
        `b1 = Button("Ajustar el reparto", @ToAssistant("Quiero cambiar el reparto de este trato"), "secondary")`,
        `b2 = Button("Abrir el contrato", @OpenUrl("${EXPLORER_CONTRACT}"), "ghost")`
    ].join("\n");
}
function claimProgram(delivery, wallet) {
    const mine = delivery.splits.find((split)=>split.collaborator.toUpperCase() === wallet.trim().toUpperCase());
    const lines = [
        `root = Sheet("Entrega #${delivery.id}", [money, split, facts, note], "Leída del contrato en Stellar testnet", "${delivery.status}")`,
        `money = Money("En custodia", "${delivery.price_usdc} USDC", "${delivery.claimed_pct}% cobrado entre ${delivery.splits.length} cuentas")`,
        `split = Split("Reparto", [${delivery.splits.map((_, index)=>`s${index + 1}`).join(", ")}])`,
        ...delivery.splits.map((split, index)=>`s${index + 1} = Share("${short(split.collaborator)}", "${split.pct}%", "${split.amount_usdc} USDC")`),
        `facts = Facts("En cadena", [f1, f2, f3])`,
        `f1 = Row("Estado", "${delivery.status}", "${delivery.claimed_bps} de 10000 bps cobrados")`,
        `f2 = Row("Pagó", "${delivery.payer ? short(delivery.payer) : "nadie todavía"}")`,
        `f3 = Row("Creada", "${delivery.created_at}")`
    ];
    if (mine) {
        lines.push(`note = Note("Tu parte es ${mine.pct}%: ${mine.amount_usdc} USDC.${delivery.status === "Closed" ? " Ya está cobrada." : " Se cobra cuando el dueño cierra la entrega."}", "ok")`);
    } else {
        lines.push(`note = Note("Esta wallet no está en el reparto de la entrega #${delivery.id}.", "warn")`);
    }
    lines.push(`acts = Actions([b1])`);
    lines.push(`b1 = Button("Abrir el contrato", @OpenUrl("${EXPLORER_CONTRACT}"), "ghost")`);
    return lines.join("\n");
}
"use client";
;
;
;
;
;
;
;
function Enviar({ onFollow }) {
    const [work, setWork] = (0, __TURBOPACK__imported__module__71645__5["useState"])("");
    const [price, setPrice] = (0, __TURBOPACK__imported__module__71645__5["useState"])("");
    const [parts, setParts] = (0, __TURBOPACK__imported__module__71645__5["useState"])([
        {
            wallet: "",
            pct: "60"
        },
        {
            wallet: "",
            pct: "40"
        }
    ]);
    const drawer = useDrawer();
    const total = parts.reduce((sum, part)=>sum + (Number(part.pct) || 0), 0);
    const ready = work.trim().length > 0 && Number(price) > 0 && parts.length > 0 && total === 100 && !drawer.streaming;
    function update(index, patch) {
        setParts((current)=>current.map((part, at)=>at === index ? {
                    ...part,
                    ...patch
                } : part));
    }
    function build() {
        if (!hasProxy() && !storedKey()) {
            void drawer.show(draftProgram({
                work,
                price,
                parts
            }));
            return;
        }
        const split = parts.map((part, index)=>`${part.wallet.trim() || `Colaborador ${index + 1}`} ${part.pct}%`).join(", ");
        void drawer.run(`Armá el trato: ${work.trim()} por ${price} USDC. Reparto: ${split}. Todavía no está en cadena.`);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("div", {
        className: "panel",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("label", {
                className: "field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("span", {
                        children: "Trabajo"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("input", {
                        value: work,
                        onChange: (event)=>setWork(event.target.value),
                        placeholder: "Identidad visual · Café La Casona"
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("label", {
                className: "field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("span", {
                        children: "Precio"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("div", {
                        className: "field-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("input", {
                                inputMode: "decimal",
                                value: price,
                                onChange: (event)=>setPrice(event.target.value.replace(/[^0-9.]/g, "")),
                                placeholder: "800"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("span", {
                                className: "unit",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])(UsdcMark, {
                                        size: 16
                                    }),
                                    "USDC"
                                ]
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("div", {
                className: "field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("span", {
                        children: "Reparto"
                    }),
                    parts.map((part, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("div", {
                            className: "part",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("input", {
                                    className: "mono",
                                    value: part.wallet,
                                    onChange: (event)=>update(index, {
                                            wallet: event.target.value
                                        }),
                                    placeholder: "G…",
                                    spellCheck: false
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("input", {
                                    className: "pct",
                                    inputMode: "numeric",
                                    value: part.pct,
                                    onChange: (event)=>update(index, {
                                            pct: event.target.value.replace(/[^0-9]/g, "").slice(0, 3)
                                        })
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("span", {
                                    className: "pct-sign",
                                    children: "%"
                                }),
                                parts.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("button", {
                                    className: "icon-btn",
                                    onClick: ()=>setParts((current)=>current.filter((_, at)=>at !== index)),
                                    "aria-label": "Sacar",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])(Close, {
                                        size: 16
                                    })
                                }) : null
                            ]
                        }, index)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("div", {
                        className: "parts-foot",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("button", {
                                className: "link-btn",
                                onClick: ()=>setParts((current)=>[
                                            ...current,
                                            {
                                                wallet: "",
                                                pct: ""
                                            }
                                        ]),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])(Plus, {
                                        size: 16
                                    }),
                                    "Sumar"
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("span", {
                                className: total === 100 ? "total ok" : "total",
                                children: [
                                    total,
                                    "%"
                                ]
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("button", {
                className: "primary-btn",
                disabled: !ready,
                onClick: build,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])(ArrowUp, {
                        size: 18
                    }),
                    "Armar el trato"
                ]
            }),
            drawer.content || drawer.streaming || drawer.error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])(SheetView, {
                content: drawer.content,
                streaming: drawer.streaming,
                error: drawer.error,
                onFollow: onFollow
            }) : null
        ]
    });
}
// MERGED MODULE: [project]/src/components/recibir.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__7 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__7 = __TURBOPACK__imported__module__71645__;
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
function Recibir({ onFollow }) {
    const [wallet, setWallet] = (0, __TURBOPACK__imported__module__71645__7["useState"])("");
    const [delivery, setDelivery] = (0, __TURBOPACK__imported__module__71645__7["useState"])(null);
    const drawer = useDrawer();
    const ready = wallet.trim().length >= 6 && !drawer.streaming;
    (0, __TURBOPACK__imported__module__71645__7["useEffect"])(()=>{
        readDelivery(1).then(setDelivery).catch(()=>setDelivery(null));
    }, []);
    function read() {
        if (!hasProxy() && !storedKey() && delivery) {
            void drawer.show(claimProgram(delivery, wallet));
            return;
        }
        void drawer.run(`Mi wallet es ${wallet.trim()}. ¿Qué parte me toca de la entrega 1 y ya la cobré?`);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
        className: "panel",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])(ChainStrip, {}),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("label", {
                className: "field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                        children: "Tu dirección de Stellar"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                        className: "field-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("input", {
                                className: "mono",
                                value: wallet,
                                onChange: (event)=>setWallet(event.target.value),
                                placeholder: "G…",
                                spellCheck: false
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                                className: "unit",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])(StellarMark, {
                                    size: 16
                                })
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("button", {
                className: "primary-btn",
                disabled: !ready,
                onClick: read,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])(ArrowDown, {
                        size: 18
                    }),
                    "Ver mi parte"
                ]
            }),
            drawer.content || drawer.streaming || drawer.error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])(SheetView, {
                content: drawer.content,
                streaming: drawer.streaming,
                error: drawer.error,
                onFollow: onFollow
            }) : null
        ]
    });
}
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
    },
    {
        id: "agente",
        label: "Agente",
        Icon: Agent
    }
];
function Shell() {
    const pathname = (0, __TURBOPACK__imported__module__18566__["usePathname"])();
    const onProyectos = pathname.startsWith("/proyectos");
    const [tab, setTab] = (0, __TURBOPACK__imported__module__71645__1["useState"])("inicio");
    const [account, setAccount] = (0, __TURBOPACK__imported__module__71645__1["useState"])(false);
    const [pending, setPending] = (0, __TURBOPACK__imported__module__71645__1["useState"])(null);
    // /?tab=enviar comes from the Proyectos screens' own navbar.
    (0, __TURBOPACK__imported__module__71645__1["useEffect"])(()=>{
        const t = new URLSearchParams(window.location.search).get("tab");
        if (t === "inicio" || t === "enviar" || t === "recibir" || t === "agente") setTab(t);
    }, []);
    const follow = (0, __TURBOPACK__imported__module__71645__1["useCallback"])((question)=>{
        setPending(question);
        setTab("agente");
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
        className: "app",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("header", {
                className: "topbar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                        className: "brand",
                        children: "Trato"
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("main", {
                className: "main",
                children: [
                    tab === "inicio" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "blocks",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
                                className: "block",
                                onClick: ()=>setTab("enviar"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "block-title",
                                        children: "Enviar"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "art",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                            className: "art-row",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: "coin",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(UsdcMark, {
                                                        size: 26
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                                    className: "bar",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("i", {
                                                            className: "a"
                                                        }),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("i", {
                                                            className: "b"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
                                className: "block",
                                onClick: ()=>setTab("recibir"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "block-title",
                                        children: "Recibir"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "art",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                            className: "art-row",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: "coin",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(StellarMark, {
                                                        size: 24
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: "tick",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Check, {
                                                        size: 18
                                                    })
                                                })
                                            ]
                                        })
                                    })
                                ]
                            })
                        ]
                    }) : null,
                    tab === "inicio" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(ChainStrip, {}) : null,
                    tab === "enviar" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Enviar, {
                        onFollow: follow
                    }) : null,
                    tab === "recibir" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Recibir, {
                        onFollow: follow
                    }) : null,
                    tab === "agente" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(AgentView, {
                        pending: pending,
                        onConsumed: ()=>setPending(null)
                    }) : null
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("nav", {
                className: "tabbar",
                children: TABS.map(({ id, label, Icon })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])(__TURBOPACK__imported__module__71645__1["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
                                className: tab === id ? "tab on" : "tab",
                                onClick: ()=>setTab(id),
                                "aria-current": tab === id ? "page" : undefined,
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
                                className: onProyectos ? "tab on" : "tab",
                                href: "/proyectos",
                                "aria-current": onProyectos ? "page" : undefined,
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
            }),
            account ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Account1, {
                onClose: ()=>setAccount(false)
            }) : null
        ]
    });
}
__turbopack_context__.s([
    "default",
    0,
    Shell
], 33204);
})]})(),18566,((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r(76562);
}),67876,((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"root\":\"Sheet\",\"components\":{\"Sheet\":{\"signature\":\"Sheet(title: string, children: (Money | Split | Facts | Steps | Call | Note | Actions | Button)[], subtitle?: string, badge?: string)\",\"description\":\"The screen. Every answer is one Sheet: a title, the blocks that answer the question, and the buttons at the end. children is the list of blocks, in the order they read.\"},\"Money\":{\"signature\":\"Money(label: string, value: string, note?: string)\",\"description\":\"The headline amount of the screen. label says what it is (\\\"Price\\\", \\\"In escrow\\\", \\\"Paid out\\\"), value is the amount with the unit (\\\"800.00 USDC\\\"), note is optional small print (\\\"2 people on the split\\\").\"},\"Split\":{\"signature\":\"Split(title: string, children: Share[])\",\"description\":\"How the money divides between the people who did the work. Pass a title and the Share components in contract order; the bar is drawn from their percentages.\"},\"Share\":{\"signature\":\"Share(name: string, pct: string, amount: string)\",\"description\":\"One person's part of the split, used inside Split. name is the person or role (\\\"You\\\", \\\"Illustrator\\\"). pct is their share with a percent sign (\\\"60%\\\"). amount is their money with the unit (\\\"480.00 USDC\\\").\"},\"Facts\":{\"signature\":\"Facts(title: string, children: Row[])\",\"description\":\"A block of labelled facts: terms of the deal, timestamps, hashes, addresses. Pass a title and Row components.\"},\"Row\":{\"signature\":\"Row(label: string, value: string, note?: string)\",\"description\":\"One labelled fact, used inside Facts. label is the key (\\\"Due\\\", \\\"Metadata hash\\\"), value is the text, note is optional small print under it.\"},\"Steps\":{\"signature\":\"Steps(title: string, items: string[])\",\"description\":\"What has to happen next, in order. Pass a title and the steps as short plain sentences, one string each.\"},\"Call\":{\"signature\":\"Call(fn: string, contract: string, lines: string[])\",\"description\":\"The exact Stellar contract call this deal needs. fn is the contract function name (create_delivery, set_splits, pay, claim, close, refund). contract is the contract id. lines are the arguments, one per line as \\\"name: value\\\" strings, with the values exactly as they go on chain: integer stroops, basis points out of 10000, addresses, hex hash.\"},\"Note\":{\"signature\":\"Note(text: string, tone?: \\\"info\\\" | \\\"ok\\\" | \\\"warn\\\" | \\\"bad\\\")\",\"description\":\"One or two sentences of context or a caveat, when a fact alone is not enough. tone is info (default), ok, warn or bad.\"},\"Actions\":{\"signature\":\"Actions(children: Button[])\",\"description\":\"A row of buttons, last block of a Sheet.\"},\"Button\":{\"signature\":\"Button(label: string, action?: any, variant?: \\\"primary\\\" | \\\"secondary\\\" | \\\"ghost\\\")\",\"description\":\"A tap that does something. action is what fires: @ToAssistant(\\\"question\\\") to ask something, @Copy(text) to copy text, @OpenUrl(url) to open a link. variant is primary or secondary.\"}},\"actions\":{\"Copy\":{\"signature\":\"Copy(text: string)\",\"description\":\"Copy a piece of text to the clipboard.\"}},\"schema\":{\"$schema\":\"https://json-schema.org/draft/2020-12/schema\",\"type\":\"object\",\"properties\":{\"Sheet\":{\"$ref\":\"#/$defs/Sheet\"},\"Money\":{\"$ref\":\"#/$defs/Money\"},\"Split\":{\"$ref\":\"#/$defs/Split\"},\"Share\":{\"$ref\":\"#/$defs/Share\"},\"Facts\":{\"$ref\":\"#/$defs/Facts\"},\"Row\":{\"$ref\":\"#/$defs/Row\"},\"Steps\":{\"$ref\":\"#/$defs/Steps\"},\"Call\":{\"$ref\":\"#/$defs/Call\"},\"Note\":{\"$ref\":\"#/$defs/Note\"},\"Actions\":{\"$ref\":\"#/$defs/Actions\"},\"Button\":{\"$ref\":\"#/$defs/Button\"}},\"required\":[\"Sheet\",\"Money\",\"Split\",\"Share\",\"Facts\",\"Row\",\"Steps\",\"Call\",\"Note\",\"Actions\",\"Button\"],\"additionalProperties\":false,\"$defs\":{\"Sheet\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"children\":{\"type\":\"array\",\"items\":{\"anyOf\":[{\"$ref\":\"#/$defs/Money\"},{\"$ref\":\"#/$defs/Split\"},{\"$ref\":\"#/$defs/Facts\"},{\"$ref\":\"#/$defs/Steps\"},{\"$ref\":\"#/$defs/Call\"},{\"$ref\":\"#/$defs/Note\"},{\"$ref\":\"#/$defs/Actions\"},{\"$ref\":\"#/$defs/Button\"}]}},\"subtitle\":{\"type\":\"string\"},\"badge\":{\"type\":\"string\"}},\"required\":[\"title\",\"children\"],\"additionalProperties\":false,\"description\":\"The screen. Every answer is one Sheet: a title, the blocks that answer the question, and the buttons at the end. children is the list of blocks, in the order they read.\"},\"Money\":{\"type\":\"object\",\"properties\":{\"label\":{\"type\":\"string\"},\"value\":{\"type\":\"string\"},\"note\":{\"type\":\"string\"}},\"required\":[\"label\",\"value\"],\"additionalProperties\":false,\"description\":\"The headline amount of the screen. label says what it is (\\\"Price\\\", \\\"In escrow\\\", \\\"Paid out\\\"), value is the amount with the unit (\\\"800.00 USDC\\\"), note is optional small print (\\\"2 people on the split\\\").\"},\"Split\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"children\":{\"type\":\"array\",\"items\":{\"$ref\":\"#/$defs/Share\"}}},\"required\":[\"title\",\"children\"],\"additionalProperties\":false,\"description\":\"How the money divides between the people who did the work. Pass a title and the Share components in contract order; the bar is drawn from their percentages.\"},\"Share\":{\"type\":\"object\",\"properties\":{\"name\":{\"type\":\"string\"},\"pct\":{\"type\":\"string\"},\"amount\":{\"type\":\"string\"}},\"required\":[\"name\",\"pct\",\"amount\"],\"additionalProperties\":false,\"description\":\"One person's part of the split, used inside Split. name is the person or role (\\\"You\\\", \\\"Illustrator\\\"). pct is their share with a percent sign (\\\"60%\\\"). amount is their money with the unit (\\\"480.00 USDC\\\").\"},\"Facts\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"children\":{\"type\":\"array\",\"items\":{\"$ref\":\"#/$defs/Row\"}}},\"required\":[\"title\",\"children\"],\"additionalProperties\":false,\"description\":\"A block of labelled facts: terms of the deal, timestamps, hashes, addresses. Pass a title and Row components.\"},\"Row\":{\"type\":\"object\",\"properties\":{\"label\":{\"type\":\"string\"},\"value\":{\"type\":\"string\"},\"note\":{\"type\":\"string\"}},\"required\":[\"label\",\"value\"],\"additionalProperties\":false,\"description\":\"One labelled fact, used inside Facts. label is the key (\\\"Due\\\", \\\"Metadata hash\\\"), value is the text, note is optional small print under it.\"},\"Steps\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"items\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}}},\"required\":[\"title\",\"items\"],\"additionalProperties\":false,\"description\":\"What has to happen next, in order. Pass a title and the steps as short plain sentences, one string each.\"},\"Call\":{\"type\":\"object\",\"properties\":{\"fn\":{\"type\":\"string\"},\"contract\":{\"type\":\"string\"},\"lines\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}}},\"required\":[\"fn\",\"contract\",\"lines\"],\"additionalProperties\":false,\"description\":\"The exact Stellar contract call this deal needs. fn is the contract function name (create_delivery, set_splits, pay, claim, close, refund). contract is the contract id. lines are the arguments, one per line as \\\"name: value\\\" strings, with the values exactly as they go on chain: integer stroops, basis points out of 10000, addresses, hex hash.\"},\"Note\":{\"type\":\"object\",\"properties\":{\"text\":{\"type\":\"string\"},\"tone\":{\"type\":\"string\",\"enum\":[\"info\",\"ok\",\"warn\",\"bad\"]}},\"required\":[\"text\"],\"additionalProperties\":false,\"description\":\"One or two sentences of context or a caveat, when a fact alone is not enough. tone is info (default), ok, warn or bad.\"},\"Actions\":{\"type\":\"object\",\"properties\":{\"children\":{\"type\":\"array\",\"items\":{\"$ref\":\"#/$defs/Button\"}}},\"required\":[\"children\"],\"additionalProperties\":false,\"description\":\"A row of buttons, last block of a Sheet.\"},\"Button\":{\"type\":\"object\",\"properties\":{\"label\":{\"type\":\"string\"},\"action\":{},\"variant\":{\"type\":\"string\",\"enum\":[\"primary\",\"secondary\",\"ghost\"]}},\"required\":[\"label\"],\"additionalProperties\":false,\"description\":\"A tap that does something. action is what fires: @ToAssistant(\\\"question\\\") to ask something, @Copy(text) to copy text, @OpenUrl(url) to open a link. variant is primary or secondary.\"}},\"actions\":{\"Copy\":{\"description\":\"Copy a piece of text to the clipboard.\",\"params\":{\"type\":\"object\",\"properties\":{\"text\":{\"type\":\"string\"}},\"required\":[\"text\"],\"additionalProperties\":false}}}},\"id\":\"trato\",\"promptOptions\":{\"preamble\":\"You are the interface of Trato, an escrow for creative work on Stellar. People describe a deal in their own words and you answer with the screen of that deal. You never answer with paragraphs.\",\"additionalRules\":[\"Answer in OpenUI Lang only: no prose, no explanation, no code fences.\",\"Every answer starts with `root = Sheet(...)`.\",\"Use only values that appear in DATA. Never invent a person, an amount, a date, an address, a hash or a transaction.\",\"On chain, money is an integer of stroops with 7 decimals: 1500000000 stroops = 150.00 USDC. Always show USDC with two decimals.\",\"Basis points: 10000 is 100%, so 60% is 6000 and 40% is 4000.\",\"A Sheet has between 3 and 6 blocks and ends with Actions. Keep titles short.\",\"When someone describes a deal that is not on chain yet, badge is \\\"draft\\\" and Call holds the exact create_delivery arguments: price in stroops, splits in basis points in the same order as the Share blocks, and the metadata hash from DATA if there is one.\",\"When someone asks about the delivery that is live, badge is its status and every number comes from DATA.delivery.\",\"Write dates as YYYY-MM-DD and say today's date from DATA.today when a due date is implied.\",\"If DATA.delivery is null or DATA.delivery_error is set, say it in a Note with tone \\\"warn\\\" and never invent the delivery.\",\"Reply in the language the person wrote in.\"],\"examples\":[\"root = Sheet(\\\"Identidad visual · Café La Casona\\\", [money, split, terms, call, acts], \\\"Draft deal, nothing on chain yet\\\", \\\"draft\\\")\\nmoney = Money(\\\"Price\\\", \\\"800.00 USDC\\\", \\\"2 people on the split\\\")\\nsplit = Split(\\\"How it divides\\\", [s1, s2])\\ns1 = Share(\\\"You\\\", \\\"60%\\\", \\\"480.00 USDC\\\")\\ns2 = Share(\\\"Illustrator\\\", \\\"40%\\\", \\\"320.00 USDC\\\")\\nterms = Facts(\\\"Terms\\\", [t1, t2])\\nt1 = Row(\\\"Due\\\", \\\"2026-12-20\\\", \\\"Delivery date in the brief\\\")\\nt2 = Row(\\\"Brief\\\", \\\"Logo, palette and three posts for social\\\")\\ncall = Call(\\\"create_delivery\\\", \\\"CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\\\", [\\\"price: 8000000000\\\", \\\"splits: 6000 / 4000\\\", \\\"metadata_hash: 6a1646a8ba008057e107afd84fa2d1d6fb1c97d3dda60ae3cab3dac34cd5af98\\\"])\\nacts = Actions([b1, b2])\\nb1 = Button(\\\"Ajustar el reparto\\\", @ToAssistant(\\\"Quiero cambiar el reparto\\\"), \\\"secondary\\\")\\nb2 = Button(\\\"Abrir el contrato\\\", @OpenUrl(\\\"https://stellar.expert/explorer/testnet/contract/CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\\\"), \\\"ghost\\\")\",\"root = Sheet(\\\"Entrega #1\\\", [money, split, facts, note], \\\"Leída en vivo del contrato de Trato en testnet\\\", \\\"Closed\\\")\\nmoney = Money(\\\"En custodia\\\", \\\"150.00 USDC\\\", \\\"cobrado entero, 2 personas\\\")\\nsplit = Split(\\\"Reparto\\\", [s1, s2])\\ns1 = Share(\\\"Diseñadora\\\", \\\"60%\\\", \\\"90.00 USDC\\\")\\ns2 = Share(\\\"Ilustradora\\\", \\\"40%\\\", \\\"60.00 USDC\\\")\\nfacts = Facts(\\\"En cadena\\\", [f1, f2, f3])\\nf1 = Row(\\\"Estado\\\", \\\"Closed\\\", \\\"10000 de 10000 bps cobrados\\\")\\nf2 = Row(\\\"Pagó\\\", \\\"GD2W5E…HSKGCB\\\")\\nf3 = Row(\\\"Creada\\\", \\\"2026-12-16 23:30 UTC\\\")\\nnote = Note(\\\"El cliente pagó y las dos personas cobraron su parte. No queda nada en el contrato.\\\", \\\"ok\\\")\"]}}");
}),25121,((__turbopack_context__, module, exports) => {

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
        "program": "root = Sheet(\"Entrega #1\", [money, split, facts, note, acts], \"En vivo · Stellar testnet\", \"Closed\")\nmoney = Money(\"Pagado\", \"150.00 USDC\", \"100% cobrado · 2 colaboradores\")\nsplit = Split(\"Reparto\", [s1, s2])\ns1 = Share(\"GCQGAB…VVXY57\", \"60%\", \"90.00 USDC\")\ns2 = Share(\"GCSOEM…53G4Q7\", \"40%\", \"60.00 USDC\")\nfacts = Facts(\"En cadena\", [f1, f2, f3, f4, f5])\nf1 = Row(\"Estado\", \"Closed\", \"10000 de 10000 bps cobrados\")\nf2 = Row(\"Pagó\", \"GD2W5E…HSKGCB\", \"2026-12-16 20:50:29 UTC\")\nf3 = Row(\"Creada\", \"2026-12-16 20:50:24 UTC\")\nf4 = Row(\"Cerrada\", \"2026-12-16 20:50:44 UTC\")\nf5 = Row(\"Dueño\", \"Facundo Romero\", \"GA5FZO…PWOLO3\")\nnote = Note(\"La entrega ya fue pagada y ambos colaboradores cobraron su parte. No queda saldo pendiente en el contrato.\", \"ok\")\nacts = Actions([b1, b2])\nb1 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"primary\")\nb2 = Button(\"Copiar contrato\", @Copy(\"CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"secondary\")"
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
        "program": "root = Sheet(\"Identidad visual · Café La Casona\", [money, split, terms, call, acts], \"Borrador del trato, todavía no está en cadena\", \"draft\")\nmoney = Money(\"Precio\", \"800.00 USDC\", \"2 personas en el reparto\")\nsplit = Split(\"Cómo se reparte\", [s1, s2])\ns1 = Share(\"Vos (Facundo Romero)\", \"60%\", \"480.00 USDC\")\ns2 = Share(\"Ilustradora\", \"40%\", \"320.00 USDC\")\nterms = Facts(\"Términos\", [t1, t2, t3])\nt1 = Row(\"Entrega\", \"2026-12-20\", \"Hoy es 2026-12-17\")\nt2 = Row(\"Trabajo\", \"Identidad visual para Café La Casona\")\nt3 = Row(\"Red\", \"Stellar testnet\", \"USDC (demo asset, 7 decimals)\")\ncall = Call(\"create_delivery\", \"CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\", [\"price: 8000000000\", \"splits: 6000 / 4000\"])\nacts = Actions([b1, b2])\nb1 = Button(\"Ajustar el reparto\", @ToAssistant(\"Quiero cambiar el reparto de este trato\"), \"secondary\")\nb2 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"ghost\")"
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
        "program": "root = Sheet(\"Nuevo acuerdo · +3 piezas\", [money, split, facts, call, acts], \"Borrador, todavía no está en cadena\", \"draft\")\nmoney = Money(\"Precio\", \"1200.00 USDC\", \"2 personas en el reparto\")\nsplit = Split(\"Reparto\", [s1, s2])\ns1 = Share(\"GCQGAB…VVXY57\", \"60%\", \"720.00 USDC\")\ns2 = Share(\"GCSOEM…53G4Q7\", \"40%\", \"480.00 USDC\")\nfacts = Facts(\"Detalles\", [f1, f2, f3])\nf1 = Row(\"Brief\", \"Tres piezas más sumadas al trabajo\")\nf2 = Row(\"Fecha\", \"2026-12-17\", \"Hoy, sin fecha de entrega definida\")\nf3 = Row(\"Red\", \"Stellar testnet\", \"USDC (7 decimales)\")\ncall = Call(\"create_delivery\", \"CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\", [\"price: 12000000000\", \"splits: 6000 / 4000\"])\nacts = Actions([b1, b2])\nb1 = Button(\"Ajustar el reparto\", @ToAssistant(\"Quiero cambiar los porcentajes del reparto\"), \"secondary\")\nb2 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"ghost\")"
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
        "program": "root = Sheet(\"Cobros · Entrega #1\", [money, split, facts, note, acts], \"Leída en vivo en Stellar testnet\", \"Closed\")\nmoney = Money(\"Pagado\", \"150.00 USDC\", \"100% cobrado entre 2 cuentas\")\nsplit = Split(\"Quién cobró y cuánto\", [s1, s2])\ns1 = Share(\"GCQGAB…VVXY57\", \"60%\", \"90.00 USDC\")\ns2 = Share(\"GCSOEM…53G4Q7\", \"40%\", \"60.00 USDC\")\nfacts = Facts(\"En cadena\", [f1, f2, f3, f4])\nf1 = Row(\"Cobró 60% (6000 bps)\", \"GCQGABPJQ6QZ7SSEE46BBFJHZKFRNMMVL7DXONULVW4JF47CKKVVXY57\", \"90.00 USDC\")\nf2 = Row(\"Cobró 40% (4000 bps)\", \"GCSOEMMBR4OOWVNRRUUGLYYQ4Y7TD4HORNYJ7ZBTF475BS2QJZ53G4Q7\", \"60.00 USDC\")\nf3 = Row(\"Pagó\", \"GD2W5EX5RI573NY3WJBDMEMZU7K3VHIYZVR3UE3WOOIQTDADUPHSKGCB\", \"2026-12-16 20:50:29 UTC\")\nf4 = Row(\"Cerrada\", \"2026-12-16 20:50:44 UTC\", \"10000 de 10000 bps cobrados\")\nnote = Note(\"Las 2 cuentas del reparto ya cobraron su parte y no queda saldo en el contrato.\", \"ok\")\nacts = Actions([b1, b2])\nb1 = Button(\"Copiar contrato\", @Copy(\"CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"secondary\")\nb2 = Button(\"Abrir el contrato\", @OpenUrl(\"https://stellar.expert/explorer/testnet/contract/CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV\"), \"ghost\")"
    }
];
})]);