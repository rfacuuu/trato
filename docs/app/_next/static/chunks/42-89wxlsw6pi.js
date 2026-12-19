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
}),17685,((__turbopack_context__) => {


var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
/**
 * La constancia pública de una cuenta: lo que un cliente puede leer antes de pagarle a alguien.
 * Sale de la cadena (list_by + get_delivery), no de un índice nuestro, así que la misma consulta
 * la puede repetir cualquiera con la dirección y sin entrar a Trato.
 */ var __TURBOPACK__imported__module__22016__ = __turbopack_context__.i(22016);
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__73761__ = __turbopack_context__.i(73761);
var __TURBOPACK__imported__module__77167__ = __turbopack_context__.i(77167);
var __TURBOPACK__imported__module__15284__ = __turbopack_context__.i(15284);
"use client";
;
;
;
;
;
;
;
const corta = (a)=>`${a.slice(0, 6)}…${a.slice(-5)}`;
function ReputacionPage() {
    const [cuenta, setCuenta] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [buscada, setBuscada] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [rep, setRep] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [leyendo, setLeyendo] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const { dolar } = (0, __TURBOPACK__imported__module__77167__["S"])();
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const valor = new URLSearchParams(location.search).get("cuenta") ?? "";
        if (valor) {
            setCuenta(valor);
            void buscar(valor);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    async function buscar(direccion) {
        const limpia = direccion.trim().toUpperCase();
        if (!/^G[A-Z2-7]{55}$/.test(limpia)) {
            setError("Eso no parece una dirección de Stellar: empieza con G y tiene 56 caracteres.");
            setRep(null);
            return;
        }
        setError("");
        setLeyendo(true);
        setBuscada(limpia);
        try {
            setRep(await (0, __TURBOPACK__imported__module__15284__["$"])(limpia));
        } catch  {
            setError("No pude leer esa cuenta en Stellar testnet. Probá de nuevo.");
            setRep(null);
        } finally{
            setLeyendo(false);
        }
    }
    function enviar(e) {
        e.preventDefault();
        void buscar(cuenta);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
        className: "app grad-page project-container",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__73761__["d"], {}),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("main", {
                className: "main",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                    className: "proy",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "main project-live",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("header", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "label",
                                        children: "Stellar testnet"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h1", {
                                        className: "screen-title",
                                        children: "Reputación"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                        className: "screen-sub",
                                        children: "Lo que dejó una cuenta en el contrato: entregas, cierres y plata cobrada."
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("form", {
                                className: "pcard project-find",
                                onSubmit: enviar,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("label", {
                                        className: "field",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                children: "Dirección de Stellar"
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("input", {
                                                className: "mono",
                                                value: cuenta,
                                                onChange: (e)=>setCuenta(e.target.value),
                                                placeholder: "G…",
                                                autoCapitalize: "none",
                                                autoCorrect: "off",
                                                spellCheck: false
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                        type: "submit",
                                        className: "link",
                                        disabled: leyendo,
                                        children: leyendo ? "Leyendo…" : "Ver"
                                    })
                                ]
                            }),
                            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("p", {
                                className: "login-error",
                                role: "alert",
                                children: error
                            }),
                            rep && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("article", {
                                className: "pcard",
                                "aria-label": "Reputación en la cadena",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "head",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "txt",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("h2", {
                                                        className: "nm",
                                                        children: corta(rep.address)
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "who",
                                                        children: rep.desde ? `En Trato desde ${rep.desde}` : "Sin entregas todavía"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: `chip${rep.cerradas > 0 ? " ok" : ""}`,
                                                children: rep.cerradas > 0 ? "Con historial" : "Nueva"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "rep-grid",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "rep-cell",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "n",
                                                        children: rep.cerradas
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "k",
                                                        children: "entregas cerradas"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "rep-cell",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "n",
                                                        children: rep.depositadas
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "k",
                                                        children: "con depósito"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                                className: "rep-cell",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "n",
                                                        children: rep.clientes
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                                        className: "k",
                                                        children: "clientes distintos"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "fig",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "big",
                                                children: rep.cobrado_usdc
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "of",
                                                children: "cobrados en total"
                                            })
                                        ]
                                    }),
                                    dolar && (0, __TURBOPACK__imported__module__77167__["r"])(rep.cobrado_usdc) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: "ars",
                                        children: [
                                            "≈ $ ",
                                            (0, __TURBOPACK__imported__module__77167__["s"])((0, __TURBOPACK__imported__module__77167__["r"])(rep.cobrado_usdc), dolar.ars),
                                            " ARS"
                                        ]
                                    }),
                                    rep.cerradas_lista.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("ul", {
                                        className: "project-split-list",
                                        children: rep.cerradas_lista.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("li", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                        children: d.nombre
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                        className: "mono",
                                                        children: d.fecha ?? `#${d.id}`
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("strong", {
                                                        children: d.monto
                                                    })
                                                ]
                                            }, d.id))
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                        className: "of",
                                        children: [
                                            "Leído de la cadena: ",
                                            rep.leidas,
                                            " ",
                                            rep.leidas === 1 ? "entrega" : "entregas",
                                            rep.fallidas ? ` · ${rep.fallidas} no se pudieron leer` : "",
                                            ". Cualquiera puede repetir esta consulta con la misma dirección."
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                        className: "link",
                                        href: `https://stellar.expert/explorer/testnet/account/${rep.address}`,
                                        target: "_blank",
                                        rel: "noreferrer",
                                        children: "Ver la cuenta en el explorador"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__22016__["default"], {
                                href: "/proyectos",
                                className: "link",
                                children: "‹ Volver a Proyectos"
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__73761__["e"], {
                active: "proyectos"
            })
        ]
    });
}
__turbopack_context__.s([
    "default",
    0,
    ReputacionPage
]);
}),43974,((__turbopack_context__) => {


var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
"use client";
;
/** Logo marks. Official files, unmodified: Stellar and USDC come from their own brand kits. */ const base = ("TURBOPACK compile-time value", "/trato/app") ?? "";
function asset(path) {
    return `${base}${path}`;
}
function TratoLockup({ height = 19 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
        className: "mark trato-lockup",
        src: asset("/brand/trato-lockup-blanco.svg"),
        height: height,
        alt: "Trato"
    });
}
function TratoMark({ size = 20 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
        className: "mark trato-mark",
        src: asset("/brand/trato-simbolo.svg"),
        width: size,
        height: size,
        alt: ""
    });
}
function StellarMark({ size = 20 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
        className: "mark",
        src: asset("/brand/stellar.svg"),
        width: size,
        height: size,
        alt: "Stellar"
    });
}
function UsdcMark({ size = 20 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
        className: "mark",
        src: asset("/brand/usdc.svg"),
        width: size,
        height: size,
        alt: "USDC"
    });
}
function GithubMark({ size = 20 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("img", {
        className: "mark",
        src: asset("/brand/github.svg"),
        width: size,
        height: size,
        alt: "GitHub"
    });
}
__turbopack_context__.s([
    "H",
    0,
    UsdcMark,
    "N",
    0,
    TratoLockup,
    "_",
    0,
    StellarMark,
    "q",
    0,
    GithubMark
]);
}),1502,((__turbopack_context__) => {


/**
 * La sesión de la app: se entra con usuario y clave contra el worker, y la sesión dice con qué
 * cuenta se firma. Nada de esto decide permisos acá: el worker valida las credenciales y firma
 * solo si el token de la sesión corresponde a la cuenta pedida.
 */ var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__64705__ = __turbopack_context__.i(64705);
"use client";
;
;
const CUENTAS = [
    {
        id: "demo",
        nombre: "Cuenta demo",
        detalle: "Para jurados · ya fondeada en testnet",
        direccion: __TURBOPACK__imported__module__64705__["default"].accounts.demo
    },
    {
        id: "mia",
        nombre: "Mi cuenta",
        detalle: "La que uso para probar los tratos",
        direccion: __TURBOPACK__imported__module__64705__["default"].accounts.mia
    }
];
const CLAVE = "trato.sesion";
const EVENTO = "trato-cuenta";
function sesion() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const crudo = window.localStorage.getItem(CLAVE);
        if (!crudo) return null;
        const datos = JSON.parse(crudo);
        if (!datos?.token || !CUENTAS.some((cuenta)=>cuenta.id === datos.cuenta)) return null;
        return datos;
    } catch  {
        return null;
    }
}
function guardarSesion(nueva) {
    window.localStorage.setItem(CLAVE, JSON.stringify(nueva));
    window.dispatchEvent(new Event(EVENTO));
}
function salir() {
    window.localStorage.removeItem(CLAVE);
    window.dispatchEvent(new Event(EVENTO));
}
function cuentaActual() {
    const actual = sesion();
    return actual ? CUENTAS.find((cuenta)=>cuenta.id === actual.cuenta) ?? null : null;
}
function useSesion() {
    const [actual, setActual] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        setActual(sesion());
        const cambia = ()=>setActual(sesion());
        window.addEventListener(EVENTO, cambia);
        return ()=>window.removeEventListener(EVENTO, cambia);
    }, []);
    return actual;
}
function useCuenta() {
    const actual = useSesion();
    return actual ? CUENTAS.find((cuenta)=>cuenta.id === actual.cuenta) ?? null : null;
}
async function entrarDemo() {
    const proxy = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
    try {
        const r = await fetch(`${proxy.replace(/\/+$/, "")}/demo`, {
            method: "POST"
        });
        if (!r.ok) return null;
        const cuerpo = await r.json();
        if (!cuerpo.token || !cuerpo.cuenta) return null;
        const sesion = {
            token: cuerpo.token,
            cuenta: cuerpo.cuenta,
            nombre: cuerpo.nombre ?? "Cuenta demo"
        };
        guardarSesion(sesion);
        return sesion;
    } catch  {
        return null;
    }
}
function esDemo(sesion) {
    return sesion?.cuenta === "demo";
}
function reiniciarDemo() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const claves = [];
    for(let i = 0; i < window.localStorage.length; i += 1){
        const clave = window.localStorage.key(i);
        if (clave && clave.startsWith("trato.") && clave !== CLAVE) claves.push(clave);
    }
    for (const clave of claves)window.localStorage.removeItem(clave);
    window.dispatchEvent(new Event(EVENTO));
}
async function estadoJurado(token) {
    const proxy = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
    try {
        const r = await fetch(`${proxy.replace(/\/+$/, "")}/admin/jurado`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        if (!r.ok) return null;
        const cuerpo = await r.json();
        return Boolean(cuerpo.activo);
    } catch  {
        return null;
    }
}
async function cambiarJurado(token, activo) {
    const proxy = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
    try {
        const r = await fetch(`${proxy.replace(/\/+$/, "")}/admin/jurado`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                activo
            })
        });
        if (!r.ok) return null;
        const cuerpo = await r.json();
        return Boolean(cuerpo.activo);
    } catch  {
        return null;
    }
}
__turbopack_context__.s([
    "$",
    0,
    estadoJurado,
    "H",
    0,
    CUENTAS,
    "N",
    0,
    cambiarJurado,
    "U",
    0,
    esDemo,
    "c",
    0,
    salir,
    "d",
    0,
    sesion,
    "e",
    0,
    guardarSesion,
    "k",
    0,
    entrarDemo,
    "s",
    0,
    cuentaActual,
    "t",
    0,
    reiniciarDemo,
    "u",
    0,
    useSesion,
    "z",
    0,
    useCuenta
]);
}),77167,((__turbopack_context__) => {


/**
 * El precio en pesos, al lado del precio en el token.
 *
 * La app es estática, así que la cotización la sirve el worker (`/rates`, cacheada diez minutos
 * contra dolarapi.com). Si el worker no contesta, se usa la última que quedó en esta pestaña y se
 * dice que es vieja: el número en token siempre está, el de pesos es una referencia.
 */ var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
"use client";
;
const PROXY = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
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
    const [dolar, setDolar] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    const [estado, setEstado] = (0, __TURBOPACK__imported__module__71645__["useState"])("cargando");
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const cache = leerCache();
        if (cache) {
            setDolar(cache);
            setEstado("listo");
            if (Date.now() - cache.at < TTL) return;
        }
        let vivo = true;
        (async ()=>{
            try {
                const r = await fetch(`${PROXY.replace(/\/+$/, "")}/rates`, {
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
        minimumFractionDigits: 0,
        maximumFractionDigits: valor >= 1000 ? 0 : 2
    });
}
__turbopack_context__.s([
    "S",
    0,
    useDolar,
    "r",
    0,
    aNumero,
    "s",
    0,
    pesos
]);
})]})(),64705,((__turbopack_context__, module, exports) => {

module.exports = {
    "contractId": "CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E",
    "rpcUrl": "https://soroban-testnet.stellar.org",
    "readSource": "GB26UMBVJSR36WFIJJKAT7W2RRLUM75KAUF7ZKOROJFMYGAJGC6WDGHI",
    "tokenId": "CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI",
    "tokenSymbol": "TST",
    "accounts": {
        "demo": "GCOOYPF6UOJVGCKTPJCGMUGZ7RZEMXI2ZKG7ZUB4NRQFQDWAAXZEH572",
        "mia": "GB26UMBVJSR36WFIJJKAT7W2RRLUM75KAUF7ZKOROJFMYGAJGC6WDGHI"
    }
};
})]);