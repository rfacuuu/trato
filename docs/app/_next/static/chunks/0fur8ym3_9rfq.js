(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[42739,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.formatImports = formatImports;
exports.formatJSDocComment = formatJSDocComment;
exports.generateTypeImports = generateTypeImports;
exports.isNameReserved = isNameReserved;
exports.isTupleStruct = isTupleStruct;
exports.parseTypeFromTypeDef = parseTypeFromTypeDef;
exports.sanitizeIdentifier = sanitizeIdentifier;
var _stellarBase = __turbopack_context__.r(14737);
function _toConsumableArray(r) {
    return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray(r, a) {
    if (r) {
        if ("string" == typeof r) return _arrayLikeToArray(r, a);
        var t = ({}).toString.call(r).slice(8, -1);
        return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
}
function _iterableToArray(r) {
    if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _arrayWithoutHoles(r) {
    if (Array.isArray(r)) return _arrayLikeToArray(r);
}
function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for(var e = 0, n = Array(a); e < a; e++)n[e] = r[e];
    return n;
}
function isNameReserved(name) {
    var reservedNames = [
        "break",
        "case",
        "catch",
        "class",
        "const",
        "continue",
        "debugger",
        "default",
        "delete",
        "do",
        "else",
        "export",
        "extends",
        "finally",
        "for",
        "function",
        "if",
        "import",
        "in",
        "instanceof",
        "new",
        "return",
        "super",
        "switch",
        "this",
        "throw",
        "try",
        "typeof",
        "var",
        "void",
        "while",
        "with",
        "yield",
        "enum",
        "implements",
        "interface",
        "let",
        "package",
        "private",
        "protected",
        "public",
        "static",
        "async",
        "await",
        "constructor",
        "null",
        "true",
        "false"
    ];
    return reservedNames.includes(name);
}
function sanitizeIdentifier(identifier) {
    if (isNameReserved(identifier)) {
        return identifier + "_";
    }
    if (/^\d/.test(identifier)) {
        return "_" + identifier;
    }
    return identifier;
}
function parseTypeFromTypeDef(typeDef) {
    var isFunctionInput = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    switch(typeDef.switch()){
        case _stellarBase.xdr.ScSpecType.scSpecTypeVal():
            return "any";
        case _stellarBase.xdr.ScSpecType.scSpecTypeBool():
            return "boolean";
        case _stellarBase.xdr.ScSpecType.scSpecTypeVoid():
            return "null";
        case _stellarBase.xdr.ScSpecType.scSpecTypeError():
            return "Error";
        case _stellarBase.xdr.ScSpecType.scSpecTypeU32():
        case _stellarBase.xdr.ScSpecType.scSpecTypeI32():
            return "number";
        case _stellarBase.xdr.ScSpecType.scSpecTypeU64():
        case _stellarBase.xdr.ScSpecType.scSpecTypeI64():
        case _stellarBase.xdr.ScSpecType.scSpecTypeTimepoint():
        case _stellarBase.xdr.ScSpecType.scSpecTypeDuration():
        case _stellarBase.xdr.ScSpecType.scSpecTypeU128():
        case _stellarBase.xdr.ScSpecType.scSpecTypeI128():
        case _stellarBase.xdr.ScSpecType.scSpecTypeU256():
        case _stellarBase.xdr.ScSpecType.scSpecTypeI256():
            return "bigint";
        case _stellarBase.xdr.ScSpecType.scSpecTypeBytes():
        case _stellarBase.xdr.ScSpecType.scSpecTypeBytesN():
            return "Buffer";
        case _stellarBase.xdr.ScSpecType.scSpecTypeString():
            return "string";
        case _stellarBase.xdr.ScSpecType.scSpecTypeSymbol():
            return "string";
        case _stellarBase.xdr.ScSpecType.scSpecTypeAddress():
        case _stellarBase.xdr.ScSpecType.scSpecTypeMuxedAddress():
            {
                if (isFunctionInput) {
                    return "string | Address";
                }
                return "string";
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeVec():
            {
                var vecType = parseTypeFromTypeDef(typeDef.vec().elementType(), isFunctionInput);
                return "Array<".concat(vecType, ">");
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeMap():
            {
                var keyType = parseTypeFromTypeDef(typeDef.map().keyType(), isFunctionInput);
                var valueType = parseTypeFromTypeDef(typeDef.map().valueType(), isFunctionInput);
                return "Map<".concat(keyType, ", ").concat(valueType, ">");
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeTuple():
            {
                var tupleTypes = typeDef.tuple().valueTypes().map(function(t) {
                    return parseTypeFromTypeDef(t, isFunctionInput);
                });
                return "[".concat(tupleTypes.join(", "), "]");
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeOption():
            {
                while(typeDef.option().valueType().switch() === _stellarBase.xdr.ScSpecType.scSpecTypeOption()){
                    typeDef = typeDef.option().valueType();
                }
                var optionType = parseTypeFromTypeDef(typeDef.option().valueType(), isFunctionInput);
                return "".concat(optionType, " | null");
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeResult():
            {
                var okType = parseTypeFromTypeDef(typeDef.result().okType(), isFunctionInput);
                var errorType = parseTypeFromTypeDef(typeDef.result().errorType(), isFunctionInput);
                return "Result<".concat(okType, ", ").concat(errorType, ">");
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeUdt():
            {
                var udtName = sanitizeIdentifier(typeDef.udt().name().toString());
                return udtName;
            }
        default:
            return "unknown";
    }
}
function extractNestedTypes(typeDef) {
    switch(typeDef.switch()){
        case _stellarBase.xdr.ScSpecType.scSpecTypeVec():
            return [
                typeDef.vec().elementType()
            ];
        case _stellarBase.xdr.ScSpecType.scSpecTypeMap():
            return [
                typeDef.map().keyType(),
                typeDef.map().valueType()
            ];
        case _stellarBase.xdr.ScSpecType.scSpecTypeTuple():
            return typeDef.tuple().valueTypes();
        case _stellarBase.xdr.ScSpecType.scSpecTypeOption():
            return [
                typeDef.option().valueType()
            ];
        case _stellarBase.xdr.ScSpecType.scSpecTypeResult():
            return [
                typeDef.result().okType(),
                typeDef.result().errorType()
            ];
        default:
            return [];
    }
}
function visitTypeDef(typeDef, accumulator) {
    var typeSwitch = typeDef.switch();
    switch(typeSwitch){
        case _stellarBase.xdr.ScSpecType.scSpecTypeUdt():
            accumulator.typeFileImports.add(sanitizeIdentifier(typeDef.udt().name().toString()));
            return;
        case _stellarBase.xdr.ScSpecType.scSpecTypeAddress():
        case _stellarBase.xdr.ScSpecType.scSpecTypeMuxedAddress():
            accumulator.stellarImports.add("Address");
            return;
        case _stellarBase.xdr.ScSpecType.scSpecTypeBytes():
        case _stellarBase.xdr.ScSpecType.scSpecTypeBytesN():
            accumulator.needsBufferImport = true;
            return;
        case _stellarBase.xdr.ScSpecType.scSpecTypeVal():
            accumulator.stellarImports.add("xdr");
            return;
        case _stellarBase.xdr.ScSpecType.scSpecTypeResult():
            accumulator.stellarContractImports.add("Result");
            break;
        case _stellarBase.xdr.ScSpecType.scSpecTypeBool():
        case _stellarBase.xdr.ScSpecType.scSpecTypeVoid():
        case _stellarBase.xdr.ScSpecType.scSpecTypeError():
        case _stellarBase.xdr.ScSpecType.scSpecTypeU32():
        case _stellarBase.xdr.ScSpecType.scSpecTypeI32():
        case _stellarBase.xdr.ScSpecType.scSpecTypeU64():
        case _stellarBase.xdr.ScSpecType.scSpecTypeI64():
        case _stellarBase.xdr.ScSpecType.scSpecTypeTimepoint():
        case _stellarBase.xdr.ScSpecType.scSpecTypeDuration():
        case _stellarBase.xdr.ScSpecType.scSpecTypeU128():
        case _stellarBase.xdr.ScSpecType.scSpecTypeI128():
        case _stellarBase.xdr.ScSpecType.scSpecTypeU256():
        case _stellarBase.xdr.ScSpecType.scSpecTypeI256():
        case _stellarBase.xdr.ScSpecType.scSpecTypeString():
        case _stellarBase.xdr.ScSpecType.scSpecTypeSymbol():
            return;
    }
    var nestedTypes = extractNestedTypes(typeDef);
    nestedTypes.forEach(function(nested) {
        return visitTypeDef(nested, accumulator);
    });
}
function generateTypeImports(typeDefs) {
    var imports = {
        typeFileImports: new Set(),
        stellarContractImports: new Set(),
        stellarImports: new Set(),
        needsBufferImport: false
    };
    typeDefs.forEach(function(typeDef) {
        return visitTypeDef(typeDef, imports);
    });
    return imports;
}
function formatImports(imports, options) {
    var importLines = [];
    var typeFileImports = imports.typeFileImports;
    var stellarContractImports = [].concat(_toConsumableArray(imports.stellarContractImports), _toConsumableArray((options === null || options === void 0 ? void 0 : options.additionalStellarContractImports) || []));
    var stellarImports = [].concat(_toConsumableArray(imports.stellarImports), _toConsumableArray((options === null || options === void 0 ? void 0 : options.additionalStellarImports) || []));
    if (options !== null && options !== void 0 && options.includeTypeFileImports && typeFileImports.size > 0) {
        importLines.push("import {".concat(Array.from(typeFileImports).join(", "), "} from './types.js';"));
    }
    if (stellarContractImports.length > 0) {
        var uniqueContractImports = Array.from(new Set(stellarContractImports));
        importLines.push("import {".concat(uniqueContractImports.join(", "), "} from '@stellar/stellar-sdk/contract';"));
    }
    if (stellarImports.length > 0) {
        var uniqueStellarImports = Array.from(new Set(stellarImports));
        importLines.push("import {".concat(uniqueStellarImports.join(", "), "} from '@stellar/stellar-sdk';"));
    }
    if (imports.needsBufferImport) {
        importLines.push("import { Buffer } from 'buffer';");
    }
    return importLines.join("\n");
}
function escapeJSDocContent(text) {
    return text.replace(/\*\//g, "* /").replace(/@(?!(param|returns?|type|throws?|example|deprecated|see|link|since|author|version|description|summary)\b)/g, "\\@");
}
function formatJSDocComment(comment) {
    var indentLevel = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    if (comment.trim() === "") {
        return "";
    }
    var indent = " ".repeat(indentLevel);
    var escapedComment = escapeJSDocContent(comment);
    var lines = escapedComment.split("\n").map(function(line) {
        return "".concat(indent, " * ").concat(line).trimEnd();
    });
    return "".concat(indent, "/**\n").concat(lines.join("\n"), "\n").concat(indent, " */\n");
}
function isTupleStruct(udtStruct) {
    var fields = udtStruct.fields();
    return fields.every(function(field, index) {
        return field.name().toString().trim() === index.toString();
    });
}
}),47090,((__turbopack_context__, module, exports) => {


var __TURBOPACK__imported__module__67034__ = /*#__PURE__*/ __turbopack_context__.i(67034);
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.AssembledTransaction = void 0;
var _stellarBase = __turbopack_context__.r(14737);
var _rpc = __turbopack_context__.r(5300);
var _api = __turbopack_context__.r(69140);
var _transaction = __turbopack_context__.r(16272);
var _rust_result = __turbopack_context__.r(18017);
var _utils = __turbopack_context__.r(16123);
var _types = __turbopack_context__.r(87374);
var _sent_transaction = __turbopack_context__.r(39584);
var _errors = __turbopack_context__.r(33065);
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
function _regeneratorValues(e) {
    if (null != e) {
        var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0;
        if (t) return t.call(e);
        if ("function" == typeof e.next) return e;
        if (!isNaN(e.length)) return {
            next: function next() {
                return e && r >= e.length && (e = void 0), {
                    value: e && e[r++],
                    done: !e
                };
            }
        };
    }
    throw new TypeError(_typeof(e) + " is not iterable");
}
function _slicedToArray(r, e) {
    return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (null != t) {
        var e, n, i, u, a = [], f = !0, o = !1;
        try {
            if (i = (t = t.call(r)).next, 0 === l) {
                if (Object(t) !== t) return;
                f = !1;
            } else for(; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
        } catch (r) {
            o = !0, n = r;
        } finally{
            try {
                if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
            } finally{
                if (o) throw n;
            }
        }
        return a;
    }
}
function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
}
function _createForOfIteratorHelper(r, e) {
    var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (!t) {
        if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
            t && (r = t);
            var _n = 0, F = function F() {};
            return {
                s: F,
                n: function n() {
                    return _n >= r.length ? {
                        done: !0
                    } : {
                        done: !1,
                        value: r[_n++]
                    };
                },
                e: function e(r) {
                    throw r;
                },
                f: F
            };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var o, a = !0, u = !1;
    return {
        s: function s() {
            t = t.call(r);
        },
        n: function n() {
            var r = t.next();
            return a = r.done, r;
        },
        e: function e(r) {
            u = !0, o = r;
        },
        f: function f() {
            try {
                a || null == t.return || t.return();
            } finally{
                if (u) throw o;
            }
        }
    };
}
function _regenerator() {
    var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
        var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype);
        return _regeneratorDefine2(u, "_invoke", function(r, n, o) {
            var i, c, u, f = 0, p = o || [], y = !1, G = {
                p: 0,
                n: 0,
                v: e,
                a: d,
                f: d.bind(e, 4),
                d: function d(t, r) {
                    return i = t, c = 0, u = e, G.n = r, a;
                }
            };
            function d(r, n) {
                for(c = r, u = n, t = 0; !y && f && !o && t < p.length; t++){
                    var o, i = p[t], d = G.p, l = i[2];
                    r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
                }
                if (o || r > 1) return a;
                throw y = !0, n;
            }
            return function(o, p, l) {
                if (f > 1) throw TypeError("Generator is already running");
                for(y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;){
                    i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
                    try {
                        if (f = 2, i) {
                            if (c || (o = "next"), t = i[o]) {
                                if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                                if (!t.done) return t;
                                u = t.value, c < 2 && (c = 0);
                            } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                            i = e;
                        } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
                    } catch (t) {
                        i = e, c = 1, u = t;
                    } finally{
                        f = 1;
                    }
                }
                return {
                    value: t,
                    done: y
                };
            };
        }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function() {
        return this;
    }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function() {
        return this;
    }), _regeneratorDefine2(u, "toString", function() {
        return "[object Generator]";
    }), (_regenerator = function _regenerator() {
        return {
            w: i,
            m: f
        };
    })();
}
function _regeneratorDefine2(e, r, n, t) {
    var i = Object.defineProperty;
    try {
        i({}, "", {});
    } catch (e) {
        i = 0;
    }
    _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) {
        function o(r, n) {
            _regeneratorDefine2(e, r, function(e) {
                return this._invoke(r, n, e);
            });
        }
        r ? i ? i(e, r, {
            value: n,
            enumerable: !t,
            configurable: !t,
            writable: !t
        }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine2(e, r, n, t);
}
function _toConsumableArray(r) {
    return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray(r, a) {
    if (r) {
        if ("string" == typeof r) return _arrayLikeToArray(r, a);
        var t = ({}).toString.call(r).slice(8, -1);
        return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
}
function _iterableToArray(r) {
    if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _arrayWithoutHoles(r) {
    if (Array.isArray(r)) return _arrayLikeToArray(r);
}
function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for(var e = 0, n = Array(a); e < a; e++)n[e] = r[e];
    return n;
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
        var i = n[a](c), u = i.value;
    } catch (n) {
        return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
    return function() {
        var t = this, e = arguments;
        return new Promise(function(r, o) {
            var a = n.apply(t, e);
            function _next(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
            }
            function _throw(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
            }
            _next(void 0);
        });
    };
}
function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
    for(var t = 0; t < r.length; t++){
        var o = r[t];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
}
function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e;
}
function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[r] = t, e;
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
var AssembledTransaction = exports.AssembledTransaction = function() {
    function AssembledTransaction(options) {
        var _this = this, _this$options$simulat;
        _classCallCheck(this, AssembledTransaction);
        _defineProperty(this, "simulate", _asyncToGenerator(_regenerator().m(function _callee() {
            var _ref2, restore, account, result, _this$options$fee, _this$options$args, _this$options$timeout, contract, _args = arguments;
            return _regenerator().w(function(_context) {
                while(1)switch(_context.n){
                    case 0:
                        _ref2 = _args.length > 0 && _args[0] !== undefined ? _args[0] : {}, restore = _ref2.restore;
                        if (_this.built) {
                            _context.n = 2;
                            break;
                        }
                        if (_this.raw) {
                            _context.n = 1;
                            break;
                        }
                        throw new Error("Transaction has not yet been assembled; " + "call `AssembledTransaction.build` first.");
                    case 1:
                        _this.built = _this.raw.build();
                    case 2:
                        restore = restore !== null && restore !== void 0 ? restore : _this.options.restore;
                        delete _this.simulationResult;
                        delete _this.simulationTransactionData;
                        _context.n = 3;
                        return _this.server.simulateTransaction(_this.built);
                    case 3:
                        _this.simulation = _context.v;
                        if (!(restore && _api.Api.isSimulationRestore(_this.simulation))) {
                            _context.n = 8;
                            break;
                        }
                        _context.n = 4;
                        return (0, _utils.getAccount)(_this.options, _this.server);
                    case 4:
                        account = _context.v;
                        _context.n = 5;
                        return _this.restoreFootprint(_this.simulation.restorePreamble, account);
                    case 5:
                        result = _context.v;
                        if (!(result.status === _api.Api.GetTransactionStatus.SUCCESS)) {
                            _context.n = 7;
                            break;
                        }
                        contract = new _stellarBase.Contract(_this.options.contractId);
                        _this.raw = new _stellarBase.TransactionBuilder(account, {
                            fee: (_this$options$fee = _this.options.fee) !== null && _this$options$fee !== void 0 ? _this$options$fee : _stellarBase.BASE_FEE,
                            networkPassphrase: _this.options.networkPassphrase
                        }).addOperation(contract.call.apply(contract, [
                            _this.options.method
                        ].concat(_toConsumableArray((_this$options$args = _this.options.args) !== null && _this$options$args !== void 0 ? _this$options$args : [])))).setTimeout((_this$options$timeout = _this.options.timeoutInSeconds) !== null && _this$options$timeout !== void 0 ? _this$options$timeout : _types.DEFAULT_TIMEOUT);
                        _context.n = 6;
                        return _this.simulate();
                    case 6:
                        return _context.a(2, _this);
                    case 7:
                        throw new AssembledTransaction.Errors.RestorationFailure("Automatic restore failed! You set 'restore: true' but the attempted restore did not work. Result:\n".concat(JSON.stringify(result)));
                    case 8:
                        if (_api.Api.isSimulationSuccess(_this.simulation)) {
                            _this.built = (0, _transaction.assembleTransaction)(_this.built, _this.simulation).build();
                        }
                        return _context.a(2, _this);
                }
            }, _callee);
        })));
        _defineProperty(this, "sign", _asyncToGenerator(_regenerator().m(function _callee2() {
            var _this$options$timeout2;
            var _ref4, _ref4$force, force, _ref4$signTransaction, signTransaction, sigsNeeded, timeoutInSeconds, signOpts, _yield$signTransactio, signature, error, _args2 = arguments;
            return _regenerator().w(function(_context2) {
                while(1)switch(_context2.n){
                    case 0:
                        _ref4 = _args2.length > 0 && _args2[0] !== undefined ? _args2[0] : {}, _ref4$force = _ref4.force, force = _ref4$force === void 0 ? false : _ref4$force, _ref4$signTransaction = _ref4.signTransaction, signTransaction = _ref4$signTransaction === void 0 ? _this.options.signTransaction : _ref4$signTransaction;
                        if (_this.built) {
                            _context2.n = 1;
                            break;
                        }
                        throw new Error("Transaction has not yet been simulated");
                    case 1:
                        if (!(!force && _this.isReadCall)) {
                            _context2.n = 2;
                            break;
                        }
                        throw new AssembledTransaction.Errors.NoSignatureNeeded("This is a read call. It requires no signature or sending. " + "Use `force: true` to sign and send anyway.");
                    case 2:
                        if (signTransaction) {
                            _context2.n = 3;
                            break;
                        }
                        throw new AssembledTransaction.Errors.NoSigner("You must provide a signTransaction function, either when calling " + "`signAndSend` or when initializing your Client");
                    case 3:
                        if (_this.options.publicKey) {
                            _context2.n = 4;
                            break;
                        }
                        throw new AssembledTransaction.Errors.FakeAccount("This transaction was constructed using a default account. Provide a valid publicKey in the AssembledTransactionOptions.");
                    case 4:
                        sigsNeeded = _this.needsNonInvokerSigningBy().filter(function(id) {
                            return !id.startsWith("C");
                        });
                        if (!sigsNeeded.length) {
                            _context2.n = 5;
                            break;
                        }
                        throw new AssembledTransaction.Errors.NeedsMoreSignatures("Transaction requires signatures from ".concat(sigsNeeded, ". ") + "See `needsNonInvokerSigningBy` for details.");
                    case 5:
                        timeoutInSeconds = (_this$options$timeout2 = _this.options.timeoutInSeconds) !== null && _this$options$timeout2 !== void 0 ? _this$options$timeout2 : _types.DEFAULT_TIMEOUT;
                        _this.built = _stellarBase.TransactionBuilder.cloneFrom(_this.built, {
                            fee: _this.built.fee,
                            timebounds: undefined,
                            sorobanData: _this.simulationData.transactionData
                        }).setTimeout(timeoutInSeconds).build();
                        signOpts = {
                            networkPassphrase: _this.options.networkPassphrase
                        };
                        if (_this.options.address) signOpts.address = _this.options.address;
                        if (_this.options.submit !== undefined) signOpts.submit = _this.options.submit;
                        if (_this.options.submitUrl) signOpts.submitUrl = _this.options.submitUrl;
                        _context2.n = 6;
                        return signTransaction(_this.built.toXDR(), signOpts);
                    case 6:
                        _yield$signTransactio = _context2.v;
                        signature = _yield$signTransactio.signedTxXdr;
                        error = _yield$signTransactio.error;
                        _this.handleWalletError(error);
                        _this.signed = _stellarBase.TransactionBuilder.fromXDR(signature, _this.options.networkPassphrase);
                    case 7:
                        return _context2.a(2);
                }
            }, _callee2);
        })));
        _defineProperty(this, "signAndSend", _asyncToGenerator(_regenerator().m(function _callee3() {
            var _ref6, _ref6$force, force, _ref6$signTransaction, signTransaction, watcher, originalSubmit, _args3 = arguments;
            return _regenerator().w(function(_context3) {
                while(1)switch(_context3.p = _context3.n){
                    case 0:
                        _ref6 = _args3.length > 0 && _args3[0] !== undefined ? _args3[0] : {}, _ref6$force = _ref6.force, force = _ref6$force === void 0 ? false : _ref6$force, _ref6$signTransaction = _ref6.signTransaction, signTransaction = _ref6$signTransaction === void 0 ? _this.options.signTransaction : _ref6$signTransaction, watcher = _ref6.watcher;
                        if (_this.signed) {
                            _context3.n = 3;
                            break;
                        }
                        originalSubmit = _this.options.submit;
                        if (_this.options.submit) {
                            _this.options.submit = false;
                        }
                        _context3.p = 1;
                        _context3.n = 2;
                        return _this.sign({
                            force: force,
                            signTransaction: signTransaction
                        });
                    case 2:
                        _context3.p = 2;
                        _this.options.submit = originalSubmit;
                        return _context3.f(2);
                    case 3:
                        return _context3.a(2, _this.send(watcher));
                }
            }, _callee3, null, [
                [
                    1,
                    ,
                    2,
                    3
                ]
            ]);
        })));
        _defineProperty(this, "needsNonInvokerSigningBy", function() {
            var _rawInvokeHostFunctio;
            var _ref7 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {}, _ref7$includeAlreadyS = _ref7.includeAlreadySigned, includeAlreadySigned = _ref7$includeAlreadyS === void 0 ? false : _ref7$includeAlreadyS;
            if (!_this.built) {
                throw new Error("Transaction has not yet been simulated");
            }
            if (!("operations" in _this.built)) {
                throw new Error("Unexpected Transaction type; no operations: ".concat(JSON.stringify(_this.built)));
            }
            var rawInvokeHostFunctionOp = _this.built.operations[0];
            return _toConsumableArray(new Set(((_rawInvokeHostFunctio = rawInvokeHostFunctionOp.auth) !== null && _rawInvokeHostFunctio !== void 0 ? _rawInvokeHostFunctio : []).filter(function(entry) {
                return entry.credentials().switch() === _stellarBase.xdr.SorobanCredentialsType.sorobanCredentialsAddress() && (includeAlreadySigned || entry.credentials().address().signature().switch().name === "scvVoid");
            }).map(function(entry) {
                return _stellarBase.Address.fromScAddress(entry.credentials().address().address()).toString();
            })));
        });
        _defineProperty(this, "signAuthEntries", _asyncToGenerator(_regenerator().m(function _callee6() {
            var _rawInvokeHostFunctio2;
            var _ref9, _ref9$expiration, expiration, _ref9$signAuthEntry, signAuthEntry, _ref9$address, address, _ref9$authorizeEntry, authorizeEntry, needsNonInvokerSigningBy, rawInvokeHostFunctionOp, authEntries, _iterator, _step, _loop, _ret, _args7 = arguments, _t5;
            return _regenerator().w(function(_context7) {
                while(1)switch(_context7.p = _context7.n){
                    case 0:
                        _ref9 = _args7.length > 0 && _args7[0] !== undefined ? _args7[0] : {}, _ref9$expiration = _ref9.expiration, expiration = _ref9$expiration === void 0 ? _asyncToGenerator(_regenerator().m(function _callee4() {
                            var _t;
                            return _regenerator().w(function(_context4) {
                                while(1)switch(_context4.n){
                                    case 0:
                                        _context4.n = 1;
                                        return _this.server.getLatestLedger();
                                    case 1:
                                        _t = _context4.v.sequence;
                                        return _context4.a(2, _t + 100);
                                }
                            }, _callee4);
                        }))() : _ref9$expiration, _ref9$signAuthEntry = _ref9.signAuthEntry, signAuthEntry = _ref9$signAuthEntry === void 0 ? _this.options.signAuthEntry : _ref9$signAuthEntry, _ref9$address = _ref9.address, address = _ref9$address === void 0 ? _this.options.publicKey : _ref9$address, _ref9$authorizeEntry = _ref9.authorizeEntry, authorizeEntry = _ref9$authorizeEntry === void 0 ? _stellarBase.authorizeEntry : _ref9$authorizeEntry;
                        if (_this.built) {
                            _context7.n = 1;
                            break;
                        }
                        throw new Error("Transaction has not yet been assembled or simulated");
                    case 1:
                        if (!(authorizeEntry === _stellarBase.authorizeEntry)) {
                            _context7.n = 4;
                            break;
                        }
                        needsNonInvokerSigningBy = _this.needsNonInvokerSigningBy();
                        if (!(needsNonInvokerSigningBy.length === 0)) {
                            _context7.n = 2;
                            break;
                        }
                        throw new AssembledTransaction.Errors.NoUnsignedNonInvokerAuthEntries("No unsigned non-invoker auth entries; maybe you already signed?");
                    case 2:
                        if (!(needsNonInvokerSigningBy.indexOf(address !== null && address !== void 0 ? address : "") === -1)) {
                            _context7.n = 3;
                            break;
                        }
                        throw new AssembledTransaction.Errors.NoSignatureNeeded("No auth entries for public key \"".concat(address, "\""));
                    case 3:
                        if (signAuthEntry) {
                            _context7.n = 4;
                            break;
                        }
                        throw new AssembledTransaction.Errors.NoSigner("You must provide `signAuthEntry` or a custom `authorizeEntry`");
                    case 4:
                        rawInvokeHostFunctionOp = _this.built.operations[0];
                        authEntries = (_rawInvokeHostFunctio2 = rawInvokeHostFunctionOp.auth) !== null && _rawInvokeHostFunctio2 !== void 0 ? _rawInvokeHostFunctio2 : [];
                        _iterator = _createForOfIteratorHelper(authEntries.entries());
                        _context7.p = 5;
                        _loop = _regenerator().m(function _loop() {
                            var _step$value, i, entry, credentials, authEntryAddress, sign, _t2, _t3, _t4;
                            return _regenerator().w(function(_context6) {
                                while(1)switch(_context6.n){
                                    case 0:
                                        _step$value = _slicedToArray(_step.value, 2), i = _step$value[0], entry = _step$value[1];
                                        credentials = _stellarBase.xdr.SorobanCredentials.fromXDR(entry.credentials().toXDR());
                                        if (!(credentials.switch() !== _stellarBase.xdr.SorobanCredentialsType.sorobanCredentialsAddress())) {
                                            _context6.n = 1;
                                            break;
                                        }
                                        return _context6.a(2, 0);
                                    case 1:
                                        authEntryAddress = _stellarBase.Address.fromScAddress(credentials.address().address()).toString();
                                        if (!(authEntryAddress !== address)) {
                                            _context6.n = 2;
                                            break;
                                        }
                                        return _context6.a(2, 0);
                                    case 2:
                                        sign = signAuthEntry !== null && signAuthEntry !== void 0 ? signAuthEntry : Promise.resolve;
                                        _t2 = authorizeEntry;
                                        _t3 = entry;
                                        _t4 = function() {
                                            var _ref1 = _asyncToGenerator(_regenerator().m(function _callee5(preimage) {
                                                var _yield$sign, signedAuthEntry, error;
                                                return _regenerator().w(function(_context5) {
                                                    while(1)switch(_context5.n){
                                                        case 0:
                                                            _context5.n = 1;
                                                            return sign(preimage.toXDR("base64"), {
                                                                address: address
                                                            });
                                                        case 1:
                                                            _yield$sign = _context5.v;
                                                            signedAuthEntry = _yield$sign.signedAuthEntry;
                                                            error = _yield$sign.error;
                                                            _this.handleWalletError(error);
                                                            return _context5.a(2, __TURBOPACK__imported__module__67034__["Buffer"].from(signedAuthEntry, "base64"));
                                                    }
                                                }, _callee5);
                                            }));
                                            return function(_x) {
                                                return _ref1.apply(this, arguments);
                                            };
                                        }();
                                        _context6.n = 3;
                                        return expiration;
                                    case 3:
                                        _context6.n = 4;
                                        return _t2(_t3, _t4, _context6.v, _this.options.networkPassphrase);
                                    case 4:
                                        authEntries[i] = _context6.v;
                                    case 5:
                                        return _context6.a(2);
                                }
                            }, _loop);
                        });
                        _iterator.s();
                    case 6:
                        if ((_step = _iterator.n()).done) {
                            _context7.n = 9;
                            break;
                        }
                        return _context7.d(_regeneratorValues(_loop()), 7);
                    case 7:
                        _ret = _context7.v;
                        if (!(_ret === 0)) {
                            _context7.n = 8;
                            break;
                        }
                        return _context7.a(3, 8);
                    case 8:
                        _context7.n = 6;
                        break;
                    case 9:
                        _context7.n = 11;
                        break;
                    case 10:
                        _context7.p = 10;
                        _t5 = _context7.v;
                        _iterator.e(_t5);
                    case 11:
                        _context7.p = 11;
                        _iterator.f();
                        return _context7.f(11);
                    case 12:
                        return _context7.a(2);
                }
            }, _callee6, null, [
                [
                    5,
                    10,
                    11,
                    12
                ]
            ]);
        })));
        this.options = options;
        this.options.simulate = (_this$options$simulat = this.options.simulate) !== null && _this$options$simulat !== void 0 ? _this$options$simulat : true;
        var _this$options = this.options, server = _this$options.server, allowHttp = _this$options.allowHttp, headers = _this$options.headers, rpcUrl = _this$options.rpcUrl;
        this.server = server !== null && server !== void 0 ? server : new _rpc.Server(rpcUrl, {
            allowHttp: allowHttp,
            headers: headers
        });
    }
    return _createClass(AssembledTransaction, [
        {
            key: "toJSON",
            value: function toJSON() {
                var _this$built;
                return JSON.stringify({
                    method: this.options.method,
                    tx: (_this$built = this.built) === null || _this$built === void 0 ? void 0 : _this$built.toXDR(),
                    simulationResult: {
                        auth: this.simulationData.result.auth.map(function(a) {
                            return a.toXDR("base64");
                        }),
                        retval: this.simulationData.result.retval.toXDR("base64")
                    },
                    simulationTransactionData: this.simulationData.transactionData.toXDR("base64")
                });
            }
        },
        {
            key: "toXDR",
            value: function toXDR() {
                var _this$built2;
                if (!this.built) throw new Error("Transaction has not yet been simulated; " + "call `AssembledTransaction.simulate` first.");
                return (_this$built2 = this.built) === null || _this$built2 === void 0 ? void 0 : _this$built2.toEnvelope().toXDR("base64");
            }
        },
        {
            key: "handleWalletError",
            value: function handleWalletError(error) {
                if (!error) return;
                var message = error.message, code = error.code;
                var fullMessage = "".concat(message).concat(error.ext ? " (".concat(error.ext.join(", "), ")") : "");
                switch(code){
                    case -1:
                        throw new AssembledTransaction.Errors.InternalWalletError(fullMessage);
                    case -2:
                        throw new AssembledTransaction.Errors.ExternalServiceError(fullMessage);
                    case -3:
                        throw new AssembledTransaction.Errors.InvalidClientRequest(fullMessage);
                    case -4:
                        throw new AssembledTransaction.Errors.UserRejected(fullMessage);
                    default:
                        throw new Error("Unhandled error: ".concat(fullMessage));
                }
            }
        },
        {
            key: "simulationData",
            get: function get() {
                var _simulation$result;
                if (this.simulationResult && this.simulationTransactionData) {
                    return {
                        result: this.simulationResult,
                        transactionData: this.simulationTransactionData
                    };
                }
                var simulation = this.simulation;
                if (!simulation) {
                    throw new AssembledTransaction.Errors.NotYetSimulated("Transaction has not yet been simulated");
                }
                if (_api.Api.isSimulationError(simulation)) {
                    throw new AssembledTransaction.Errors.SimulationFailed("Transaction simulation failed: \"".concat(simulation.error, "\""));
                }
                if (_api.Api.isSimulationRestore(simulation)) {
                    throw new AssembledTransaction.Errors.ExpiredState("You need to restore some contract state before you can invoke this method.\n" + "You can set `restore` to true in the method options in order to " + "automatically restore the contract state when needed.");
                }
                this.simulationResult = (_simulation$result = simulation.result) !== null && _simulation$result !== void 0 ? _simulation$result : {
                    auth: [],
                    retval: _stellarBase.xdr.ScVal.scvVoid()
                };
                this.simulationTransactionData = simulation.transactionData.build();
                return {
                    result: this.simulationResult,
                    transactionData: this.simulationTransactionData
                };
            }
        },
        {
            key: "result",
            get: function get() {
                try {
                    if (!this.simulationData.result) {
                        throw new Error("No simulation result!");
                    }
                    return this.options.parseResultXdr(this.simulationData.result.retval);
                } catch (e) {
                    if (!(0, _utils.implementsToString)(e)) throw e;
                    var err = this.parseError(e.toString());
                    if (err) return err;
                    throw e;
                }
            }
        },
        {
            key: "parseError",
            value: function parseError(errorMessage) {
                if (!this.options.errorTypes) return undefined;
                var match = errorMessage.match(_utils.contractErrorPattern);
                if (!match) return undefined;
                var i = parseInt(match[1], 10);
                var err = this.options.errorTypes[i];
                if (!err) return undefined;
                return new _rust_result.Err(err);
            }
        },
        {
            key: "send",
            value: function() {
                var _send = _asyncToGenerator(_regenerator().m(function _callee7(watcher) {
                    var sent;
                    return _regenerator().w(function(_context8) {
                        while(1)switch(_context8.n){
                            case 0:
                                if (this.signed) {
                                    _context8.n = 1;
                                    break;
                                }
                                throw new Error("The transaction has not yet been signed. Run `sign` first, or use `signAndSend` instead.");
                            case 1:
                                _context8.n = 2;
                                return _sent_transaction.SentTransaction.init(this, watcher);
                            case 2:
                                sent = _context8.v;
                                return _context8.a(2, sent);
                        }
                    }, _callee7, this);
                }));
                function send(_x2) {
                    return _send.apply(this, arguments);
                }
                return send;
            }()
        },
        {
            key: "isReadCall",
            get: function get() {
                var authsCount = this.simulationData.result.auth.length;
                var writeLength = this.simulationData.transactionData.resources().footprint().readWrite().length;
                return authsCount === 0 && writeLength === 0;
            }
        },
        {
            key: "restoreFootprint",
            value: function() {
                var _restoreFootprint = _asyncToGenerator(_regenerator().m(function _callee8(restorePreamble, account) {
                    var restoreTx, sentTransaction, _t6;
                    return _regenerator().w(function(_context9) {
                        while(1)switch(_context9.n){
                            case 0:
                                if (this.options.signTransaction) {
                                    _context9.n = 1;
                                    break;
                                }
                                throw new Error("For automatic restore to work you must provide a signTransaction function when initializing your Client");
                            case 1:
                                if (!(account !== null && account !== void 0)) {
                                    _context9.n = 2;
                                    break;
                                }
                                _t6 = account;
                                _context9.n = 4;
                                break;
                            case 2:
                                _context9.n = 3;
                                return (0, _utils.getAccount)(this.options, this.server);
                            case 3:
                                _t6 = _context9.v;
                            case 4:
                                account = _t6;
                                _context9.n = 5;
                                return AssembledTransaction.buildFootprintRestoreTransaction(_objectSpread({}, this.options), restorePreamble.transactionData, account, restorePreamble.minResourceFee);
                            case 5:
                                restoreTx = _context9.v;
                                _context9.n = 6;
                                return restoreTx.signAndSend();
                            case 6:
                                sentTransaction = _context9.v;
                                if (sentTransaction.getTransactionResponse) {
                                    _context9.n = 7;
                                    break;
                                }
                                throw new AssembledTransaction.Errors.RestorationFailure("The attempt at automatic restore failed. \n".concat(JSON.stringify(sentTransaction)));
                            case 7:
                                return _context9.a(2, sentTransaction.getTransactionResponse);
                        }
                    }, _callee8, this);
                }));
                function restoreFootprint(_x3, _x4) {
                    return _restoreFootprint.apply(this, arguments);
                }
                return restoreFootprint;
            }()
        }
    ], [
        {
            key: "fromJSON",
            value: function fromJSON(options, _ref10) {
                var tx = _ref10.tx, simulationResult = _ref10.simulationResult, simulationTransactionData = _ref10.simulationTransactionData;
                var txn = new AssembledTransaction(options);
                txn.built = _stellarBase.TransactionBuilder.fromXDR(tx, options.networkPassphrase);
                txn.simulationResult = {
                    auth: simulationResult.auth.map(function(a) {
                        return _stellarBase.xdr.SorobanAuthorizationEntry.fromXDR(a, "base64");
                    }),
                    retval: _stellarBase.xdr.ScVal.fromXDR(simulationResult.retval, "base64")
                };
                txn.simulationTransactionData = _stellarBase.xdr.SorobanTransactionData.fromXDR(simulationTransactionData, "base64");
                return txn;
            }
        },
        {
            key: "fromXDR",
            value: function fromXDR(options, encodedXDR, spec) {
                var _operation$func;
                var envelope = _stellarBase.xdr.TransactionEnvelope.fromXDR(encodedXDR, "base64");
                var built = _stellarBase.TransactionBuilder.fromXDR(envelope, options.networkPassphrase);
                var operation = built.operations[0];
                if (!(operation !== null && operation !== void 0 && (_operation$func = operation.func) !== null && _operation$func !== void 0 && _operation$func.value) || typeof operation.func.value !== "function") {
                    throw new Error("Could not extract the method from the transaction envelope.");
                }
                var invokeContractArgs = operation.func.value();
                if (!(invokeContractArgs !== null && invokeContractArgs !== void 0 && invokeContractArgs.functionName)) {
                    throw new Error("Could not extract the method name from the transaction envelope.");
                }
                var method = invokeContractArgs.functionName().toString("utf-8");
                var txn = new AssembledTransaction(_objectSpread(_objectSpread({}, options), {}, {
                    method: method,
                    parseResultXdr: function parseResultXdr(result) {
                        return spec.funcResToNative(method, result);
                    }
                }));
                txn.built = built;
                return txn;
            }
        },
        {
            key: "build",
            value: function build(options) {
                var _options$args;
                var contract = new _stellarBase.Contract(options.contractId);
                return AssembledTransaction.buildWithOp(contract.call.apply(contract, [
                    options.method
                ].concat(_toConsumableArray((_options$args = options.args) !== null && _options$args !== void 0 ? _options$args : []))), options);
            }
        },
        {
            key: "buildWithOp",
            value: function() {
                var _buildWithOp = _asyncToGenerator(_regenerator().m(function _callee9(operation, options) {
                    var _options$fee, _options$timeoutInSec;
                    var tx, account;
                    return _regenerator().w(function(_context0) {
                        while(1)switch(_context0.n){
                            case 0:
                                tx = new AssembledTransaction(options);
                                _context0.n = 1;
                                return (0, _utils.getAccount)(options, tx.server);
                            case 1:
                                account = _context0.v;
                                tx.raw = new _stellarBase.TransactionBuilder(account, {
                                    fee: (_options$fee = options.fee) !== null && _options$fee !== void 0 ? _options$fee : _stellarBase.BASE_FEE,
                                    networkPassphrase: options.networkPassphrase
                                }).setTimeout((_options$timeoutInSec = options.timeoutInSeconds) !== null && _options$timeoutInSec !== void 0 ? _options$timeoutInSec : _types.DEFAULT_TIMEOUT).addOperation(operation);
                                if (!options.simulate) {
                                    _context0.n = 2;
                                    break;
                                }
                                _context0.n = 2;
                                return tx.simulate();
                            case 2:
                                return _context0.a(2, tx);
                        }
                    }, _callee9);
                }));
                function buildWithOp(_x5, _x6) {
                    return _buildWithOp.apply(this, arguments);
                }
                return buildWithOp;
            }()
        },
        {
            key: "buildFootprintRestoreTransaction",
            value: function() {
                var _buildFootprintRestoreTransaction = _asyncToGenerator(_regenerator().m(function _callee0(options, sorobanData, account, fee) {
                    var _options$timeoutInSec2;
                    var tx;
                    return _regenerator().w(function(_context1) {
                        while(1)switch(_context1.n){
                            case 0:
                                tx = new AssembledTransaction(options);
                                tx.raw = new _stellarBase.TransactionBuilder(account, {
                                    fee: fee,
                                    networkPassphrase: options.networkPassphrase
                                }).setSorobanData(sorobanData instanceof _stellarBase.SorobanDataBuilder ? sorobanData.build() : sorobanData).addOperation(_stellarBase.Operation.restoreFootprint({})).setTimeout((_options$timeoutInSec2 = options.timeoutInSeconds) !== null && _options$timeoutInSec2 !== void 0 ? _options$timeoutInSec2 : _types.DEFAULT_TIMEOUT);
                                _context1.n = 1;
                                return tx.simulate({
                                    restore: false
                                });
                            case 1:
                                return _context1.a(2, tx);
                        }
                    }, _callee0);
                }));
                function buildFootprintRestoreTransaction(_x7, _x8, _x9, _x0) {
                    return _buildFootprintRestoreTransaction.apply(this, arguments);
                }
                return buildFootprintRestoreTransaction;
            }()
        }
    ]);
}();
_defineProperty(AssembledTransaction, "Errors", {
    ExpiredState: _errors.ExpiredStateError,
    RestorationFailure: _errors.RestoreFailureError,
    NeedsMoreSignatures: _errors.NeedsMoreSignaturesError,
    NoSignatureNeeded: _errors.NoSignatureNeededError,
    NoUnsignedNonInvokerAuthEntries: _errors.NoUnsignedNonInvokerAuthEntriesError,
    NoSigner: _errors.NoSignerError,
    NotYetSimulated: _errors.NotYetSimulatedError,
    FakeAccount: _errors.FakeAccountError,
    SimulationFailed: _errors.SimulationFailedError,
    InternalWalletError: _errors.InternalWalletError,
    ExternalServiceError: _errors.ExternalServiceError,
    InvalidClientRequest: _errors.InvalidClientRequestError,
    UserRejected: _errors.UserRejectedError
});
}),92009,((__turbopack_context__, module, exports) => {


var __TURBOPACK__imported__module__67034__ = /*#__PURE__*/ __turbopack_context__.i(67034);
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.basicNodeSigner = void 0;
var _stellarBase = __turbopack_context__.r(14737);
function _regenerator() {
    var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
        var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype);
        return _regeneratorDefine2(u, "_invoke", function(r, n, o) {
            var i, c, u, f = 0, p = o || [], y = !1, G = {
                p: 0,
                n: 0,
                v: e,
                a: d,
                f: d.bind(e, 4),
                d: function d(t, r) {
                    return i = t, c = 0, u = e, G.n = r, a;
                }
            };
            function d(r, n) {
                for(c = r, u = n, t = 0; !y && f && !o && t < p.length; t++){
                    var o, i = p[t], d = G.p, l = i[2];
                    r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
                }
                if (o || r > 1) return a;
                throw y = !0, n;
            }
            return function(o, p, l) {
                if (f > 1) throw TypeError("Generator is already running");
                for(y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;){
                    i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
                    try {
                        if (f = 2, i) {
                            if (c || (o = "next"), t = i[o]) {
                                if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                                if (!t.done) return t;
                                u = t.value, c < 2 && (c = 0);
                            } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                            i = e;
                        } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
                    } catch (t) {
                        i = e, c = 1, u = t;
                    } finally{
                        f = 1;
                    }
                }
                return {
                    value: t,
                    done: y
                };
            };
        }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function() {
        return this;
    }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function() {
        return this;
    }), _regeneratorDefine2(u, "toString", function() {
        return "[object Generator]";
    }), (_regenerator = function _regenerator() {
        return {
            w: i,
            m: f
        };
    })();
}
function _regeneratorDefine2(e, r, n, t) {
    var i = Object.defineProperty;
    try {
        i({}, "", {});
    } catch (e) {
        i = 0;
    }
    _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) {
        function o(r, n) {
            _regeneratorDefine2(e, r, function(e) {
                return this._invoke(r, n, e);
            });
        }
        r ? i ? i(e, r, {
            value: n,
            enumerable: !t,
            configurable: !t,
            writable: !t
        }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine2(e, r, n, t);
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
        var i = n[a](c), u = i.value;
    } catch (n) {
        return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
    return function() {
        var t = this, e = arguments;
        return new Promise(function(r, o) {
            var a = n.apply(t, e);
            function _next(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
            }
            function _throw(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
            }
            _next(void 0);
        });
    };
}
var basicNodeSigner = exports.basicNodeSigner = function basicNodeSigner(keypair, networkPassphrase) {
    return {
        signTransaction: function() {
            var _signTransaction = _asyncToGenerator(_regenerator().m(function _callee(xdr, opts) {
                var t;
                return _regenerator().w(function(_context) {
                    while(1)switch(_context.n){
                        case 0:
                            t = _stellarBase.TransactionBuilder.fromXDR(xdr, (opts === null || opts === void 0 ? void 0 : opts.networkPassphrase) || networkPassphrase);
                            t.sign(keypair);
                            return _context.a(2, {
                                signedTxXdr: t.toXDR(),
                                signerAddress: keypair.publicKey()
                            });
                    }
                }, _callee);
            }));
            function signTransaction(_x, _x2) {
                return _signTransaction.apply(this, arguments);
            }
            return signTransaction;
        }(),
        signAuthEntry: function() {
            var _signAuthEntry = _asyncToGenerator(_regenerator().m(function _callee2(authEntry) {
                var signedAuthEntry;
                return _regenerator().w(function(_context2) {
                    while(1)switch(_context2.n){
                        case 0:
                            signedAuthEntry = keypair.sign((0, _stellarBase.hash)(__TURBOPACK__imported__module__67034__["Buffer"].from(authEntry, "base64"))).toString("base64");
                            return _context2.a(2, {
                                signedAuthEntry: signedAuthEntry,
                                signerAddress: keypair.publicKey()
                            });
                    }
                }, _callee2);
            }));
            function signAuthEntry(_x3) {
                return _signAuthEntry.apply(this, arguments);
            }
            return signAuthEntry;
        }()
    };
};
}),88748,((__turbopack_context__, module, exports) => {


var __TURBOPACK__imported__module__67034__ = /*#__PURE__*/ __turbopack_context__.i(67034);
"use strict";
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.Client = void 0;
var _stellarBase = __turbopack_context__.r(14737);
var _spec = __turbopack_context__.r(32186);
var _rpc = __turbopack_context__.r(5300);
var _assembled_transaction = __turbopack_context__.r(47090);
var _utils = __turbopack_context__.r(42739);
var _excluded = [
    "method"
], _excluded2 = [
    "wasmHash",
    "salt",
    "format",
    "fee",
    "timeoutInSeconds",
    "simulate"
];
function _regenerator() {
    var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
        var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype);
        return _regeneratorDefine2(u, "_invoke", function(r, n, o) {
            var i, c, u, f = 0, p = o || [], y = !1, G = {
                p: 0,
                n: 0,
                v: e,
                a: d,
                f: d.bind(e, 4),
                d: function d(t, r) {
                    return i = t, c = 0, u = e, G.n = r, a;
                }
            };
            function d(r, n) {
                for(c = r, u = n, t = 0; !y && f && !o && t < p.length; t++){
                    var o, i = p[t], d = G.p, l = i[2];
                    r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
                }
                if (o || r > 1) return a;
                throw y = !0, n;
            }
            return function(o, p, l) {
                if (f > 1) throw TypeError("Generator is already running");
                for(y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;){
                    i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
                    try {
                        if (f = 2, i) {
                            if (c || (o = "next"), t = i[o]) {
                                if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                                if (!t.done) return t;
                                u = t.value, c < 2 && (c = 0);
                            } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                            i = e;
                        } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
                    } catch (t) {
                        i = e, c = 1, u = t;
                    } finally{
                        f = 1;
                    }
                }
                return {
                    value: t,
                    done: y
                };
            };
        }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function() {
        return this;
    }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function() {
        return this;
    }), _regeneratorDefine2(u, "toString", function() {
        return "[object Generator]";
    }), (_regenerator = function _regenerator() {
        return {
            w: i,
            m: f
        };
    })();
}
function _regeneratorDefine2(e, r, n, t) {
    var i = Object.defineProperty;
    try {
        i({}, "", {});
    } catch (e) {
        i = 0;
    }
    _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) {
        function o(r, n) {
            _regeneratorDefine2(e, r, function(e) {
                return this._invoke(r, n, e);
            });
        }
        r ? i ? i(e, r, {
            value: n,
            enumerable: !t,
            configurable: !t,
            writable: !t
        }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine2(e, r, n, t);
}
function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
function _objectWithoutProperties(e, t) {
    if (null == e) return {};
    var o, r, i = _objectWithoutPropertiesLoose(e, t);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        for(r = 0; r < n.length; r++)o = n[r], -1 === t.indexOf(o) && ({}).propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
    }
    return i;
}
function _objectWithoutPropertiesLoose(r, e) {
    if (null == r) return {};
    var t = {};
    for(var n in r)if (({}).hasOwnProperty.call(r, n)) {
        if (-1 !== e.indexOf(n)) continue;
        t[n] = r[n];
    }
    return t;
}
function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
    for(var t = 0; t < r.length; t++){
        var o = r[t];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
}
function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e;
}
function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[r] = t, e;
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
        var i = n[a](c), u = i.value;
    } catch (n) {
        return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
    return function() {
        var t = this, e = arguments;
        return new Promise(function(r, o) {
            var a = n.apply(t, e);
            function _next(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
            }
            function _throw(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
            }
            _next(void 0);
        });
    };
}
var CONSTRUCTOR_FUNC = "__constructor";
function specFromWasmHash(_x, _x2) {
    return _specFromWasmHash.apply(this, arguments);
}
function _specFromWasmHash() {
    _specFromWasmHash = _asyncToGenerator(_regenerator().m(function _callee5(wasmHash, options) {
        var format, rpcUrl, allowHttp, headers, serverOpts, server, wasm, _args5 = arguments;
        return _regenerator().w(function(_context5) {
            while(1)switch(_context5.n){
                case 0:
                    format = _args5.length > 2 && _args5[2] !== undefined ? _args5[2] : "hex";
                    if (!(!options || !options.rpcUrl)) {
                        _context5.n = 1;
                        break;
                    }
                    throw new TypeError("options must contain rpcUrl");
                case 1:
                    rpcUrl = options.rpcUrl, allowHttp = options.allowHttp, headers = options.headers;
                    serverOpts = {
                        allowHttp: allowHttp,
                        headers: headers
                    };
                    server = new _rpc.Server(rpcUrl, serverOpts);
                    _context5.n = 2;
                    return server.getContractWasmByHash(wasmHash, format);
                case 2:
                    wasm = _context5.v;
                    return _context5.a(2, _spec.Spec.fromWasm(wasm));
            }
        }, _callee5);
    }));
    return _specFromWasmHash.apply(this, arguments);
}
var Client = exports.Client = function() {
    function Client(spec, options) {
        var _this = this;
        _classCallCheck(this, Client);
        _defineProperty(this, "txFromJSON", function(json) {
            var _JSON$parse = JSON.parse(json), method = _JSON$parse.method, tx = _objectWithoutProperties(_JSON$parse, _excluded);
            return _assembled_transaction.AssembledTransaction.fromJSON(_objectSpread(_objectSpread({}, _this.options), {}, {
                method: method,
                parseResultXdr: function parseResultXdr(result) {
                    return _this.spec.funcResToNative(method, result);
                }
            }), tx);
        });
        _defineProperty(this, "txFromXDR", function(xdrBase64) {
            return _assembled_transaction.AssembledTransaction.fromXDR(_this.options, xdrBase64, _this.spec);
        });
        this.spec = spec;
        this.options = options;
        if (options.server === undefined) {
            var allowHttp = options.allowHttp, headers = options.headers;
            options.server = new _rpc.Server(options.rpcUrl, {
                allowHttp: allowHttp,
                headers: headers
            });
        }
        this.spec.funcs().forEach(function(xdrFn) {
            var method = xdrFn.name().toString();
            if (method === CONSTRUCTOR_FUNC) {
                return;
            }
            var assembleTransaction = function assembleTransaction(args, methodOptions) {
                return _assembled_transaction.AssembledTransaction.build(_objectSpread(_objectSpread(_objectSpread({
                    method: method,
                    args: args && spec.funcArgsToScVals(method, args)
                }, options), methodOptions), {}, {
                    errorTypes: spec.errorCases().reduce(function(acc, curr) {
                        return _objectSpread(_objectSpread({}, acc), {}, _defineProperty({}, curr.value(), {
                            message: curr.doc().toString()
                        }));
                    }, {}),
                    parseResultXdr: function parseResultXdr(result) {
                        return spec.funcResToNative(method, result);
                    }
                }));
            };
            _this[(0, _utils.sanitizeIdentifier)(method)] = spec.getFunc(method).inputs().length === 0 ? function(opts) {
                return assembleTransaction(undefined, opts);
            } : assembleTransaction;
        });
    }
    return _createClass(Client, null, [
        {
            key: "deploy",
            value: function() {
                var _deploy = _asyncToGenerator(_regenerator().m(function _callee(args, options) {
                    var wasmHash, salt, format, fee, timeoutInSeconds, simulate, clientOptions, spec, operation;
                    return _regenerator().w(function(_context) {
                        while(1)switch(_context.n){
                            case 0:
                                wasmHash = options.wasmHash, salt = options.salt, format = options.format, fee = options.fee, timeoutInSeconds = options.timeoutInSeconds, simulate = options.simulate, clientOptions = _objectWithoutProperties(options, _excluded2);
                                _context.n = 1;
                                return specFromWasmHash(wasmHash, clientOptions, format);
                            case 1:
                                spec = _context.v;
                                operation = _stellarBase.Operation.createCustomContract({
                                    address: new _stellarBase.Address(options.address || options.publicKey),
                                    wasmHash: typeof wasmHash === "string" ? __TURBOPACK__imported__module__67034__["Buffer"].from(wasmHash, format !== null && format !== void 0 ? format : "hex") : wasmHash,
                                    salt: salt,
                                    constructorArgs: args ? spec.funcArgsToScVals(CONSTRUCTOR_FUNC, args) : []
                                });
                                return _context.a(2, _assembled_transaction.AssembledTransaction.buildWithOp(operation, _objectSpread(_objectSpread({
                                    fee: fee,
                                    timeoutInSeconds: timeoutInSeconds,
                                    simulate: simulate
                                }, clientOptions), {}, {
                                    contractId: "ignored",
                                    method: CONSTRUCTOR_FUNC,
                                    parseResultXdr: function parseResultXdr(result) {
                                        return new Client(spec, _objectSpread(_objectSpread({}, clientOptions), {}, {
                                            contractId: _stellarBase.Address.fromScVal(result).toString()
                                        }));
                                    }
                                })));
                        }
                    }, _callee);
                }));
                function deploy(_x3, _x4) {
                    return _deploy.apply(this, arguments);
                }
                return deploy;
            }()
        },
        {
            key: "fromWasmHash",
            value: function() {
                var _fromWasmHash = _asyncToGenerator(_regenerator().m(function _callee2(wasmHash, options) {
                    var _options$server;
                    var format, rpcUrl, allowHttp, headers, server, wasm, _args2 = arguments;
                    return _regenerator().w(function(_context2) {
                        while(1)switch(_context2.n){
                            case 0:
                                format = _args2.length > 2 && _args2[2] !== undefined ? _args2[2] : "hex";
                                if (!(!options || !options.rpcUrl)) {
                                    _context2.n = 1;
                                    break;
                                }
                                throw new TypeError("options must contain rpcUrl");
                            case 1:
                                rpcUrl = options.rpcUrl, allowHttp = options.allowHttp, headers = options.headers;
                                server = (_options$server = options.server) !== null && _options$server !== void 0 ? _options$server : new _rpc.Server(rpcUrl, {
                                    allowHttp: allowHttp,
                                    headers: headers
                                });
                                _context2.n = 2;
                                return server.getContractWasmByHash(wasmHash, format);
                            case 2:
                                wasm = _context2.v;
                                return _context2.a(2, Client.fromWasm(wasm, options));
                        }
                    }, _callee2);
                }));
                function fromWasmHash(_x5, _x6) {
                    return _fromWasmHash.apply(this, arguments);
                }
                return fromWasmHash;
            }()
        },
        {
            key: "fromWasm",
            value: function() {
                var _fromWasm = _asyncToGenerator(_regenerator().m(function _callee3(wasm, options) {
                    var spec;
                    return _regenerator().w(function(_context3) {
                        while(1)switch(_context3.n){
                            case 0:
                                _context3.n = 1;
                                return _spec.Spec.fromWasm(wasm);
                            case 1:
                                spec = _context3.v;
                                return _context3.a(2, new Client(spec, options));
                        }
                    }, _callee3);
                }));
                function fromWasm(_x7, _x8) {
                    return _fromWasm.apply(this, arguments);
                }
                return fromWasm;
            }()
        },
        {
            key: "from",
            value: function() {
                var _from = _asyncToGenerator(_regenerator().m(function _callee4(options) {
                    var rpcUrl, contractId, allowHttp, headers, server, wasm;
                    return _regenerator().w(function(_context4) {
                        while(1)switch(_context4.n){
                            case 0:
                                if (!(!options || !options.rpcUrl || !options.contractId)) {
                                    _context4.n = 1;
                                    break;
                                }
                                throw new TypeError("options must contain rpcUrl and contractId");
                            case 1:
                                rpcUrl = options.rpcUrl, contractId = options.contractId, allowHttp = options.allowHttp, headers = options.headers;
                                server = new _rpc.Server(rpcUrl, {
                                    allowHttp: allowHttp,
                                    headers: headers
                                });
                                _context4.n = 2;
                                return server.getContractWasmByContractId(contractId);
                            case 2:
                                wasm = _context4.v;
                                return _context4.a(2, Client.fromWasm(wasm, options));
                        }
                    }, _callee4);
                }));
                function from(_x9) {
                    return _from.apply(this, arguments);
                }
                return from;
            }()
        }
    ]);
}();
}),33065,((__turbopack_context__, module, exports) => {


function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.UserRejectedError = exports.SimulationFailedError = exports.RestoreFailureError = exports.NotYetSimulatedError = exports.NoUnsignedNonInvokerAuthEntriesError = exports.NoSignerError = exports.NoSignatureNeededError = exports.NeedsMoreSignaturesError = exports.InvalidClientRequestError = exports.InternalWalletError = exports.FakeAccountError = exports.ExternalServiceError = exports.ExpiredStateError = void 0;
function _defineProperties(e, r) {
    for(var t = 0; t < r.length; t++){
        var o = r[t];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
}
function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e;
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _callSuper(t, o, e) {
    return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
}
function _possibleConstructorReturn(t, e) {
    if (e && ("object" == _typeof(e) || "function" == typeof e)) return e;
    if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized(t);
}
function _assertThisInitialized(e) {
    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e;
}
function _inherits(t, e) {
    if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
    t.prototype = Object.create(e && e.prototype, {
        constructor: {
            value: t,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(t, "prototype", {
        writable: !1
    }), e && _setPrototypeOf(t, e);
}
function _wrapNativeSuper(t) {
    var r = "function" == typeof Map ? new Map() : void 0;
    return _wrapNativeSuper = function _wrapNativeSuper(t) {
        if (null === t || !_isNativeFunction(t)) return t;
        if ("function" != typeof t) throw new TypeError("Super expression must either be null or a function");
        if (void 0 !== r) {
            if (r.has(t)) return r.get(t);
            r.set(t, Wrapper);
        }
        function Wrapper() {
            return _construct(t, arguments, _getPrototypeOf(this).constructor);
        }
        return Wrapper.prototype = Object.create(t.prototype, {
            constructor: {
                value: Wrapper,
                enumerable: !1,
                writable: !0,
                configurable: !0
            }
        }), _setPrototypeOf(Wrapper, t);
    }, _wrapNativeSuper(t);
}
function _construct(t, e, r) {
    if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
    var o = [
        null
    ];
    o.push.apply(o, e);
    var p = new (t.bind.apply(t, o))();
    return r && _setPrototypeOf(p, r.prototype), p;
}
function _isNativeReflectConstruct() {
    try {
        var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (t) {}
    return (_isNativeReflectConstruct = function _isNativeReflectConstruct() {
        return !!t;
    })();
}
function _isNativeFunction(t) {
    try {
        return -1 !== Function.toString.call(t).indexOf("[native code]");
    } catch (n) {
        return "function" == typeof t;
    }
}
function _setPrototypeOf(t, e) {
    return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
        return t.__proto__ = e, t;
    }, _setPrototypeOf(t, e);
}
function _getPrototypeOf(t) {
    return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
        return t.__proto__ || Object.getPrototypeOf(t);
    }, _getPrototypeOf(t);
}
var ExpiredStateError = exports.ExpiredStateError = function(_Error) {
    function ExpiredStateError() {
        _classCallCheck(this, ExpiredStateError);
        return _callSuper(this, ExpiredStateError, arguments);
    }
    _inherits(ExpiredStateError, _Error);
    return _createClass(ExpiredStateError);
}(_wrapNativeSuper(Error));
var RestoreFailureError = exports.RestoreFailureError = function(_Error2) {
    function RestoreFailureError() {
        _classCallCheck(this, RestoreFailureError);
        return _callSuper(this, RestoreFailureError, arguments);
    }
    _inherits(RestoreFailureError, _Error2);
    return _createClass(RestoreFailureError);
}(_wrapNativeSuper(Error));
var NeedsMoreSignaturesError = exports.NeedsMoreSignaturesError = function(_Error3) {
    function NeedsMoreSignaturesError() {
        _classCallCheck(this, NeedsMoreSignaturesError);
        return _callSuper(this, NeedsMoreSignaturesError, arguments);
    }
    _inherits(NeedsMoreSignaturesError, _Error3);
    return _createClass(NeedsMoreSignaturesError);
}(_wrapNativeSuper(Error));
var NoSignatureNeededError = exports.NoSignatureNeededError = function(_Error4) {
    function NoSignatureNeededError() {
        _classCallCheck(this, NoSignatureNeededError);
        return _callSuper(this, NoSignatureNeededError, arguments);
    }
    _inherits(NoSignatureNeededError, _Error4);
    return _createClass(NoSignatureNeededError);
}(_wrapNativeSuper(Error));
var NoUnsignedNonInvokerAuthEntriesError = exports.NoUnsignedNonInvokerAuthEntriesError = function(_Error5) {
    function NoUnsignedNonInvokerAuthEntriesError() {
        _classCallCheck(this, NoUnsignedNonInvokerAuthEntriesError);
        return _callSuper(this, NoUnsignedNonInvokerAuthEntriesError, arguments);
    }
    _inherits(NoUnsignedNonInvokerAuthEntriesError, _Error5);
    return _createClass(NoUnsignedNonInvokerAuthEntriesError);
}(_wrapNativeSuper(Error));
var NoSignerError = exports.NoSignerError = function(_Error6) {
    function NoSignerError() {
        _classCallCheck(this, NoSignerError);
        return _callSuper(this, NoSignerError, arguments);
    }
    _inherits(NoSignerError, _Error6);
    return _createClass(NoSignerError);
}(_wrapNativeSuper(Error));
var NotYetSimulatedError = exports.NotYetSimulatedError = function(_Error7) {
    function NotYetSimulatedError() {
        _classCallCheck(this, NotYetSimulatedError);
        return _callSuper(this, NotYetSimulatedError, arguments);
    }
    _inherits(NotYetSimulatedError, _Error7);
    return _createClass(NotYetSimulatedError);
}(_wrapNativeSuper(Error));
var FakeAccountError = exports.FakeAccountError = function(_Error8) {
    function FakeAccountError() {
        _classCallCheck(this, FakeAccountError);
        return _callSuper(this, FakeAccountError, arguments);
    }
    _inherits(FakeAccountError, _Error8);
    return _createClass(FakeAccountError);
}(_wrapNativeSuper(Error));
var SimulationFailedError = exports.SimulationFailedError = function(_Error9) {
    function SimulationFailedError() {
        _classCallCheck(this, SimulationFailedError);
        return _callSuper(this, SimulationFailedError, arguments);
    }
    _inherits(SimulationFailedError, _Error9);
    return _createClass(SimulationFailedError);
}(_wrapNativeSuper(Error));
var InternalWalletError = exports.InternalWalletError = function(_Error0) {
    function InternalWalletError() {
        _classCallCheck(this, InternalWalletError);
        return _callSuper(this, InternalWalletError, arguments);
    }
    _inherits(InternalWalletError, _Error0);
    return _createClass(InternalWalletError);
}(_wrapNativeSuper(Error));
var ExternalServiceError = exports.ExternalServiceError = function(_Error1) {
    function ExternalServiceError() {
        _classCallCheck(this, ExternalServiceError);
        return _callSuper(this, ExternalServiceError, arguments);
    }
    _inherits(ExternalServiceError, _Error1);
    return _createClass(ExternalServiceError);
}(_wrapNativeSuper(Error));
var InvalidClientRequestError = exports.InvalidClientRequestError = function(_Error10) {
    function InvalidClientRequestError() {
        _classCallCheck(this, InvalidClientRequestError);
        return _callSuper(this, InvalidClientRequestError, arguments);
    }
    _inherits(InvalidClientRequestError, _Error10);
    return _createClass(InvalidClientRequestError);
}(_wrapNativeSuper(Error));
var UserRejectedError = exports.UserRejectedError = function(_Error11) {
    function UserRejectedError() {
        _classCallCheck(this, UserRejectedError);
        return _callSuper(this, UserRejectedError, arguments);
    }
    _inherits(UserRejectedError, _Error11);
    return _createClass(UserRejectedError);
}(_wrapNativeSuper(Error));
}),73904,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
var _assembled_transaction = __turbopack_context__.r(47090);
Object.keys(_assembled_transaction).forEach(function(key) {
    if (key === "default" || key === "__esModule") return;
    if (key in exports && exports[key] === _assembled_transaction[key]) return;
    Object.defineProperty(exports, key, {
        enumerable: true,
        get: function get() {
            return _assembled_transaction[key];
        }
    });
});
var _basic_node_signer = __turbopack_context__.r(92009);
Object.keys(_basic_node_signer).forEach(function(key) {
    if (key === "default" || key === "__esModule") return;
    if (key in exports && exports[key] === _basic_node_signer[key]) return;
    Object.defineProperty(exports, key, {
        enumerable: true,
        get: function get() {
            return _basic_node_signer[key];
        }
    });
});
var _client = __turbopack_context__.r(88748);
Object.keys(_client).forEach(function(key) {
    if (key === "default" || key === "__esModule") return;
    if (key in exports && exports[key] === _client[key]) return;
    Object.defineProperty(exports, key, {
        enumerable: true,
        get: function get() {
            return _client[key];
        }
    });
});
var _rust_result = __turbopack_context__.r(18017);
Object.keys(_rust_result).forEach(function(key) {
    if (key === "default" || key === "__esModule") return;
    if (key in exports && exports[key] === _rust_result[key]) return;
    Object.defineProperty(exports, key, {
        enumerable: true,
        get: function get() {
            return _rust_result[key];
        }
    });
});
var _sent_transaction = __turbopack_context__.r(39584);
Object.keys(_sent_transaction).forEach(function(key) {
    if (key === "default" || key === "__esModule") return;
    if (key in exports && exports[key] === _sent_transaction[key]) return;
    Object.defineProperty(exports, key, {
        enumerable: true,
        get: function get() {
            return _sent_transaction[key];
        }
    });
});
var _spec = __turbopack_context__.r(32186);
Object.keys(_spec).forEach(function(key) {
    if (key === "default" || key === "__esModule") return;
    if (key in exports && exports[key] === _spec[key]) return;
    Object.defineProperty(exports, key, {
        enumerable: true,
        get: function get() {
            return _spec[key];
        }
    });
});
var _types = __turbopack_context__.r(87374);
Object.keys(_types).forEach(function(key) {
    if (key === "default" || key === "__esModule") return;
    if (key in exports && exports[key] === _types[key]) return;
    Object.defineProperty(exports, key, {
        enumerable: true,
        get: function get() {
            return _types[key];
        }
    });
});
}),18017,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.Ok = exports.Err = void 0;
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
    for(var t = 0; t < r.length; t++){
        var o = r[t];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
}
function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e;
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
var Ok = exports.Ok = function() {
    function Ok(value) {
        _classCallCheck(this, Ok);
        this.value = value;
    }
    return _createClass(Ok, [
        {
            key: "unwrapErr",
            value: function unwrapErr() {
                throw new Error("No error");
            }
        },
        {
            key: "unwrap",
            value: function unwrap() {
                return this.value;
            }
        },
        {
            key: "isOk",
            value: function isOk() {
                return true;
            }
        },
        {
            key: "isErr",
            value: function isErr() {
                return false;
            }
        }
    ]);
}();
var Err = exports.Err = function() {
    function Err(error) {
        _classCallCheck(this, Err);
        this.error = error;
    }
    return _createClass(Err, [
        {
            key: "unwrapErr",
            value: function unwrapErr() {
                return this.error;
            }
        },
        {
            key: "unwrap",
            value: function unwrap() {
                throw new Error(this.error.message);
            }
        },
        {
            key: "isOk",
            value: function isOk() {
                return false;
            }
        },
        {
            key: "isErr",
            value: function isErr() {
                return true;
            }
        }
    ]);
}();
}),39584,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.Watcher = exports.SentTransaction = void 0;
var _rpc = __turbopack_context__.r(5300);
var _api = __turbopack_context__.r(69140);
var _utils = __turbopack_context__.r(16123);
var _types = __turbopack_context__.r(87374);
var _SentTransaction;
function _callSuper(t, o, e) {
    return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
}
function _possibleConstructorReturn(t, e) {
    if (e && ("object" == _typeof(e) || "function" == typeof e)) return e;
    if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized(t);
}
function _assertThisInitialized(e) {
    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e;
}
function _inherits(t, e) {
    if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
    t.prototype = Object.create(e && e.prototype, {
        constructor: {
            value: t,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(t, "prototype", {
        writable: !1
    }), e && _setPrototypeOf(t, e);
}
function _wrapNativeSuper(t) {
    var r = "function" == typeof Map ? new Map() : void 0;
    return _wrapNativeSuper = function _wrapNativeSuper(t) {
        if (null === t || !_isNativeFunction(t)) return t;
        if ("function" != typeof t) throw new TypeError("Super expression must either be null or a function");
        if (void 0 !== r) {
            if (r.has(t)) return r.get(t);
            r.set(t, Wrapper);
        }
        function Wrapper() {
            return _construct(t, arguments, _getPrototypeOf(this).constructor);
        }
        return Wrapper.prototype = Object.create(t.prototype, {
            constructor: {
                value: Wrapper,
                enumerable: !1,
                writable: !0,
                configurable: !0
            }
        }), _setPrototypeOf(Wrapper, t);
    }, _wrapNativeSuper(t);
}
function _construct(t, e, r) {
    if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
    var o = [
        null
    ];
    o.push.apply(o, e);
    var p = new (t.bind.apply(t, o))();
    return r && _setPrototypeOf(p, r.prototype), p;
}
function _isNativeReflectConstruct() {
    try {
        var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (t) {}
    return (_isNativeReflectConstruct = function _isNativeReflectConstruct() {
        return !!t;
    })();
}
function _isNativeFunction(t) {
    try {
        return -1 !== Function.toString.call(t).indexOf("[native code]");
    } catch (n) {
        return "function" == typeof t;
    }
}
function _setPrototypeOf(t, e) {
    return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
        return t.__proto__ = e, t;
    }, _setPrototypeOf(t, e);
}
function _getPrototypeOf(t) {
    return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
        return t.__proto__ || Object.getPrototypeOf(t);
    }, _getPrototypeOf(t);
}
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
function _regenerator() {
    var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
        var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype);
        return _regeneratorDefine2(u, "_invoke", function(r, n, o) {
            var i, c, u, f = 0, p = o || [], y = !1, G = {
                p: 0,
                n: 0,
                v: e,
                a: d,
                f: d.bind(e, 4),
                d: function d(t, r) {
                    return i = t, c = 0, u = e, G.n = r, a;
                }
            };
            function d(r, n) {
                for(c = r, u = n, t = 0; !y && f && !o && t < p.length; t++){
                    var o, i = p[t], d = G.p, l = i[2];
                    r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
                }
                if (o || r > 1) return a;
                throw y = !0, n;
            }
            return function(o, p, l) {
                if (f > 1) throw TypeError("Generator is already running");
                for(y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;){
                    i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
                    try {
                        if (f = 2, i) {
                            if (c || (o = "next"), t = i[o]) {
                                if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                                if (!t.done) return t;
                                u = t.value, c < 2 && (c = 0);
                            } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                            i = e;
                        } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
                    } catch (t) {
                        i = e, c = 1, u = t;
                    } finally{
                        f = 1;
                    }
                }
                return {
                    value: t,
                    done: y
                };
            };
        }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function() {
        return this;
    }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function() {
        return this;
    }), _regeneratorDefine2(u, "toString", function() {
        return "[object Generator]";
    }), (_regenerator = function _regenerator() {
        return {
            w: i,
            m: f
        };
    })();
}
function _regeneratorDefine2(e, r, n, t) {
    var i = Object.defineProperty;
    try {
        i({}, "", {});
    } catch (e) {
        i = 0;
    }
    _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) {
        function o(r, n) {
            _regeneratorDefine2(e, r, function(e) {
                return this._invoke(r, n, e);
            });
        }
        r ? i ? i(e, r, {
            value: n,
            enumerable: !t,
            configurable: !t,
            writable: !t
        }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine2(e, r, n, t);
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
        var i = n[a](c), u = i.value;
    } catch (n) {
        return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
    return function() {
        var t = this, e = arguments;
        return new Promise(function(r, o) {
            var a = n.apply(t, e);
            function _next(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
            }
            function _throw(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
            }
            _next(void 0);
        });
    };
}
function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
    for(var t = 0; t < r.length; t++){
        var o = r[t];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
}
function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e;
}
function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[r] = t, e;
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
var SentTransaction = exports.SentTransaction = function() {
    function SentTransaction(assembled) {
        var _this = this;
        _classCallCheck(this, SentTransaction);
        _defineProperty(this, "send", function() {
            var _ref = _asyncToGenerator(_regenerator().m(function _callee2(watcher) {
                var _this$assembled$optio;
                var hash, timeoutInSeconds;
                return _regenerator().w(function(_context2) {
                    while(1)switch(_context2.n){
                        case 0:
                            _context2.n = 1;
                            return _this.server.sendTransaction(_this.assembled.signed);
                        case 1:
                            _this.sendTransactionResponse = _context2.v;
                            if (!(_this.sendTransactionResponse.status !== "PENDING")) {
                                _context2.n = 2;
                                break;
                            }
                            throw new SentTransaction.Errors.SendFailed("Sending the transaction to the network failed!\n".concat(JSON.stringify(_this.sendTransactionResponse, null, 2)));
                        case 2:
                            if (watcher !== null && watcher !== void 0 && watcher.onSubmitted) watcher.onSubmitted(_this.sendTransactionResponse);
                            hash = _this.sendTransactionResponse.hash;
                            timeoutInSeconds = (_this$assembled$optio = _this.assembled.options.timeoutInSeconds) !== null && _this$assembled$optio !== void 0 ? _this$assembled$optio : _types.DEFAULT_TIMEOUT;
                            _context2.n = 3;
                            return (0, _utils.withExponentialBackoff)(_asyncToGenerator(_regenerator().m(function _callee() {
                                var tx;
                                return _regenerator().w(function(_context) {
                                    while(1)switch(_context.n){
                                        case 0:
                                            _context.n = 1;
                                            return _this.server.getTransaction(hash);
                                        case 1:
                                            tx = _context.v;
                                            if (watcher !== null && watcher !== void 0 && watcher.onProgress) watcher.onProgress(tx);
                                            return _context.a(2, tx);
                                    }
                                }, _callee);
                            })), function(resp) {
                                return resp.status === _api.Api.GetTransactionStatus.NOT_FOUND;
                            }, timeoutInSeconds);
                        case 3:
                            _this.getTransactionResponseAll = _context2.v;
                            _this.getTransactionResponse = _this.getTransactionResponseAll[_this.getTransactionResponseAll.length - 1];
                            if (!(_this.getTransactionResponse.status === _api.Api.GetTransactionStatus.NOT_FOUND)) {
                                _context2.n = 4;
                                break;
                            }
                            throw new SentTransaction.Errors.TransactionStillPending("Waited ".concat(timeoutInSeconds, " seconds for transaction to complete, but it did not. ") + "Returning anyway. Check the transaction status manually. " + "Sent transaction: ".concat(JSON.stringify(_this.sendTransactionResponse, null, 2), "\n") + "All attempts to get the result: ".concat(JSON.stringify(_this.getTransactionResponseAll, null, 2)));
                        case 4:
                            return _context2.a(2, _this);
                    }
                }, _callee2);
            }));
            return function(_x) {
                return _ref.apply(this, arguments);
            };
        }());
        this.assembled = assembled;
        var _this$assembled$optio2 = this.assembled.options, server = _this$assembled$optio2.server, allowHttp = _this$assembled$optio2.allowHttp, headers = _this$assembled$optio2.headers, rpcUrl = _this$assembled$optio2.rpcUrl;
        this.server = server !== null && server !== void 0 ? server : new _rpc.Server(rpcUrl, {
            allowHttp: allowHttp,
            headers: headers
        });
    }
    return _createClass(SentTransaction, [
        {
            key: "result",
            get: function get() {
                if ("getTransactionResponse" in this && this.getTransactionResponse) {
                    if ("returnValue" in this.getTransactionResponse) {
                        return this.assembled.options.parseResultXdr(this.getTransactionResponse.returnValue);
                    }
                    throw new Error("Transaction failed! Cannot parse result.");
                }
                if (this.sendTransactionResponse) {
                    var _this$sendTransaction;
                    var errorResult = (_this$sendTransaction = this.sendTransactionResponse.errorResult) === null || _this$sendTransaction === void 0 ? void 0 : _this$sendTransaction.result();
                    if (errorResult) {
                        throw new SentTransaction.Errors.SendFailed("Transaction simulation looked correct, but attempting to send the transaction failed. Check `simulation` and `sendTransactionResponseAll` to troubleshoot. Decoded `sendTransactionResponse.errorResultXdr`: ".concat(errorResult));
                    }
                    throw new SentTransaction.Errors.SendResultOnly("Transaction was sent to the network, but not yet awaited. No result to show. Await transaction completion with `getTransaction(sendTransactionResponse.hash)`");
                }
                throw new Error("Sending transaction failed: ".concat(JSON.stringify(this.assembled.signed)));
            }
        }
    ]);
}();
_SentTransaction = SentTransaction;
_defineProperty(SentTransaction, "Errors", {
    SendFailed: function(_Error) {
        function SendFailedError() {
            _classCallCheck(this, SendFailedError);
            return _callSuper(this, SendFailedError, arguments);
        }
        _inherits(SendFailedError, _Error);
        return _createClass(SendFailedError);
    }(_wrapNativeSuper(Error)),
    SendResultOnly: function(_Error2) {
        function SendResultOnlyError() {
            _classCallCheck(this, SendResultOnlyError);
            return _callSuper(this, SendResultOnlyError, arguments);
        }
        _inherits(SendResultOnlyError, _Error2);
        return _createClass(SendResultOnlyError);
    }(_wrapNativeSuper(Error)),
    TransactionStillPending: function(_Error3) {
        function TransactionStillPendingError() {
            _classCallCheck(this, TransactionStillPendingError);
            return _callSuper(this, TransactionStillPendingError, arguments);
        }
        _inherits(TransactionStillPendingError, _Error3);
        return _createClass(TransactionStillPendingError);
    }(_wrapNativeSuper(Error))
});
_defineProperty(SentTransaction, "init", function() {
    var _ref3 = _asyncToGenerator(_regenerator().m(function _callee3(assembled, watcher) {
        var tx, sent;
        return _regenerator().w(function(_context3) {
            while(1)switch(_context3.n){
                case 0:
                    tx = new _SentTransaction(assembled);
                    _context3.n = 1;
                    return tx.send(watcher);
                case 1:
                    sent = _context3.v;
                    return _context3.a(2, sent);
            }
        }, _callee3);
    }));
    return function(_x2, _x3) {
        return _ref3.apply(this, arguments);
    };
}());
var Watcher = exports.Watcher = _createClass(function Watcher() {
    _classCallCheck(this, Watcher);
});
}),32186,((__turbopack_context__, module, exports) => {


var __TURBOPACK__imported__module__67034__ = /*#__PURE__*/ __turbopack_context__.i(67034);
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.Spec = void 0;
var _stellarBase = __turbopack_context__.r(14737);
var _rust_result = __turbopack_context__.r(18017);
var _utils = __turbopack_context__.r(16123);
var _wasm_spec_parser = __turbopack_context__.r(92929);
function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
    for(var t = 0; t < r.length; t++){
        var o = r[t];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
}
function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e;
}
function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[r] = t, e;
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
function _slicedToArray(r, e) {
    return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray(r, a) {
    if (r) {
        if ("string" == typeof r) return _arrayLikeToArray(r, a);
        var t = ({}).toString.call(r).slice(8, -1);
        return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
}
function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for(var e = 0, n = Array(a); e < a; e++)n[e] = r[e];
    return n;
}
function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (null != t) {
        var e, n, i, u, a = [], f = !0, o = !1;
        try {
            if (i = (t = t.call(r)).next, 0 === l) {
                if (Object(t) !== t) return;
                f = !1;
            } else for(; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
        } catch (r) {
            o = !0, n = r;
        } finally{
            try {
                if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
            } finally{
                if (o) throw n;
            }
        }
        return a;
    }
}
function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
}
function enumToJsonSchema(udt) {
    var description = udt.doc().toString();
    var cases = udt.cases();
    var oneOf = [];
    cases.forEach(function(aCase) {
        var title = aCase.name().toString();
        var desc = aCase.doc().toString();
        oneOf.push({
            description: desc,
            title: title,
            enum: [
                aCase.value()
            ],
            type: "number"
        });
    });
    var res = {
        oneOf: oneOf
    };
    if (description.length > 0) {
        res.description = description;
    }
    return res;
}
function isNumeric(field) {
    return /^\d+$/.test(field.name().toString());
}
function readObj(args, input) {
    var inputName = input.name().toString();
    var entry = Object.entries(args).find(function(_ref) {
        var _ref2 = _slicedToArray(_ref, 1), name = _ref2[0];
        return name === inputName;
    });
    if (!entry) {
        throw new Error("Missing field ".concat(inputName));
    }
    return entry[1];
}
function findCase(name) {
    return function matches(entry) {
        switch(entry.switch().value){
            case _stellarBase.xdr.ScSpecUdtUnionCaseV0Kind.scSpecUdtUnionCaseTupleV0().value:
                {
                    var tuple = entry.tupleCase();
                    return tuple.name().toString() === name;
                }
            case _stellarBase.xdr.ScSpecUdtUnionCaseV0Kind.scSpecUdtUnionCaseVoidV0().value:
                {
                    var voidCase = entry.voidCase();
                    return voidCase.name().toString() === name;
                }
            default:
                return false;
        }
    };
}
function stringToScVal(str, ty) {
    switch(ty.value){
        case _stellarBase.xdr.ScSpecType.scSpecTypeString().value:
            return _stellarBase.xdr.ScVal.scvString(str);
        case _stellarBase.xdr.ScSpecType.scSpecTypeSymbol().value:
            return _stellarBase.xdr.ScVal.scvSymbol(str);
        case _stellarBase.xdr.ScSpecType.scSpecTypeAddress().value:
        case _stellarBase.xdr.ScSpecType.scSpecTypeMuxedAddress().value:
            return _stellarBase.Address.fromString(str).toScVal();
        case _stellarBase.xdr.ScSpecType.scSpecTypeU64().value:
            return new _stellarBase.XdrLargeInt("u64", str).toScVal();
        case _stellarBase.xdr.ScSpecType.scSpecTypeI64().value:
            return new _stellarBase.XdrLargeInt("i64", str).toScVal();
        case _stellarBase.xdr.ScSpecType.scSpecTypeU128().value:
            return new _stellarBase.XdrLargeInt("u128", str).toScVal();
        case _stellarBase.xdr.ScSpecType.scSpecTypeI128().value:
            return new _stellarBase.XdrLargeInt("i128", str).toScVal();
        case _stellarBase.xdr.ScSpecType.scSpecTypeU256().value:
            return new _stellarBase.XdrLargeInt("u256", str).toScVal();
        case _stellarBase.xdr.ScSpecType.scSpecTypeI256().value:
            return new _stellarBase.XdrLargeInt("i256", str).toScVal();
        case _stellarBase.xdr.ScSpecType.scSpecTypeBytes().value:
        case _stellarBase.xdr.ScSpecType.scSpecTypeBytesN().value:
            return _stellarBase.xdr.ScVal.scvBytes(__TURBOPACK__imported__module__67034__["Buffer"].from(str, "base64"));
        case _stellarBase.xdr.ScSpecType.scSpecTypeTimepoint().value:
            {
                return _stellarBase.xdr.ScVal.scvTimepoint(new _stellarBase.xdr.Uint64(str));
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeDuration().value:
            {
                return _stellarBase.xdr.ScVal.scvDuration(new _stellarBase.xdr.Uint64(str));
            }
        default:
            throw new TypeError("invalid type ".concat(ty.name, " specified for string value"));
    }
}
var PRIMITIVE_DEFINITONS = {
    U32: {
        type: "integer",
        minimum: 0,
        maximum: 4294967295
    },
    I32: {
        type: "integer",
        minimum: -2147483648,
        maximum: 2147483647
    },
    U64: {
        type: "string",
        pattern: "^([1-9][0-9]*|0)$",
        minLength: 1,
        maxLength: 20
    },
    Timepoint: {
        type: "string",
        pattern: "^([1-9][0-9]*|0)$",
        minLength: 1,
        maxLength: 20
    },
    Duration: {
        type: "string",
        pattern: "^([1-9][0-9]*|0)$",
        minLength: 1,
        maxLength: 20
    },
    I64: {
        type: "string",
        pattern: "^(-?[1-9][0-9]*|0)$",
        minLength: 1,
        maxLength: 21
    },
    U128: {
        type: "string",
        pattern: "^([1-9][0-9]*|0)$",
        minLength: 1,
        maxLength: 39
    },
    I128: {
        type: "string",
        pattern: "^(-?[1-9][0-9]*|0)$",
        minLength: 1,
        maxLength: 40
    },
    U256: {
        type: "string",
        pattern: "^([1-9][0-9]*|0)$",
        minLength: 1,
        maxLength: 78
    },
    I256: {
        type: "string",
        pattern: "^(-?[1-9][0-9]*|0)$",
        minLength: 1,
        maxLength: 79
    },
    Address: {
        type: "string",
        format: "address",
        description: "Address can be a public key or contract id"
    },
    MuxedAddress: {
        type: "string",
        format: "address",
        description: "Stellar public key with M prefix combining a G address and unique ID"
    },
    ScString: {
        type: "string",
        description: "ScString is a string"
    },
    ScSymbol: {
        type: "string",
        description: "ScSymbol is a string"
    },
    DataUrl: {
        type: "string",
        pattern: "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$"
    }
};
function typeRef(typeDef) {
    var t = typeDef.switch();
    var value = t.value;
    var ref;
    switch(value){
        case _stellarBase.xdr.ScSpecType.scSpecTypeVal().value:
            {
                ref = "Val";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeBool().value:
            {
                return {
                    type: "boolean"
                };
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeVoid().value:
            {
                return {
                    type: "null"
                };
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeError().value:
            {
                ref = "Error";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeU32().value:
            {
                ref = "U32";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeI32().value:
            {
                ref = "I32";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeU64().value:
            {
                ref = "U64";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeI64().value:
            {
                ref = "I64";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeTimepoint().value:
            {
                ref = "Timepoint";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeDuration().value:
            {
                ref = "Duration";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeU128().value:
            {
                ref = "U128";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeI128().value:
            {
                ref = "I128";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeU256().value:
            {
                ref = "U256";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeI256().value:
            {
                ref = "I256";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeBytes().value:
            {
                ref = "DataUrl";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeString().value:
            {
                ref = "ScString";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeSymbol().value:
            {
                ref = "ScSymbol";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeAddress().value:
            {
                ref = "Address";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeMuxedAddress().value:
            {
                ref = "MuxedAddress";
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeOption().value:
            {
                var opt = typeDef.option();
                return typeRef(opt.valueType());
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeResult().value:
            {
                break;
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeVec().value:
            {
                var arr = typeDef.vec();
                var reference = typeRef(arr.elementType());
                return {
                    type: "array",
                    items: reference
                };
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeMap().value:
            {
                var map = typeDef.map();
                var items = [
                    typeRef(map.keyType()),
                    typeRef(map.valueType())
                ];
                return {
                    type: "array",
                    items: {
                        type: "array",
                        items: items,
                        minItems: 2,
                        maxItems: 2
                    }
                };
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeTuple().value:
            {
                var tuple = typeDef.tuple();
                var minItems = tuple.valueTypes().length;
                var maxItems = minItems;
                var _items = tuple.valueTypes().map(typeRef);
                return {
                    type: "array",
                    items: _items,
                    minItems: minItems,
                    maxItems: maxItems
                };
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeBytesN().value:
            {
                var _arr = typeDef.bytesN();
                return {
                    $ref: "#/definitions/DataUrl",
                    maxLength: _arr.n()
                };
            }
        case _stellarBase.xdr.ScSpecType.scSpecTypeUdt().value:
            {
                var udt = typeDef.udt();
                ref = udt.name().toString();
                break;
            }
    }
    return {
        $ref: "#/definitions/".concat(ref)
    };
}
function isRequired(typeDef) {
    return typeDef.switch().value !== _stellarBase.xdr.ScSpecType.scSpecTypeOption().value;
}
function argsAndRequired(input) {
    var properties = {};
    var required = [];
    input.forEach(function(arg) {
        var aType = arg.type();
        var name = arg.name().toString();
        properties[name] = typeRef(aType);
        if (isRequired(aType)) {
            required.push(name);
        }
    });
    var res = {
        properties: properties
    };
    if (required.length > 0) {
        res.required = required;
    }
    return res;
}
function structToJsonSchema(udt) {
    var fields = udt.fields();
    if (fields.some(isNumeric)) {
        if (!fields.every(isNumeric)) {
            throw new Error("mixed numeric and non-numeric field names are not allowed");
        }
        var items = fields.map(function(_, i) {
            return typeRef(fields[i].type());
        });
        return {
            type: "array",
            items: items,
            minItems: fields.length,
            maxItems: fields.length
        };
    }
    var description = udt.doc().toString();
    var _argsAndRequired = argsAndRequired(fields), properties = _argsAndRequired.properties, required = _argsAndRequired.required;
    properties.additionalProperties = false;
    return {
        description: description,
        properties: properties,
        required: required,
        type: "object"
    };
}
function functionToJsonSchema(func) {
    var _argsAndRequired2 = argsAndRequired(func.inputs()), properties = _argsAndRequired2.properties, required = _argsAndRequired2.required;
    var args = {
        additionalProperties: false,
        properties: properties,
        type: "object"
    };
    if ((required === null || required === void 0 ? void 0 : required.length) > 0) {
        args.required = required;
    }
    var input = {
        properties: {
            args: args
        }
    };
    var outputs = func.outputs();
    var output = outputs.length > 0 ? typeRef(outputs[0]) : typeRef(_stellarBase.xdr.ScSpecTypeDef.scSpecTypeVoid());
    var description = func.doc().toString();
    if (description.length > 0) {
        input.description = description;
    }
    input.additionalProperties = false;
    output.additionalProperties = false;
    return {
        input: input,
        output: output
    };
}
function unionToJsonSchema(udt) {
    var description = udt.doc().toString();
    var cases = udt.cases();
    var oneOf = [];
    cases.forEach(function(aCase) {
        switch(aCase.switch().value){
            case _stellarBase.xdr.ScSpecUdtUnionCaseV0Kind.scSpecUdtUnionCaseVoidV0().value:
                {
                    var c = aCase.voidCase();
                    var title = c.name().toString();
                    oneOf.push({
                        type: "object",
                        title: title,
                        properties: {
                            tag: title
                        },
                        additionalProperties: false,
                        required: [
                            "tag"
                        ]
                    });
                    break;
                }
            case _stellarBase.xdr.ScSpecUdtUnionCaseV0Kind.scSpecUdtUnionCaseTupleV0().value:
                {
                    var _c = aCase.tupleCase();
                    var _title = _c.name().toString();
                    oneOf.push({
                        type: "object",
                        title: _title,
                        properties: {
                            tag: _title,
                            values: {
                                type: "array",
                                items: _c.type().map(typeRef)
                            }
                        },
                        required: [
                            "tag",
                            "values"
                        ],
                        additionalProperties: false
                    });
                }
        }
    });
    var res = {
        oneOf: oneOf
    };
    if (description.length > 0) {
        res.description = description;
    }
    return res;
}
var Spec = exports.Spec = function() {
    function Spec(entries) {
        _classCallCheck(this, Spec);
        _defineProperty(this, "entries", []);
        if (__TURBOPACK__imported__module__67034__["Buffer"].isBuffer(entries)) {
            this.entries = (0, _utils.processSpecEntryStream)(entries);
        } else if (typeof entries === "string") {
            this.entries = (0, _utils.processSpecEntryStream)(__TURBOPACK__imported__module__67034__["Buffer"].from(entries, "base64"));
        } else {
            if (entries.length === 0) {
                throw new Error("Contract spec must have at least one entry");
            }
            var entry = entries[0];
            if (typeof entry === "string") {
                this.entries = entries.map(function(s) {
                    return _stellarBase.xdr.ScSpecEntry.fromXDR(s, "base64");
                });
            } else {
                this.entries = entries;
            }
        }
    }
    return _createClass(Spec, [
        {
            key: "funcs",
            value: function funcs() {
                return this.entries.filter(function(entry) {
                    return entry.switch().value === _stellarBase.xdr.ScSpecEntryKind.scSpecEntryFunctionV0().value;
                }).map(function(entry) {
                    return entry.functionV0();
                });
            }
        },
        {
            key: "getFunc",
            value: function getFunc(name) {
                var entry = this.findEntry(name);
                if (entry.switch().value !== _stellarBase.xdr.ScSpecEntryKind.scSpecEntryFunctionV0().value) {
                    throw new Error("".concat(name, " is not a function"));
                }
                return entry.functionV0();
            }
        },
        {
            key: "funcArgsToScVals",
            value: function funcArgsToScVals(name, args) {
                var _this = this;
                var fn = this.getFunc(name);
                return fn.inputs().map(function(input) {
                    return _this.nativeToScVal(readObj(args, input), input.type());
                });
            }
        },
        {
            key: "funcResToNative",
            value: function funcResToNative(name, val_or_base64) {
                var val = typeof val_or_base64 === "string" ? _stellarBase.xdr.ScVal.fromXDR(val_or_base64, "base64") : val_or_base64;
                var func = this.getFunc(name);
                var outputs = func.outputs();
                if (outputs.length === 0) {
                    var type = val.switch();
                    if (type.value !== _stellarBase.xdr.ScValType.scvVoid().value) {
                        throw new Error("Expected void, got ".concat(type.name));
                    }
                    return null;
                }
                if (outputs.length > 1) {
                    throw new Error("Multiple outputs not supported");
                }
                var output = outputs[0];
                if (output.switch().value === _stellarBase.xdr.ScSpecType.scSpecTypeResult().value) {
                    return new _rust_result.Ok(this.scValToNative(val, output.result().okType()));
                }
                return this.scValToNative(val, output);
            }
        },
        {
            key: "findEntry",
            value: function findEntry(name) {
                var entry = this.entries.find(function(e) {
                    return e.value().name().toString() === name;
                });
                if (!entry) {
                    throw new Error("no such entry: ".concat(name));
                }
                return entry;
            }
        },
        {
            key: "nativeToScVal",
            value: function nativeToScVal(val, ty) {
                var _this2 = this;
                var t = ty.switch();
                var value = t.value;
                if (t.value === _stellarBase.xdr.ScSpecType.scSpecTypeUdt().value) {
                    var udt = ty.udt();
                    return this.nativeToUdt(val, udt.name().toString());
                }
                if (value === _stellarBase.xdr.ScSpecType.scSpecTypeOption().value) {
                    var opt = ty.option();
                    if (val === null || val === undefined) {
                        return _stellarBase.xdr.ScVal.scvVoid();
                    }
                    return this.nativeToScVal(val, opt.valueType());
                }
                switch(_typeof(val)){
                    case "object":
                        {
                            var _val$constructor$name, _val$constructor;
                            if (val === null) {
                                switch(value){
                                    case _stellarBase.xdr.ScSpecType.scSpecTypeVoid().value:
                                        return _stellarBase.xdr.ScVal.scvVoid();
                                    default:
                                        throw new TypeError("Type ".concat(ty, " was not void, but value was null"));
                                }
                            }
                            if (val instanceof _stellarBase.xdr.ScVal) {
                                return val;
                            }
                            if (val instanceof _stellarBase.Address) {
                                if (ty.switch().value !== _stellarBase.xdr.ScSpecType.scSpecTypeAddress().value) {
                                    throw new TypeError("Type ".concat(ty, " was not address, but value was Address"));
                                }
                                return val.toScVal();
                            }
                            if (val instanceof _stellarBase.Contract) {
                                if (ty.switch().value !== _stellarBase.xdr.ScSpecType.scSpecTypeAddress().value) {
                                    throw new TypeError("Type ".concat(ty, " was not address, but value was Address"));
                                }
                                return val.address().toScVal();
                            }
                            if (val instanceof Uint8Array || __TURBOPACK__imported__module__67034__["Buffer"].isBuffer(val)) {
                                var copy = Uint8Array.from(val);
                                switch(value){
                                    case _stellarBase.xdr.ScSpecType.scSpecTypeBytesN().value:
                                        {
                                            var bytesN = ty.bytesN();
                                            if (copy.length !== bytesN.n()) {
                                                throw new TypeError("expected ".concat(bytesN.n(), " bytes, but got ").concat(copy.length));
                                            }
                                            return _stellarBase.xdr.ScVal.scvBytes(copy);
                                        }
                                    case _stellarBase.xdr.ScSpecType.scSpecTypeBytes().value:
                                        return _stellarBase.xdr.ScVal.scvBytes(copy);
                                    default:
                                        throw new TypeError("invalid type (".concat(ty, ") specified for Bytes and BytesN"));
                                }
                            }
                            if (Array.isArray(val)) {
                                switch(value){
                                    case _stellarBase.xdr.ScSpecType.scSpecTypeVec().value:
                                        {
                                            var vec = ty.vec();
                                            var elementType = vec.elementType();
                                            return _stellarBase.xdr.ScVal.scvVec(val.map(function(v) {
                                                return _this2.nativeToScVal(v, elementType);
                                            }));
                                        }
                                    case _stellarBase.xdr.ScSpecType.scSpecTypeTuple().value:
                                        {
                                            var tup = ty.tuple();
                                            var valTypes = tup.valueTypes();
                                            if (val.length !== valTypes.length) {
                                                throw new TypeError("Tuple expects ".concat(valTypes.length, " values, but ").concat(val.length, " were provided"));
                                            }
                                            return _stellarBase.xdr.ScVal.scvVec(val.map(function(v, i) {
                                                return _this2.nativeToScVal(v, valTypes[i]);
                                            }));
                                        }
                                    case _stellarBase.xdr.ScSpecType.scSpecTypeMap().value:
                                        {
                                            var map = ty.map();
                                            var keyType = map.keyType();
                                            var valueType = map.valueType();
                                            return _stellarBase.xdr.ScVal.scvMap(val.map(function(entry) {
                                                var key = _this2.nativeToScVal(entry[0], keyType);
                                                var mapVal = _this2.nativeToScVal(entry[1], valueType);
                                                return new _stellarBase.xdr.ScMapEntry({
                                                    key: key,
                                                    val: mapVal
                                                });
                                            }));
                                        }
                                    default:
                                        throw new TypeError("Type ".concat(ty, " was not vec, but value was Array"));
                                }
                            }
                            if (val.constructor === Map) {
                                if (value !== _stellarBase.xdr.ScSpecType.scSpecTypeMap().value) {
                                    throw new TypeError("Type ".concat(ty, " was not map, but value was Map"));
                                }
                                var scMap = ty.map();
                                var _map = val;
                                var entries = [];
                                var values = _map.entries();
                                var res = values.next();
                                while(!res.done){
                                    var _res$value = _slicedToArray(res.value, 2), k = _res$value[0], v = _res$value[1];
                                    var key = this.nativeToScVal(k, scMap.keyType());
                                    var mapval = this.nativeToScVal(v, scMap.valueType());
                                    entries.push(new _stellarBase.xdr.ScMapEntry({
                                        key: key,
                                        val: mapval
                                    }));
                                    res = values.next();
                                }
                                return _stellarBase.xdr.ScVal.scvMap(entries);
                            }
                            if (((_val$constructor$name = (_val$constructor = val.constructor) === null || _val$constructor === void 0 ? void 0 : _val$constructor.name) !== null && _val$constructor$name !== void 0 ? _val$constructor$name : "") !== "Object") {
                                var _val$constructor2;
                                throw new TypeError("cannot interpret ".concat((_val$constructor2 = val.constructor) === null || _val$constructor2 === void 0 ? void 0 : _val$constructor2.name, " value as ScVal (").concat(JSON.stringify(val), ")"));
                            }
                            throw new TypeError("Received object ".concat(val, "  did not match the provided type ").concat(ty));
                        }
                    case "number":
                    case "bigint":
                        {
                            switch(value){
                                case _stellarBase.xdr.ScSpecType.scSpecTypeU32().value:
                                    return _stellarBase.xdr.ScVal.scvU32(val);
                                case _stellarBase.xdr.ScSpecType.scSpecTypeI32().value:
                                    return _stellarBase.xdr.ScVal.scvI32(val);
                                case _stellarBase.xdr.ScSpecType.scSpecTypeU64().value:
                                case _stellarBase.xdr.ScSpecType.scSpecTypeI64().value:
                                case _stellarBase.xdr.ScSpecType.scSpecTypeU128().value:
                                case _stellarBase.xdr.ScSpecType.scSpecTypeI128().value:
                                case _stellarBase.xdr.ScSpecType.scSpecTypeU256().value:
                                case _stellarBase.xdr.ScSpecType.scSpecTypeI256().value:
                                case _stellarBase.xdr.ScSpecType.scSpecTypeTimepoint().value:
                                case _stellarBase.xdr.ScSpecType.scSpecTypeDuration().value:
                                    {
                                        var intType = t.name.substring(10).toLowerCase();
                                        return new _stellarBase.XdrLargeInt(intType, val).toScVal();
                                    }
                                default:
                                    throw new TypeError("invalid type (".concat(ty, ") specified for integer"));
                            }
                        }
                    case "string":
                        return stringToScVal(val, t);
                    case "boolean":
                        {
                            if (value !== _stellarBase.xdr.ScSpecType.scSpecTypeBool().value) {
                                throw TypeError("Type ".concat(ty, " was not bool, but value was bool"));
                            }
                            return _stellarBase.xdr.ScVal.scvBool(val);
                        }
                    case "undefined":
                        {
                            if (!ty) {
                                return _stellarBase.xdr.ScVal.scvVoid();
                            }
                            switch(value){
                                case _stellarBase.xdr.ScSpecType.scSpecTypeVoid().value:
                                case _stellarBase.xdr.ScSpecType.scSpecTypeOption().value:
                                    return _stellarBase.xdr.ScVal.scvVoid();
                                default:
                                    throw new TypeError("Type ".concat(ty, " was not void, but value was undefined"));
                            }
                        }
                    case "function":
                        return this.nativeToScVal(val(), ty);
                    default:
                        throw new TypeError("failed to convert typeof ".concat(_typeof(val), " (").concat(val, ")"));
                }
            }
        },
        {
            key: "nativeToUdt",
            value: function nativeToUdt(val, name) {
                var entry = this.findEntry(name);
                switch(entry.switch()){
                    case _stellarBase.xdr.ScSpecEntryKind.scSpecEntryUdtEnumV0():
                        if (typeof val !== "number") {
                            throw new TypeError("expected number for enum ".concat(name, ", but got ").concat(_typeof(val)));
                        }
                        return this.nativeToEnum(val, entry.udtEnumV0());
                    case _stellarBase.xdr.ScSpecEntryKind.scSpecEntryUdtStructV0():
                        return this.nativeToStruct(val, entry.udtStructV0());
                    case _stellarBase.xdr.ScSpecEntryKind.scSpecEntryUdtUnionV0():
                        return this.nativeToUnion(val, entry.udtUnionV0());
                    default:
                        throw new Error("failed to parse udt ".concat(name));
                }
            }
        },
        {
            key: "nativeToUnion",
            value: function nativeToUnion(val, union_) {
                var _this3 = this;
                var entryName = val.tag;
                var caseFound = union_.cases().find(function(entry) {
                    var caseN = entry.value().name().toString();
                    return caseN === entryName;
                });
                if (!caseFound) {
                    throw new TypeError("no such enum entry: ".concat(entryName, " in ").concat(union_));
                }
                var key = _stellarBase.xdr.ScVal.scvSymbol(entryName);
                switch(caseFound.switch()){
                    case _stellarBase.xdr.ScSpecUdtUnionCaseV0Kind.scSpecUdtUnionCaseVoidV0():
                        {
                            return _stellarBase.xdr.ScVal.scvVec([
                                key
                            ]);
                        }
                    case _stellarBase.xdr.ScSpecUdtUnionCaseV0Kind.scSpecUdtUnionCaseTupleV0():
                        {
                            var types = caseFound.tupleCase().type();
                            if (Array.isArray(val.values)) {
                                if (val.values.length !== types.length) {
                                    throw new TypeError("union ".concat(union_, " expects ").concat(types.length, " values, but got ").concat(val.values.length));
                                }
                                var scvals = val.values.map(function(v, i) {
                                    return _this3.nativeToScVal(v, types[i]);
                                });
                                scvals.unshift(key);
                                return _stellarBase.xdr.ScVal.scvVec(scvals);
                            }
                            throw new Error("failed to parse union case ".concat(caseFound, " with ").concat(val));
                        }
                    default:
                        throw new Error("failed to parse union ".concat(union_, " with ").concat(val));
                }
            }
        },
        {
            key: "nativeToStruct",
            value: function nativeToStruct(val, struct) {
                var _this4 = this;
                var fields = struct.fields();
                if (fields.some(isNumeric)) {
                    if (!fields.every(isNumeric)) {
                        throw new Error("mixed numeric and non-numeric field names are not allowed");
                    }
                    return _stellarBase.xdr.ScVal.scvVec(fields.map(function(_, i) {
                        return _this4.nativeToScVal(val[i], fields[i].type());
                    }));
                }
                return _stellarBase.xdr.ScVal.scvMap(fields.map(function(field) {
                    var name = field.name().toString();
                    return new _stellarBase.xdr.ScMapEntry({
                        key: _this4.nativeToScVal(name, _stellarBase.xdr.ScSpecTypeDef.scSpecTypeSymbol()),
                        val: _this4.nativeToScVal(val[name], field.type())
                    });
                }));
            }
        },
        {
            key: "nativeToEnum",
            value: function nativeToEnum(val, enum_) {
                if (enum_.cases().some(function(entry) {
                    return entry.value() === val;
                })) {
                    return _stellarBase.xdr.ScVal.scvU32(val);
                }
                throw new TypeError("no such enum entry: ".concat(val, " in ").concat(enum_));
            }
        },
        {
            key: "scValStrToNative",
            value: function scValStrToNative(scv, typeDef) {
                return this.scValToNative(_stellarBase.xdr.ScVal.fromXDR(scv, "base64"), typeDef);
            }
        },
        {
            key: "scValToNative",
            value: function scValToNative(scv, typeDef) {
                var _this5 = this;
                var t = typeDef.switch();
                var value = t.value;
                if (value === _stellarBase.xdr.ScSpecType.scSpecTypeOption().value) {
                    switch(scv.switch().value){
                        case _stellarBase.xdr.ScValType.scvVoid().value:
                            return null;
                        default:
                            return this.scValToNative(scv, typeDef.option().valueType());
                    }
                }
                if (value === _stellarBase.xdr.ScSpecType.scSpecTypeUdt().value) {
                    return this.scValUdtToNative(scv, typeDef.udt());
                }
                switch(scv.switch().value){
                    case _stellarBase.xdr.ScValType.scvVoid().value:
                        return null;
                    case _stellarBase.xdr.ScValType.scvU64().value:
                    case _stellarBase.xdr.ScValType.scvI64().value:
                    case _stellarBase.xdr.ScValType.scvTimepoint().value:
                    case _stellarBase.xdr.ScValType.scvDuration().value:
                    case _stellarBase.xdr.ScValType.scvU128().value:
                    case _stellarBase.xdr.ScValType.scvI128().value:
                    case _stellarBase.xdr.ScValType.scvU256().value:
                    case _stellarBase.xdr.ScValType.scvI256().value:
                        return (0, _stellarBase.scValToBigInt)(scv);
                    case _stellarBase.xdr.ScValType.scvVec().value:
                        {
                            if (value === _stellarBase.xdr.ScSpecType.scSpecTypeVec().value) {
                                var _scv$vec;
                                var vec = typeDef.vec();
                                return ((_scv$vec = scv.vec()) !== null && _scv$vec !== void 0 ? _scv$vec : []).map(function(elm) {
                                    return _this5.scValToNative(elm, vec.elementType());
                                });
                            }
                            if (value === _stellarBase.xdr.ScSpecType.scSpecTypeTuple().value) {
                                var _scv$vec2;
                                var tuple = typeDef.tuple();
                                var valTypes = tuple.valueTypes();
                                return ((_scv$vec2 = scv.vec()) !== null && _scv$vec2 !== void 0 ? _scv$vec2 : []).map(function(elm, i) {
                                    return _this5.scValToNative(elm, valTypes[i]);
                                });
                            }
                            throw new TypeError("Type ".concat(typeDef, " was not vec, but ").concat(scv, " is"));
                        }
                    case _stellarBase.xdr.ScValType.scvAddress().value:
                        return _stellarBase.Address.fromScVal(scv).toString();
                    case _stellarBase.xdr.ScValType.scvMap().value:
                        {
                            var _scv$map;
                            var map = (_scv$map = scv.map()) !== null && _scv$map !== void 0 ? _scv$map : [];
                            if (value === _stellarBase.xdr.ScSpecType.scSpecTypeMap().value) {
                                var typed = typeDef.map();
                                var keyType = typed.keyType();
                                var valueType = typed.valueType();
                                var res = map.map(function(entry) {
                                    return [
                                        _this5.scValToNative(entry.key(), keyType),
                                        _this5.scValToNative(entry.val(), valueType)
                                    ];
                                });
                                return res;
                            }
                            throw new TypeError("ScSpecType ".concat(t.name, " was not map, but ").concat(JSON.stringify(scv, null, 2), " is"));
                        }
                    case _stellarBase.xdr.ScValType.scvBool().value:
                    case _stellarBase.xdr.ScValType.scvU32().value:
                    case _stellarBase.xdr.ScValType.scvI32().value:
                    case _stellarBase.xdr.ScValType.scvBytes().value:
                        return scv.value();
                    case _stellarBase.xdr.ScValType.scvString().value:
                    case _stellarBase.xdr.ScValType.scvSymbol().value:
                        {
                            var _scv$value;
                            if (value !== _stellarBase.xdr.ScSpecType.scSpecTypeString().value && value !== _stellarBase.xdr.ScSpecType.scSpecTypeSymbol().value) {
                                throw new Error("ScSpecType ".concat(t.name, " was not string or symbol, but ").concat(JSON.stringify(scv, null, 2), " is"));
                            }
                            return (_scv$value = scv.value()) === null || _scv$value === void 0 ? void 0 : _scv$value.toString();
                        }
                    default:
                        throw new TypeError("failed to convert ".concat(JSON.stringify(scv, null, 2), " to native type from type ").concat(t.name));
                }
            }
        },
        {
            key: "scValUdtToNative",
            value: function scValUdtToNative(scv, udt) {
                var entry = this.findEntry(udt.name().toString());
                switch(entry.switch()){
                    case _stellarBase.xdr.ScSpecEntryKind.scSpecEntryUdtEnumV0():
                        return this.enumToNative(scv);
                    case _stellarBase.xdr.ScSpecEntryKind.scSpecEntryUdtStructV0():
                        return this.structToNative(scv, entry.udtStructV0());
                    case _stellarBase.xdr.ScSpecEntryKind.scSpecEntryUdtUnionV0():
                        return this.unionToNative(scv, entry.udtUnionV0());
                    default:
                        throw new Error("failed to parse udt ".concat(udt.name().toString(), ": ").concat(entry));
                }
            }
        },
        {
            key: "unionToNative",
            value: function unionToNative(val, udt) {
                var _this6 = this;
                var vec = val.vec();
                if (!vec) {
                    throw new Error("".concat(JSON.stringify(val, null, 2), " is not a vec"));
                }
                if (vec.length === 0 && udt.cases.length !== 0) {
                    throw new Error("".concat(val, " has length 0, but the there are at least one case in the union"));
                }
                var name = vec[0].sym().toString();
                if (vec[0].switch().value !== _stellarBase.xdr.ScValType.scvSymbol().value) {
                    throw new Error("{vec[0]} is not a symbol");
                }
                var entry = udt.cases().find(findCase(name));
                if (!entry) {
                    throw new Error("failed to find entry ".concat(name, " in union {udt.name().toString()}"));
                }
                var res = {
                    tag: name
                };
                if (entry.switch().value === _stellarBase.xdr.ScSpecUdtUnionCaseV0Kind.scSpecUdtUnionCaseTupleV0().value) {
                    var tuple = entry.tupleCase();
                    var ty = tuple.type();
                    var values = ty.map(function(e, i) {
                        return _this6.scValToNative(vec[i + 1], e);
                    });
                    res.values = values;
                }
                return res;
            }
        },
        {
            key: "structToNative",
            value: function structToNative(val, udt) {
                var _this7 = this, _val$map;
                var res = {};
                var fields = udt.fields();
                if (fields.some(isNumeric)) {
                    var _val$vec;
                    var r = (_val$vec = val.vec()) === null || _val$vec === void 0 ? void 0 : _val$vec.map(function(entry, i) {
                        return _this7.scValToNative(entry, fields[i].type());
                    });
                    return r;
                }
                (_val$map = val.map()) === null || _val$map === void 0 || _val$map.forEach(function(entry, i) {
                    var field = fields[i];
                    res[field.name().toString()] = _this7.scValToNative(entry.val(), field.type());
                });
                return res;
            }
        },
        {
            key: "enumToNative",
            value: function enumToNative(scv) {
                if (scv.switch().value !== _stellarBase.xdr.ScValType.scvU32().value) {
                    throw new Error("Enum must have a u32 value");
                }
                var num = scv.u32();
                return num;
            }
        },
        {
            key: "errorCases",
            value: function errorCases() {
                return this.entries.filter(function(entry) {
                    return entry.switch().value === _stellarBase.xdr.ScSpecEntryKind.scSpecEntryUdtErrorEnumV0().value;
                }).flatMap(function(entry) {
                    return entry.value().cases();
                });
            }
        },
        {
            key: "jsonSchema",
            value: function jsonSchema(funcName) {
                var definitions = {};
                this.entries.forEach(function(entry) {
                    switch(entry.switch().value){
                        case _stellarBase.xdr.ScSpecEntryKind.scSpecEntryUdtEnumV0().value:
                            {
                                var udt = entry.udtEnumV0();
                                definitions[udt.name().toString()] = enumToJsonSchema(udt);
                                break;
                            }
                        case _stellarBase.xdr.ScSpecEntryKind.scSpecEntryUdtStructV0().value:
                            {
                                var _udt = entry.udtStructV0();
                                definitions[_udt.name().toString()] = structToJsonSchema(_udt);
                                break;
                            }
                        case _stellarBase.xdr.ScSpecEntryKind.scSpecEntryUdtUnionV0().value:
                            {
                                var _udt2 = entry.udtUnionV0();
                                definitions[_udt2.name().toString()] = unionToJsonSchema(_udt2);
                                break;
                            }
                        case _stellarBase.xdr.ScSpecEntryKind.scSpecEntryFunctionV0().value:
                            {
                                var fn = entry.functionV0();
                                var fnName = fn.name().toString();
                                var _functionToJsonSchema = functionToJsonSchema(fn), input = _functionToJsonSchema.input;
                                definitions[fnName] = input;
                                break;
                            }
                        case _stellarBase.xdr.ScSpecEntryKind.scSpecEntryUdtErrorEnumV0().value:
                            {}
                    }
                });
                var res = {
                    $schema: "http://json-schema.org/draft-07/schema#",
                    definitions: _objectSpread(_objectSpread({}, PRIMITIVE_DEFINITONS), definitions)
                };
                if (funcName) {
                    res.$ref = "#/definitions/".concat(funcName);
                }
                return res;
            }
        }
    ], [
        {
            key: "fromWasm",
            value: function fromWasm(wasm) {
                var spec = (0, _wasm_spec_parser.specFromWasm)(wasm);
                return new Spec(spec);
            }
        }
    ]);
}();
}),87374,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.NULL_ACCOUNT = exports.DEFAULT_TIMEOUT = void 0;
var _stellarBase = __turbopack_context__.r(14737);
var DEFAULT_TIMEOUT = exports.DEFAULT_TIMEOUT = 5 * 60;
var NULL_ACCOUNT = exports.NULL_ACCOUNT = "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF";
}),16123,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.contractErrorPattern = void 0;
exports.getAccount = getAccount;
exports.implementsToString = implementsToString;
exports.parseWasmCustomSections = parseWasmCustomSections;
exports.processSpecEntryStream = processSpecEntryStream;
exports.withExponentialBackoff = withExponentialBackoff;
var _stellarBase = __turbopack_context__.r(14737);
var _types = __turbopack_context__.r(87374);
function _regenerator() {
    var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
        var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype);
        return _regeneratorDefine2(u, "_invoke", function(r, n, o) {
            var i, c, u, f = 0, p = o || [], y = !1, G = {
                p: 0,
                n: 0,
                v: e,
                a: d,
                f: d.bind(e, 4),
                d: function d(t, r) {
                    return i = t, c = 0, u = e, G.n = r, a;
                }
            };
            function d(r, n) {
                for(c = r, u = n, t = 0; !y && f && !o && t < p.length; t++){
                    var o, i = p[t], d = G.p, l = i[2];
                    r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
                }
                if (o || r > 1) return a;
                throw y = !0, n;
            }
            return function(o, p, l) {
                if (f > 1) throw TypeError("Generator is already running");
                for(y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;){
                    i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
                    try {
                        if (f = 2, i) {
                            if (c || (o = "next"), t = i[o]) {
                                if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                                if (!t.done) return t;
                                u = t.value, c < 2 && (c = 0);
                            } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                            i = e;
                        } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
                    } catch (t) {
                        i = e, c = 1, u = t;
                    } finally{
                        f = 1;
                    }
                }
                return {
                    value: t,
                    done: y
                };
            };
        }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function() {
        return this;
    }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function() {
        return this;
    }), _regeneratorDefine2(u, "toString", function() {
        return "[object Generator]";
    }), (_regenerator = function _regenerator() {
        return {
            w: i,
            m: f
        };
    })();
}
function _regeneratorDefine2(e, r, n, t) {
    var i = Object.defineProperty;
    try {
        i({}, "", {});
    } catch (e) {
        i = 0;
    }
    _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) {
        function o(r, n) {
            _regeneratorDefine2(e, r, function(e) {
                return this._invoke(r, n, e);
            });
        }
        r ? i ? i(e, r, {
            value: n,
            enumerable: !t,
            configurable: !t,
            writable: !t
        }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine2(e, r, n, t);
}
function _toConsumableArray(r) {
    return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray(r, a) {
    if (r) {
        if ("string" == typeof r) return _arrayLikeToArray(r, a);
        var t = ({}).toString.call(r).slice(8, -1);
        return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
}
function _iterableToArray(r) {
    if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _arrayWithoutHoles(r) {
    if (Array.isArray(r)) return _arrayLikeToArray(r);
}
function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for(var e = 0, n = Array(a); e < a; e++)n[e] = r[e];
    return n;
}
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
        var i = n[a](c), u = i.value;
    } catch (n) {
        return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
    return function() {
        var t = this, e = arguments;
        return new Promise(function(r, o) {
            var a = n.apply(t, e);
            function _next(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
            }
            function _throw(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
            }
            _next(void 0);
        });
    };
}
function withExponentialBackoff(_x, _x2, _x3) {
    return _withExponentialBackoff.apply(this, arguments);
}
function _withExponentialBackoff() {
    _withExponentialBackoff = _asyncToGenerator(_regenerator().m(function _callee(fn, keepWaitingIf, timeoutInSeconds) {
        var exponentialFactor, verbose, attempts, count, waitUntil, waitTime, totalWaitTime, _args = arguments, _t, _t2;
        return _regenerator().w(function(_context) {
            while(1)switch(_context.n){
                case 0:
                    exponentialFactor = _args.length > 3 && _args[3] !== undefined ? _args[3] : 1.5;
                    verbose = _args.length > 4 && _args[4] !== undefined ? _args[4] : false;
                    attempts = [];
                    count = 0;
                    _t = attempts;
                    _context.n = 1;
                    return fn();
                case 1:
                    _t.push.call(_t, _context.v);
                    if (keepWaitingIf(attempts[attempts.length - 1])) {
                        _context.n = 2;
                        break;
                    }
                    return _context.a(2, attempts);
                case 2:
                    waitUntil = new Date(Date.now() + timeoutInSeconds * 1000).valueOf();
                    waitTime = 1000;
                    totalWaitTime = waitTime;
                case 3:
                    if (!(Date.now() < waitUntil && keepWaitingIf(attempts[attempts.length - 1]))) {
                        _context.n = 6;
                        break;
                    }
                    count += 1;
                    if (verbose) {
                        console.info("Waiting ".concat(waitTime, "ms before trying again (bringing the total wait time to ").concat(totalWaitTime, "ms so far, of total ").concat(timeoutInSeconds * 1000, "ms)"));
                    }
                    _context.n = 4;
                    return new Promise(function(res) {
                        return setTimeout(res, waitTime);
                    });
                case 4:
                    waitTime *= exponentialFactor;
                    if (new Date(Date.now() + waitTime).valueOf() > waitUntil) {
                        waitTime = waitUntil - Date.now();
                        if (verbose) {
                            console.info("was gonna wait too long; new waitTime: ".concat(waitTime, "ms"));
                        }
                    }
                    totalWaitTime = waitTime + totalWaitTime;
                    _t2 = attempts;
                    _context.n = 5;
                    return fn(attempts[attempts.length - 1]);
                case 5:
                    _t2.push.call(_t2, _context.v);
                    if (verbose && keepWaitingIf(attempts[attempts.length - 1])) {
                        console.info("".concat(count, ". Called ").concat(fn, "; ").concat(attempts.length, " prev attempts. Most recent: ").concat(JSON.stringify(attempts[attempts.length - 1], null, 2)));
                    }
                    _context.n = 3;
                    break;
                case 6:
                    return _context.a(2, attempts);
            }
        }, _callee);
    }));
    return _withExponentialBackoff.apply(this, arguments);
}
var contractErrorPattern = exports.contractErrorPattern = /Error\(Contract, #(\d+)\)/;
function implementsToString(obj) {
    return _typeof(obj) === "object" && obj !== null && "toString" in obj;
}
function parseWasmCustomSections(buffer) {
    var sections = new Map();
    var arrayBuffer = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
    var offset = 0;
    var read = function read(length) {
        if (offset + length > buffer.byteLength) throw new Error("Buffer overflow");
        var bytes = new Uint8Array(arrayBuffer, offset, length);
        offset += length;
        return bytes;
    };
    function readVarUint32() {
        var value = 0;
        var shift = 0;
        while(true){
            var byte = read(1)[0];
            value |= (byte & 0x7f) << shift;
            if ((byte & 0x80) === 0) break;
            if ((shift += 7) >= 32) throw new Error("Invalid WASM value");
        }
        return value >>> 0;
    }
    if (_toConsumableArray(read(4)).join() !== "0,97,115,109") throw new Error("Invalid WASM magic");
    if (_toConsumableArray(read(4)).join() !== "1,0,0,0") throw new Error("Invalid WASM version");
    while(offset < buffer.byteLength){
        var sectionId = read(1)[0];
        var sectionLength = readVarUint32();
        var start = offset;
        if (sectionId === 0) {
            var nameLen = readVarUint32();
            if (nameLen === 0 || offset + nameLen > start + sectionLength) continue;
            var nameBytes = read(nameLen);
            var payload = read(sectionLength - (offset - start));
            try {
                var name = new TextDecoder("utf-8", {
                    fatal: true
                }).decode(nameBytes);
                if (payload.length > 0) {
                    sections.set(name, (sections.get(name) || []).concat(payload));
                }
            } catch (_unused) {}
        } else {
            offset += sectionLength;
        }
    }
    return sections;
}
function processSpecEntryStream(buffer) {
    var reader = new _stellarBase.cereal.XdrReader(buffer);
    var res = [];
    while(!reader.eof){
        res.push(_stellarBase.xdr.ScSpecEntry.read(reader));
    }
    return res;
}
function getAccount(_x4, _x5) {
    return _getAccount.apply(this, arguments);
}
function _getAccount() {
    _getAccount = _asyncToGenerator(_regenerator().m(function _callee2(options, server) {
        return _regenerator().w(function(_context2) {
            while(1)switch(_context2.n){
                case 0:
                    return _context2.a(2, options.publicKey ? server.getAccount(options.publicKey) : new _stellarBase.Account(_types.NULL_ACCOUNT, "0"));
            }
        }, _callee2);
    }));
    return _getAccount.apply(this, arguments);
}
}),92929,((__turbopack_context__, module, exports) => {


var __TURBOPACK__imported__module__67034__ = /*#__PURE__*/ __turbopack_context__.i(67034);
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.specFromWasm = specFromWasm;
var _utils = __turbopack_context__.r(16123);
function specFromWasm(wasm) {
    var customData = (0, _utils.parseWasmCustomSections)(wasm);
    var xdrSections = customData.get("contractspecv0");
    if (!xdrSections || xdrSections.length === 0) {
        throw new Error("Could not obtain contract spec from wasm");
    }
    return __TURBOPACK__imported__module__67034__["Buffer"].from(xdrSections[0]);
}
}),55113,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.create = exports.axiosClient = void 0;
var _axios = _interopRequireDefault(__turbopack_context__.r(11541));
function _interopRequireDefault(e) {
    return e && e.__esModule ? e : {
        default: e
    };
}
var axiosClient = exports.axiosClient = _axios.default;
var create = exports.create = _axios.default.create;
}),47098,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
var _exportNames = {
    httpClient: true,
    create: true
};
exports.httpClient = exports.create = void 0;
var _types = __turbopack_context__.r(57718);
Object.keys(_types).forEach(function(key) {
    if (key === "default" || key === "__esModule") return;
    if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
    if (key in exports && exports[key] === _types[key]) return;
    Object.defineProperty(exports, key, {
        enumerable: true,
        get: function get() {
            return _types[key];
        }
    });
});
var httpClient;
var create;
if ("TURBOPACK compile-time truthy", 1) {
    var axiosModule = __turbopack_context__.r(55113);
    exports.httpClient = httpClient = axiosModule.axiosClient;
    exports.create = create = axiosModule.create;
} else //TURBOPACK unreachable
{
    var fetchModule;
/*TURBOPACK member replacement*/ }
}),57718,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.CancelToken = void 0;
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
    for(var t = 0; t < r.length; t++){
        var o = r[t];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
}
function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e;
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
var CancelToken = exports.CancelToken = function() {
    function CancelToken(executor) {
        var _this = this;
        _classCallCheck(this, CancelToken);
        var resolvePromise;
        this.promise = new Promise(function(resolve) {
            resolvePromise = resolve;
        });
        executor(function(reason) {
            _this.reason = reason;
            resolvePromise();
        });
    }
    return _createClass(CancelToken, [
        {
            key: "throwIfRequested",
            value: function throwIfRequested() {
                if (this.reason) {
                    throw new Error(this.reason);
                }
            }
        }
    ]);
}();
}),69140,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.Api = void 0;
var Api;
(function(_Api) {
    var GetTransactionStatus = function(GetTransactionStatus) {
        GetTransactionStatus["SUCCESS"] = "SUCCESS";
        GetTransactionStatus["NOT_FOUND"] = "NOT_FOUND";
        GetTransactionStatus["FAILED"] = "FAILED";
        return GetTransactionStatus;
    }({});
    _Api.GetTransactionStatus = GetTransactionStatus;
    function isSimulationError(sim) {
        return "error" in sim;
    }
    _Api.isSimulationError = isSimulationError;
    function isSimulationSuccess(sim) {
        return "transactionData" in sim;
    }
    _Api.isSimulationSuccess = isSimulationSuccess;
    function isSimulationRestore(sim) {
        return isSimulationSuccess(sim) && "restorePreamble" in sim && !!sim.restorePreamble.transactionData;
    }
    _Api.isSimulationRestore = isSimulationRestore;
    function isSimulationRaw(sim) {
        return !sim._parsed;
    }
    _Api.isSimulationRaw = isSimulationRaw;
})(Api || (exports.Api = Api = {}));
}),71592,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.createHttpClient = createHttpClient;
exports.version = void 0;
var _httpClient = __turbopack_context__.r(47098);
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[r] = t, e;
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
var version = exports.version = "14.6.1";
function createHttpClient(headers) {
    return (0, _httpClient.create)({
        headers: _objectSpread(_objectSpread({}, headers), {}, {
            "X-Client-Name": "js-stellar-sdk",
            "X-Client-Version": version
        })
    });
}
}),5300,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
var _exportNames = {
    Server: true,
    BasicSleepStrategy: true,
    LinearSleepStrategy: true,
    Durability: true,
    parseRawSimulation: true,
    parseRawEvents: true
};
Object.defineProperty(exports, "BasicSleepStrategy", {
    enumerable: true,
    get: function get() {
        return _server.BasicSleepStrategy;
    }
});
Object.defineProperty(exports, "Durability", {
    enumerable: true,
    get: function get() {
        return _server.Durability;
    }
});
Object.defineProperty(exports, "LinearSleepStrategy", {
    enumerable: true,
    get: function get() {
        return _server.LinearSleepStrategy;
    }
});
Object.defineProperty(exports, "Server", {
    enumerable: true,
    get: function get() {
        return _server.RpcServer;
    }
});
exports.default = void 0;
Object.defineProperty(exports, "parseRawEvents", {
    enumerable: true,
    get: function get() {
        return _parsers.parseRawEvents;
    }
});
Object.defineProperty(exports, "parseRawSimulation", {
    enumerable: true,
    get: function get() {
        return _parsers.parseRawSimulation;
    }
});
var _api = __turbopack_context__.r(69140);
Object.keys(_api).forEach(function(key) {
    if (key === "default" || key === "__esModule") return;
    if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
    if (key in exports && exports[key] === _api[key]) return;
    Object.defineProperty(exports, key, {
        enumerable: true,
        get: function get() {
            return _api[key];
        }
    });
});
var _server = __turbopack_context__.r(57175);
var _parsers = __turbopack_context__.r(16800);
var _transaction = __turbopack_context__.r(16272);
Object.keys(_transaction).forEach(function(key) {
    if (key === "default" || key === "__esModule") return;
    if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
    if (key in exports && exports[key] === _transaction[key]) return;
    Object.defineProperty(exports, key, {
        enumerable: true,
        get: function get() {
            return _transaction[key];
        }
    });
});
var _default = exports.default = module.exports;
}),10267,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.postObject = postObject;
function _regenerator() {
    var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
        var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype);
        return _regeneratorDefine2(u, "_invoke", function(r, n, o) {
            var i, c, u, f = 0, p = o || [], y = !1, G = {
                p: 0,
                n: 0,
                v: e,
                a: d,
                f: d.bind(e, 4),
                d: function d(t, r) {
                    return i = t, c = 0, u = e, G.n = r, a;
                }
            };
            function d(r, n) {
                for(c = r, u = n, t = 0; !y && f && !o && t < p.length; t++){
                    var o, i = p[t], d = G.p, l = i[2];
                    r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
                }
                if (o || r > 1) return a;
                throw y = !0, n;
            }
            return function(o, p, l) {
                if (f > 1) throw TypeError("Generator is already running");
                for(y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;){
                    i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
                    try {
                        if (f = 2, i) {
                            if (c || (o = "next"), t = i[o]) {
                                if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                                if (!t.done) return t;
                                u = t.value, c < 2 && (c = 0);
                            } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                            i = e;
                        } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
                    } catch (t) {
                        i = e, c = 1, u = t;
                    } finally{
                        f = 1;
                    }
                }
                return {
                    value: t,
                    done: y
                };
            };
        }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function() {
        return this;
    }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function() {
        return this;
    }), _regeneratorDefine2(u, "toString", function() {
        return "[object Generator]";
    }), (_regenerator = function _regenerator() {
        return {
            w: i,
            m: f
        };
    })();
}
function _regeneratorDefine2(e, r, n, t) {
    var i = Object.defineProperty;
    try {
        i({}, "", {});
    } catch (e) {
        i = 0;
    }
    _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) {
        function o(r, n) {
            _regeneratorDefine2(e, r, function(e) {
                return this._invoke(r, n, e);
            });
        }
        r ? i ? i(e, r, {
            value: n,
            enumerable: !t,
            configurable: !t,
            writable: !t
        }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine2(e, r, n, t);
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
        var i = n[a](c), u = i.value;
    } catch (n) {
        return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
    return function() {
        var t = this, e = arguments;
        return new Promise(function(r, o) {
            var a = n.apply(t, e);
            function _next(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
            }
            function _throw(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
            }
            _next(void 0);
        });
    };
}
function hasOwnProperty(obj, prop) {
    return Object.prototype.hasOwnProperty.call(obj, prop);
}
function postObject(_x, _x2, _x3) {
    return _postObject.apply(this, arguments);
}
function _postObject() {
    _postObject = _asyncToGenerator(_regenerator().m(function _callee(client, url, method) {
        var param, response, _response$data, _args = arguments;
        return _regenerator().w(function(_context) {
            while(1)switch(_context.n){
                case 0:
                    param = _args.length > 3 && _args[3] !== undefined ? _args[3] : null;
                    _context.n = 1;
                    return client.post(url, {
                        jsonrpc: "2.0",
                        id: 1,
                        method: method,
                        params: param
                    });
                case 1:
                    response = _context.v;
                    if (!hasOwnProperty(response.data, "error")) {
                        _context.n = 2;
                        break;
                    }
                    throw response.data.error;
                case 2:
                    return _context.a(2, (_response$data = response.data) === null || _response$data === void 0 ? void 0 : _response$data.result);
                case 3:
                    return _context.a(2);
            }
        }, _callee);
    }));
    return _postObject.apply(this, arguments);
}
}),16800,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.parseRawEvents = parseRawEvents;
exports.parseRawLedger = parseRawLedger;
exports.parseRawLedgerEntries = parseRawLedgerEntries;
exports.parseRawSendTransaction = parseRawSendTransaction;
exports.parseRawSimulation = parseRawSimulation;
exports.parseRawTransactions = parseRawTransactions;
exports.parseTransactionInfo = parseTransactionInfo;
var _stellarBase = __turbopack_context__.r(14737);
var _api = __turbopack_context__.r(69140);
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[r] = t, e;
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
function parseRawSendTransaction(raw) {
    var errorResultXdr = raw.errorResultXdr, diagnosticEventsXdr = raw.diagnosticEventsXdr;
    delete raw.errorResultXdr;
    delete raw.diagnosticEventsXdr;
    if (errorResultXdr) {
        return _objectSpread(_objectSpread(_objectSpread({}, raw), diagnosticEventsXdr !== undefined && diagnosticEventsXdr.length > 0 && {
            diagnosticEvents: diagnosticEventsXdr.map(function(evt) {
                return _stellarBase.xdr.DiagnosticEvent.fromXDR(evt, "base64");
            })
        }), {}, {
            errorResult: _stellarBase.xdr.TransactionResult.fromXDR(errorResultXdr, "base64")
        });
    }
    return _objectSpread({}, raw);
}
function parseTransactionInfo(raw) {
    var _raw$events$contractE, _raw$events, _raw$events$transacti, _raw$events2;
    var meta = _stellarBase.xdr.TransactionMeta.fromXDR(raw.resultMetaXdr, "base64");
    var info = {
        ledger: raw.ledger,
        createdAt: raw.createdAt,
        applicationOrder: raw.applicationOrder,
        feeBump: raw.feeBump,
        envelopeXdr: _stellarBase.xdr.TransactionEnvelope.fromXDR(raw.envelopeXdr, "base64"),
        resultXdr: _stellarBase.xdr.TransactionResult.fromXDR(raw.resultXdr, "base64"),
        resultMetaXdr: meta,
        events: {
            contractEventsXdr: ((_raw$events$contractE = (_raw$events = raw.events) === null || _raw$events === void 0 ? void 0 : _raw$events.contractEventsXdr) !== null && _raw$events$contractE !== void 0 ? _raw$events$contractE : []).map(function(lst) {
                return lst.map(function(e) {
                    return _stellarBase.xdr.ContractEvent.fromXDR(e, "base64");
                });
            }),
            transactionEventsXdr: ((_raw$events$transacti = (_raw$events2 = raw.events) === null || _raw$events2 === void 0 ? void 0 : _raw$events2.transactionEventsXdr) !== null && _raw$events$transacti !== void 0 ? _raw$events$transacti : []).map(function(e) {
                return _stellarBase.xdr.TransactionEvent.fromXDR(e, "base64");
            })
        }
    };
    switch(meta.switch()){
        case 3:
        case 4:
            {
                var metaV = meta.value();
                if (metaV.sorobanMeta() !== null) {
                    var _metaV$sorobanMeta$re, _metaV$sorobanMeta;
                    info.returnValue = (_metaV$sorobanMeta$re = (_metaV$sorobanMeta = metaV.sorobanMeta()) === null || _metaV$sorobanMeta === void 0 ? void 0 : _metaV$sorobanMeta.returnValue()) !== null && _metaV$sorobanMeta$re !== void 0 ? _metaV$sorobanMeta$re : undefined;
                }
            }
    }
    if (raw.diagnosticEventsXdr) {
        info.diagnosticEventsXdr = raw.diagnosticEventsXdr.map(function(e) {
            return _stellarBase.xdr.DiagnosticEvent.fromXDR(e, "base64");
        });
    }
    return info;
}
function parseRawTransactions(r) {
    return _objectSpread({
        status: r.status,
        txHash: r.txHash
    }, parseTransactionInfo(r));
}
function parseRawEvents(raw) {
    var _raw$events3;
    return {
        latestLedger: raw.latestLedger,
        oldestLedger: raw.oldestLedger,
        latestLedgerCloseTime: raw.latestLedgerCloseTime,
        oldestLedgerCloseTime: raw.oldestLedgerCloseTime,
        cursor: raw.cursor,
        events: ((_raw$events3 = raw.events) !== null && _raw$events3 !== void 0 ? _raw$events3 : []).map(function(evt) {
            var _evt$topic;
            var clone = _objectSpread({}, evt);
            delete clone.contractId;
            return _objectSpread(_objectSpread(_objectSpread({}, clone), evt.contractId !== "" && {
                contractId: new _stellarBase.Contract(evt.contractId)
            }), {}, {
                topic: ((_evt$topic = evt.topic) !== null && _evt$topic !== void 0 ? _evt$topic : []).map(function(topic) {
                    return _stellarBase.xdr.ScVal.fromXDR(topic, "base64");
                }),
                value: _stellarBase.xdr.ScVal.fromXDR(evt.value, "base64")
            });
        })
    };
}
function parseRawLedgerEntries(raw) {
    var _raw$entries;
    return {
        latestLedger: raw.latestLedger,
        entries: ((_raw$entries = raw.entries) !== null && _raw$entries !== void 0 ? _raw$entries : []).map(function(rawEntry) {
            if (!rawEntry.key || !rawEntry.xdr) {
                throw new TypeError("invalid ledger entry: ".concat(JSON.stringify(rawEntry)));
            }
            return _objectSpread({
                lastModifiedLedgerSeq: rawEntry.lastModifiedLedgerSeq,
                key: _stellarBase.xdr.LedgerKey.fromXDR(rawEntry.key, "base64"),
                val: _stellarBase.xdr.LedgerEntryData.fromXDR(rawEntry.xdr, "base64")
            }, rawEntry.liveUntilLedgerSeq !== undefined && {
                liveUntilLedgerSeq: rawEntry.liveUntilLedgerSeq
            });
        })
    };
}
function parseSuccessful(sim, partial) {
    var _sim$results$length, _sim$results, _sim$stateChanges$len, _sim$stateChanges, _sim$stateChanges2;
    var success = _objectSpread(_objectSpread(_objectSpread({}, partial), {}, {
        transactionData: new _stellarBase.SorobanDataBuilder(sim.transactionData),
        minResourceFee: sim.minResourceFee
    }, ((_sim$results$length = (_sim$results = sim.results) === null || _sim$results === void 0 ? void 0 : _sim$results.length) !== null && _sim$results$length !== void 0 ? _sim$results$length : 0 > 0) && {
        result: sim.results.map(function(row) {
            var _row$auth;
            return {
                auth: ((_row$auth = row.auth) !== null && _row$auth !== void 0 ? _row$auth : []).map(function(entry) {
                    return _stellarBase.xdr.SorobanAuthorizationEntry.fromXDR(entry, "base64");
                }),
                retval: row.xdr ? _stellarBase.xdr.ScVal.fromXDR(row.xdr, "base64") : _stellarBase.xdr.ScVal.scvVoid()
            };
        })[0]
    }), ((_sim$stateChanges$len = (_sim$stateChanges = sim.stateChanges) === null || _sim$stateChanges === void 0 ? void 0 : _sim$stateChanges.length) !== null && _sim$stateChanges$len !== void 0 ? _sim$stateChanges$len : 0 > 0) && {
        stateChanges: (_sim$stateChanges2 = sim.stateChanges) === null || _sim$stateChanges2 === void 0 ? void 0 : _sim$stateChanges2.map(function(entryChange) {
            return {
                type: entryChange.type,
                key: _stellarBase.xdr.LedgerKey.fromXDR(entryChange.key, "base64"),
                before: entryChange.before ? _stellarBase.xdr.LedgerEntry.fromXDR(entryChange.before, "base64") : null,
                after: entryChange.after ? _stellarBase.xdr.LedgerEntry.fromXDR(entryChange.after, "base64") : null
            };
        })
    });
    if (!sim.restorePreamble || sim.restorePreamble.transactionData === "") {
        return success;
    }
    return _objectSpread(_objectSpread({}, success), {}, {
        restorePreamble: {
            minResourceFee: sim.restorePreamble.minResourceFee,
            transactionData: new _stellarBase.SorobanDataBuilder(sim.restorePreamble.transactionData)
        }
    });
}
function parseRawSimulation(sim) {
    var _sim$events$map, _sim$events;
    var looksRaw = _api.Api.isSimulationRaw(sim);
    if (!looksRaw) {
        return sim;
    }
    var base = {
        _parsed: true,
        id: sim.id,
        latestLedger: sim.latestLedger,
        events: (_sim$events$map = (_sim$events = sim.events) === null || _sim$events === void 0 ? void 0 : _sim$events.map(function(evt) {
            return _stellarBase.xdr.DiagnosticEvent.fromXDR(evt, "base64");
        })) !== null && _sim$events$map !== void 0 ? _sim$events$map : []
    };
    if (typeof sim.error === "string") {
        return _objectSpread(_objectSpread({}, base), {}, {
            error: sim.error
        });
    }
    return parseSuccessful(sim, base);
}
function parseRawLedger(raw) {
    if (!raw.metadataXdr || !raw.headerXdr) {
        var missingFields;
        if (!raw.metadataXdr && !raw.headerXdr) {
            missingFields = "metadataXdr and headerXdr";
        } else if (!raw.metadataXdr) {
            missingFields = "metadataXdr";
        } else {
            missingFields = "headerXdr";
        }
        throw new TypeError("invalid ledger missing fields: ".concat(missingFields));
    }
    var metadataXdr = _stellarBase.xdr.LedgerCloseMeta.fromXDR(raw.metadataXdr, "base64");
    var headerXdr = _stellarBase.xdr.LedgerHeaderHistoryEntry.fromXDR(raw.headerXdr, "base64");
    return {
        hash: raw.hash,
        sequence: raw.sequence,
        ledgerCloseTime: raw.ledgerCloseTime,
        metadataXdr: metadataXdr,
        headerXdr: headerXdr
    };
}
}),57175,((__turbopack_context__, module, exports) => {


var __TURBOPACK__imported__module__67034__ = /*#__PURE__*/ __turbopack_context__.i(67034);
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.SUBMIT_TRANSACTION_TIMEOUT = exports.RpcServer = exports.LinearSleepStrategy = exports.Durability = exports.BasicSleepStrategy = void 0;
var _urijs = _interopRequireDefault(__turbopack_context__.r(8829));
var _stellarBase = __turbopack_context__.r(14737);
var _axios = __turbopack_context__.r(71592);
var jsonrpc = _interopRequireWildcard(__turbopack_context__.r(10267));
var _api = __turbopack_context__.r(69140);
var _transaction = __turbopack_context__.r(16272);
var _parsers = __turbopack_context__.r(16800);
var _utils = __turbopack_context__.r(60604);
function _interopRequireWildcard(e, t) {
    if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap();
    return (_interopRequireWildcard = function _interopRequireWildcard(e, t) {
        if (!t && e && e.__esModule) return e;
        var o, i, f = {
            __proto__: null,
            default: e
        };
        if (null === e || "object" != _typeof(e) && "function" != typeof e) return f;
        if (o = t ? n : r) {
            if (o.has(e)) return o.get(e);
            o.set(e, f);
        }
        for(var _t1 in e)"default" !== _t1 && ({}).hasOwnProperty.call(e, _t1) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t1)) && (i.get || i.set) ? o(f, _t1, i) : f[_t1] = e[_t1]);
        return f;
    })(e, t);
}
function _interopRequireDefault(e) {
    return e && e.__esModule ? e : {
        default: e
    };
}
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r) {
            return Object.getOwnPropertyDescriptor(e, r).enumerable;
        })), t.push.apply(t, o);
    }
    return t;
}
function _objectSpread(e) {
    for(var r = 1; r < arguments.length; r++){
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
            _defineProperty(e, r, t[r]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
    }
    return e;
}
function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[r] = t, e;
}
function _slicedToArray(r, e) {
    return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray(r, a) {
    if (r) {
        if ("string" == typeof r) return _arrayLikeToArray(r, a);
        var t = ({}).toString.call(r).slice(8, -1);
        return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
}
function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for(var e = 0, n = Array(a); e < a; e++)n[e] = r[e];
    return n;
}
function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (null != t) {
        var e, n, i, u, a = [], f = !0, o = !1;
        try {
            if (i = (t = t.call(r)).next, 0 === l) {
                if (Object(t) !== t) return;
                f = !1;
            } else for(; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
        } catch (r) {
            o = !0, n = r;
        } finally{
            try {
                if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
            } finally{
                if (o) throw n;
            }
        }
        return a;
    }
}
function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
}
function _regenerator() {
    var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
        var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype);
        return _regeneratorDefine2(u, "_invoke", function(r, n, o) {
            var i, c, u, f = 0, p = o || [], y = !1, G = {
                p: 0,
                n: 0,
                v: e,
                a: d,
                f: d.bind(e, 4),
                d: function d(t, r) {
                    return i = t, c = 0, u = e, G.n = r, a;
                }
            };
            function d(r, n) {
                for(c = r, u = n, t = 0; !y && f && !o && t < p.length; t++){
                    var o, i = p[t], d = G.p, l = i[2];
                    r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
                }
                if (o || r > 1) return a;
                throw y = !0, n;
            }
            return function(o, p, l) {
                if (f > 1) throw TypeError("Generator is already running");
                for(y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;){
                    i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
                    try {
                        if (f = 2, i) {
                            if (c || (o = "next"), t = i[o]) {
                                if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                                if (!t.done) return t;
                                u = t.value, c < 2 && (c = 0);
                            } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                            i = e;
                        } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
                    } catch (t) {
                        i = e, c = 1, u = t;
                    } finally{
                        f = 1;
                    }
                }
                return {
                    value: t,
                    done: y
                };
            };
        }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function() {
        return this;
    }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function() {
        return this;
    }), _regeneratorDefine2(u, "toString", function() {
        return "[object Generator]";
    }), (_regenerator = function _regenerator() {
        return {
            w: i,
            m: f
        };
    })();
}
function _regeneratorDefine2(e, r, n, t) {
    var i = Object.defineProperty;
    try {
        i({}, "", {});
    } catch (e) {
        i = 0;
    }
    _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) {
        function o(r, n) {
            _regeneratorDefine2(e, r, function(e) {
                return this._invoke(r, n, e);
            });
        }
        r ? i ? i(e, r, {
            value: n,
            enumerable: !t,
            configurable: !t,
            writable: !t
        }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine2(e, r, n, t);
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
        var i = n[a](c), u = i.value;
    } catch (n) {
        return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
    return function() {
        var t = this, e = arguments;
        return new Promise(function(r, o) {
            var a = n.apply(t, e);
            function _next(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
            }
            function _throw(n) {
                asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
            }
            _next(void 0);
        });
    };
}
function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
    for(var t = 0; t < r.length; t++){
        var o = r[t];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
}
function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e;
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
var SUBMIT_TRANSACTION_TIMEOUT = exports.SUBMIT_TRANSACTION_TIMEOUT = 60 * 1000;
var Durability = exports.Durability = function(Durability) {
    Durability["Temporary"] = "temporary";
    Durability["Persistent"] = "persistent";
    return Durability;
}({});
var DEFAULT_GET_TRANSACTION_TIMEOUT = 30;
var BasicSleepStrategy = exports.BasicSleepStrategy = function BasicSleepStrategy(_iter) {
    return 1000;
};
var LinearSleepStrategy = exports.LinearSleepStrategy = function LinearSleepStrategy(iter) {
    return 1000 * iter;
};
function findCreatedAccountSequenceInTransactionMeta(meta) {
    var _operations$flatMap$f;
    var operations = [];
    switch(meta.switch()){
        case 0:
            operations = meta.operations();
            break;
        case 1:
        case 2:
        case 3:
        case 4:
            operations = meta.value().operations();
            break;
        default:
            throw new Error("Unexpected transaction meta switch value");
    }
    var sequenceNumber = (_operations$flatMap$f = operations.flatMap(function(op) {
        return op.changes();
    }).find(function(c) {
        return c.switch() === _stellarBase.xdr.LedgerEntryChangeType.ledgerEntryCreated() && c.created().data().switch() === _stellarBase.xdr.LedgerEntryType.account();
    })) === null || _operations$flatMap$f === void 0 || (_operations$flatMap$f = _operations$flatMap$f.created()) === null || _operations$flatMap$f === void 0 || (_operations$flatMap$f = _operations$flatMap$f.data()) === null || _operations$flatMap$f === void 0 || (_operations$flatMap$f = _operations$flatMap$f.account()) === null || _operations$flatMap$f === void 0 || (_operations$flatMap$f = _operations$flatMap$f.seqNum()) === null || _operations$flatMap$f === void 0 ? void 0 : _operations$flatMap$f.toString();
    if (sequenceNumber) {
        return sequenceNumber;
    }
    throw new Error("No account created in transaction");
}
var RpcServer = exports.RpcServer = function() {
    function RpcServer(serverURL) {
        var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
        _classCallCheck(this, RpcServer);
        this.serverURL = (0, _urijs.default)(serverURL);
        this.httpClient = (0, _axios.createHttpClient)(opts.headers);
        if (this.serverURL.protocol() !== "https" && !opts.allowHttp) {
            throw new Error("Cannot connect to insecure Soroban RPC server if `allowHttp` isn't set");
        }
    }
    return _createClass(RpcServer, [
        {
            key: "getAccount",
            value: function() {
                var _getAccount = _asyncToGenerator(_regenerator().m(function _callee(address) {
                    var entry;
                    return _regenerator().w(function(_context) {
                        while(1)switch(_context.n){
                            case 0:
                                _context.n = 1;
                                return this.getAccountEntry(address);
                            case 1:
                                entry = _context.v;
                                return _context.a(2, new _stellarBase.Account(address, entry.seqNum().toString()));
                        }
                    }, _callee, this);
                }));
                function getAccount(_x) {
                    return _getAccount.apply(this, arguments);
                }
                return getAccount;
            }()
        },
        {
            key: "getAccountEntry",
            value: function() {
                var _getAccountEntry = _asyncToGenerator(_regenerator().m(function _callee2(address) {
                    var ledgerKey, resp, _t;
                    return _regenerator().w(function(_context2) {
                        while(1)switch(_context2.p = _context2.n){
                            case 0:
                                ledgerKey = _stellarBase.xdr.LedgerKey.account(new _stellarBase.xdr.LedgerKeyAccount({
                                    accountId: _stellarBase.Keypair.fromPublicKey(address).xdrPublicKey()
                                }));
                                _context2.p = 1;
                                _context2.n = 2;
                                return this.getLedgerEntry(ledgerKey);
                            case 2:
                                resp = _context2.v;
                                return _context2.a(2, resp.val.account());
                            case 3:
                                _context2.p = 3;
                                _t = _context2.v;
                                throw new Error("Account not found: ".concat(address));
                            case 4:
                                return _context2.a(2);
                        }
                    }, _callee2, this, [
                        [
                            1,
                            3
                        ]
                    ]);
                }));
                function getAccountEntry(_x2) {
                    return _getAccountEntry.apply(this, arguments);
                }
                return getAccountEntry;
            }()
        },
        {
            key: "getTrustline",
            value: function() {
                var _getTrustline = _asyncToGenerator(_regenerator().m(function _callee3(account, asset) {
                    var trustlineLedgerKey, entry, _t2;
                    return _regenerator().w(function(_context3) {
                        while(1)switch(_context3.p = _context3.n){
                            case 0:
                                trustlineLedgerKey = _stellarBase.xdr.LedgerKey.trustline(new _stellarBase.xdr.LedgerKeyTrustLine({
                                    accountId: _stellarBase.Keypair.fromPublicKey(account).xdrAccountId(),
                                    asset: asset.toTrustLineXDRObject()
                                }));
                                _context3.p = 1;
                                _context3.n = 2;
                                return this.getLedgerEntry(trustlineLedgerKey);
                            case 2:
                                entry = _context3.v;
                                return _context3.a(2, entry.val.trustLine());
                            case 3:
                                _context3.p = 3;
                                _t2 = _context3.v;
                                throw new Error("Trustline for ".concat(asset.getCode(), ":").concat(asset.getIssuer(), " not found for ").concat(account));
                            case 4:
                                return _context3.a(2);
                        }
                    }, _callee3, this, [
                        [
                            1,
                            3
                        ]
                    ]);
                }));
                function getTrustline(_x3, _x4) {
                    return _getTrustline.apply(this, arguments);
                }
                return getTrustline;
            }()
        },
        {
            key: "getClaimableBalance",
            value: function() {
                var _getClaimableBalance = _asyncToGenerator(_regenerator().m(function _callee4(id) {
                    var balanceId, buffer, v, trustlineLedgerKey, entry, _t3;
                    return _regenerator().w(function(_context4) {
                        while(1)switch(_context4.p = _context4.n){
                            case 0:
                                if (!_stellarBase.StrKey.isValidClaimableBalance(id)) {
                                    _context4.n = 1;
                                    break;
                                }
                                buffer = _stellarBase.StrKey.decodeClaimableBalance(id);
                                v = __TURBOPACK__imported__module__67034__["Buffer"].concat([
                                    __TURBOPACK__imported__module__67034__["Buffer"].from("\x00\x00\x00"),
                                    buffer.subarray(0, 1)
                                ]);
                                balanceId = _stellarBase.xdr.ClaimableBalanceId.fromXDR(__TURBOPACK__imported__module__67034__["Buffer"].concat([
                                    v,
                                    buffer.subarray(1)
                                ]));
                                _context4.n = 4;
                                break;
                            case 1:
                                if (!id.match(/[a-f0-9]{72}/i)) {
                                    _context4.n = 2;
                                    break;
                                }
                                balanceId = _stellarBase.xdr.ClaimableBalanceId.fromXDR(id, "hex");
                                _context4.n = 4;
                                break;
                            case 2:
                                if (!id.match(/[a-f0-9]{64}/i)) {
                                    _context4.n = 3;
                                    break;
                                }
                                balanceId = _stellarBase.xdr.ClaimableBalanceId.fromXDR(id.padStart(72, "0"), "hex");
                                _context4.n = 4;
                                break;
                            case 3:
                                throw new TypeError("expected 72-char hex ID or strkey, not ".concat(id));
                            case 4:
                                trustlineLedgerKey = _stellarBase.xdr.LedgerKey.claimableBalance(new _stellarBase.xdr.LedgerKeyClaimableBalance({
                                    balanceId: balanceId
                                }));
                                _context4.p = 5;
                                _context4.n = 6;
                                return this.getLedgerEntry(trustlineLedgerKey);
                            case 6:
                                entry = _context4.v;
                                return _context4.a(2, entry.val.claimableBalance());
                            case 7:
                                _context4.p = 7;
                                _t3 = _context4.v;
                                throw new Error("Claimable balance ".concat(id, " not found"));
                            case 8:
                                return _context4.a(2);
                        }
                    }, _callee4, this, [
                        [
                            5,
                            7
                        ]
                    ]);
                }));
                function getClaimableBalance(_x5) {
                    return _getClaimableBalance.apply(this, arguments);
                }
                return getClaimableBalance;
            }()
        },
        {
            key: "getAssetBalance",
            value: function() {
                var _getAssetBalance = _asyncToGenerator(_regenerator().m(function _callee5(address, asset, networkPassphrase) {
                    var addr, _yield$Promise$all, _yield$Promise$all2, tl, ll;
                    return _regenerator().w(function(_context5) {
                        while(1)switch(_context5.n){
                            case 0:
                                addr = address;
                                if (!(typeof address === "string")) {
                                    _context5.n = 1;
                                    break;
                                }
                                addr = address;
                                _context5.n = 4;
                                break;
                            case 1:
                                if (!(address instanceof _stellarBase.Address)) {
                                    _context5.n = 2;
                                    break;
                                }
                                addr = address.toString();
                                _context5.n = 4;
                                break;
                            case 2:
                                if (!(address instanceof _stellarBase.Contract)) {
                                    _context5.n = 3;
                                    break;
                                }
                                addr = address.toString();
                                _context5.n = 4;
                                break;
                            case 3:
                                throw new TypeError("invalid address: ".concat(address));
                            case 4:
                                if (!_stellarBase.StrKey.isValidEd25519PublicKey(addr)) {
                                    _context5.n = 6;
                                    break;
                                }
                                _context5.n = 5;
                                return Promise.all([
                                    this.getTrustline(addr, asset),
                                    this.getLatestLedger()
                                ]);
                            case 5:
                                _yield$Promise$all = _context5.v;
                                _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 2);
                                tl = _yield$Promise$all2[0];
                                ll = _yield$Promise$all2[1];
                                return _context5.a(2, {
                                    latestLedger: ll.sequence,
                                    balanceEntry: {
                                        amount: tl.balance().toString(),
                                        authorized: Boolean(tl.flags() & _stellarBase.AuthRequiredFlag),
                                        clawback: Boolean(tl.flags() & _stellarBase.AuthClawbackEnabledFlag),
                                        revocable: Boolean(tl.flags() & _stellarBase.AuthRevocableFlag)
                                    }
                                });
                            case 6:
                                if (!_stellarBase.StrKey.isValidContract(addr)) {
                                    _context5.n = 7;
                                    break;
                                }
                                return _context5.a(2, this.getSACBalance(addr, asset, networkPassphrase));
                            case 7:
                                throw new Error("invalid address: ".concat(address));
                            case 8:
                                return _context5.a(2);
                        }
                    }, _callee5, this);
                }));
                function getAssetBalance(_x6, _x7, _x8) {
                    return _getAssetBalance.apply(this, arguments);
                }
                return getAssetBalance;
            }()
        },
        {
            key: "getHealth",
            value: function() {
                var _getHealth = _asyncToGenerator(_regenerator().m(function _callee6() {
                    return _regenerator().w(function(_context6) {
                        while(1)switch(_context6.n){
                            case 0:
                                return _context6.a(2, jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "getHealth"));
                        }
                    }, _callee6, this);
                }));
                function getHealth() {
                    return _getHealth.apply(this, arguments);
                }
                return getHealth;
            }()
        },
        {
            key: "getContractData",
            value: function() {
                var _getContractData = _asyncToGenerator(_regenerator().m(function _callee7(contract, key) {
                    var durability, scAddress, xdrDurability, contractKey, _args7 = arguments, _t4, _t5;
                    return _regenerator().w(function(_context7) {
                        while(1)switch(_context7.p = _context7.n){
                            case 0:
                                durability = _args7.length > 2 && _args7[2] !== undefined ? _args7[2] : Durability.Persistent;
                                if (!(typeof contract === "string")) {
                                    _context7.n = 1;
                                    break;
                                }
                                scAddress = new _stellarBase.Contract(contract).address().toScAddress();
                                _context7.n = 4;
                                break;
                            case 1:
                                if (!(contract instanceof _stellarBase.Address)) {
                                    _context7.n = 2;
                                    break;
                                }
                                scAddress = contract.toScAddress();
                                _context7.n = 4;
                                break;
                            case 2:
                                if (!(contract instanceof _stellarBase.Contract)) {
                                    _context7.n = 3;
                                    break;
                                }
                                scAddress = contract.address().toScAddress();
                                _context7.n = 4;
                                break;
                            case 3:
                                throw new TypeError("unknown contract type: ".concat(contract));
                            case 4:
                                _t4 = durability;
                                _context7.n = _t4 === Durability.Temporary ? 5 : _t4 === Durability.Persistent ? 6 : 7;
                                break;
                            case 5:
                                xdrDurability = _stellarBase.xdr.ContractDataDurability.temporary();
                                return _context7.a(3, 8);
                            case 6:
                                xdrDurability = _stellarBase.xdr.ContractDataDurability.persistent();
                                return _context7.a(3, 8);
                            case 7:
                                throw new TypeError("invalid durability: ".concat(durability));
                            case 8:
                                contractKey = _stellarBase.xdr.LedgerKey.contractData(new _stellarBase.xdr.LedgerKeyContractData({
                                    key: key,
                                    contract: scAddress,
                                    durability: xdrDurability
                                }));
                                _context7.p = 9;
                                _context7.n = 10;
                                return this.getLedgerEntry(contractKey);
                            case 10:
                                return _context7.a(2, _context7.v);
                            case 11:
                                _context7.p = 11;
                                _t5 = _context7.v;
                                throw {
                                    code: 404,
                                    message: "Contract data not found for ".concat(_stellarBase.Address.fromScAddress(scAddress).toString(), " with key ").concat(key.toXDR("base64"), " and durability: ").concat(durability)
                                };
                            case 12:
                                return _context7.a(2);
                        }
                    }, _callee7, this, [
                        [
                            9,
                            11
                        ]
                    ]);
                }));
                function getContractData(_x9, _x0) {
                    return _getContractData.apply(this, arguments);
                }
                return getContractData;
            }()
        },
        {
            key: "getContractWasmByContractId",
            value: function() {
                var _getContractWasmByContractId = _asyncToGenerator(_regenerator().m(function _callee8(contractId) {
                    var _response$entries$;
                    var contractLedgerKey, response, wasmHash;
                    return _regenerator().w(function(_context8) {
                        while(1)switch(_context8.n){
                            case 0:
                                contractLedgerKey = new _stellarBase.Contract(contractId).getFootprint();
                                _context8.n = 1;
                                return this.getLedgerEntries(contractLedgerKey);
                            case 1:
                                response = _context8.v;
                                if (!(!response.entries.length || !((_response$entries$ = response.entries[0]) !== null && _response$entries$ !== void 0 && _response$entries$.val))) {
                                    _context8.n = 2;
                                    break;
                                }
                                return _context8.a(2, Promise.reject({
                                    code: 404,
                                    message: "Could not obtain contract hash from server"
                                }));
                            case 2:
                                wasmHash = response.entries[0].val.contractData().val().instance().executable().wasmHash();
                                return _context8.a(2, this.getContractWasmByHash(wasmHash));
                        }
                    }, _callee8, this);
                }));
                function getContractWasmByContractId(_x1) {
                    return _getContractWasmByContractId.apply(this, arguments);
                }
                return getContractWasmByContractId;
            }()
        },
        {
            key: "getContractWasmByHash",
            value: function() {
                var _getContractWasmByHash = _asyncToGenerator(_regenerator().m(function _callee9(wasmHash) {
                    var _responseWasm$entries;
                    var format, wasmHashBuffer, ledgerKeyWasmHash, responseWasm, wasmBuffer, _args9 = arguments;
                    return _regenerator().w(function(_context9) {
                        while(1)switch(_context9.n){
                            case 0:
                                format = _args9.length > 1 && _args9[1] !== undefined ? _args9[1] : undefined;
                                wasmHashBuffer = typeof wasmHash === "string" ? __TURBOPACK__imported__module__67034__["Buffer"].from(wasmHash, format) : wasmHash;
                                ledgerKeyWasmHash = _stellarBase.xdr.LedgerKey.contractCode(new _stellarBase.xdr.LedgerKeyContractCode({
                                    hash: wasmHashBuffer
                                }));
                                _context9.n = 1;
                                return this.getLedgerEntries(ledgerKeyWasmHash);
                            case 1:
                                responseWasm = _context9.v;
                                if (!(!responseWasm.entries.length || !((_responseWasm$entries = responseWasm.entries[0]) !== null && _responseWasm$entries !== void 0 && _responseWasm$entries.val))) {
                                    _context9.n = 2;
                                    break;
                                }
                                return _context9.a(2, Promise.reject({
                                    code: 404,
                                    message: "Could not obtain contract wasm from server"
                                }));
                            case 2:
                                wasmBuffer = responseWasm.entries[0].val.contractCode().code();
                                return _context9.a(2, wasmBuffer);
                        }
                    }, _callee9, this);
                }));
                function getContractWasmByHash(_x10) {
                    return _getContractWasmByHash.apply(this, arguments);
                }
                return getContractWasmByHash;
            }()
        },
        {
            key: "getLedgerEntries",
            value: function getLedgerEntries() {
                return this._getLedgerEntries.apply(this, arguments).then(_parsers.parseRawLedgerEntries);
            }
        },
        {
            key: "_getLedgerEntries",
            value: function _getLedgerEntries() {
                for(var _len = arguments.length, keys = new Array(_len), _key = 0; _key < _len; _key++){
                    keys[_key] = arguments[_key];
                }
                return jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "getLedgerEntries", {
                    keys: keys.map(function(k) {
                        return k.toXDR("base64");
                    })
                });
            }
        },
        {
            key: "getLedgerEntry",
            value: function() {
                var _getLedgerEntry = _asyncToGenerator(_regenerator().m(function _callee0(key) {
                    var results;
                    return _regenerator().w(function(_context0) {
                        while(1)switch(_context0.n){
                            case 0:
                                _context0.n = 1;
                                return this._getLedgerEntries(key).then(_parsers.parseRawLedgerEntries);
                            case 1:
                                results = _context0.v;
                                if (!(results.entries.length !== 1)) {
                                    _context0.n = 2;
                                    break;
                                }
                                throw new Error("failed to find an entry for key ".concat(key.toXDR("base64")));
                            case 2:
                                return _context0.a(2, results.entries[0]);
                        }
                    }, _callee0, this);
                }));
                function getLedgerEntry(_x11) {
                    return _getLedgerEntry.apply(this, arguments);
                }
                return getLedgerEntry;
            }()
        },
        {
            key: "pollTransaction",
            value: function() {
                var _pollTransaction = _asyncToGenerator(_regenerator().m(function _callee1(hash, opts) {
                    var _opts$attempts, _opts$attempts2;
                    var maxAttempts, foundInfo, attempt, _opts$sleepStrategy;
                    return _regenerator().w(function(_context1) {
                        while(1)switch(_context1.n){
                            case 0:
                                maxAttempts = ((_opts$attempts = opts === null || opts === void 0 ? void 0 : opts.attempts) !== null && _opts$attempts !== void 0 ? _opts$attempts : 0) < 1 ? DEFAULT_GET_TRANSACTION_TIMEOUT : (_opts$attempts2 = opts === null || opts === void 0 ? void 0 : opts.attempts) !== null && _opts$attempts2 !== void 0 ? _opts$attempts2 : DEFAULT_GET_TRANSACTION_TIMEOUT;
                                attempt = 1;
                            case 1:
                                if (!(attempt < maxAttempts)) {
                                    _context1.n = 5;
                                    break;
                                }
                                _context1.n = 2;
                                return this.getTransaction(hash);
                            case 2:
                                foundInfo = _context1.v;
                                if (!(foundInfo.status !== _api.Api.GetTransactionStatus.NOT_FOUND)) {
                                    _context1.n = 3;
                                    break;
                                }
                                return _context1.a(2, foundInfo);
                            case 3:
                                _context1.n = 4;
                                return _utils.Utils.sleep(((_opts$sleepStrategy = opts === null || opts === void 0 ? void 0 : opts.sleepStrategy) !== null && _opts$sleepStrategy !== void 0 ? _opts$sleepStrategy : BasicSleepStrategy)(attempt));
                            case 4:
                                attempt++;
                                _context1.n = 1;
                                break;
                            case 5:
                                return _context1.a(2, foundInfo);
                        }
                    }, _callee1, this);
                }));
                function pollTransaction(_x12, _x13) {
                    return _pollTransaction.apply(this, arguments);
                }
                return pollTransaction;
            }()
        },
        {
            key: "getTransaction",
            value: function() {
                var _getTransaction2 = _asyncToGenerator(_regenerator().m(function _callee10(hash) {
                    return _regenerator().w(function(_context10) {
                        while(1)switch(_context10.n){
                            case 0:
                                return _context10.a(2, this._getTransaction(hash).then(function(raw) {
                                    var foundInfo = {};
                                    if (raw.status !== _api.Api.GetTransactionStatus.NOT_FOUND) {
                                        Object.assign(foundInfo, (0, _parsers.parseTransactionInfo)(raw));
                                    }
                                    var result = _objectSpread({
                                        status: raw.status,
                                        txHash: hash,
                                        latestLedger: raw.latestLedger,
                                        latestLedgerCloseTime: raw.latestLedgerCloseTime,
                                        oldestLedger: raw.oldestLedger,
                                        oldestLedgerCloseTime: raw.oldestLedgerCloseTime
                                    }, foundInfo);
                                    return result;
                                }));
                        }
                    }, _callee10, this);
                }));
                function getTransaction(_x14) {
                    return _getTransaction2.apply(this, arguments);
                }
                return getTransaction;
            }()
        },
        {
            key: "_getTransaction",
            value: function() {
                var _getTransaction3 = _asyncToGenerator(_regenerator().m(function _callee11(hash) {
                    return _regenerator().w(function(_context11) {
                        while(1)switch(_context11.n){
                            case 0:
                                return _context11.a(2, jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "getTransaction", {
                                    hash: hash
                                }));
                        }
                    }, _callee11, this);
                }));
                function _getTransaction(_x15) {
                    return _getTransaction3.apply(this, arguments);
                }
                return _getTransaction;
            }()
        },
        {
            key: "getTransactions",
            value: function() {
                var _getTransactions2 = _asyncToGenerator(_regenerator().m(function _callee12(request) {
                    return _regenerator().w(function(_context12) {
                        while(1)switch(_context12.n){
                            case 0:
                                return _context12.a(2, this._getTransactions(request).then(function(raw) {
                                    var result = {
                                        transactions: (raw.transactions || []).map(_parsers.parseRawTransactions),
                                        latestLedger: raw.latestLedger,
                                        latestLedgerCloseTimestamp: raw.latestLedgerCloseTimestamp,
                                        oldestLedger: raw.oldestLedger,
                                        oldestLedgerCloseTimestamp: raw.oldestLedgerCloseTimestamp,
                                        cursor: raw.cursor
                                    };
                                    return result;
                                }));
                        }
                    }, _callee12, this);
                }));
                function getTransactions(_x16) {
                    return _getTransactions2.apply(this, arguments);
                }
                return getTransactions;
            }()
        },
        {
            key: "_getTransactions",
            value: function() {
                var _getTransactions3 = _asyncToGenerator(_regenerator().m(function _callee13(request) {
                    return _regenerator().w(function(_context13) {
                        while(1)switch(_context13.n){
                            case 0:
                                return _context13.a(2, jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "getTransactions", request));
                        }
                    }, _callee13, this);
                }));
                function _getTransactions(_x17) {
                    return _getTransactions3.apply(this, arguments);
                }
                return _getTransactions;
            }()
        },
        {
            key: "getEvents",
            value: function() {
                var _getEvents2 = _asyncToGenerator(_regenerator().m(function _callee14(request) {
                    return _regenerator().w(function(_context14) {
                        while(1)switch(_context14.n){
                            case 0:
                                return _context14.a(2, this._getEvents(request).then(_parsers.parseRawEvents));
                        }
                    }, _callee14, this);
                }));
                function getEvents(_x18) {
                    return _getEvents2.apply(this, arguments);
                }
                return getEvents;
            }()
        },
        {
            key: "_getEvents",
            value: function() {
                var _getEvents3 = _asyncToGenerator(_regenerator().m(function _callee15(request) {
                    var _request$filters;
                    return _regenerator().w(function(_context15) {
                        while(1)switch(_context15.n){
                            case 0:
                                return _context15.a(2, jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "getEvents", _objectSpread(_objectSpread({
                                    filters: (_request$filters = request.filters) !== null && _request$filters !== void 0 ? _request$filters : [],
                                    pagination: _objectSpread(_objectSpread({}, request.cursor && {
                                        cursor: request.cursor
                                    }), request.limit && {
                                        limit: request.limit
                                    })
                                }, request.startLedger && {
                                    startLedger: request.startLedger
                                }), request.endLedger && {
                                    endLedger: request.endLedger
                                })));
                        }
                    }, _callee15, this);
                }));
                function _getEvents(_x19) {
                    return _getEvents3.apply(this, arguments);
                }
                return _getEvents;
            }()
        },
        {
            key: "getNetwork",
            value: function() {
                var _getNetwork = _asyncToGenerator(_regenerator().m(function _callee16() {
                    return _regenerator().w(function(_context16) {
                        while(1)switch(_context16.n){
                            case 0:
                                return _context16.a(2, jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "getNetwork"));
                        }
                    }, _callee16, this);
                }));
                function getNetwork() {
                    return _getNetwork.apply(this, arguments);
                }
                return getNetwork;
            }()
        },
        {
            key: "getLatestLedger",
            value: function() {
                var _getLatestLedger = _asyncToGenerator(_regenerator().m(function _callee17() {
                    return _regenerator().w(function(_context17) {
                        while(1)switch(_context17.n){
                            case 0:
                                return _context17.a(2, jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "getLatestLedger"));
                        }
                    }, _callee17, this);
                }));
                function getLatestLedger() {
                    return _getLatestLedger.apply(this, arguments);
                }
                return getLatestLedger;
            }()
        },
        {
            key: "simulateTransaction",
            value: function() {
                var _simulateTransaction2 = _asyncToGenerator(_regenerator().m(function _callee18(tx, addlResources, authMode) {
                    return _regenerator().w(function(_context18) {
                        while(1)switch(_context18.n){
                            case 0:
                                return _context18.a(2, this._simulateTransaction(tx, addlResources, authMode).then(_parsers.parseRawSimulation));
                        }
                    }, _callee18, this);
                }));
                function simulateTransaction(_x20, _x21, _x22) {
                    return _simulateTransaction2.apply(this, arguments);
                }
                return simulateTransaction;
            }()
        },
        {
            key: "_simulateTransaction",
            value: function() {
                var _simulateTransaction3 = _asyncToGenerator(_regenerator().m(function _callee19(transaction, addlResources, authMode) {
                    return _regenerator().w(function(_context19) {
                        while(1)switch(_context19.n){
                            case 0:
                                return _context19.a(2, jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "simulateTransaction", _objectSpread({
                                    transaction: transaction.toXDR(),
                                    authMode: authMode
                                }, addlResources !== undefined && {
                                    resourceConfig: {
                                        instructionLeeway: addlResources.cpuInstructions
                                    }
                                })));
                        }
                    }, _callee19, this);
                }));
                function _simulateTransaction(_x23, _x24, _x25) {
                    return _simulateTransaction3.apply(this, arguments);
                }
                return _simulateTransaction;
            }()
        },
        {
            key: "prepareTransaction",
            value: function() {
                var _prepareTransaction = _asyncToGenerator(_regenerator().m(function _callee20(tx) {
                    var simResponse;
                    return _regenerator().w(function(_context20) {
                        while(1)switch(_context20.n){
                            case 0:
                                _context20.n = 1;
                                return this.simulateTransaction(tx);
                            case 1:
                                simResponse = _context20.v;
                                if (!_api.Api.isSimulationError(simResponse)) {
                                    _context20.n = 2;
                                    break;
                                }
                                throw new Error(simResponse.error);
                            case 2:
                                return _context20.a(2, (0, _transaction.assembleTransaction)(tx, simResponse).build());
                        }
                    }, _callee20, this);
                }));
                function prepareTransaction(_x26) {
                    return _prepareTransaction.apply(this, arguments);
                }
                return prepareTransaction;
            }()
        },
        {
            key: "sendTransaction",
            value: function() {
                var _sendTransaction2 = _asyncToGenerator(_regenerator().m(function _callee21(transaction) {
                    return _regenerator().w(function(_context21) {
                        while(1)switch(_context21.n){
                            case 0:
                                return _context21.a(2, this._sendTransaction(transaction).then(_parsers.parseRawSendTransaction));
                        }
                    }, _callee21, this);
                }));
                function sendTransaction(_x27) {
                    return _sendTransaction2.apply(this, arguments);
                }
                return sendTransaction;
            }()
        },
        {
            key: "_sendTransaction",
            value: function() {
                var _sendTransaction3 = _asyncToGenerator(_regenerator().m(function _callee22(transaction) {
                    return _regenerator().w(function(_context22) {
                        while(1)switch(_context22.n){
                            case 0:
                                return _context22.a(2, jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "sendTransaction", {
                                    transaction: transaction.toXDR()
                                }));
                        }
                    }, _callee22, this);
                }));
                function _sendTransaction(_x28) {
                    return _sendTransaction3.apply(this, arguments);
                }
                return _sendTransaction;
            }()
        },
        {
            key: "requestAirdrop",
            value: function() {
                var _requestAirdrop = _asyncToGenerator(_regenerator().m(function _callee23(address, friendbotUrl) {
                    var account, response, meta, txMeta, sequence, _error$response, _error$response$detai, _t6, _t7;
                    return _regenerator().w(function(_context23) {
                        while(1)switch(_context23.p = _context23.n){
                            case 0:
                                account = typeof address === "string" ? address : address.accountId();
                                _t6 = friendbotUrl;
                                if (_t6) {
                                    _context23.n = 2;
                                    break;
                                }
                                _context23.n = 1;
                                return this.getNetwork();
                            case 1:
                                _t6 = _context23.v.friendbotUrl;
                            case 2:
                                friendbotUrl = _t6;
                                if (friendbotUrl) {
                                    _context23.n = 3;
                                    break;
                                }
                                throw new Error("No friendbot URL configured for current network");
                            case 3:
                                _context23.p = 3;
                                _context23.n = 4;
                                return this.httpClient.post("".concat(friendbotUrl, "?addr=").concat(encodeURIComponent(account)));
                            case 4:
                                response = _context23.v;
                                if (response.data.result_meta_xdr) {
                                    _context23.n = 7;
                                    break;
                                }
                                _context23.n = 5;
                                return this.getTransaction(response.data.hash);
                            case 5:
                                txMeta = _context23.v;
                                if (!(txMeta.status !== _api.Api.GetTransactionStatus.SUCCESS)) {
                                    _context23.n = 6;
                                    break;
                                }
                                throw new Error("Funding account ".concat(address, " failed"));
                            case 6:
                                meta = txMeta.resultMetaXdr;
                                _context23.n = 8;
                                break;
                            case 7:
                                meta = _stellarBase.xdr.TransactionMeta.fromXDR(response.data.result_meta_xdr, "base64");
                            case 8:
                                sequence = findCreatedAccountSequenceInTransactionMeta(meta);
                                return _context23.a(2, new _stellarBase.Account(account, sequence));
                            case 9:
                                _context23.p = 9;
                                _t7 = _context23.v;
                                if (!(((_error$response = _t7.response) === null || _error$response === void 0 ? void 0 : _error$response.status) === 400)) {
                                    _context23.n = 10;
                                    break;
                                }
                                if (!((_error$response$detai = _t7.response.detail) !== null && _error$response$detai !== void 0 && _error$response$detai.includes("createAccountAlreadyExist"))) {
                                    _context23.n = 10;
                                    break;
                                }
                                return _context23.a(2, this.getAccount(account));
                            case 10:
                                throw _t7;
                            case 11:
                                return _context23.a(2);
                        }
                    }, _callee23, this, [
                        [
                            3,
                            9
                        ]
                    ]);
                }));
                function requestAirdrop(_x29, _x30) {
                    return _requestAirdrop.apply(this, arguments);
                }
                return requestAirdrop;
            }()
        },
        {
            key: "fundAddress",
            value: function() {
                var _fundAddress = _asyncToGenerator(_regenerator().m(function _callee24(address, friendbotUrl) {
                    var response, txResponse, _error$response2, _error$response$data$, _error$response$data, _t8, _t9;
                    return _regenerator().w(function(_context24) {
                        while(1)switch(_context24.p = _context24.n){
                            case 0:
                                if (!(!_stellarBase.StrKey.isValidEd25519PublicKey(address) && !_stellarBase.StrKey.isValidContract(address))) {
                                    _context24.n = 1;
                                    break;
                                }
                                throw new Error("Invalid address: ".concat(address, ". Expected a Stellar account (G...) or contract (C...) address."));
                            case 1:
                                _t8 = friendbotUrl;
                                if (_t8) {
                                    _context24.n = 3;
                                    break;
                                }
                                _context24.n = 2;
                                return this.getNetwork();
                            case 2:
                                _t8 = _context24.v.friendbotUrl;
                            case 3:
                                friendbotUrl = _t8;
                                if (friendbotUrl) {
                                    _context24.n = 4;
                                    break;
                                }
                                throw new Error("No friendbot URL configured for current network");
                            case 4:
                                _context24.p = 4;
                                _context24.n = 5;
                                return this.httpClient.post("".concat(friendbotUrl, "?addr=").concat(encodeURIComponent(address)));
                            case 5:
                                response = _context24.v;
                                _context24.n = 6;
                                return this.getTransaction(response.data.hash);
                            case 6:
                                txResponse = _context24.v;
                                if (!(txResponse.status !== _api.Api.GetTransactionStatus.SUCCESS)) {
                                    _context24.n = 7;
                                    break;
                                }
                                throw new Error("Funding address ".concat(address, " failed: transaction status ").concat(txResponse.status));
                            case 7:
                                return _context24.a(2, txResponse);
                            case 8:
                                _context24.p = 8;
                                _t9 = _context24.v;
                                if (!(((_error$response2 = _t9.response) === null || _error$response2 === void 0 ? void 0 : _error$response2.status) === 400)) {
                                    _context24.n = 9;
                                    break;
                                }
                                throw new Error((_error$response$data$ = (_error$response$data = _t9.response.data) === null || _error$response$data === void 0 ? void 0 : _error$response$data.detail) !== null && _error$response$data$ !== void 0 ? _error$response$data$ : "Bad Request");
                            case 9:
                                throw _t9;
                            case 10:
                                return _context24.a(2);
                        }
                    }, _callee24, this, [
                        [
                            4,
                            8
                        ]
                    ]);
                }));
                function fundAddress(_x31, _x32) {
                    return _fundAddress.apply(this, arguments);
                }
                return fundAddress;
            }()
        },
        {
            key: "getFeeStats",
            value: function() {
                var _getFeeStats = _asyncToGenerator(_regenerator().m(function _callee25() {
                    return _regenerator().w(function(_context25) {
                        while(1)switch(_context25.n){
                            case 0:
                                return _context25.a(2, jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "getFeeStats"));
                        }
                    }, _callee25, this);
                }));
                function getFeeStats() {
                    return _getFeeStats.apply(this, arguments);
                }
                return getFeeStats;
            }()
        },
        {
            key: "getVersionInfo",
            value: function() {
                var _getVersionInfo = _asyncToGenerator(_regenerator().m(function _callee26() {
                    return _regenerator().w(function(_context26) {
                        while(1)switch(_context26.n){
                            case 0:
                                return _context26.a(2, jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "getVersionInfo"));
                        }
                    }, _callee26, this);
                }));
                function getVersionInfo() {
                    return _getVersionInfo.apply(this, arguments);
                }
                return getVersionInfo;
            }()
        },
        {
            key: "getSACBalance",
            value: function() {
                var _getSACBalance = _asyncToGenerator(_regenerator().m(function _callee27(address, sac, networkPassphrase) {
                    var addressString, passphrase, sacId, key, ledgerKey, response, _response$entries$2, lastModifiedLedgerSeq, liveUntilLedgerSeq, val, entry, _t0;
                    return _regenerator().w(function(_context27) {
                        while(1)switch(_context27.n){
                            case 0:
                                addressString = address instanceof _stellarBase.Address ? address.toString() : address;
                                if (_stellarBase.StrKey.isValidContract(addressString)) {
                                    _context27.n = 1;
                                    break;
                                }
                                throw new TypeError("expected contract ID, got ".concat(addressString));
                            case 1:
                                if (!(networkPassphrase !== null && networkPassphrase !== void 0)) {
                                    _context27.n = 2;
                                    break;
                                }
                                _t0 = networkPassphrase;
                                _context27.n = 4;
                                break;
                            case 2:
                                _context27.n = 3;
                                return this.getNetwork().then(function(n) {
                                    return n.passphrase;
                                });
                            case 3:
                                _t0 = _context27.v;
                            case 4:
                                passphrase = _t0;
                                sacId = sac.contractId(passphrase);
                                key = (0, _stellarBase.nativeToScVal)([
                                    "Balance",
                                    addressString
                                ], {
                                    type: [
                                        "symbol",
                                        "address"
                                    ]
                                });
                                ledgerKey = _stellarBase.xdr.LedgerKey.contractData(new _stellarBase.xdr.LedgerKeyContractData({
                                    contract: new _stellarBase.Address(sacId).toScAddress(),
                                    durability: _stellarBase.xdr.ContractDataDurability.persistent(),
                                    key: key
                                }));
                                _context27.n = 5;
                                return this.getLedgerEntries(ledgerKey);
                            case 5:
                                response = _context27.v;
                                if (!(response.entries.length === 0)) {
                                    _context27.n = 6;
                                    break;
                                }
                                return _context27.a(2, {
                                    latestLedger: response.latestLedger
                                });
                            case 6:
                                _response$entries$2 = response.entries[0], lastModifiedLedgerSeq = _response$entries$2.lastModifiedLedgerSeq, liveUntilLedgerSeq = _response$entries$2.liveUntilLedgerSeq, val = _response$entries$2.val;
                                if (!(val.switch().value !== _stellarBase.xdr.LedgerEntryType.contractData().value)) {
                                    _context27.n = 7;
                                    break;
                                }
                                return _context27.a(2, {
                                    latestLedger: response.latestLedger
                                });
                            case 7:
                                entry = (0, _stellarBase.scValToNative)(val.contractData().val());
                                return _context27.a(2, {
                                    latestLedger: response.latestLedger,
                                    balanceEntry: {
                                        liveUntilLedgerSeq: liveUntilLedgerSeq,
                                        lastModifiedLedgerSeq: lastModifiedLedgerSeq,
                                        amount: entry.amount.toString(),
                                        authorized: entry.authorized,
                                        clawback: entry.clawback
                                    }
                                });
                        }
                    }, _callee27, this);
                }));
                function getSACBalance(_x33, _x34, _x35) {
                    return _getSACBalance.apply(this, arguments);
                }
                return getSACBalance;
            }()
        },
        {
            key: "getLedgers",
            value: function() {
                var _getLedgers2 = _asyncToGenerator(_regenerator().m(function _callee28(request) {
                    return _regenerator().w(function(_context28) {
                        while(1)switch(_context28.n){
                            case 0:
                                return _context28.a(2, this._getLedgers(request).then(function(raw) {
                                    var result = {
                                        ledgers: (raw.ledgers || []).map(_parsers.parseRawLedger),
                                        latestLedger: raw.latestLedger,
                                        latestLedgerCloseTime: raw.latestLedgerCloseTime,
                                        oldestLedger: raw.oldestLedger,
                                        oldestLedgerCloseTime: raw.oldestLedgerCloseTime,
                                        cursor: raw.cursor
                                    };
                                    return result;
                                }));
                        }
                    }, _callee28, this);
                }));
                function getLedgers(_x36) {
                    return _getLedgers2.apply(this, arguments);
                }
                return getLedgers;
            }()
        },
        {
            key: "_getLedgers",
            value: function() {
                var _getLedgers3 = _asyncToGenerator(_regenerator().m(function _callee29(request) {
                    return _regenerator().w(function(_context29) {
                        while(1)switch(_context29.n){
                            case 0:
                                return _context29.a(2, jsonrpc.postObject(this.httpClient, this.serverURL.toString(), "getLedgers", request));
                        }
                    }, _callee29, this);
                }));
                function _getLedgers(_x37) {
                    return _getLedgers3.apply(this, arguments);
                }
                return _getLedgers;
            }()
        }
    ]);
}();
}),16272,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.assembleTransaction = assembleTransaction;
var _stellarBase = __turbopack_context__.r(14737);
var _api = __turbopack_context__.r(69140);
var _parsers = __turbopack_context__.r(16800);
function isSorobanTransaction(tx) {
    if (tx.operations.length !== 1) {
        return false;
    }
    switch(tx.operations[0].type){
        case "invokeHostFunction":
        case "extendFootprintTtl":
        case "restoreFootprint":
            return true;
        default:
            return false;
    }
}
function assembleTransaction(raw, simulation) {
    if ("innerTransaction" in raw) {
        return assembleTransaction(raw.innerTransaction, simulation);
    }
    if (!isSorobanTransaction(raw)) {
        throw new TypeError("unsupported transaction: must contain exactly one " + "invokeHostFunction, extendFootprintTtl, or restoreFootprint " + "operation");
    }
    var success = (0, _parsers.parseRawSimulation)(simulation);
    if (!_api.Api.isSimulationSuccess(success)) {
        throw new Error("simulation incorrect: ".concat(JSON.stringify(success)));
    }
    var classicFeeNum;
    try {
        classicFeeNum = BigInt(raw.fee);
    } catch (_unused) {
        classicFeeNum = BigInt(0);
    }
    var rawSorobanData = raw.toEnvelope().v1().tx().ext().value();
    if (rawSorobanData) {
        if (classicFeeNum - rawSorobanData.resourceFee().toBigInt() > BigInt(0)) {
            classicFeeNum -= rawSorobanData.resourceFee().toBigInt();
        }
    }
    var txnBuilder = _stellarBase.TransactionBuilder.cloneFrom(raw, {
        fee: classicFeeNum.toString(),
        sorobanData: success.transactionData.build(),
        networkPassphrase: raw.networkPassphrase
    });
    if (raw.operations[0].type === "invokeHostFunction") {
        var _invokeOp$auth;
        txnBuilder.clearOperations();
        var invokeOp = raw.operations[0];
        var existingAuth = (_invokeOp$auth = invokeOp.auth) !== null && _invokeOp$auth !== void 0 ? _invokeOp$auth : [];
        txnBuilder.addOperation(_stellarBase.Operation.invokeHostFunction({
            source: invokeOp.source,
            func: invokeOp.func,
            auth: existingAuth.length > 0 ? existingAuth : success.result.auth
        }));
    }
    return txnBuilder;
}
}),60604,((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.Utils = void 0;
function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
        return typeof o;
    } : function(o) {
        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
}
function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
    for(var t = 0; t < r.length; t++){
        var o = r[t];
        o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
}
function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e;
}
function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
}
var Utils = exports.Utils = function() {
    function Utils() {
        _classCallCheck(this, Utils);
    }
    return _createClass(Utils, null, [
        {
            key: "validateTimebounds",
            value: function validateTimebounds(transaction) {
                var gracePeriod = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
                if (!transaction.timeBounds) {
                    return false;
                }
                var now = Math.floor(Date.now() / 1000);
                var _transaction$timeBoun = transaction.timeBounds, minTime = _transaction$timeBoun.minTime, maxTime = _transaction$timeBoun.maxTime;
                return now >= Number.parseInt(minTime, 10) - gracePeriod && now <= Number.parseInt(maxTime, 10) + gracePeriod;
            }
        },
        {
            key: "sleep",
            value: function sleep(ms) {
                return new Promise(function(resolve) {
                    return setTimeout(resolve, ms);
                });
            }
        }
    ]);
}();
}),11541,((__turbopack_context__, module, exports) => {


var __TURBOPACK__imported__module__47167__ = /*#__PURE__*/ __turbopack_context__.i(47167);
/*! Axios v1.22.0 Copyright (c) 2026 Matt Zabriskie and contributors */ 'use strict';
/**
 * Create a bound version of a function with a specified `this` context
 *
 * @param {Function} fn - The function to bind
 * @param {*} thisArg - The value to be passed as the `this` parameter
 * @returns {Function} A new function that will call the original function with the specified `this` context
 */ function bind(fn, thisArg) {
    return function wrap() {
        return fn.apply(thisArg, arguments);
    };
}
// utils is a library of generic helper functions non-specific to axios
const { toString } = Object.prototype;
const { getPrototypeOf } = Object;
const { iterator, toStringTag } = Symbol;
/* Creating a function that will check if an object has a property. */ const hasOwnProperty = (({ hasOwnProperty })=>(obj, prop)=>hasOwnProperty.call(obj, prop))(Object.prototype);
const isUnsafeObjectKey = (prop)=>typeof prop === 'string' && (prop === '__proto__' || prop === 'constructor' || prop === 'prototype');
/**
 * Determine whether an inherited object must be treated as a shared-prototype
 * boundary. Cross-realm Object.prototype objects cannot be distinguished
 * reliably from application-created null-prototype objects because their
 * properties are mutable, so all inherited terminal prototypes are excluded
 * as a fail-closed boundary. A null-prototype source still keeps its own
 * properties, as produced by mergeConfig and other safe materialization paths.
 *
 * @param {*} obj The object to inspect
 * @param {*} prototype The object's prototype
 * @param {boolean} source Whether obj is the original traversal source
 *
 * @returns {boolean} True when obj is a safe prototype traversal boundary
 */ const isPrototypeBoundary = (obj, prototype, source)=>obj === Object.prototype || !source && prototype === null;
/**
 * Determine whether an object can retain its identity through code paths that
 * add, replace, and remove config properties without bypassing unsafe-key
 * filtering. Immutable objects, unsafe-key-bearing objects, and objects with
 * accessor or restricted data properties must be materialized instead.
 *
 * @param {*} obj The object to inspect
 *
 * @returns {boolean} True when every own property is safe and fully mutable
 */ const isSafeAndFullyMutable = (obj)=>{
    if (!Object.isExtensible(obj)) {
        return false;
    }
    const props = Object.getOwnPropertyNames(obj);
    if (Object.getOwnPropertySymbols) {
        props.push(...Object.getOwnPropertySymbols(obj));
    }
    return props.every((prop)=>{
        if (isUnsafeObjectKey(prop)) {
            return false;
        }
        const descriptor = Object.getOwnPropertyDescriptor(obj, prop);
        return !!descriptor && descriptor.configurable && descriptor.writable === true;
    });
};
/**
 * Walk the prototype chain (excluding the source realm's Object.prototype)
 * looking for an own `prop`. This distinguishes genuine own/inherited members
 * — including class accessors and template prototypes — from members injected
 * via Object.prototype pollution (e.g. `Object.prototype.username = '...'`),
 * which live on Object.prototype itself and are therefore never matched.
 *
 * @param {*} thing The value whose chain to inspect
 * @param {string|symbol} prop The property key to look for
 *
 * @returns {boolean} True when `prop` is owned below Object.prototype
 */ const hasOwnInPrototypeChain = (thing, prop)=>{
    let obj = thing;
    const seen = [];
    while(obj != null){
        if (seen.indexOf(obj) !== -1) {
            return false;
        }
        seen.push(obj);
        const prototype = getPrototypeOf(obj);
        if (isPrototypeBoundary(obj, prototype, obj === thing)) {
            return false;
        }
        if (hasOwnProperty(obj, prop)) {
            return true;
        }
        obj = prototype;
    }
    return false;
};
/**
 * Read `obj[prop]` only when it is safe from Object.prototype pollution. Own
 * properties and members inherited from a non-Object.prototype source (a class
 * instance or template object) are honored; a value reachable only through a
 * polluted Object.prototype is ignored and `undefined` is returned.
 *
 * @param {*} obj The source object
 * @param {string|symbol} prop The property key to read
 *
 * @returns {*} The resolved value, or undefined when unsafe/absent
 */ const getSafeProp = (obj, prop)=>obj != null && hasOwnInPrototypeChain(obj, prop) ? obj[prop] : undefined;
/**
 * Flatten an object and its application-defined prototype chain into a
 * null-prototype object. Members inherited only from the source realm's
 * Object.prototype are deliberately excluded, while class/template members
 * below that boundary are preserved.
 *
 * @param {*} thing The value to flatten
 *
 * @returns {*} A null-prototype copy, or the original value when it is already
 * structurally safe or is not an object
 */ const toSafeFlatObject = (thing)=>{
    if (thing == null || typeof thing !== 'object' && typeof thing !== 'function') {
        return thing;
    }
    const sourcePrototype = getPrototypeOf(thing);
    if (sourcePrototype === null && isSafeAndFullyMutable(thing)) {
        return thing;
    }
    const result = Object.create(null);
    const merged = Object.create(null);
    const seen = [];
    let current = thing;
    while(current != null){
        if (seen.indexOf(current) !== -1) {
            break;
        }
        seen.push(current);
        const prototype = current === thing ? sourcePrototype : getPrototypeOf(current);
        if (isPrototypeBoundary(current, prototype, current === thing)) {
            break;
        }
        const props = Object.getOwnPropertyNames(current);
        if (Object.getOwnPropertySymbols) {
            props.push(...Object.getOwnPropertySymbols(current));
        }
        for (const prop of props){
            if (isUnsafeObjectKey(prop)) {
                continue;
            }
            if (!hasOwnProperty(merged, prop)) {
                result[prop] = thing[prop];
                merged[prop] = true;
            }
        }
        current = prototype;
    }
    return result;
};
const kindOf = ((cache)=>(thing)=>{
        const str = toString.call(thing);
        return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
    })(Object.create(null));
const kindOfTest = (type)=>{
    type = type.toLowerCase();
    return (thing)=>kindOf(thing) === type;
};
const typeOfTest = (type)=>(thing)=>typeof thing === type;
/**
 * Determine if a value is a non-null object
 *
 * @param {Object} val The value to test
 *
 * @returns {boolean} True if value is an Array, otherwise false
 */ const { isArray } = Array;
/**
 * Determine if a value is undefined
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if the value is undefined, otherwise false
 */ const isUndefined = typeOfTest('undefined');
/**
 * Determine if a value is a Buffer
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a Buffer, otherwise false
 */ function isBuffer(val) {
    return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && isFunction$1(val.constructor.isBuffer) && val.constructor.isBuffer(val);
}
/**
 * Determine if a value is an ArrayBuffer
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is an ArrayBuffer, otherwise false
 */ const isArrayBuffer = kindOfTest('ArrayBuffer');
/**
 * Determine if a value is a view on an ArrayBuffer
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a view on an ArrayBuffer, otherwise false
 */ function isArrayBufferView(val) {
    let result;
    if (typeof ArrayBuffer !== 'undefined' && ArrayBuffer.isView) {
        result = ArrayBuffer.isView(val);
    } else {
        result = val && val.buffer && isArrayBuffer(val.buffer);
    }
    return result;
}
/**
 * Determine if a value is a String
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a String, otherwise false
 */ const isString = typeOfTest('string');
/**
 * Determine if a value is a Function
 *
 * @param {*} val The value to test
 * @returns {boolean} True if value is a Function, otherwise false
 */ const isFunction$1 = typeOfTest('function');
/**
 * Determine if a value is a Number
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a Number, otherwise false
 */ const isNumber = typeOfTest('number');
/**
 * Determine if a value is an Object
 *
 * @param {*} thing The value to test
 *
 * @returns {boolean} True if value is an Object, otherwise false
 */ const isObject = (thing)=>thing !== null && typeof thing === 'object';
/**
 * Determine if a value is a Boolean
 *
 * @param {*} thing The value to test
 * @returns {boolean} True if value is a Boolean, otherwise false
 */ const isBoolean = (thing)=>thing === true || thing === false;
/**
 * Determine if a value is a plain Object
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a plain Object, otherwise false
 */ const isPlainObject = (val)=>{
    if (!isObject(val)) {
        return false;
    }
    const prototype = getPrototypeOf(val);
    return (prototype === null || prototype === Object.prototype || getPrototypeOf(prototype) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
    // value is tagged/iterable, ignoring members reachable only through shared
    // or terminal prototype boundaries. This is exactly what
    // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
    // above (null, Object.prototype, or a terminal null-prototype template) is
    // a boundary, so the walk never inspects anything but `val`'s own members,
    // and stops before even those when `val` is itself the boundary
    // Object.prototype. Checking that inline avoids allocating the walker's
    // `seen` list twice per call on the mergeConfig / merge hot path.
    (isPrototypeBoundary(val, prototype, true) || !hasOwnProperty(val, toStringTag) && !hasOwnProperty(val, iterator));
};
/**
 * Determine if a value is an empty object (safely handles Buffers)
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is an empty object, otherwise false
 */ const isEmptyObject = (val)=>{
    // Early return for non-objects or Buffers to prevent RangeError
    if (!isObject(val) || isBuffer(val)) {
        return false;
    }
    try {
        return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
    } catch (e) {
        // Fallback for any other objects that might cause RangeError with Object.keys()
        return false;
    }
};
/**
 * Determine if a value is a Date
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a Date, otherwise false
 */ const isDate = kindOfTest('Date');
/**
 * Determine if a value is a File
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a File, otherwise false
 */ const isFile = kindOfTest('File');
/**
 * Determine if a value is a React Native Blob
 * React Native "blob": an object with a `uri` attribute. Optionally, it can
 * also have a `name` and `type` attribute to specify filename and content type
 *
 * @see https://github.com/facebook/react-native/blob/26684cf3adf4094eb6c405d345a75bf8c7c0bf88/Libraries/Network/FormData.js#L68-L71
 *
 * @param {*} value The value to test
 *
 * @returns {boolean} True if value is a React Native Blob, otherwise false
 */ const isReactNativeBlob = (value)=>{
    return !!(value && typeof value.uri !== 'undefined');
};
/**
 * Determine if environment is React Native
 * ReactNative `FormData` has a non-standard `getParts()` method
 *
 * @param {*} formData The formData to test
 *
 * @returns {boolean} True if environment is React Native, otherwise false
 */ const isReactNative = (formData)=>formData && typeof formData.getParts !== 'undefined';
/**
 * Determine if a value is a Blob
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a Blob, otherwise false
 */ const isBlob = kindOfTest('Blob');
/**
 * Determine if a value is a FileList
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a FileList, otherwise false
 */ const isFileList = kindOfTest('FileList');
const isSet = kindOfTest('Set');
/**
 * Determine if a value is a Stream
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a Stream, otherwise false
 */ const isStream = (val)=>isObject(val) && isFunction$1(val.pipe);
/**
 * Determine if a value is a FormData
 *
 * @param {*} thing The value to test
 *
 * @returns {boolean} True if value is an FormData, otherwise false
 */ function getGlobal() {
    if (typeof globalThis !== 'undefined') return globalThis;
    if (typeof self !== 'undefined') return self;
    if (typeof window !== 'undefined') return window;
    if ("TURBOPACK compile-time truthy", 1) return /*TURBOPACK member replacement*/ __turbopack_context__.g;
    //TURBOPACK unreachable
    ;
}
const G = getGlobal();
const FormDataCtor = typeof G.FormData !== 'undefined' ? G.FormData : undefined;
const isFormData = (thing)=>{
    if (!thing) return false;
    if (FormDataCtor && thing instanceof FormDataCtor) return true;
    // Reject plain objects inheriting directly from Object.prototype so prototype-pollution gadgets can't spoof FormData.
    const proto = getPrototypeOf(thing);
    if (!proto || proto === Object.prototype) return false;
    if (!isFunction$1(thing.append)) return false;
    const kind = kindOf(thing);
    return kind === 'formdata' || kind === 'object' && isFunction$1(thing.toString) && thing.toString() === '[object FormData]';
};
/**
 * Determine if a value is a URLSearchParams object
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a URLSearchParams object, otherwise false
 */ const isURLSearchParams = kindOfTest('URLSearchParams');
const [isReadableStream, isRequest, isResponse, isHeaders] = [
    'ReadableStream',
    'Request',
    'Response',
    'Headers'
].map(kindOfTest);
/**
 * Trim excess whitespace off the beginning and end of a string
 *
 * @param {String} str The String to trim
 *
 * @returns {String} The String freed of excess whitespace
 */ const trim = (str)=>{
    return str.trim ? str.trim() : str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, '');
};
/**
 * Iterate over an Array or an Object invoking a function for each item.
 *
 * If `obj` is an Array callback will be called passing
 * the value, index, and complete array for each item.
 *
 * If 'obj' is an Object callback will be called passing
 * the value, key, and complete object for each property.
 *
 * @param {Object|Array<unknown>} obj The object to iterate
 * @param {Function} fn The callback to invoke for each item
 *
 * @param {Object} [options]
 * @param {Boolean} [options.allOwnKeys = false]
 * @returns {any}
 */ function forEach(obj, fn, { allOwnKeys = false } = {}) {
    // Don't bother if no value provided
    if (obj === null || typeof obj === 'undefined') {
        return;
    }
    let i;
    let l;
    // Force an array if not already something iterable
    if (typeof obj !== 'object') {
        /*eslint no-param-reassign:0*/ obj = [
            obj
        ];
    }
    if (isArray(obj)) {
        // Iterate over array values
        for(i = 0, l = obj.length; i < l; i++){
            fn.call(null, obj[i], i, obj);
        }
    } else {
        // Buffer check
        if (isBuffer(obj)) {
            return;
        }
        // Iterate over object keys
        const keys = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
        const len = keys.length;
        let key;
        for(i = 0; i < len; i++){
            key = keys[i];
            fn.call(null, obj[key], key, obj);
        }
    }
}
/**
 * Finds a key in an object, case-insensitive, returning the actual key name.
 * Returns null if the object is a Buffer or if no match is found.
 *
 * @param {Object} obj - The object to search.
 * @param {string} key - The key to find (case-insensitive).
 * @returns {?string} The actual key name if found, otherwise null.
 */ function findKey(obj, key) {
    if (isBuffer(obj)) {
        return null;
    }
    key = key.toLowerCase();
    const keys = Object.keys(obj);
    let i = keys.length;
    let _key;
    while(i-- > 0){
        _key = keys[i];
        if (key === _key.toLowerCase()) {
            return _key;
        }
    }
    return null;
}
const _global = (()=>{
    /*eslint no-undef:0*/ if (typeof globalThis !== 'undefined') return globalThis;
    return typeof self !== 'undefined' ? self : typeof window !== 'undefined' ? window : /*TURBOPACK member replacement*/ __turbopack_context__.g;
})();
const isContextDefined = (context)=>!isUndefined(context) && context !== _global;
/**
 * Accepts varargs expecting each argument to be an object, then
 * immutably merges the properties of each object and returns result.
 *
 * When multiple objects contain the same key the later object in
 * the arguments list will take precedence.
 *
 * Example:
 *
 * ```js
 * const result = merge({foo: 123}, {foo: 456});
 * console.log(result.foo); // outputs 456
 * ```
 *
 * @param {Object} obj1 Object to merge
 *
 * @returns {Object} Result of all merge properties
 */ function merge(...objs) {
    const { caseless, skipUndefined } = isContextDefined(this) && this || {};
    const result = {};
    // Caseless lookup only applies to string keys — symbol keys are
    // identity-matched. Every string key that reaches `result` passes through
    // this index first, so it can never hold two case variants of one key and a
    // lowercase -> key map is exactly what findKey(result, key) would rescan
    // Object.keys(result) for on each assignment.
    const lowerCaseKeys = caseless ? Object.create(null) : null;
    const assignValue = (val, key)=>{
        // Skip dangerous property names to prevent prototype pollution
        if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
            return;
        }
        let targetKey = key;
        if (lowerCaseKeys && typeof key === 'string') {
            const lowerKey = key.toLowerCase();
            const knownKey = lowerCaseKeys[lowerKey];
            // A key recorded but absent from `result` was skipped by skipUndefined;
            // the later spelling wins then, as it does for findKey.
            if (knownKey !== undefined && hasOwnProperty(result, knownKey)) {
                targetKey = knownKey;
            } else {
                lowerCaseKeys[lowerKey] = key;
            }
        }
        // Read via own-prop only — a bare `result[targetKey]` walks the prototype
        // chain, so a polluted Object.prototype value could surface here and get
        // copied into the merged result.
        const existing = hasOwnProperty(result, targetKey) ? result[targetKey] : undefined;
        if (isPlainObject(existing) && isPlainObject(val)) {
            result[targetKey] = merge(existing, val);
        } else if (isPlainObject(val)) {
            result[targetKey] = merge({}, val);
        } else if (isArray(val)) {
            result[targetKey] = val.slice();
        } else if (!skipUndefined || !isUndefined(val)) {
            result[targetKey] = val;
        }
    };
    for(let i = 0, l = objs.length; i < l; i++){
        const source = objs[i];
        if (!source || isBuffer(source)) {
            continue;
        }
        forEach(source, assignValue);
        if (typeof source !== 'object' || isArray(source) || !Object.getOwnPropertySymbols) {
            continue;
        }
        const symbols = Object.getOwnPropertySymbols(source);
        for(let j = 0; j < symbols.length; j++){
            const symbol = symbols[j];
            if (propertyIsEnumerable.call(source, symbol)) {
                assignValue(source[symbol], symbol);
            }
        }
    }
    return result;
}
/**
 * Extends object a by mutably adding to it the properties of object b.
 *
 * @param {Object} a The object to be extended
 * @param {Object} b The object to copy properties from
 * @param {Object} thisArg The object to bind function to
 *
 * @param {Object} [options]
 * @param {Boolean} [options.allOwnKeys]
 * @returns {Object} The resulting value of object a
 */ const extend = (a, b, thisArg, { allOwnKeys } = {})=>{
    forEach(b, (val, key)=>{
        if (thisArg && isFunction$1(val)) {
            Object.defineProperty(a, key, {
                // Null-proto descriptor so a polluted Object.prototype.get cannot
                // hijack defineProperty's accessor-vs-data resolution.
                __proto__: null,
                value: bind(val, thisArg),
                writable: true,
                enumerable: true,
                configurable: true
            });
        } else {
            Object.defineProperty(a, key, {
                __proto__: null,
                value: val,
                writable: true,
                enumerable: true,
                configurable: true
            });
        }
    }, {
        allOwnKeys
    });
    return a;
};
/**
 * Remove byte order marker. This catches EF BB BF (the UTF-8 BOM)
 *
 * @param {string} content with BOM
 *
 * @returns {string} content value without BOM
 */ const stripBOM = (content)=>{
    if (content.charCodeAt(0) === 0xfeff) {
        content = content.slice(1);
    }
    return content;
};
/**
 * Inherit the prototype methods from one constructor into another
 * @param {function} constructor
 * @param {function} superConstructor
 * @param {object} [props]
 * @param {object} [descriptors]
 *
 * @returns {void}
 */ const inherits = (constructor, superConstructor, props, descriptors)=>{
    constructor.prototype = Object.create(superConstructor.prototype, descriptors);
    Object.defineProperty(constructor.prototype, 'constructor', {
        __proto__: null,
        value: constructor,
        writable: true,
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(constructor, 'super', {
        __proto__: null,
        value: superConstructor.prototype
    });
    props && Object.assign(constructor.prototype, props);
};
/**
 * Resolve object with deep prototype chain to a flat object
 * @param {Object} sourceObj source object
 * @param {Object} [destObj]
 * @param {Function|Boolean} [filter]
 * @param {Function} [propFilter]
 *
 * @returns {Object}
 */ const toFlatObject = (sourceObj, destObj, filter, propFilter)=>{
    let props;
    let i;
    let prop;
    const merged = {};
    destObj = destObj || {};
    // eslint-disable-next-line no-eq-null,eqeqeq
    if (sourceObj == null) return destObj;
    do {
        props = Object.getOwnPropertyNames(sourceObj);
        i = props.length;
        while(i-- > 0){
            prop = props[i];
            if ((!propFilter || propFilter(prop, sourceObj, destObj)) && !merged[prop]) {
                destObj[prop] = sourceObj[prop];
                merged[prop] = true;
            }
        }
        sourceObj = filter !== false && getPrototypeOf(sourceObj);
    }while (sourceObj && (!filter || filter(sourceObj, destObj)) && sourceObj !== Object.prototype)
    return destObj;
};
/**
 * Determines whether a string ends with the characters of a specified string
 *
 * @param {String} str
 * @param {String} searchString
 * @param {Number} [position= 0]
 *
 * @returns {boolean}
 */ const endsWith = (str, searchString, position)=>{
    str = String(str);
    if (position === undefined || position > str.length) {
        position = str.length;
    }
    position -= searchString.length;
    const lastIndex = str.indexOf(searchString, position);
    return lastIndex !== -1 && lastIndex === position;
};
/**
 * Returns new array from array like object or null if failed
 *
 * @param {*} [thing]
 *
 * @returns {?Array}
 */ const toArray = (thing)=>{
    if (!thing) return null;
    if (isArray(thing)) return thing;
    let i = thing.length;
    if (!Number.isSafeInteger(i) || i < 0 || i > 0xffffffff) return null;
    // Bound the copy by actual indexed properties, including hidden and inherited
    // members of array-like collections, rather than by the declared length alone.
    const indexes = new Set();
    const seen = new Set();
    let source = thing;
    while(source != null && indexes.size < i){
        if (seen.has(source)) return null;
        seen.add(source);
        const prototype = getPrototypeOf(source);
        if (isPrototypeBoundary(source, prototype, source === thing)) break;
        Object.getOwnPropertyNames(source).forEach((key)=>{
            const index = +key;
            if (Number.isInteger(index) && index >= 0 && index < i && String(index) === key && hasOwnProperty(source, key)) {
                indexes.add(index);
            }
        });
        source = prototype;
    }
    if (indexes.size !== i) return null;
    const arr = new Array(i);
    while(i-- > 0){
        arr[i] = thing[i];
    }
    return arr;
};
/**
 * Checking if the Uint8Array exists and if it does, it returns a function that checks if the
 * thing passed in is an instance of Uint8Array
 *
 * @param {TypedArray}
 *
 * @returns {Array}
 */ // eslint-disable-next-line func-names
const isTypedArray = ((TypedArray)=>{
    // eslint-disable-next-line func-names
    return (thing)=>{
        return TypedArray && thing instanceof TypedArray;
    };
})(typeof Uint8Array !== 'undefined' && getPrototypeOf(Uint8Array));
/**
 * For each entry in the object, call the function with the key and value.
 *
 * @param {Object<any, any>} obj - The object to iterate over.
 * @param {Function} fn - The function to call for each entry.
 *
 * @returns {void}
 */ const forEachEntry = (obj, fn)=>{
    const generator = obj && obj[iterator];
    const _iterator = generator.call(obj);
    let result;
    while((result = _iterator.next()) && !result.done){
        const pair = result.value;
        fn.call(obj, pair[0], pair[1]);
    }
};
/**
 * It takes a regular expression and a string, and returns an array of all the matches
 *
 * @param {string} regExp - The regular expression to match against.
 * @param {string} str - The string to search.
 *
 * @returns {Array<boolean>}
 */ const matchAll = (regExp, str)=>{
    let matches;
    const arr = [];
    while((matches = regExp.exec(str)) !== null){
        arr.push(matches);
    }
    return arr;
};
/* Checking if the kindOfTest function returns true when passed an HTMLFormElement. */ const isHTMLForm = kindOfTest('HTMLFormElement');
const toCamelCase = (str)=>{
    return str.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function replacer(m, p1, p2) {
        return p1.toUpperCase() + p2;
    });
};
const { propertyIsEnumerable } = Object.prototype;
/**
 * Determine if a value is a RegExp object
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a RegExp object, otherwise false
 */ const isRegExp = kindOfTest('RegExp');
const reduceDescriptors = (obj, reducer)=>{
    const descriptors = Object.getOwnPropertyDescriptors(obj);
    const reducedDescriptors = {};
    forEach(descriptors, (descriptor, name)=>{
        let ret;
        if ((ret = reducer(descriptor, name, obj)) !== false) {
            reducedDescriptors[name] = ret || descriptor;
        }
    });
    Object.defineProperties(obj, reducedDescriptors);
};
/**
 * Makes all methods read-only
 * @param {Object} obj
 */ const freezeMethods = (obj)=>{
    reduceDescriptors(obj, (descriptor, name)=>{
        // skip restricted props in strict mode
        if (isFunction$1(obj) && [
            'arguments',
            'caller',
            'callee'
        ].includes(name)) {
            return false;
        }
        const value = obj[name];
        if (!isFunction$1(value)) return;
        descriptor.enumerable = false;
        if ('writable' in descriptor) {
            descriptor.writable = false;
            return;
        }
        if (!descriptor.set) {
            descriptor.set = ()=>{
                throw Error("Can not rewrite read-only method '" + name + "'");
            };
        }
    });
};
/**
 * Converts an array or a delimited string into an object set with values as keys and true as values.
 * Useful for fast membership checks.
 *
 * @param {Array|string} arrayOrString - The array or string to convert.
 * @param {string} delimiter - The delimiter to use if input is a string.
 * @returns {Object} An object with keys from the array or string, values set to true.
 */ const toObjectSet = (arrayOrString, delimiter)=>{
    const obj = {};
    const define = (arr)=>{
        arr.forEach((value)=>{
            obj[value] = true;
        });
    };
    isArray(arrayOrString) ? define(arrayOrString) : define(String(arrayOrString).split(delimiter));
    return obj;
};
const noop = ()=>{};
const toFiniteNumber = (value, defaultValue)=>{
    return value != null && Number.isFinite(value = +value) ? value : defaultValue;
};
/**
 * If the thing is a FormData object, return true, otherwise return false.
 *
 * @param {unknown} thing - The thing to check.
 *
 * @returns {boolean}
 */ function isSpecCompliantForm(thing) {
    return !!(thing && isFunction$1(thing.append) && thing[toStringTag] === 'FormData' && thing[iterator]);
}
/**
 * Recursively converts an object to a JSON-compatible object, handling circular references and Buffers.
 *
 * @param {Object} obj - The object to convert.
 * @returns {Object} The JSON-compatible object.
 */ const toJSONObject = (obj)=>{
    const visited = new WeakSet();
    const visit = (source)=>{
        if (isObject(source)) {
            if (visited.has(source)) {
                return;
            }
            //Buffer check
            if (isBuffer(source)) {
                return source;
            }
            if (!('toJSON' in source)) {
                // add-on descent / delete-on-ascent: preserves path semantics, so DAG nodes serialise at every occurrence (see #7230).
                visited.add(source);
                let target;
                if (isSet(source)) {
                    target = [];
                    for (const value of source){
                        const reducedValue = visit(value);
                        !isUndefined(reducedValue) && target.push(reducedValue);
                    }
                } else {
                    target = isArray(source) ? [] : {};
                    forEach(source, (value, key)=>{
                        const reducedValue = visit(value);
                        !isUndefined(reducedValue) && (target[key] = reducedValue);
                    });
                }
                visited.delete(source);
                return target;
            }
        }
        return source;
    };
    return visit(obj);
};
/**
 * Determines if a value is an async function.
 *
 * @param {*} thing - The value to test.
 * @returns {boolean} True if value is an async function, otherwise false.
 */ const isAsyncFn = kindOfTest('AsyncFunction');
/**
 * Determines if a value is thenable (has then and catch methods).
 *
 * @param {*} thing - The value to test.
 * @returns {boolean} True if value is thenable, otherwise false.
 */ const isThenable = (thing)=>thing && (isObject(thing) || isFunction$1(thing)) && isFunction$1(thing.then) && isFunction$1(thing.catch);
// original code
// https://github.com/DigitalBrainJS/AxiosPromise/blob/16deab13710ec09779922131f3fa5954320f83ab/lib/utils.js#L11-L34
/**
 * Provides a cross-platform setImmediate implementation.
 * Uses native setImmediate if available, otherwise falls back to postMessage or setTimeout.
 *
 * @param {boolean} setImmediateSupported - Whether setImmediate is supported.
 * @param {boolean} postMessageSupported - Whether postMessage is supported.
 * @returns {Function} A function to schedule a callback asynchronously.
 */ const _setImmediate = ((setImmediateSupported, postMessageSupported)=>{
    if (setImmediateSupported) {
        return setImmediate;
    }
    return postMessageSupported ? ((token, callbacks)=>{
        _global.addEventListener('message', ({ source, data })=>{
            if (source === _global && data === token) {
                callbacks.length && callbacks.shift()();
            }
        }, false);
        return (cb)=>{
            callbacks.push(cb);
            _global.postMessage(token, '*');
        };
    })(`axios@${Math.random()}`, []) : (cb)=>setTimeout(cb);
})(typeof setImmediate === 'function', isFunction$1(_global.postMessage));
/**
 * Schedules a microtask or asynchronous callback as soon as possible.
 * Uses queueMicrotask if available, otherwise falls back to process.nextTick or _setImmediate.
 *
 * @type {Function}
 */ const asap = typeof queueMicrotask !== 'undefined' ? queueMicrotask.bind(_global) : typeof __TURBOPACK__imported__module__47167__["default"] !== 'undefined' && __TURBOPACK__imported__module__47167__["default"].nextTick || _setImmediate;
// *********************
const isIterable = (thing)=>thing != null && isFunction$1(thing[iterator]);
/**
 * Determine if a value is iterable via an iterator that is NOT sourced solely
 * from a polluted Object.prototype. Use this instead of `isIterable` whenever
 * the iterable comes from untrusted input (e.g. user-supplied header sources),
 * so `Object.prototype[Symbol.iterator] = ...` cannot turn an ordinary object
 * into an attacker-controlled entries iterator.
 *
 * @param {*} thing The value to test
 *
 * @returns {boolean} True if value has a non-polluted iterator
 */ const isSafeIterable = (thing)=>thing != null && hasOwnInPrototypeChain(thing, iterator) && isIterable(thing);
var utils$1 = {
    isArray,
    isArrayBuffer,
    isBuffer,
    isFormData,
    isArrayBufferView,
    isString,
    isNumber,
    isBoolean,
    isObject,
    isPlainObject,
    isEmptyObject,
    isReadableStream,
    isRequest,
    isResponse,
    isHeaders,
    isUndefined,
    isDate,
    isFile,
    isReactNativeBlob,
    isReactNative,
    isBlob,
    isRegExp,
    isFunction: isFunction$1,
    isStream,
    isURLSearchParams,
    isTypedArray,
    isFileList,
    forEach,
    merge,
    extend,
    trim,
    stripBOM,
    inherits,
    toFlatObject,
    kindOf,
    kindOfTest,
    endsWith,
    toArray,
    forEachEntry,
    matchAll,
    isHTMLForm,
    hasOwnProperty,
    hasOwnProp: hasOwnProperty,
    hasOwnInPrototypeChain,
    getSafeProp,
    toSafeFlatObject,
    reduceDescriptors,
    freezeMethods,
    toObjectSet,
    toCamelCase,
    noop,
    toFiniteNumber,
    findKey,
    global: _global,
    isContextDefined,
    isSpecCompliantForm,
    toJSONObject,
    isAsyncFn,
    isThenable,
    setImmediate: _setImmediate,
    asap,
    isIterable,
    isSafeIterable
};
// RawAxiosHeaders whose duplicates are ignored by node
// c.f. https://nodejs.org/api/http.html#http_message_headers
const ignoreDuplicateOf = utils$1.toObjectSet([
    'age',
    'authorization',
    'content-length',
    'content-type',
    'etag',
    'expires',
    'from',
    'host',
    'if-modified-since',
    'if-unmodified-since',
    'last-modified',
    'location',
    'max-forwards',
    'proxy-authorization',
    'referer',
    'retry-after',
    'user-agent'
]);
/**
 * Parse headers into an object
 *
 * ```
 * Date: Wed, 27 Aug 2014 08:58:49 GMT
 * Content-Type: application/json
 * Connection: keep-alive
 * Transfer-Encoding: chunked
 * ```
 *
 * @param {String} rawHeaders Headers needing to be parsed
 *
 * @returns {Object} Headers parsed into an object
 */ var parseHeaders = (rawHeaders)=>{
    // Header names are data, including __proto__; avoid inherited setters.
    const parsed = Object.create(null);
    let key;
    let val;
    let i;
    rawHeaders && rawHeaders.split('\n').forEach(function parser(line) {
        i = line.indexOf(':');
        key = line.substring(0, i).trim().toLowerCase();
        val = line.substring(i + 1).trim();
        const hasKey = utils$1.hasOwnProp(parsed, key);
        if (!key || hasKey && utils$1.hasOwnProp(ignoreDuplicateOf, key)) {
            return;
        }
        if (key === 'set-cookie') {
            if (hasKey) {
                parsed[key].push(val);
            } else {
                parsed[key] = [
                    val
                ];
            }
        } else {
            parsed[key] = hasKey ? parsed[key] + ', ' + val : val;
        }
    });
    return parsed;
};
function trimSPorHTAB(str) {
    let start = 0;
    let end = str.length;
    while(start < end){
        const code = str.charCodeAt(start);
        if (code !== 0x09 && code !== 0x20) {
            break;
        }
        start += 1;
    }
    while(end > start){
        const code = str.charCodeAt(end - 1);
        if (code !== 0x09 && code !== 0x20) {
            break;
        }
        end -= 1;
    }
    return start === 0 && end === str.length ? str : str.slice(start, end);
}
// The control-code ranges are intentional: header sanitization strips C0/DEL bytes.
// eslint-disable-next-line no-control-regex
const INVALID_UNICODE_HEADER_VALUE_CHARS = new RegExp('[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+', 'g');
// eslint-disable-next-line no-control-regex
const INVALID_BYTE_STRING_HEADER_VALUE_CHARS = new RegExp('[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+', 'g');
function sanitizeValue(value, invalidChars) {
    if (utils$1.isArray(value)) {
        return value.map((item)=>sanitizeValue(item, invalidChars));
    }
    return trimSPorHTAB(String(value).replace(invalidChars, ''));
}
const sanitizeHeaderValue = (value)=>sanitizeValue(value, INVALID_UNICODE_HEADER_VALUE_CHARS);
const sanitizeByteStringHeaderValue = (value)=>sanitizeValue(value, INVALID_BYTE_STRING_HEADER_VALUE_CHARS);
function toByteStringHeaderObject(headers) {
    const byteStringHeaders = Object.create(null);
    utils$1.forEach(headers.toJSON(), (value, header)=>{
        byteStringHeaders[header] = sanitizeByteStringHeaderValue(value);
    });
    return byteStringHeaders;
}
const $internals$1 = Symbol('internals');
function normalizeHeader(header) {
    return header && String(header).trim().toLowerCase();
}
function normalizeValue(value) {
    if (value === false || value == null) {
        return value;
    }
    return utils$1.isArray(value) ? value.map(normalizeValue) : sanitizeHeaderValue(String(value));
}
function parseTokens(str) {
    const tokens = Object.create(null);
    const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let match;
    while(match = tokensRE.exec(str)){
        tokens[match[1]] = match[2];
    }
    return tokens;
}
const parameterNameRE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function trimOWS(value) {
    let start = 0;
    let end = value.length;
    while(start < end){
        const code = value.charCodeAt(start);
        if (code !== 0x09 && code !== 0x20) {
            break;
        }
        start += 1;
    }
    while(end > start){
        const code = value.charCodeAt(end - 1);
        if (code !== 0x09 && code !== 0x20) {
            break;
        }
        end -= 1;
    }
    return start === 0 && end === value.length ? value : value.slice(start, end);
}
function decodeQuotedString(value) {
    const last = value.length - 1;
    if (last < 1 || value.charCodeAt(0) !== 0x22 || value.charCodeAt(last) !== 0x22) {
        return value;
    }
    let decoded = '';
    for(let i = 1; i < last; i++){
        const code = value.charCodeAt(i);
        if (code === 0x22) {
            return value;
        }
        if (code === 0x5c) {
            i += 1;
            if (i >= last) {
                return value;
            }
        }
        decoded += value[i];
    }
    return decoded;
}
function parseParameters(value) {
    const parameters = Object.create(null);
    const str = String(value);
    let start = 0;
    let quoted = false;
    let escaped = false;
    function parseParameter(end) {
        const part = trimOWS(str.slice(start, end));
        const equals = part.indexOf('=');
        if (equals < 1) {
            return;
        }
        const name = trimOWS(part.slice(0, equals));
        if (!parameterNameRE.test(name)) {
            return;
        }
        const normalizedName = name.toLowerCase();
        if (normalizedName === '__proto__' || normalizedName === 'constructor' || normalizedName === 'prototype') {
            return;
        }
        const parameterValue = trimOWS(part.slice(equals + 1));
        parameters[normalizedName] = decodeQuotedString(parameterValue);
    }
    for(let i = 0; i < str.length; i++){
        const code = str.charCodeAt(i);
        if (quoted) {
            if (escaped) {
                escaped = false;
            } else if (code === 0x5c) {
                escaped = true;
            } else if (code === 0x22) {
                quoted = false;
            }
        } else if (code === 0x22) {
            quoted = true;
        } else if (code === 0x2c || code === 0x3b) {
            parseParameter(i);
            start = i + 1;
        }
    }
    parseParameter(str.length);
    return parameters;
}
const isValidHeaderName = (str)=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim());
// `__proto__` is a valid field name, and the one name the uppercase mapping at
// the bottom of this file cannot reach: it is inherited from Object.prototype
// instead of being declared on AxiosHeaders.prototype, so `self.__proto__ = v`
// runs the inherited setter. That silently discards the header, and an array
// value replaces the instance prototype, taking every method with it.
// Store it under the same kind of case variant that mapping uses for `set` and
// `constructor`. Header lookup is caseless, so it reads back under either
// spelling, and no own `__proto__` slot is ever created for a later
// `Object.assign` to copy onto a plain object through the same setter.
const PROTO_HEADER_SLOT = '__Proto__';
const headerSlot = (name)=>name === '__proto__' ? PROTO_HEADER_SLOT : name;
function matchHeaderValue(context, value, header, filter, isHeaderNameFilter) {
    if (utils$1.isFunction(filter)) {
        return filter.call(context, value, header);
    }
    if (isHeaderNameFilter) {
        value = header;
    }
    if (!utils$1.isString(value)) return;
    if (utils$1.isString(filter)) {
        return value.indexOf(filter) !== -1;
    }
    if (utils$1.isRegExp(filter)) {
        return filter.test(value);
    }
}
function formatHeader(header) {
    return header.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (w, char, str)=>{
        return char.toUpperCase() + str;
    });
}
function buildAccessors(obj, header) {
    const accessorName = utils$1.toCamelCase(' ' + header);
    [
        'get',
        'set',
        'has'
    ].forEach((methodName)=>{
        Object.defineProperty(obj, methodName + accessorName, {
            // Null-proto descriptor so a polluted Object.prototype.get cannot turn
            // this data descriptor into an accessor descriptor on the way in.
            __proto__: null,
            value: function(arg1, arg2, arg3) {
                return this[methodName].call(this, header, arg1, arg2, arg3);
            },
            configurable: true
        });
    });
}
class AxiosHeaders {
    constructor(headers){
        headers && this.set(headers);
    }
    set(header, valueOrRewrite, rewrite) {
        const self1 = this;
        function setHeader(_value, _header, _rewrite) {
            const lHeader = normalizeHeader(_header);
            if (!lHeader) {
                return;
            }
            const key = utils$1.findKey(self1, lHeader);
            if (!key || self1[key] === undefined || _rewrite === true || _rewrite === undefined && self1[key] !== false) {
                self1[headerSlot(key || _header)] = normalizeValue(_value);
            }
        }
        const setHeaders = (headers, _rewrite)=>utils$1.forEach(headers, (_value, _header)=>setHeader(_value, _header, _rewrite));
        if (utils$1.isPlainObject(header) || header instanceof this.constructor) {
            setHeaders(header, valueOrRewrite);
        } else if (utils$1.isString(header) && (header = header.trim()) && !isValidHeaderName(header)) {
            setHeaders(parseHeaders(header), valueOrRewrite);
        } else if (utils$1.isObject(header) && utils$1.isSafeIterable(header)) {
            let obj = Object.create(null), dest, key;
            for (const entry of header){
                if (!utils$1.isArray(entry)) {
                    throw new TypeError('Object iterator must return a key-value pair');
                }
                key = entry[0];
                if (utils$1.hasOwnProp(obj, key)) {
                    dest = obj[key];
                    obj[key] = utils$1.isArray(dest) ? [
                        ...dest,
                        entry[1]
                    ] : [
                        dest,
                        entry[1]
                    ];
                } else {
                    obj[key] = entry[1];
                }
            }
            setHeaders(obj, valueOrRewrite);
        } else {
            header != null && setHeader(valueOrRewrite, header, rewrite);
        }
        return this;
    }
    get(header, parser) {
        header = normalizeHeader(header);
        if (header) {
            const key = utils$1.findKey(this, header);
            if (key) {
                const value = this[key];
                if (!parser) {
                    return value;
                }
                if (parser === true) {
                    return parseTokens(value);
                }
                if (utils$1.isFunction(parser)) {
                    return parser.call(this, value, key);
                }
                if (utils$1.isRegExp(parser)) {
                    return parser.exec(value);
                }
                throw new TypeError('parser must be boolean|regexp|function');
            }
        }
    }
    has(header, matcher) {
        header = normalizeHeader(header);
        if (header) {
            const key = utils$1.findKey(this, header);
            return !!(key && this[key] !== undefined && (!matcher || matchHeaderValue(this, this[key], key, matcher)));
        }
        return false;
    }
    delete(header, matcher) {
        const self1 = this;
        let deleted = false;
        function deleteHeader(_header) {
            _header = normalizeHeader(_header);
            if (_header) {
                const key = utils$1.findKey(self1, _header);
                if (key && (!matcher || matchHeaderValue(self1, self1[key], key, matcher))) {
                    delete self1[key];
                    deleted = true;
                }
            }
        }
        if (utils$1.isArray(header)) {
            header.forEach(deleteHeader);
        } else {
            deleteHeader(header);
        }
        return deleted;
    }
    clear(matcher) {
        const keys = Object.keys(this);
        let i = keys.length;
        let deleted = false;
        while(i--){
            const key = keys[i];
            if (!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
                delete this[key];
                deleted = true;
            }
        }
        return deleted;
    }
    normalize(format) {
        const self1 = this;
        const headers = Object.create(null);
        utils$1.forEach(this, (value, header)=>{
            const key = utils$1.findKey(headers, header);
            if (key) {
                self1[key] = normalizeValue(value);
                delete self1[header];
                return;
            }
            const normalized = headerSlot(format ? formatHeader(header) : String(header).trim());
            if (normalized !== header) {
                delete self1[header];
            }
            self1[normalized] = normalizeValue(value);
            headers[normalized] = true;
        });
        return this;
    }
    concat(...targets) {
        return this.constructor.concat(this, ...targets);
    }
    toJSON(asStrings) {
        const obj = Object.create(null);
        utils$1.forEach(this, (value, header)=>{
            value != null && value !== false && (obj[header] = asStrings && utils$1.isArray(value) ? value.join(', ') : value);
        });
        return obj;
    }
    [Symbol.iterator]() {
        return Object.entries(this.toJSON())[Symbol.iterator]();
    }
    toString() {
        return Object.entries(this.toJSON()).map(([header, value])=>header + ': ' + value).join('\n');
    }
    getSetCookie() {
        const value = this.get('set-cookie');
        return utils$1.isArray(value) ? value : value == null || value === false ? [] : [
            value
        ];
    }
    get [Symbol.toStringTag]() {
        return 'AxiosHeaders';
    }
    static from(thing) {
        return thing instanceof this ? thing : new this(thing);
    }
    static parseParameters(value) {
        return parseParameters(value);
    }
    static concat(first, ...targets) {
        const computed = new this(first);
        targets.forEach((target)=>computed.set(target));
        return computed;
    }
    static accessor(header) {
        const internals = this[$internals$1] = this[$internals$1] = {
            accessors: {}
        };
        const accessors = internals.accessors;
        const prototype = this.prototype;
        function defineAccessor(_header) {
            const lHeader = normalizeHeader(_header);
            if (!accessors[lHeader]) {
                buildAccessors(prototype, _header);
                accessors[lHeader] = true;
            }
        }
        utils$1.isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);
        return this;
    }
}
AxiosHeaders.accessor([
    'Content-Type',
    'Content-Length',
    'Content-Encoding',
    'Accept',
    'Accept-Encoding',
    'User-Agent',
    'Authorization'
]);
// reserved names hotfix
utils$1.reduceDescriptors(AxiosHeaders.prototype, ({ value }, key)=>{
    let mapped = key[0].toUpperCase() + key.slice(1); // map `set` => `Set`
    return {
        get: ()=>value,
        set (headerValue) {
            this[mapped] = headerValue;
        }
    };
});
utils$1.freezeMethods(AxiosHeaders);
const REDACTED = '[REDACTED ****]';
function hasOwnOrPrototypeToJSON(source) {
    if (utils$1.hasOwnProp(source, 'toJSON')) {
        return true;
    }
    let prototype = Object.getPrototypeOf(source);
    while(prototype && prototype !== Object.prototype){
        if (utils$1.hasOwnProp(prototype, 'toJSON')) {
            return true;
        }
        prototype = Object.getPrototypeOf(prototype);
    }
    return false;
}
// Build a plain-object snapshot of `config` and replace the value of any key
// (case-insensitive) listed in `redactKeys` with REDACTED. Walks through arrays
// and AxiosHeaders, and short-circuits on circular references.
function redactConfig(config, redactKeys) {
    const lowerKeys = new Set(redactKeys.map((k)=>String(k).toLowerCase()));
    const seen = [];
    const visit = (source)=>{
        if (source === null || typeof source !== 'object') return source;
        if (utils$1.isBuffer(source)) return source;
        if (seen.indexOf(source) !== -1) return undefined;
        if (source instanceof AxiosHeaders) {
            source = source.toJSON();
        }
        seen.push(source);
        let result;
        if (utils$1.isArray(source)) {
            result = [];
            source.forEach((v, i)=>{
                const reducedValue = visit(v);
                if (!utils$1.isUndefined(reducedValue)) {
                    result[i] = reducedValue;
                }
            });
        } else {
            if (!utils$1.isPlainObject(source) && hasOwnOrPrototypeToJSON(source)) {
                seen.pop();
                return source;
            }
            result = Object.create(null);
            for (const [key, value] of Object.entries(source)){
                const reducedValue = lowerKeys.has(key.toLowerCase()) ? REDACTED : visit(value);
                if (!utils$1.isUndefined(reducedValue)) {
                    result[key] = reducedValue;
                }
            }
        }
        seen.pop();
        return result;
    };
    return visit(config);
}
function stringifySafely$1(value) {
    try {
        return String(value);
    } catch (err) {
        return '';
    }
}
function aggregateErrorMessage(error) {
    const message = error.errors.map((entry)=>{
        try {
            return entry && entry.message ? stringifySafely$1(entry.message) : stringifySafely$1(entry);
        } catch (err) {
            return '';
        }
    }).filter(Boolean).join('; ');
    return message || error.name || 'AggregateError';
}
// Shared with `Axios.prototype.request`, which splices the reconstructed
// caller frames in ahead of this marker.
const CAUSED_BY_SEPARATOR = '\nCaused by: ';
const $causeStack = Symbol('causeStack');
// Match the section we appended, not marker-like text in an error message or
// a replacement stack supplied by the caller. Do not re-read the cause's stack.
function getCauseStackIndex(error, stack) {
    const causeStack = utils$1.hasOwnProp(error, $causeStack) && error[$causeStack];
    return causeStack && stack.endsWith(causeStack) ? stack.length - causeStack.length : -1;
}
/**
 * Append the stack of a wrapped error to `target.stack`.
 *
 * `cause` already exposes the original error for tooling that walks the standard
 * cause chain, but many error reporters read `stack` and nothing else. Inlining
 * the wrapped stack there means those reporters surface the underlying failure
 * instead of the axios frames that normalized it (see #6670).
 *
 * Every read is defensive: a custom `Error.prepareStackTrace` hook, a runtime
 * without stack support, or a replaced `stack` property can leave the value
 * missing, non-string, or read-only, and normalizing an error must not throw
 * because of that.
 *
 * @param {Error} target The AxiosError being built.
 * @param {Error} source The error being wrapped.
 *
 * @returns {void}
 */ function appendCauseStack(target, source) {
    try {
        const sourceStack = source && source.stack;
        if (typeof sourceStack !== 'string' || !sourceStack) {
            return;
        }
        const targetStack = target.stack;
        if (typeof targetStack !== 'string' || !targetStack) {
            return;
        }
        // Each call to `from()` creates a fresh target. Re-wrapping includes the
        // previous stack verbatim, adding one cause section per wrap.
        const causeStack = CAUSED_BY_SEPARATOR + sourceStack;
        target.stack = targetStack + causeStack;
        Object.defineProperty(target, $causeStack, {
            __proto__: null,
            value: causeStack
        });
    } catch (e) {
    // Ignore failures from custom stack hooks or un-writable stack properties.
    }
}
class AxiosError extends Error {
    static from(error, code, config, request, response, customProps) {
        // `AggregateError` (thrown by Node on dual-stack/Happy-Eyeballs connection
        // failures) has an empty `message`; its detail lives in `errors[]`. Without
        // this, the wrapped error surfaces with a blank message (see #6721).
        let message = error.message;
        if (!message && utils$1.isArray(error.errors) && error.errors.length) {
            message = aggregateErrorMessage(error);
        }
        const axiosError = new AxiosError(message, code || error.code, config, request, response);
        // Match native `Error` `cause` semantics: non-enumerable. The wrapped
        // error often carries circular internals (sockets, requests, agents), so
        // an enumerable `cause` makes structured loggers (pino/winston) and any
        // own-property walk throw "Converting circular structure to JSON".
        // Regression from #6982; see #7205. `__proto__: null` mirrors the
        // `message` descriptor below (prototype-pollution-safe descriptor).
        Object.defineProperty(axiosError, 'cause', {
            __proto__: null,
            value: error,
            writable: true,
            enumerable: false,
            configurable: true
        });
        axiosError.name = error.name;
        // Inline the wrapped stack for reporters that read only `stack`; the `cause`
        // property above already covers cause-aware tooling.
        appendCauseStack(axiosError, error);
        // Preserve status from the original error if not already set from response
        if (error.status != null && axiosError.status == null) {
            axiosError.status = error.status;
        }
        customProps && Object.assign(axiosError, customProps);
        return axiosError;
    }
    /**
   * Create an Error with the specified message, config, error code, request and response.
   *
   * @param {string} message The error message.
   * @param {string} [code] The error code (for example, 'ECONNABORTED').
   * @param {Object} [config] The config.
   * @param {Object} [request] The request.
   * @param {Object} [response] The response.
   *
   * @returns {Error} The created error.
   */ constructor(message, code, config, request, response){
        super(message);
        // Make message enumerable to maintain backward compatibility
        // The native Error constructor sets message as non-enumerable,
        // but axios < v1.13.3 had it as enumerable
        Object.defineProperty(this, 'message', {
            // Null-proto descriptor so a polluted Object.prototype.get cannot turn
            // this data descriptor into an accessor descriptor on the way in.
            __proto__: null,
            value: message,
            enumerable: true,
            writable: true,
            configurable: true
        });
        this.name = 'AxiosError';
        this.isAxiosError = true;
        code && (this.code = code);
        config && (this.config = config);
        request && (this.request = request);
        if (response) {
            this.response = response;
            this.status = response.status;
        }
    }
    toJSON() {
        // Opt-in redaction: when the request config carries a `redact` array, the
        // value of any matching key (case-insensitive, at any depth) is replaced
        // with REDACTED in the serialized snapshot. Undefined or empty leaves the
        // existing serialization behavior unchanged.
        const config = this.config;
        const redactKeys = config && utils$1.hasOwnProp(config, 'redact') ? config.redact : undefined;
        const serializedConfig = utils$1.isArray(redactKeys) && redactKeys.length > 0 ? redactConfig(config, redactKeys) : utils$1.toJSONObject(config);
        return {
            // Standard
            message: this.message,
            name: this.name,
            // Microsoft
            description: this.description,
            number: this.number,
            // Mozilla
            fileName: this.fileName,
            lineNumber: this.lineNumber,
            columnNumber: this.columnNumber,
            stack: this.stack,
            // Axios
            config: serializedConfig,
            code: this.code,
            status: this.status
        };
    }
}
// This can be changed to static properties as soon as the parser options in .eslint.cjs are updated.
AxiosError.ERR_BAD_OPTION_VALUE = 'ERR_BAD_OPTION_VALUE';
AxiosError.ERR_BAD_OPTION = 'ERR_BAD_OPTION';
AxiosError.ECONNABORTED = 'ECONNABORTED';
AxiosError.ETIMEDOUT = 'ETIMEDOUT';
AxiosError.ECONNREFUSED = 'ECONNREFUSED';
AxiosError.ERR_NETWORK = 'ERR_NETWORK';
AxiosError.ERR_FR_TOO_MANY_REDIRECTS = 'ERR_FR_TOO_MANY_REDIRECTS';
AxiosError.ERR_DEPRECATED = 'ERR_DEPRECATED';
AxiosError.ERR_BAD_RESPONSE = 'ERR_BAD_RESPONSE';
AxiosError.ERR_BAD_REQUEST = 'ERR_BAD_REQUEST';
AxiosError.ERR_CANCELED = 'ERR_CANCELED';
AxiosError.ERR_NOT_SUPPORT = 'ERR_NOT_SUPPORT';
AxiosError.ERR_INVALID_URL = 'ERR_INVALID_URL';
AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED = 'ERR_FORM_DATA_DEPTH_EXCEEDED';
// eslint-disable-next-line strict
var httpAdapter = null;
// Default nesting limit shared with the inverse transform (formDataToJSON) so
// the FormData <-> JSON round-trip stays symmetric.
const DEFAULT_FORM_DATA_MAX_DEPTH = 100;
/**
 * Determines if the given thing is a array or js object.
 *
 * @param {string} thing - The object or array to be visited.
 *
 * @returns {boolean}
 */ function isVisitable(thing) {
    return utils$1.isPlainObject(thing) || utils$1.isArray(thing);
}
/**
 * It removes the brackets from the end of a string
 *
 * @param {string} key - The key of the parameter.
 *
 * @returns {string} the key without the brackets.
 */ function removeBrackets(key) {
    return utils$1.endsWith(key, '[]') ? key.slice(0, -2) : key;
}
/**
 * It takes a path, a key, and a boolean, and returns a string
 *
 * @param {string} path - The path to the current key.
 * @param {string} key - The key of the current object being iterated over.
 * @param {string} dots - If true, the key will be rendered with dots instead of brackets.
 *
 * @returns {string} The path to the current key.
 */ function renderKey(path, key, dots) {
    if (!path) return key;
    return path.concat(key).map(function each(token, i) {
        // eslint-disable-next-line no-param-reassign
        token = removeBrackets(token);
        return !dots && i ? '[' + token + ']' : token;
    }).join(dots ? '.' : '');
}
/**
 * If the array is an array and none of its elements are visitable, then it's a flat array.
 *
 * @param {Array<any>} arr - The array to check
 *
 * @returns {boolean}
 */ function isFlatArray(arr) {
    return utils$1.isArray(arr) && !arr.some(isVisitable);
}
const predicates = utils$1.toFlatObject(utils$1, {}, null, function filter(prop) {
    return /^is[A-Z]/.test(prop);
});
/**
 * Convert a data object to FormData
 *
 * @param {Object} obj
 * @param {?Object} [formData]
 * @param {?Object} [options]
 * @param {Function} [options.visitor]
 * @param {Boolean} [options.metaTokens = true]
 * @param {Boolean} [options.dots = false]
 * @param {?Boolean} [options.indexes = false]
 *
 * @returns {Object}
 **/ /**
 * It converts an object into a FormData object
 *
 * @param {Object<any, any>} obj - The object to convert to form data.
 * @param {string} formData - The FormData object to append to.
 * @param {Object<string, any>} options
 *
 * @returns
 */ function toFormData(obj, formData, options) {
    if (!utils$1.isObject(obj)) {
        throw new TypeError('target must be an object');
    }
    // eslint-disable-next-line no-param-reassign
    formData = formData || new FormData();
    const option = (name, fallback)=>{
        const value = utils$1.getSafeProp(options, name);
        return utils$1.isUndefined(value) ? fallback : value;
    };
    const metaTokens = option('metaTokens', true);
    // eslint-disable-next-line no-use-before-define
    const visitor = option('visitor') || defaultVisitor;
    const dots = option('dots', false);
    const indexes = option('indexes', false);
    const _Blob = option('Blob') || typeof Blob !== 'undefined' && Blob;
    const maxDepth = option('maxDepth', DEFAULT_FORM_DATA_MAX_DEPTH);
    const useBlob = _Blob && utils$1.isSpecCompliantForm(formData);
    const stack = [];
    if (!utils$1.isFunction(visitor)) {
        throw new TypeError('visitor must be a function');
    }
    function convertValue(value) {
        if (value === null) return '';
        if (utils$1.isDate(value)) {
            return value.toISOString();
        }
        if (utils$1.isBoolean(value)) {
            return value.toString();
        }
        if (!useBlob && utils$1.isBlob(value)) {
            throw new AxiosError('Blob is not supported. Use a Buffer instead.');
        }
        if (utils$1.isArrayBuffer(value) || utils$1.isTypedArray(value)) {
            if (useBlob && typeof _Blob === 'function') {
                return new _Blob([
                    value
                ]);
            }
            throw new AxiosError('Blob is not supported. Use a Buffer instead.', AxiosError.ERR_NOT_SUPPORT);
        }
        return value;
    }
    function throwIfMaxDepthExceeded(depth) {
        if (depth > maxDepth) {
            throw new AxiosError('Object is too deeply nested (' + depth + ' levels). Max depth: ' + maxDepth, AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED);
        }
    }
    function stringifyWithDepthLimit(value, depth) {
        if (maxDepth === Infinity) {
            return JSON.stringify(value);
        }
        const ancestors = [];
        return JSON.stringify(value, function limitDepth(_key, currentValue) {
            if (!utils$1.isObject(currentValue)) {
                return currentValue;
            }
            while(ancestors.length && ancestors[ancestors.length - 1] !== this){
                ancestors.pop();
            }
            ancestors.push(currentValue);
            throwIfMaxDepthExceeded(depth + ancestors.length - 1);
            return currentValue;
        });
    }
    /**
   * Default visitor.
   *
   * @param {*} value
   * @param {String|Number} key
   * @param {Array<String|Number>} path
   * @this {FormData}
   *
   * @returns {boolean} return true to visit the each prop of the value recursively
   */ function defaultVisitor(value, key, path) {
        let arr = value;
        if (utils$1.isReactNative(formData) && utils$1.isReactNativeBlob(value)) {
            formData.append(renderKey(path, key, dots), convertValue(value));
            return false;
        }
        if (value && !path && typeof value === 'object') {
            if (utils$1.endsWith(key, '{}')) {
                // eslint-disable-next-line no-param-reassign
                key = metaTokens ? key : key.slice(0, -2);
                // eslint-disable-next-line no-param-reassign
                value = stringifyWithDepthLimit(value, 1);
            } else if (utils$1.isArray(value) && isFlatArray(value) || (utils$1.isFileList(value) || utils$1.endsWith(key, '[]')) && (arr = utils$1.toArray(value))) {
                // eslint-disable-next-line no-param-reassign
                key = removeBrackets(key);
                arr.forEach(function each(el, index) {
                    !(utils$1.isUndefined(el) || el === null) && formData.append(// eslint-disable-next-line no-nested-ternary
                    indexes === true ? renderKey([
                        key
                    ], index, dots) : indexes === null ? key : key + '[]', convertValue(el));
                });
                return false;
            }
        }
        if (isVisitable(value)) {
            return true;
        }
        formData.append(renderKey(path, key, dots), convertValue(value));
        return false;
    }
    const exposedHelpers = Object.assign(predicates, {
        defaultVisitor,
        convertValue,
        isVisitable
    });
    function build(value, path, depth = 0) {
        if (utils$1.isUndefined(value)) return;
        throwIfMaxDepthExceeded(depth);
        if (stack.indexOf(value) !== -1) {
            throw new Error('Circular reference detected in ' + path.join('.'));
        }
        stack.push(value);
        utils$1.forEach(value, function each(el, key) {
            const result = !(utils$1.isUndefined(el) || el === null) && visitor.call(formData, el, utils$1.isString(key) ? key.trim() : key, path, exposedHelpers);
            if (result === true) {
                build(el, path ? path.concat(key) : [
                    key
                ], depth + 1);
            }
        });
        stack.pop();
    }
    if (!utils$1.isObject(obj)) {
        throw new TypeError('data must be an object');
    }
    build(obj);
    return formData;
}
/**
 * It encodes a string by replacing all characters that are not in the unreserved set with
 * their percent-encoded equivalents
 *
 * @param {string} str - The string to encode.
 *
 * @returns {string} The encoded string.
 */ function encode$1(str) {
    const charMap = {
        '!': '%21',
        "'": '%27',
        '(': '%28',
        ')': '%29',
        '~': '%7E',
        '%20': '+'
    };
    return encodeURIComponent(str).replace(/[!'()~]|%20/g, function replacer(match) {
        return charMap[match];
    });
}
/**
 * It takes a params object and converts it to a FormData object
 *
 * @param {Object<string, any>} params - The parameters to be converted to a FormData object.
 * @param {Object<string, any>} options - The options object passed to the Axios constructor.
 *
 * @returns {void}
 */ function AxiosURLSearchParams(params, options) {
    this._pairs = [];
    params && toFormData(params, this, options);
}
const prototype = AxiosURLSearchParams.prototype;
prototype.append = function append(name, value) {
    this._pairs.push([
        name,
        value
    ]);
};
prototype.toString = function toString(encoder) {
    const _encode = encoder ? (value)=>encoder.call(this, value, encode$1) : encode$1;
    return this._pairs.map(function each(pair) {
        return _encode(pair[0]) + '=' + _encode(pair[1]);
    }, '').join('&');
};
/**
 * It replaces URL-encoded forms of `:`, `$`, `,`, and spaces with
 * their plain counterparts (`:`, `$`, `,`, `+`).
 *
 * @param {string} val The value to be encoded.
 *
 * @returns {string} The encoded value.
 */ function encode(val) {
    return encodeURIComponent(val).replace(/%3A/gi, ':').replace(/%24/g, '$').replace(/%2C/gi, ',').replace(/%20/g, '+');
}
/**
 * Build a URL by appending params to the end
 *
 * @param {string} url The base of the url (e.g., http://www.google.com)
 * @param {object} [params] The params to be appended
 * @param {?(object|Function)} options
 *
 * @returns {string} The formatted url
 */ function buildURL(url, params, options) {
    if (!params) {
        return url;
    }
    url = url || '';
    const _options = utils$1.isFunction(options) ? {
        serialize: options
    } : options;
    // Read serializer options pollution-safely: own properties and methods on a
    // class/template prototype are honored, but values injected onto a polluted
    // Object.prototype are ignored.
    const _encode = utils$1.getSafeProp(_options, 'encode') || encode;
    const serializeFn = utils$1.getSafeProp(_options, 'serialize');
    let serializedParams;
    if (serializeFn) {
        serializedParams = serializeFn(params, _options);
    } else {
        serializedParams = utils$1.isURLSearchParams(params) ? params.toString() : new AxiosURLSearchParams(params, _options).toString(_encode);
    }
    if (serializedParams) {
        const hashmarkIndex = url.indexOf('#');
        if (hashmarkIndex !== -1) {
            url = url.slice(0, hashmarkIndex);
        }
        url += (url.indexOf('?') === -1 ? '?' : '&') + serializedParams;
    }
    return url;
}
const $internals = Symbol('internals');
// `handlers` is public and may be replaced with a nullish value by user code;
// `clear()` has always tolerated that. Treat it as an empty stack rather than
// dereferencing it.
function countHandlers(handlers) {
    return handlers ? handlers.length : 0;
}
function trimHandlers(handlers) {
    if (!handlers) {
        return;
    }
    while(handlers.length && handlers[handlers.length - 1] === null){
        handlers.pop();
    }
}
// Preserve the array-key coercion used before IDs were stored in a Map, without
// treating null, empty strings, or noncanonical numeric strings as ID zero.
function normalizeHandlerId(id) {
    if (typeof id === 'string' && id !== '' && String(Number(id)) === id) {
        return Number(id);
    }
    return id;
}
function syncHandlerEntries(manager, internals) {
    const handlers = manager.handlers;
    const length = countHandlers(handlers);
    if (handlers !== internals.handlersRef) {
        internals.handlersRef = handlers;
        internals.handlerEntries.clear();
    } else if (length !== internals.handlersLength) {
        if (!length) {
            internals.handlerEntries.clear();
        } else {
            internals.handlerEntries.forEach(function removeStaleEntry(entry, id) {
                if (handlers[entry.index] !== entry.handler) {
                    internals.handlerEntries.delete(id);
                }
            });
        }
    }
    internals.handlersLength = length;
}
class InterceptorManager {
    constructor(){
        this.handlers = [];
        this[$internals] = {
            handlersRef: this.handlers,
            handlersLength: this.handlers.length,
            handlerEntries: new Map(),
            iterationDepth: 0,
            nextId: 0
        };
    }
    /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   * @param {Object} options The options for the interceptor, synchronous and runWhen
   *
   * @return {Number} An ID used to remove interceptor later
   */ use(fulfilled, rejected, options) {
        const handler = {
            fulfilled,
            rejected,
            // Options from a class or template object are read as usual; a value
            // only inherited from Object.prototype is ignored.
            synchronous: options && utils$1.hasOwnInPrototypeChain(options, 'synchronous') ? options.synchronous : false,
            runWhen: options && utils$1.hasOwnInPrototypeChain(options, 'runWhen') ? options.runWhen : null
        };
        const internals = this[$internals];
        if (this.handlers == null) {
            this.handlers = [];
        }
        syncHandlerEntries(this, internals);
        const id = internals.nextId++;
        this.handlers.push(handler);
        internals.handlerEntries.set(id, {
            handler,
            index: this.handlers.length - 1
        });
        internals.handlersLength = this.handlers.length;
        return id;
    }
    /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */ eject(id) {
        const internals = this[$internals];
        syncHandlerEntries(this, internals);
        const handlerId = normalizeHandlerId(id);
        const entry = internals.handlerEntries.get(handlerId);
        if (entry) {
            internals.handlerEntries.delete(handlerId);
            // Ignore IDs invalidated by clear or direct replacement of handlers.
            if (this.handlers[entry.index] !== entry.handler) {
                return;
            }
            this.handlers[entry.index] = null;
            // Do not reuse an index while forEach is walking its length snapshot.
            if (!internals.iterationDepth) {
                trimHandlers(this.handlers);
                internals.handlersLength = this.handlers.length;
            }
        }
    }
    /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */ clear() {
        if (this.handlers) {
            this.handlers = [];
            syncHandlerEntries(this, this[$internals]);
        }
    }
    /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */ forEach(fn) {
        const internals = this[$internals];
        syncHandlerEntries(this, internals);
        internals.iterationDepth++;
        try {
            utils$1.forEach(this.handlers, function forEachHandler(h) {
                if (h !== null) {
                    fn(h);
                }
            });
        } finally{
            if (!--internals.iterationDepth) {
                syncHandlerEntries(this, internals);
                trimHandlers(this.handlers);
                internals.handlersLength = countHandlers(this.handlers);
            }
        }
    }
}
var transitionalDefaults = {
    silentJSONParsing: true,
    forcedJSONParsing: true,
    clarifyTimeoutError: false,
    legacyInterceptorReqResOrdering: true,
    advertiseZstdAcceptEncoding: false,
    validateStatusUndefinedResolves: true,
    encodeBasicAuthUsername: false
};
var URLSearchParams$1 = typeof URLSearchParams !== 'undefined' ? URLSearchParams : AxiosURLSearchParams;
var FormData$1 = typeof FormData !== 'undefined' ? FormData : null;
var Blob$1 = typeof Blob !== 'undefined' ? Blob : null;
var platform$1 = {
    isBrowser: true,
    classes: {
        URLSearchParams: URLSearchParams$1,
        FormData: FormData$1,
        Blob: Blob$1
    },
    protocols: [
        'http',
        'https',
        'file',
        'blob',
        'url',
        'data'
    ]
};
const hasBrowserEnv = typeof window !== 'undefined' && typeof document !== 'undefined';
const _navigator = typeof navigator === 'object' && navigator || undefined;
/**
 * Determine if we're running in a standard browser environment
 *
 * This allows axios to run in a web worker, and react-native.
 * Both environments support XMLHttpRequest, but not fully standard globals.
 *
 * web workers:
 *  typeof window -> undefined
 *  typeof document -> undefined
 *
 * react-native:
 *  navigator.product -> 'ReactNative'
 * nativescript
 *  navigator.product -> 'NativeScript' or 'NS'
 *
 * @returns {boolean}
 */ const hasStandardBrowserEnv = hasBrowserEnv && (!_navigator || [
    'ReactNative',
    'NativeScript',
    'NS'
].indexOf(_navigator.product) < 0);
/**
 * Determine if we're running in a standard browser webWorker environment
 *
 * Although the `isStandardBrowserEnv` method indicates that
 * `allows axios to run in a web worker`, the WebWorker will still be
 * filtered out due to its judgment standard
 * `typeof window !== 'undefined' && typeof document !== 'undefined'`.
 * This leads to a problem when axios post `FormData` in webWorker
 */ const hasStandardBrowserWebWorkerEnv = (()=>{
    return typeof WorkerGlobalScope !== 'undefined' && // eslint-disable-next-line no-undef
    self instanceof WorkerGlobalScope && typeof self.importScripts === 'function';
})();
const origin = hasBrowserEnv && window.location.href || 'http://localhost';
var utils = /*#__PURE__*/ Object.freeze({
    __proto__: null,
    hasBrowserEnv: hasBrowserEnv,
    hasStandardBrowserEnv: hasStandardBrowserEnv,
    hasStandardBrowserWebWorkerEnv: hasStandardBrowserWebWorkerEnv,
    navigator: _navigator,
    origin: origin
});
var platform = {
    ...utils,
    ...platform$1
};
function toURLEncodedForm(data, options) {
    return toFormData(data, new platform.classes.URLSearchParams(), {
        visitor: function(value, key, path, helpers) {
            if (platform.isNode && utils$1.isBuffer(value)) {
                this.append(key, value.toString('base64'));
                return false;
            }
            return helpers.defaultVisitor.apply(this, arguments);
        },
        ...options
    });
}
const MAX_DEPTH = DEFAULT_FORM_DATA_MAX_DEPTH;
function throwIfDepthExceeded(index) {
    if (index > MAX_DEPTH) {
        throw new AxiosError('FormData field is too deeply nested (' + index + ' levels). Max depth: ' + MAX_DEPTH, AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED);
    }
}
/**
 * It takes a string like `foo[x][y][z]` and returns an array like `['foo', 'x', 'y', 'z']
 *
 * @param {string} name - The name of the property to get.
 *
 * @returns An array of strings.
 */ function parsePropPath(name) {
    // foo[x][y][z] -> ['foo', 'x', 'y', 'z']
    // foo.x.y.z    -> ['foo', 'x', 'y', 'z']
    // A path is split on `.` and on `[...]` groups. A segment — whether written
    // in dot notation or captured inside brackets — may contain any character
    // except `.`, `[` and `]`, so a key like `user-name` or `user name` is kept
    // literal instead of being split (#5402). `.`, `[` and `]` keep their existing
    // meaning, e.g. `foo[bar.baz]` -> ['foo', 'bar', 'baz'] and `[]` is an array push.
    // Excluding `[` from the bracket group also makes the match fail fast at the
    // next `[`, so a malformed name cannot rescan to the end of the string from
    // every unmatched `[` — parsing stays linear in the length of the name.
    const path = [];
    const pattern = /[^.[\]]+|\[([^.[\]]*)]/g;
    let match;
    while((match = pattern.exec(name)) !== null){
        throwIfDepthExceeded(path.length);
        path.push(match[0] === '[]' ? '' : match[1] || match[0]);
    }
    return path;
}
/**
 * Convert an array to an object.
 *
 * @param {Array<any>} arr - The array to convert to an object.
 *
 * @returns An object with the same keys and values as the array.
 */ function arrayToObject(arr) {
    const obj = {};
    const keys = Object.keys(arr);
    let i;
    const len = keys.length;
    let key;
    for(i = 0; i < len; i++){
        key = keys[i];
        obj[key] = arr[key];
    }
    return obj;
}
function normalizeArray(value) {
    if (!utils$1.isArray(value)) return value;
    const keys = Object.keys(value);
    return keys.length !== value.length || keys.some((key, index)=>key !== String(index)) ? arrayToObject(value) : value;
}
function normalizeArrays(obj) {
    const pending = [
        obj
    ];
    while(pending.length){
        const target = pending.pop();
        Object.keys(target).forEach((key)=>{
            const value = target[key] = normalizeArray(target[key]);
            if (utils$1.isArray(value) || utils$1.isPlainObject(value)) {
                pending.push(value);
            }
        });
    }
    return obj;
}
/**
 * It takes a FormData object and returns a JavaScript object
 *
 * @param {string} formData The FormData object to convert to JSON.
 *
 * @returns {Object<string, any> | null} The converted object.
 */ function formDataToJSON(formData) {
    function buildPath(path, value, target, index) {
        throwIfDepthExceeded(index);
        let name = path[index++];
        if (name === '__proto__') return true;
        const isNumericKey = Number.isFinite(+name);
        const isLast = index >= path.length;
        name = !name && utils$1.isArray(target) ? target.length : name;
        if (isLast) {
            if (utils$1.hasOwnProp(target, name)) {
                target[name] = normalizeArray(target[name]);
                target[name] = utils$1.isArray(target[name]) ? target[name].concat(value) : [
                    target[name],
                    value
                ];
            } else {
                target[name] = value;
            }
            return !isNumericKey;
        }
        if (!utils$1.hasOwnProp(target, name) || !utils$1.isObject(target[name])) {
            target[name] = [];
        }
        const result = buildPath(path, value, target[name], index);
        if (result && utils$1.isArray(target[name])) {
            target[name] = arrayToObject(target[name]);
        }
        return !isNumericKey;
    }
    if (utils$1.isFormData(formData) && utils$1.isFunction(formData.entries)) {
        const obj = {};
        utils$1.forEachEntry(formData, (name, value)=>{
            buildPath(parsePropPath(name), value, obj, 0);
        });
        return normalizeArrays(obj);
    }
    return null;
}
const methodList = Object.freeze([
    'get',
    'delete',
    'head',
    'options',
    'post',
    'put',
    'patch',
    'purge',
    'link',
    'unlink',
    'query'
]);
const own = (obj, key)=>obj != null && utils$1.hasOwnProp(obj, key) ? obj[key] : undefined;
/**
 * It takes a string, tries to parse it, and if it fails, it returns the stringified version
 * of the input
 *
 * @param {any} rawValue - The value to be stringified.
 * @param {Function} parser - A function that parses a string into a JavaScript object.
 * @param {Function} encoder - A function that takes a value and returns a string.
 *
 * @returns {string} A stringified version of the rawValue.
 */ function stringifySafely(rawValue, parser, encoder) {
    if (utils$1.isString(rawValue)) {
        try {
            (parser || JSON.parse)(rawValue);
            return utils$1.trim(rawValue);
        } catch (e) {
            if (e.name !== 'SyntaxError') {
                throw e;
            }
        }
    }
    return (encoder || JSON.stringify)(rawValue);
}
const defaults = {
    transitional: transitionalDefaults,
    adapter: [
        'xhr',
        'http',
        'fetch'
    ],
    transformRequest: [
        function transformRequest(data, headers) {
            const contentType = headers.getContentType() || '';
            const hasJSONContentType = contentType.indexOf('application/json') > -1;
            const isObjectPayload = utils$1.isObject(data);
            if (isObjectPayload && utils$1.isHTMLForm(data)) {
                data = new FormData(data);
            }
            const isFormData = utils$1.isFormData(data);
            if (isFormData) {
                return hasJSONContentType ? JSON.stringify(formDataToJSON(data)) : data;
            }
            if (utils$1.isArrayBuffer(data) || utils$1.isBuffer(data) || utils$1.isStream(data) || utils$1.isFile(data) || utils$1.isBlob(data) || utils$1.isReadableStream(data)) {
                return data;
            }
            if (utils$1.isArrayBufferView(data)) {
                return data.buffer;
            }
            if (utils$1.isURLSearchParams(data)) {
                headers.setContentType('application/x-www-form-urlencoded;charset=utf-8', false);
                return data.toString();
            }
            let isFileList;
            if (isObjectPayload) {
                const formSerializer = own(this, 'formSerializer');
                if (contentType.indexOf('application/x-www-form-urlencoded') > -1) {
                    return toURLEncodedForm(data, formSerializer).toString();
                }
                if ((isFileList = utils$1.isFileList(data)) || contentType.indexOf('multipart/form-data') > -1) {
                    const env = own(this, 'env');
                    const _FormData = env && env.FormData;
                    return toFormData(isFileList ? {
                        'files[]': data
                    } : data, _FormData && new _FormData(), formSerializer);
                }
            }
            if (isObjectPayload || hasJSONContentType) {
                headers.setContentType('application/json', false);
                return stringifySafely(data);
            }
            return data;
        }
    ],
    transformResponse: [
        function transformResponse(data) {
            const transitional = own(this, 'transitional') || defaults.transitional;
            const forcedJSONParsing = transitional && transitional.forcedJSONParsing;
            const responseType = own(this, 'responseType');
            const JSONRequested = responseType === 'json';
            if (utils$1.isResponse(data) || utils$1.isReadableStream(data)) {
                return data;
            }
            if (data && utils$1.isString(data) && (forcedJSONParsing && !responseType || JSONRequested)) {
                const silentJSONParsing = transitional && transitional.silentJSONParsing;
                const strictJSONParsing = !silentJSONParsing && JSONRequested;
                try {
                    return JSON.parse(data, own(this, 'parseReviver'));
                } catch (e) {
                    if (strictJSONParsing) {
                        if (e.name === 'SyntaxError') {
                            throw AxiosError.from(e, AxiosError.ERR_BAD_RESPONSE, this, null, own(this, 'response'));
                        }
                        throw e;
                    }
                }
            }
            return data;
        }
    ],
    /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */ timeout: 0,
    xsrfCookieName: 'XSRF-TOKEN',
    xsrfHeaderName: 'X-XSRF-TOKEN',
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
        FormData: platform.classes.FormData,
        Blob: platform.classes.Blob
    },
    validateStatus: function validateStatus(status) {
        return status >= 200 && status < 300;
    },
    headers: {
        common: {
            Accept: 'application/json, text/plain, */*',
            'Content-Type': undefined
        }
    }
};
utils$1.forEach(methodList, (method)=>{
    defaults.headers[method] = {};
});
/**
 * Transform the data for a request or a response
 *
 * @param {Array|Function} fns A single function or Array of functions
 * @param {?Object} response The response object
 *
 * @returns {*} The resulting transformed data
 */ function transformData(fns, response) {
    const config = this || defaults;
    const context = response || config;
    const headers = AxiosHeaders.from(context.headers);
    let data = context.data;
    utils$1.forEach(fns, function transform(fn) {
        data = fn.call(config, data, headers.normalize(), response ? response.status : undefined);
    });
    headers.normalize();
    return data;
}
function isCancel(value) {
    return !!(value && value.__CANCEL__);
}
class CanceledError extends AxiosError {
    /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */ constructor(message, config, request){
        super(message == null ? 'canceled' : message, AxiosError.ERR_CANCELED, config, request);
        this.name = 'CanceledError';
        this.__CANCEL__ = true;
    }
}
/**
 * Resolve or reject a Promise based on response status.
 *
 * @param {Function} resolve A function that resolves the promise.
 * @param {Function} reject A function that rejects the promise.
 * @param {object} response The response.
 *
 * @returns {object} The response.
 */ function settle(resolve, reject, response) {
    const validateStatus = response.config.validateStatus;
    if (!response.status || !validateStatus || validateStatus(response.status)) {
        resolve(response);
    } else {
        reject(new AxiosError('Request failed with status code ' + response.status, response.status >= 400 && response.status < 500 ? AxiosError.ERR_BAD_REQUEST : AxiosError.ERR_BAD_RESPONSE, response.config, response.request, response));
    }
}
const urlParserControlCharacters = /[\t\n\r]/g;
/**
 * Match WHATWG URL preprocessing before checking a URL's protocol.
 *
 * @param {string} url
 *
 * @returns {string}
 */ function normalizeURLForProtocolCheck(url) {
    if (typeof url !== 'string') {
        return url;
    }
    let start = 0;
    while(start < url.length && url.charCodeAt(start) <= 0x20){
        start++;
    }
    return url.slice(start).replace(urlParserControlCharacters, '');
}
function parseProtocol(url) {
    const match = /^([-+\w]{1,25}):(?:\/\/)?/.exec(url);
    return match && match[1].toLowerCase() || '';
}
const decodeCookieValue = (value)=>{
    try {
        return decodeURIComponent(value);
    } catch (e) {
        return value;
    }
};
var cookies = platform.hasStandardBrowserEnv ? {
    write (name, value, expires, path, domain, secure, sameSite) {
        if (typeof document === 'undefined') return;
        const cookie = [
            `${name}=${encodeURIComponent(value)}`
        ];
        if (utils$1.isNumber(expires)) {
            cookie.push(`expires=${new Date(expires).toUTCString()}`);
        }
        if (utils$1.isString(path)) {
            cookie.push(`path=${path}`);
        }
        if (utils$1.isString(domain)) {
            cookie.push(`domain=${domain}`);
        }
        if (secure === true) {
            cookie.push('secure');
        }
        if (utils$1.isString(sameSite)) {
            cookie.push(`SameSite=${sameSite}`);
        }
        document.cookie = cookie.join('; ');
    },
    read (name) {
        if (typeof document === 'undefined') return null;
        const cookieString = document.cookie;
        if (!cookieString) return null;
        // Match name=value by splitting on the semicolon separator instead of building a
        // RegExp from `name` — interpolating an unescaped string into a RegExp would let
        // metacharacters (e.g. `.+?` in an attacker-influenced cookie name) cause ReDoS or
        // match the wrong cookie. Browsers may serialize cookie pairs as either ";" or
        // "; ", so ignore optional whitespace before each cookie name.
        const cookies = cookieString.split(';');
        for(let i = 0; i < cookies.length; i++){
            const cookie = cookies[i].replace(/^\s+/, '');
            const eq = cookie.indexOf('=');
            if (eq !== -1 && cookie.slice(0, eq) === name) {
                return decodeCookieValue(cookie.slice(eq + 1));
            }
        }
        return null;
    },
    async readAsync (name) {
        try {
            const store = typeof window !== 'undefined' && window.cookieStore;
            if (store && utils$1.isFunction(store.get)) {
                const cookie = await store.get(name);
                // Both APIs expose stored bytes; preserve Axios's existing URI decoding.
                return cookie ? decodeCookieValue(cookie.value) : null;
            }
        } catch (e) {
        // Restricted or unavailable storage retains the synchronous fallback.
        }
        return this.read(name);
    },
    remove (name) {
        this.write(name, '', Date.now() - 86400000, '/');
    }
} : {
    write () {},
    read () {
        return null;
    },
    async readAsync () {
        return null;
    },
    remove () {}
};
/**
 * Calculate data maxRate
 * @param {Number} [samplesCount= 10]
 * @param {Number} [min= 1000]
 * @returns {Function}
 */ function speedometer(samplesCount, min) {
    samplesCount = samplesCount || 10;
    const bytes = new Array(samplesCount);
    const timestamps = new Array(samplesCount);
    let head = 0;
    let tail = 0;
    let firstSampleTS;
    min = min !== undefined ? min : 1000;
    return function push(chunkLength) {
        const now = Date.now();
        const startedAt = timestamps[tail];
        if (!firstSampleTS) {
            firstSampleTS = now;
        }
        bytes[head] = chunkLength;
        timestamps[head] = now;
        let i = tail;
        let bytesCount = 0;
        while(i !== head){
            bytesCount += bytes[i++];
            i = i % samplesCount;
        }
        head = (head + 1) % samplesCount;
        if (head === tail) {
            tail = (tail + 1) % samplesCount;
        }
        if (now - firstSampleTS < min) {
            return;
        }
        const passed = startedAt && now - startedAt;
        return passed ? Math.round(bytesCount * 1000 / passed) : undefined;
    };
}
/**
 * Throttle decorator
 * @param {Function} fn
 * @param {Number} freq
 * @return {Array<Function>}
 */ function throttle(fn, freq) {
    let timestamp = 0;
    let threshold = 1000 / freq;
    let lastArgs;
    let timer;
    const invoke = (args, now = Date.now())=>{
        timestamp = now;
        lastArgs = null;
        if (timer) {
            clearTimeout(timer);
            timer = null;
        }
        fn(...args);
    };
    const throttled = (...args)=>{
        const now = Date.now();
        const passed = now - timestamp;
        if (passed >= threshold) {
            invoke(args, now);
        } else {
            lastArgs = args;
            if (!timer) {
                timer = setTimeout(()=>{
                    timer = null;
                    invoke(lastArgs);
                }, threshold - passed);
            }
        }
    };
    const flush = ()=>lastArgs && invoke(lastArgs);
    const flushWith = (...args)=>invoke(args);
    return [
        throttled,
        flush,
        flushWith
    ];
}
const progressEventReducer = (listener, isDownloadStream, freq = 3)=>{
    let bytesNotified = 0;
    const _speedometer = speedometer(50, 250);
    return throttle((e)=>{
        if (!e || !utils$1.isNumber(e.loaded)) {
            return;
        }
        const rawLoaded = e.loaded;
        const total = e.lengthComputable ? e.total : undefined;
        const loaded = Math.max(0, total != null ? Math.min(rawLoaded, total) : rawLoaded);
        const progressBytes = Math.max(0, loaded - bytesNotified);
        const rate = _speedometer(progressBytes);
        bytesNotified = Math.max(bytesNotified, loaded);
        const data = {
            loaded,
            total,
            progress: total ? loaded / total : undefined,
            bytes: progressBytes,
            rate: rate ? rate : undefined,
            estimated: rate && total ? (total - loaded) / rate : undefined,
            event: e,
            lengthComputable: total != null,
            [isDownloadStream ? 'download' : 'upload']: true
        };
        listener(data);
    }, freq);
};
const progressEventDecorator = (total, throttled)=>{
    const lengthComputable = total != null;
    return [
        (loaded)=>throttled[0]({
                lengthComputable,
                total,
                loaded
            }),
        throttled[1]
    ];
};
const asyncDecorator = (fn, scheduler = utils$1.asap)=>(...args)=>scheduler(()=>fn(...args));
var isURLSameOrigin = platform.hasStandardBrowserEnv ? ((origin)=>(url)=>{
        url = new URL(url, document.baseURI || platform.origin);
        return origin.protocol === url.protocol && origin.host === url.host && origin.port === url.port;
    })(new URL(platform.origin)) : ()=>true;
/**
 * Determines whether the specified URL is absolute
 *
 * @param {string} url The URL to test
 *
 * @returns {boolean} True if the specified URL is absolute, otherwise false
 */ function isAbsoluteURL(url) {
    // A URL is considered absolute if it begins with "<scheme>://" or "//" (protocol-relative URL).
    // RFC 3986 defines scheme name as a sequence of characters beginning with a letter and followed
    // by any combination of letters, digits, plus, period, or hyphen.
    if (typeof url !== 'string') {
        return false;
    }
    return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
}
/**
 * Creates a new URL by combining the specified URLs
 *
 * @param {string} baseURL The base URL
 * @param {string} relativeURL The relative URL
 *
 * @returns {string} The combined URL
 */ function combineURLs(baseURL, relativeURL) {
    if (!relativeURL) {
        return baseURL;
    }
    let end = baseURL.length;
    while(end > 0 && baseURL.charCodeAt(end - 1) === 47){
        end--;
    }
    if (end === 0) {
        // A base made only of slashes points at the root of the current origin.
        // Drop leading slashes, backslashes, tabs and newlines from the relative
        // URL as well: URL parsers ignore tabs and newlines and treat '\\' as '/',
        // so leaving them would turn the result into a protocol-relative URL.
        return '/' + relativeURL.replace(/^[/\\\t\n\r]+/, '');
    }
    return baseURL.slice(0, end) + '/' + relativeURL.replace(/^\/+/, '');
}
const malformedHttpProtocol = /^https?:(?!\/\/)/i;
// Redact the parts of a URL that can carry secrets before it is embedded in an
// error message. AxiosError.toJSON() serializes `message` verbatim and errors
// are commonly logged, while the opt-in `config.redact` model only cleans
// config keys — it cannot reach the message. Redact only the genuinely
// sensitive substrings — userinfo (credentials), query parameter values and
// fragment contents — with the same REDACTED marker the config redaction uses,
// while keeping the scheme, host, path and parameter names so the offending
// request stays accurately identifiable.
function redactFragment(fragment) {
    if (!fragment) {
        return fragment;
    }
    return fragment.replace(/(^|&)([^=&]*=)?[^&]+/g, (match, separator, parameterName = '')=>{
        return `${separator}${parameterName}${REDACTED}`;
    });
}
function redactSensitiveURLParts(url) {
    const redactedURL = url.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${REDACTED}@`);
    const fragmentIndex = redactedURL.indexOf('#');
    const urlWithoutFragment = fragmentIndex === -1 ? redactedURL : redactedURL.slice(0, fragmentIndex);
    const redactedURLWithoutFragment = urlWithoutFragment.replace(/([?&][^=&#]*=)[^&#]*/g, `$1${REDACTED}`);
    if (fragmentIndex === -1) {
        return redactedURLWithoutFragment;
    }
    return `${redactedURLWithoutFragment}#${redactFragment(redactedURL.slice(fragmentIndex + 1))}`;
}
function assertValidHttpProtocolURL(url, config) {
    if (typeof url === 'string') {
        const normalizedURL = normalizeURLForProtocolCheck(url);
        if (malformedHttpProtocol.test(normalizedURL)) {
            throw new AxiosError(`Invalid URL ${JSON.stringify(redactSensitiveURLParts(normalizedURL))}: missing "//" after protocol`, AxiosError.ERR_INVALID_URL, config);
        }
    }
}
/**
 * Creates a new URL by combining the baseURL with the requestedURL,
 * only when the requestedURL is not already an absolute URL.
 * If the requestURL is absolute, this function returns the requestedURL untouched.
 *
 * @param {string} baseURL The base URL
 * @param {string} requestedURL Absolute or relative URL to combine
 *
 * @returns {string} The combined full path
 */ function buildFullPath(baseURL, requestedURL, allowAbsoluteUrls, config) {
    assertValidHttpProtocolURL(requestedURL, config);
    let isRelativeUrl = !isAbsoluteURL(requestedURL);
    if (baseURL && (isRelativeUrl || allowAbsoluteUrls === false)) {
        assertValidHttpProtocolURL(baseURL, config);
        return combineURLs(baseURL, requestedURL);
    }
    return requestedURL;
}
function assertParamsAcyclic(params) {
    const pending = [
        {
            value: params
        }
    ];
    const active = new WeakSet();
    const visited = new WeakSet();
    while(pending.length){
        const { value, done } = pending.pop();
        if (!utils$1.isPlainObject(value) && !utils$1.isArray(value)) continue;
        if (done) {
            active.delete(value);
            continue;
        }
        if (active.has(value)) {
            throw new AxiosError('Circular reference detected in params', AxiosError.ERR_BAD_OPTION_VALUE);
        }
        if (visited.has(value)) continue;
        visited.add(value);
        active.add(value);
        pending.push({
            value,
            done: true
        });
        const keys = Object.keys(value);
        if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
            Object.getOwnPropertySymbols(value).forEach((key)=>{
                const descriptor = Object.getOwnPropertyDescriptor(value, key);
                if (descriptor && descriptor.enumerable) keys.push(key);
            });
        }
        // Shallow array elements retain fields filtered during plain-object merges.
        // Inspect reserved data properties without evaluating their accessors.
        keys.forEach((key)=>{
            if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
                const descriptor = Object.getOwnPropertyDescriptor(value, key);
                if (descriptor && utils$1.hasOwnProp(descriptor, 'value')) {
                    pending.push({
                        value: descriptor.value
                    });
                }
            } else {
                pending.push({
                    value: value[key]
                });
            }
        });
    }
}
const headersToObject = (thing)=>thing instanceof AxiosHeaders ? {
        ...thing
    } : thing;
const ownEnumerableKeys = (thing)=>{
    if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
        return Object.keys(thing).concat(Object.getOwnPropertySymbols(thing).filter((symbol)=>{
            const descriptor = Object.getOwnPropertyDescriptor(thing, symbol);
            return descriptor && descriptor.enumerable;
        }));
    }
    return Object.keys(thing);
};
// Copy params without recursive merges so the serializer remains responsible
// for its depth policy. Only visit defaults that contribute to the result.
function mergeParams(a, b) {
    const pending = [];
    const copies = new WeakMap();
    const empty = {};
    function copy(target, source) {
        if (!utils$1.isPlainObject(source)) {
            return utils$1.isArray(source) ? source.slice() : source;
        }
        const base = utils$1.isPlainObject(target) ? target : empty;
        let bases = copies.get(source);
        if (!bases) {
            bases = new WeakMap();
            copies.set(source, bases);
        }
        if (bases.has(base)) return bases.get(base);
        const result = {};
        bases.set(base, result);
        pending.push({
            base,
            source,
            result
        });
        return result;
    }
    const result = utils$1.isUndefined(b) ? copy(undefined, a) : copy(a, b);
    while(pending.length){
        const { base, source, result: target } = pending.pop();
        const baseKeys = new Set(ownEnumerableKeys(base));
        const sourceKeys = new Set(ownEnumerableKeys(source));
        const keys = new Set([
            ...baseKeys,
            ...sourceKeys
        ]);
        keys.forEach((key)=>{
            if (key === '__proto__' || key === 'constructor' || key === 'prototype') return;
            const hasSource = sourceKeys.has(key);
            const value = hasSource ? source[key] : undefined;
            const previous = (!hasSource || utils$1.isPlainObject(value)) && baseKeys.has(key) ? base[key] : undefined;
            target[key] = hasSource ? copy(previous, value) : copy(undefined, previous);
        });
    }
    assertParamsAcyclic(result);
    return result;
}
function getMergedValue(target, source, prop, caseless) {
    if (utils$1.isPlainObject(target) && utils$1.isPlainObject(source)) {
        return utils$1.merge.call({
            caseless
        }, target, source);
    } else if (utils$1.isPlainObject(source)) {
        return utils$1.merge({}, source);
    } else if (utils$1.isArray(source)) {
        return source.slice();
    }
    return source;
}
function mergeDeepProperties(a, b, prop, caseless) {
    if (!utils$1.isUndefined(b)) {
        return getMergedValue(a, b, prop, caseless);
    } else if (!utils$1.isUndefined(a)) {
        return getMergedValue(undefined, a, prop, caseless);
    }
}
// eslint-disable-next-line consistent-return
function valueFromConfig2(a, b) {
    if (!utils$1.isUndefined(b)) {
        return getMergedValue(undefined, b);
    }
}
// eslint-disable-next-line consistent-return
function defaultToConfig2(a, b) {
    if (!utils$1.isUndefined(b)) {
        return getMergedValue(undefined, b);
    } else if (!utils$1.isUndefined(a)) {
        return getMergedValue(undefined, a);
    }
}
function getMergedTransitionalOption(config1, config2, prop) {
    const transitional2 = utils$1.hasOwnProp(config2, 'transitional') ? config2.transitional : undefined;
    if (!utils$1.isUndefined(transitional2)) {
        if (utils$1.isPlainObject(transitional2)) {
            if (utils$1.hasOwnProp(transitional2, prop)) {
                return transitional2[prop];
            }
        } else {
            return undefined;
        }
    }
    const transitional1 = utils$1.hasOwnProp(config1, 'transitional') ? config1.transitional : undefined;
    if (utils$1.isPlainObject(transitional1) && utils$1.hasOwnProp(transitional1, prop)) {
        return transitional1[prop];
    }
    return undefined;
}
// eslint-disable-next-line consistent-return
function mergeDirectKeys(a, b, prop, config1, config2) {
    if (utils$1.hasOwnProp(config2, prop)) {
        return getMergedValue(a, b);
    } else if (utils$1.hasOwnProp(config1, prop)) {
        return getMergedValue(undefined, a);
    }
}
function mergeHeaders(a, b, prop) {
    return mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true);
}
// Null-proto, frozen descriptor so a polluted Object.prototype.get cannot turn
// this data descriptor into an accessor descriptor on the way in.
// defineProperty only reads it, so one shared instance serves every call.
const hasOwnPropertyDescriptor = Object.freeze({
    __proto__: null,
    value: Object.prototype.hasOwnProperty,
    enumerable: false,
    writable: true,
    configurable: true
});
// The strategy table and the strategies above are stateless, so they are
// built once at module load instead of on every call: mergeConfig runs at
// most twice per request (once from a method alias, once from `_request`).
const mergeMap = {
    url: valueFromConfig2,
    method: valueFromConfig2,
    data: valueFromConfig2,
    baseURL: defaultToConfig2,
    transformRequest: defaultToConfig2,
    transformResponse: defaultToConfig2,
    params: mergeParams,
    paramsSerializer: defaultToConfig2,
    timeout: defaultToConfig2,
    timeoutErrorMessage: defaultToConfig2,
    withCredentials: defaultToConfig2,
    withXSRFToken: defaultToConfig2,
    adapter: defaultToConfig2,
    responseType: defaultToConfig2,
    xsrfCookieName: defaultToConfig2,
    xsrfHeaderName: defaultToConfig2,
    onUploadProgress: defaultToConfig2,
    onDownloadProgress: defaultToConfig2,
    decompress: defaultToConfig2,
    maxContentLength: defaultToConfig2,
    maxBodyLength: defaultToConfig2,
    beforeRedirect: defaultToConfig2,
    transport: defaultToConfig2,
    httpAgent: defaultToConfig2,
    httpsAgent: defaultToConfig2,
    cancelToken: defaultToConfig2,
    socketPath: defaultToConfig2,
    allowedSocketPaths: defaultToConfig2,
    responseEncoding: defaultToConfig2,
    validateStatus: mergeDirectKeys,
    headers: mergeHeaders
};
/**
 * Config-specific merge-function which creates a new config-object
 * by merging two configuration objects together.
 *
 * @param {Object} config1
 * @param {Object} config2
 *
 * @returns {Object} New object resulting from merging config2 to config1
 */ function mergeConfig(config1, config2) {
    // eslint-disable-next-line no-param-reassign
    config1 = config1 || {};
    config2 = config2 || {};
    // Use a null-prototype object so that downstream reads such as `config.auth`
    // or `config.baseURL` cannot inherit polluted values from Object.prototype.
    // `hasOwnProperty` is restored as a non-enumerable own slot to preserve
    // ergonomics for user code that relies on it.
    const config = Object.create(null);
    Object.defineProperty(config, 'hasOwnProperty', hasOwnPropertyDescriptor);
    const keys = ownEnumerableKeys({
        ...config1,
        ...config2
    });
    for(let i = 0, len = keys.length; i < len; i++){
        const prop = keys[i];
        if (prop === '__proto__' || prop === 'constructor' || prop === 'prototype') continue;
        const merge = utils$1.hasOwnProp(mergeMap, prop) ? mergeMap[prop] : mergeDeepProperties;
        const a = utils$1.hasOwnProp(config1, prop) ? config1[prop] : undefined;
        const b = utils$1.hasOwnProp(config2, prop) ? config2[prop] : undefined;
        const configValue = merge === mergeDirectKeys ? merge(a, b, prop, config1, config2) : merge(a, b, prop);
        utils$1.isUndefined(configValue) && merge !== mergeDirectKeys || (config[prop] = configValue);
    }
    if (utils$1.hasOwnProp(config2, 'validateStatus') && utils$1.isUndefined(config2.validateStatus) && getMergedTransitionalOption(config1, config2, 'validateStatusUndefinedResolves') === false) {
        if (utils$1.hasOwnProp(config1, 'validateStatus')) {
            config.validateStatus = getMergedValue(undefined, config1.validateStatus);
        } else {
            delete config.validateStatus;
        }
    }
    return config;
}
const FORM_DATA_CONTENT_HEADERS = [
    'content-type',
    'content-length'
];
/**
 * Apply the headers generated by a FormData implementation to the request headers,
 * honoring the `formDataHeaderPolicy` option: with 'content-only', copy only the
 * content-* headers; otherwise merge all of them.
 *
 * @param {AxiosHeaders} headers - the request headers to mutate
 * @param {Object | null | undefined} formHeaders - headers produced by the FormData implementation
 * @param {String} [policy] - the resolved `formDataHeaderPolicy` config value
 *
 * @returns {void}
 */ function setFormDataHeaders(headers, formHeaders, policy) {
    if (policy !== 'content-only') {
        headers.set(formHeaders);
        return;
    }
    Object.entries(formHeaders || {}).forEach(([key, val])=>{
        if (FORM_DATA_CONTENT_HEADERS.includes(key.toLowerCase())) {
            headers.set(key, val);
        }
    });
}
/**
 * Encode a UTF-8 string to a Latin-1 byte string for use with btoa().
 * This is a modern replacement for the deprecated unescape(encodeURIComponent(str)) pattern.
 *
 * @param {string} str The string to encode
 *
 * @returns {string} UTF-8 bytes as a Latin-1 string
 */ const encodeUTF8$1 = (str)=>encodeURIComponent(str).replace(/%([0-9A-F]{2})/gi, (_, hex)=>String.fromCharCode(parseInt(hex, 16)));
const readCookie = (name)=>cookies.read(name);
function resolveConfig(config, readXsrfCookie = readCookie) {
    const newConfig = mergeConfig({}, config);
    // Read only own properties to prevent prototype pollution gadgets
    // (e.g. Object.prototype.baseURL = 'https://evil.com').
    const own = (key)=>utils$1.hasOwnProp(newConfig, key) ? newConfig[key] : undefined;
    const data = own('data');
    let withXSRFToken = own('withXSRFToken');
    const xsrfHeaderName = own('xsrfHeaderName');
    const xsrfCookieName = own('xsrfCookieName');
    let headers = own('headers');
    const auth = own('auth');
    const baseURL = own('baseURL');
    const allowAbsoluteUrls = own('allowAbsoluteUrls');
    const url = own('url');
    newConfig.headers = headers = AxiosHeaders.from(headers);
    newConfig.url = buildURL(buildFullPath(baseURL, url, allowAbsoluteUrls, newConfig), own('params'), own('paramsSerializer'));
    // HTTP basic authentication
    if (auth) {
        const username = utils$1.getSafeProp(auth, 'username') || '';
        const password = utils$1.getSafeProp(auth, 'password') || '';
        const transitional = own('transitional');
        const encodeUsername = transitional && utils$1.hasOwnProp(transitional, 'encodeBasicAuthUsername') && transitional.encodeBasicAuthUsername === true;
        try {
            headers.set('Authorization', // Preserve legacy username bytes unless the caller opts in to UTF-8.
            'Basic ' + btoa((encodeUsername ? encodeUTF8$1(username) : username) + ':' + (password ? encodeUTF8$1(password) : '')));
        } catch (e) {
            throw AxiosError.from(e, AxiosError.ERR_BAD_OPTION_VALUE, config);
        }
    }
    if (utils$1.isFormData(data)) {
        const getHeaders = utils$1.getSafeProp(data, 'getHeaders');
        if (platform.hasStandardBrowserEnv || platform.hasStandardBrowserWebWorkerEnv || utils$1.isReactNative(data)) {
            headers.setContentType(undefined); // browser/web worker/RN handles it
        } else if (utils$1.isFunction(getHeaders)) {
            // Node.js FormData (like form-data package)
            setFormDataHeaders(headers, getHeaders.call(data), own('formDataHeaderPolicy'));
        }
    }
    // Add xsrf header
    // This is only done if running in a standard browser environment.
    // Specifically not if we're in a web worker, or react-native.
    if (platform.hasStandardBrowserEnv) {
        if (utils$1.isFunction(withXSRFToken)) {
            withXSRFToken = withXSRFToken(newConfig);
        }
        // Strict boolean check — prevents proto-pollution gadgets (e.g. Object.prototype.withXSRFToken = 1)
        // and misconfigurations (e.g. "false") from short-circuiting the same-origin check and leaking
        // the XSRF token cross-origin.
        const shouldSendXSRF = withXSRFToken === true || withXSRFToken == null && isURLSameOrigin(newConfig.url);
        if (shouldSendXSRF) {
            const xsrfValue = xsrfHeaderName && xsrfCookieName && readXsrfCookie(xsrfCookieName);
            if (xsrfValue) {
                headers.set(xsrfHeaderName, xsrfValue);
            }
        }
    }
    return newConfig;
}
const isXHRAdapterSupported = typeof XMLHttpRequest !== 'undefined';
var xhrAdapter = isXHRAdapterSupported && function(config) {
    return new Promise(function dispatchXhrRequest(resolve, reject) {
        let useAsyncXsrf;
        try {
            const store = platform.hasStandardBrowserEnv && typeof window !== 'undefined' && window.cookieStore;
            useAsyncXsrf = store && utils$1.isFunction(store.get);
        } catch (e) {
        // A restricted Cookie Store getter must retain the synchronous fallback.
        }
        let xsrfCookieName;
        const _config = resolveConfig(config, useAsyncXsrf ? (name)=>{
            xsrfCookieName = name;
            return null;
        } : undefined);
        let requestData = _config.data;
        const requestHeaders = AxiosHeaders.from(_config.headers).normalize();
        let { responseType, onUploadProgress, onDownloadProgress } = _config;
        let onCanceled;
        let timeoutId;
        let uploadThrottled, downloadThrottled;
        let flushUpload, flushDownload, flushDownloadWithEvent;
        function done() {
            clearTimeout(timeoutId);
            // A final progress callback must not prevent the remaining cleanup.
            // Report errors asynchronously, as onloadend and the throttle timer do.
            try {
                flushUpload && flushUpload(); // flush events
            } catch (err) {
                setTimeout(()=>{
                    throw err;
                });
            }
            try {
                flushDownload && flushDownload(); // flush events
            } catch (err) {
                setTimeout(()=>{
                    throw err;
                });
            }
            // A flush can synchronously cancel the request and reenter done().
            // In that case the inner call has already detached these listeners.
            if (request) {
                downloadThrottled && request.removeEventListener('progress', downloadThrottled);
                if (request.upload) {
                    uploadThrottled && request.upload.removeEventListener('progress', uploadThrottled);
                    flushUpload && request.upload.removeEventListener('loadend', flushUpload);
                }
            }
            _config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
            _config.signal && _config.signal.removeEventListener('abort', onCanceled);
        }
        let request = new XMLHttpRequest();
        request.open(_config.method.toUpperCase(), _config.url, true);
        // Set the request timeout in MS
        request.timeout = _config.timeout;
        function onloadend(event) {
            if (!request) {
                return;
            }
            // Status 0 means no response was received, which onerror and onabort normally
            // reject before this runs. Firefox 152 fires only readystatechange and loadend for
            // navigation-canceled requests (https://bugzilla.mozilla.org/show_bug.cgi?id=1505389),
            // leaving settle() to resolve them as an empty success. ECONNABORTED is the error
            // onabort raised on Firefox 151. Reads over file:, which some environments report as
            // status 0 on success, are excluded by the request URL's scheme after browser-style
            // preprocessing, by the page origin's scheme for relative URLs (which inherit it), or
            // by responseURL where implemented.
            if (request.status === 0 && (parseProtocol(normalizeURLForProtocolCheck(_config.url)) || parseProtocol(platform.origin)) !== 'file' && !(request.responseURL && request.responseURL.startsWith('file:'))) {
                reject(new AxiosError('Request aborted', AxiosError.ECONNABORTED, config, request));
                done();
                // Clean up request
                request = null;
                return;
            }
            // When loadend is still dispatching, flushing with it gives progress
            // listeners a final delivery whose event has a live target. The legacy
            // ready-state fallback has no event, so replay its pending progress.
            // A throwing listener must not block settlement; rethrow asynchronously,
            // matching how listener errors surface on the throttle timer path.
            try {
                if (event) {
                    flushDownloadWithEvent && flushDownloadWithEvent(event);
                } else {
                    flushDownload && flushDownload();
                }
            } catch (err) {
                setTimeout(()=>{
                    throw err;
                });
            }
            // A final progress callback can cancel the request synchronously.
            if (!request) {
                return;
            }
            // Prepare the response
            const responseHeaders = AxiosHeaders.from('getAllResponseHeaders' in request && request.getAllResponseHeaders());
            const responseData = !responseType || responseType === 'text' || responseType === 'json' ? request.responseText : request.response;
            const response = {
                data: responseData,
                status: request.status,
                statusText: request.statusText,
                headers: responseHeaders,
                config,
                request
            };
            settle(function _resolve(value) {
                resolve(value);
                done();
            }, function _reject(err) {
                reject(err);
                done();
            }, response);
            // Clean up request
            request = null;
        }
        if ('onloadend' in request) {
            // Use onloadend if available
            request.onloadend = onloadend;
        } else {
            // Listen for ready state to emulate onloadend
            request.onreadystatechange = function handleLoad() {
                if (!request || request.readyState !== 4) {
                    return;
                }
                // The request errored out and we didn't get a response, this will be
                // handled by onerror instead
                // With one exception: request that using file: protocol, most browsers
                // will return status as 0 even though it's a successful request
                if (request.status === 0 && !(request.responseURL && request.responseURL.startsWith('file:'))) {
                    return;
                }
                // readystate handler is calling before onerror or ontimeout handlers,
                // so we should call onloadend on the next 'tick'
                setTimeout(onloadend);
            };
        }
        // Handle browser request cancellation (as opposed to a manual cancellation)
        request.onabort = function handleAbort() {
            if (!request) {
                return;
            }
            reject(new AxiosError('Request aborted', AxiosError.ECONNABORTED, config, request));
            done();
            // Clean up request
            request = null;
        };
        // Handle low level network errors
        request.onerror = function handleError(event) {
            // Browsers deliver a ProgressEvent in XHR onerror
            // (message may be empty; when present, surface it)
            // See https://developer.mozilla.org/docs/Web/API/XMLHttpRequest/error_event
            const msg = event && event.message ? event.message : 'Network Error';
            const err = new AxiosError(msg, AxiosError.ERR_NETWORK, config, request);
            // attach the underlying event for consumers who want details
            err.event = event || null;
            reject(err);
            done();
            request = null;
        };
        // Handle timeout
        request.ontimeout = function handleTimeout() {
            if (!request) return;
            let timeoutErrorMessage = _config.timeout ? 'timeout of ' + _config.timeout + 'ms exceeded' : 'timeout exceeded';
            const transitional = _config.transitional || transitionalDefaults;
            if (_config.timeoutErrorMessage) {
                timeoutErrorMessage = _config.timeoutErrorMessage;
            }
            reject(new AxiosError(timeoutErrorMessage, transitional.clarifyTimeoutError ? AxiosError.ETIMEDOUT : AxiosError.ECONNABORTED, config, request));
            done();
            // Clean up request
            request = null;
        };
        // Remove Content-Type if data is undefined
        requestData === undefined && requestHeaders.setContentType(null);
        // Add withCredentials to request if needed
        if (!utils$1.isUndefined(_config.withCredentials)) {
            request.withCredentials = !!_config.withCredentials;
        }
        // Add responseType to request if needed
        if (responseType && responseType !== 'json') {
            request.responseType = _config.responseType;
        }
        // Handle progress if needed
        if (onDownloadProgress) {
            [downloadThrottled, flushDownload, flushDownloadWithEvent] = progressEventReducer(onDownloadProgress, true);
            request.addEventListener('progress', downloadThrottled);
        }
        // Not all browsers support upload events
        if (onUploadProgress && request.upload) {
            [uploadThrottled, flushUpload] = progressEventReducer(onUploadProgress);
            request.upload.addEventListener('progress', uploadThrottled);
            request.upload.addEventListener('loadend', flushUpload);
        }
        if (_config.cancelToken || _config.signal) {
            // Handle cancellation
            // eslint-disable-next-line func-names
            onCanceled = (cancel)=>{
                if (!request) {
                    return;
                }
                reject(!cancel || cancel.type ? new CanceledError(null, config, request) : cancel);
                const xhr = request;
                done();
                request = null;
                xhr.abort();
            };
            _config.cancelToken && _config.cancelToken.subscribe(onCanceled);
            if (!request) return;
            if (_config.signal) {
                _config.signal.aborted ? onCanceled() : _config.signal.addEventListener('abort', onCanceled);
            }
        }
        if (!request) return;
        const protocol = parseProtocol(_config.url);
        if (protocol && !platform.protocols.includes(protocol)) {
            reject(new AxiosError('Unsupported protocol ' + protocol + ':', AxiosError.ERR_BAD_REQUEST, config));
            done();
            return;
        }
        const sendRequest = ()=>{
            if (!request) return;
            // Apply headers after an asynchronous XSRF read so existing headers are
            // replaced through AxiosHeaders rather than appended by the native XHR.
            if ('setRequestHeader' in request) {
                utils$1.forEach(toByteStringHeaderObject(requestHeaders), function setRequestHeader(val, key) {
                    request.setRequestHeader(key, val);
                });
            }
            request.send(requestData || null);
        };
        if (xsrfCookieName) {
            // Native XHR timeout starts at send(). Cover cookie preparation and the
            // subsequent request with the same budget and existing timeout handler.
            const now = typeof performance !== 'undefined' && utils$1.isFunction(performance.now) ? ()=>performance.now() : Date.now;
            const deadline = request.timeout > 0 ? now() + Number(request.timeout) : undefined;
            const abortOnTimeout = ()=>{
                if (!request) return;
                const xhr = request;
                xhr.ontimeout();
                xhr.abort();
            };
            if (deadline !== undefined) {
                const scheduleTimeout = ()=>{
                    const remaining = deadline - now();
                    if (remaining > 0) {
                        // Browser timers overflow above the signed 32-bit delay limit.
                        timeoutId = setTimeout(scheduleTimeout, Math.min(remaining, 0x7fffffff));
                    } else {
                        abortOnTimeout();
                    }
                };
                scheduleTimeout();
            }
            cookies.readAsync(xsrfCookieName).then((value)=>{
                if (!request) return;
                // Promise callbacks may run before an overdue timer after a busy task.
                if (deadline !== undefined && now() >= deadline) {
                    abortOnTimeout();
                    return;
                }
                if (value) {
                    const headerName = utils$1.hasOwnProp(_config, 'xsrfHeaderName') && _config.xsrfHeaderName;
                    requestHeaders.set(headerName, value);
                }
                sendRequest();
            }).catch((error)=>{
                if (!request) return;
                reject(AxiosError.from(error, null, config, request));
                done();
                request = null;
            });
        } else {
            sendRequest();
        }
    });
};
const composeSignals = (signals, timeout)=>{
    signals = signals ? signals.filter(Boolean) : [];
    if (!timeout && !signals.length) {
        return;
    }
    const controller = new AbortController();
    let aborted = false;
    const onabort = function(reason) {
        if (!aborted) {
            aborted = true;
            unsubscribe();
            const err = reason instanceof Error ? reason : this.reason;
            controller.abort(err instanceof AxiosError ? err : new CanceledError(err instanceof Error ? err.message : err));
        }
    };
    let timer = timeout && setTimeout(()=>{
        timer = null;
        onabort(new AxiosError(`timeout of ${timeout}ms exceeded`, AxiosError.ETIMEDOUT));
    }, timeout);
    const unsubscribe = ()=>{
        if (!signals) {
            return;
        }
        timer && clearTimeout(timer);
        timer = null;
        signals.forEach((signal)=>{
            const unsubscribeSignal = utils$1.getSafeProp(signal, 'unsubscribe');
            utils$1.isFunction(unsubscribeSignal) ? unsubscribeSignal.call(signal, onabort) : signal.removeEventListener('abort', onabort);
        });
        signals = null;
    };
    signals.forEach((signal)=>{
        if (aborted) {
            return;
        }
        if (signal.aborted) {
            onabort.call(signal);
            return;
        }
        signal.addEventListener('abort', onabort, {
            once: true
        });
    });
    const { signal } = controller;
    signal.unsubscribe = ()=>utils$1.asap(unsubscribe);
    return signal;
};
const streamChunk = function*(chunk, chunkSize) {
    let len = chunk.byteLength;
    if (len < chunkSize) {
        yield chunk;
        return;
    }
    let pos = 0;
    let end;
    while(pos < len){
        end = pos + chunkSize;
        yield chunk.slice(pos, end);
        pos = end;
    }
};
const readBytes = async function*(iterable, chunkSize) {
    for await (const chunk of readStream(iterable)){
        yield* streamChunk(chunk, chunkSize);
    }
};
const readStream = async function*(stream) {
    if (stream[Symbol.asyncIterator]) {
        yield* stream;
        return;
    }
    const reader = stream.getReader();
    try {
        for(;;){
            const { done, value } = await reader.read();
            if (done) {
                break;
            }
            yield value;
        }
    } finally{
        await reader.cancel();
    }
};
const trackStream = (stream, chunkSize, onProgress, onFinish)=>{
    const iterator = readBytes(stream, chunkSize);
    let bytes = 0;
    let done;
    let _onFinish = (e)=>{
        if (!done) {
            done = true;
            onFinish && onFinish(e);
        }
    };
    return new ReadableStream({
        async pull (controller) {
            try {
                const { done, value } = await iterator.next();
                if (done) {
                    _onFinish();
                    controller.close();
                    return;
                }
                let len = value.byteLength;
                if (onProgress) {
                    let loadedBytes = bytes += len;
                    onProgress(loadedBytes);
                }
                controller.enqueue(new Uint8Array(value));
            } catch (err) {
                // A progress callback can fail while the source iterator is suspended at
                // a yield. Close it without delaying or replacing the original error.
                // This return() call has no cancellation reason, so the source's cancel()
                // receives undefined, as it does from the cancel() hook below.
                iterator.return().catch(()=>{});
                _onFinish(err);
                throw err;
            }
        },
        cancel (reason) {
            _onFinish(reason);
            return iterator.return();
        }
    }, {
        highWaterMark: 2
    });
};
const CRLF = '\r\n';
const normalizeLines = (value)=>String(value).replace(/\r\n|\r|\n/g, CRLF);
const escapeName = (value)=>String(value).replace(/[\r\n"]/g, (char)=>char === '\r' ? '%0D' : char === '\n' ? '%0A' : '%22');
// Count UTF-8 bytes without allocating an encoded copy of a field. FormData
// string values normalize line endings; Blob/File contents remain unchanged.
const stringBytes = (value, normalize)=>{
    let length = 0;
    for(let i = 0; i < value.length; i++){
        const code = value.charCodeAt(i);
        if (normalize && (code === 13 || code === 10)) {
            if (code === 13 && value.charCodeAt(i + 1) === 10) i++;
            length += 2;
        } else if (code < 0x80) {
            length++;
        } else if (code < 0x800) {
            length += 2;
        } else if (code >= 0xd800 && code <= 0xdbff && value.charCodeAt(i + 1) >= 0xdc00 && value.charCodeAt(i + 1) <= 0xdfff) {
            length += 4;
            i++;
        } else {
            length += 3;
        }
    }
    return length;
};
// Describe serialization failures independently of any request library.
class FormDataError extends TypeError {
    constructor(message, reason){
        super(message);
        this.name = 'FormDataError';
        this.reason = reason;
    }
}
// The caller supplies the boundary, Blob implementation, and limit error.
function formDataToBlob(form, Blob1, limit, limitError, boundary) {
    if (!utils$1.isFunction(Blob1)) {
        throw new FormDataError('Blob is not supported', 'blob');
    }
    if (!utils$1.isString(boundary) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(boundary) || / $/.test(boundary)) {
        throw new FormDataError('Invalid multipart boundary', 'boundary');
    }
    const footer = '--' + boundary + '--' + CRLF;
    let length = footer.length;
    const parts = [];
    const checkLength = (extra)=>{
        if (length + extra > limit) throw limitError();
    };
    checkLength(0);
    for (const [name, value] of form){
        const isString = utils$1.isString(value);
        const valueLength = isString ? stringBytes(value, true) : value.size;
        if (!Number.isFinite(valueLength) || valueLength < 0) {
            throw new FormDataError('Unsupported FormData part size', 'part');
        }
        // Reject large values and names before building normalized header strings.
        checkLength(valueLength + stringBytes(name, true) + (!isString && value.name ? stringBytes(value.name, false) : 0) + (!isString && value.type ? stringBytes(value.type, false) : 0));
        let header = '--' + boundary + CRLF + 'Content-Disposition: form-data; name="' + escapeName(normalizeLines(name)) + '"';
        if (!isString) {
            header += '; filename="' + escapeName(utils$1.isString(value.name) ? value.name : 'blob') + '"' + CRLF + 'Content-Type: ' + String(value.type || 'application/octet-stream').replace(/[\r\n]/g, '');
        }
        header += CRLF + CRLF;
        const partLength = stringBytes(header, false) + valueLength + CRLF.length;
        checkLength(partLength);
        length += partLength;
        parts.push({
            header,
            value,
            isString
        });
    }
    // Native Blob composition retains existing Blob/File data. No file is read
    // and no complete multipart ArrayBuffer is created to determine its length.
    const blobParts = [];
    for (const part of parts){
        blobParts.push(part.header, part.isString ? normalizeLines(part.value) : part.value, CRLF);
    }
    blobParts.push(footer);
    return new Blob1(blobParts, {
        type: 'multipart/form-data; boundary=' + boundary
    });
}
function createMultipartBody(form, Blob1, limit, limitError, boundary) {
    // Report missing Blob support before trying to select a random source.
    if (!utils$1.isFunction(Blob1)) {
        throw new AxiosError('Blob is not supported', AxiosError.ERR_NOT_SUPPORT);
    }
    if (boundary === undefined) {
        if (utils$1.isFunction(platform.generateString)) {
            boundary = 'axios-' + platform.generateString(36, '0123456789abcdef');
        } else {
            const crypto = utils$1.global.crypto;
            if (!crypto || !utils$1.isFunction(crypto.getRandomValues)) {
                throw new AxiosError('Random byte generation is not supported', AxiosError.ERR_NOT_SUPPORT);
            }
            const random = new Uint8Array(18);
            crypto.getRandomValues(random);
            boundary = 'axios-' + Array.from(random, (value)=>('0' + value.toString(16)).slice(-2)).join('');
        }
    }
    try {
        return formDataToBlob(form, Blob1, limit, limitError, boundary);
    } catch (error) {
        if (error instanceof FormDataError) {
            const code = error.reason === 'boundary' ? AxiosError.ERR_BAD_OPTION_VALUE : AxiosError.ERR_BAD_REQUEST;
            throw new AxiosError(error.message, code);
        }
        throw error;
    }
}
/**
 * Estimate data: URL byte lengths *without* allocating large buffers.
 * - Fetch percent-decodes a base64 body before decoding it.
 * - Node's Buffer.from(body, 'base64') sizes its backing allocation from the
 *   percent-decoded body, including ignored characters and content after padding.
 * - Non-base64 data is percent-decoded and then encoded as UTF-8.
 */ const isHexDigit = (charCode)=>charCode >= 48 && charCode <= 57 || charCode >= 65 && charCode <= 70 || charCode >= 97 && charCode <= 102;
const isPercentEncodedByte = (str, i, len)=>i + 2 < len && isHexDigit(str.charCodeAt(i + 1)) && isHexDigit(str.charCodeAt(i + 2));
const hexValue = (charCode)=>charCode <= 57 ? charCode - 48 : (charCode & 0xdf) - 55;
const isBase64Char = (charCode)=>charCode >= 65 && charCode <= 90 || charCode >= 97 && charCode <= 122 || charCode >= 48 && charCode <= 57 || // 0-9
    charCode === 43 || // +
    charCode === 47 || // /
    charCode === 45 || // - (base64url)
    charCode === 95; // _ (base64url)
const isBase64Whitespace = (charCode)=>charCode === 9 || charCode === 10 || charCode === 12 || charCode === 13 || charCode === 32;
const base64Bytes = (significant)=>{
    const groups = Math.floor(significant / 4);
    const remainder = significant % 4;
    return groups * 3 + (remainder === 2 ? 1 : remainder === 3 ? 2 : 0);
};
// Buffer.byteLength(body, 'base64') uses the raw string length as an allocation
// upper bound even when Buffer.from later ignores characters or stops at '='.
const estimateBase64BufferAllocation = (body)=>{
    const len = body.length;
    let padding = 0;
    if (len > 0 && body.charCodeAt(len - 1) === 61 /* '=' */ ) {
        padding++;
        if (len > 1 && body.charCodeAt(len - 2) === 61 /* '=' */ ) {
            padding++;
        }
    }
    return Math.floor((len - padding) * 3 / 4);
};
const estimatePercentDecodedBase64Bytes = (body)=>{
    const len = body.length;
    let significant = 0;
    let padding = 0;
    let invalid = false;
    for(let i = 0; i < len; i++){
        let code = body.charCodeAt(i);
        if (code === 37 /* '%' */  && isPercentEncodedByte(body, i, len)) {
            code = hexValue(body.charCodeAt(i + 1)) * 16 + hexValue(body.charCodeAt(i + 2));
            i += 2;
        }
        if (isBase64Whitespace(code)) {
            continue;
        }
        if (code === 61 /* '=' */ ) {
            padding++;
            continue;
        }
        if (!isBase64Char(code) || padding > 0) {
            invalid = true;
            continue;
        }
        significant++;
    }
    // Fetch rejects malformed forgiving-base64 input. Returning the raw-size
    // allocation bound keeps that invalid input from becoming a pre-check bypass.
    if (invalid || padding > 2 || padding > 0 && (significant + padding) % 4 !== 0 || significant % 4 === 1) {
        return estimateBase64BufferAllocation(body);
    }
    return base64Bytes(significant);
};
const estimateDataURLBytes = (url, estimateBase64, base64Pattern)=>{
    if (!url || typeof url !== 'string') return 0;
    if (!/^data:/i.test(url)) return 0;
    const comma = url.indexOf(',');
    if (comma < 0) return 0;
    const meta = url.slice(5, comma);
    const body = url.slice(comma + 1);
    const isBase64 = base64Pattern.test(meta);
    if (isBase64) {
        return estimateBase64(body);
    }
    // Compute UTF-8 byte length directly from UTF-16 code units without allocating
    // a byte buffer (TextEncoder.encode would defeat the DoS guard on large bodies).
    // Valid %XX triplets count as one decoded byte; this matches the bytes that
    // decodeURIComponent(body) would produce before Buffer re-encodes the string.
    let bytes = 0;
    for(let i = 0, len = body.length; i < len; i++){
        const c = body.charCodeAt(i);
        if (c === 37 /* '%' */  && isPercentEncodedByte(body, i, len)) {
            bytes += 1;
            i += 2;
        } else if (c < 0x80) {
            bytes += 1;
        } else if (c < 0x800) {
            bytes += 2;
        } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < len) {
            const next = body.charCodeAt(i + 1);
            if (next >= 0xdc00 && next <= 0xdfff) {
                bytes += 4;
                i++;
            } else {
                bytes += 3;
            }
        } else {
            bytes += 3;
        }
    }
    return bytes;
};
/**
 * Estimate the percent-decoded payload size used by Fetch data: URLs.
 *
 * @param {string} url
 * @returns {number}
 */ function estimateDataURLDecodedBytes(url) {
    // Fetch removes URL fragments before processing a data: URL.
    const fragmentIndex = typeof url === 'string' ? url.indexOf('#') : -1;
    return estimateDataURLBytes(fragmentIndex === -1 ? url : url.slice(0, fragmentIndex), estimatePercentDecodedBase64Bytes, /; *base64[\t\n\f\r ]*$/i);
}
const VERSION = "1.22.0";
const DEFAULT_CHUNK_SIZE = 64 * 1024;
const DEFAULT_REQUEST_OPTIONS = {
    cache: 'default',
    redirect: 'follow',
    referrer: 'about:client',
    referrerPolicy: '',
    mode: 'cors',
    integrity: '',
    keepalive: false,
    priority: 'auto',
    window: null
};
const { isFunction } = utils$1;
/**
 * Encode a UTF-8 string to a Latin-1 byte string for use with btoa().
 * This is a modern replacement for the deprecated unescape(encodeURIComponent(str)) pattern.
 *
 * @param {string} str The string to encode
 *
 * @returns {string} UTF-8 bytes as a Latin-1 string
 */ const encodeUTF8 = (str)=>encodeURIComponent(str).replace(/%([0-9A-F]{2})/gi, (_, hex)=>String.fromCharCode(parseInt(hex, 16)));
// Node's WHATWG URL parser returns `username` and `password` percent-encoded.
// Decode before composing the `auth` option so credentials such as
// `my%40email.com:pass` are sent as `my@email.com:pass`. Falls back to the
// original value for malformed input so a bad encoding never throws.
const decodeURIComponentSafe = (value)=>{
    if (!utils$1.isString(value)) {
        return value;
    }
    try {
        return decodeURIComponent(value);
    } catch (error) {
        return value;
    }
};
const test = (fn, ...args)=>{
    try {
        return !!fn(...args);
    } catch (e) {
        return false;
    }
};
// Marks a probe body's cancellation result as handled. Reads `then` once and
// does not go through the global Promise or `Promise.prototype.catch`, so a
// rejected cancellation from a custom body cannot surface as an unhandled
// rejection.
const ignoreRejection = (result)=>{
    try {
        if (result !== null && (typeof result === 'object' || typeof result === 'function')) {
            const then = result.then;
            if (isFunction(then)) {
                then.call(result, undefined, utils$1.noop);
            }
        }
    } catch (e) {
    // Ignored: the cancellation has already been requested.
    }
};
// On Node.js 22 and older, the body of the throwaway `new Response('')` used by
// the response-stream probe leaves its stream's internal closed promise pending
// until the stream is cancelled, which async-leak detectors report for every
// realm that loads axios. This cleanup runs in `finally`, whether the check
// returned or threw, and is best-effort so it never affects the probe result.
const cancelProbeBody = (body)=>{
    if (body == null) {
        return;
    }
    try {
        const cancel = body.cancel;
        if (isFunction(cancel)) {
            ignoreRejection(cancel.call(body));
        }
    } catch (e) {
    // Ignored: an uncancellable probe body is still a valid probe result.
    }
};
const maybeWithAuthCredentials = (url)=>{
    const protocolIndex = url.indexOf('://');
    let urlToCheck = url;
    if (protocolIndex !== -1) {
        urlToCheck = urlToCheck.slice(protocolIndex + 3);
    }
    return urlToCheck.includes('@') || urlToCheck.includes(':');
};
const factory = (env)=>{
    const globalObject = utils$1.global !== undefined && utils$1.global !== null ? utils$1.global : globalThis;
    const { ReadableStream: ReadableStream1, TextEncoder } = globalObject;
    env = utils$1.merge.call({
        skipUndefined: true
    }, {
        Request: globalObject.Request,
        Response: globalObject.Response,
        Blob: globalObject.Blob
    }, env);
    const envFetch = utils$1.hasOwnProp(env, 'fetch') ? env.fetch : undefined;
    const { Request, Response, Blob: Blob1 } = env;
    const isFetchSupported = envFetch ? isFunction(envFetch) : typeof fetch === 'function';
    const isRequestSupported = isFunction(Request);
    const isResponseSupported = isFunction(Response);
    if (!isFetchSupported) {
        return false;
    }
    const isReadableStreamSupported = isFetchSupported && isFunction(ReadableStream1);
    const encodeText = isFetchSupported && (typeof TextEncoder === 'function' ? ((encoder)=>(str)=>encoder.encode(str))(new TextEncoder()) : async (str)=>new Uint8Array(await new Request(str).arrayBuffer()));
    const supportsRequestStream = isRequestSupported && isReadableStreamSupported && test(()=>{
        let duplexAccessed = false;
        const request = new Request(platform.origin, {
            body: new ReadableStream1(),
            method: 'POST',
            get duplex () {
                duplexAccessed = true;
                return 'half';
            }
        });
        const hasContentType = request.headers.has('Content-Type');
        if (request.body != null) {
            ignoreRejection(request.body.cancel());
        }
        return duplexAccessed && !hasContentType;
    });
    const supportsResponseStream = isResponseSupported && isReadableStreamSupported && test(()=>{
        const probeBody = new Response('').body;
        try {
            return utils$1.isReadableStream(probeBody);
        } finally{
            cancelProbeBody(probeBody);
        }
    });
    // Some runtimes reject every explicit cache mode. Use own defaults for both
    // probes so unrelated polluted options cannot affect cache-mode detection.
    const requestDefaults = Object.assign(Object.create(null), DEFAULT_REQUEST_OPTIONS);
    if (isRequestSupported && !test(()=>new Request(platform.origin, requestDefaults))) {
        delete requestDefaults.cache;
        // Only omit cache when that makes Request construction succeed. Otherwise
        // retain the explicit default that protects supporting runtimes from pollution.
        if (!test(()=>new Request(platform.origin, requestDefaults))) {
            requestDefaults.cache = DEFAULT_REQUEST_OPTIONS.cache;
        }
    }
    const resolvers = {
        stream: supportsResponseStream && ((res)=>res.body)
    };
    isFetchSupported && (()=>{
        [
            'text',
            'arrayBuffer',
            'blob',
            'formData',
            'stream'
        ].forEach((type)=>{
            !resolvers[type] && (resolvers[type] = (res, config)=>{
                let method = res && res[type];
                if (method) {
                    return method.call(res);
                }
                throw new AxiosError(`Response type '${type}' is not supported`, AxiosError.ERR_NOT_SUPPORT, config);
            });
        });
    })();
    const getBodyLength = async (body)=>{
        if (body == null) {
            return 0;
        }
        if (utils$1.isBlob(body)) {
            return body.size;
        }
        if (utils$1.isArrayBufferView(body) || utils$1.isArrayBuffer(body)) {
            return body.byteLength;
        }
        if (utils$1.isURLSearchParams(body)) {
            body = body + '';
        }
        if (utils$1.isString(body)) {
            return (await encodeText(body)).byteLength;
        }
    };
    const resolveBodyLength = async (headers, body)=>{
        const length = utils$1.toFiniteNumber(headers.getContentLength());
        return length == null ? getBodyLength(body) : length;
    };
    return async (config)=>{
        let { url, method, data, signal, cancelToken, timeout, onDownloadProgress, onUploadProgress, responseType, headers, withCredentials = 'same-origin', fetchOptions, maxContentLength, maxBodyLength, maxRedirects } = resolveConfig(config);
        const hasMaxContentLength = utils$1.isNumber(maxContentLength) && maxContentLength > -1;
        const hasMaxBodyLength = utils$1.isNumber(maxBodyLength) && maxBodyLength > -1;
        const own = (key)=>utils$1.hasOwnProp(config, key) ? config[key] : undefined;
        let _fetch = envFetch || fetch;
        responseType = responseType ? (responseType + '').toLowerCase() : 'text';
        let composedSignal = composeSignals([
            signal,
            cancelToken && cancelToken.toAbortSignal()
        ], timeout);
        let request = null;
        const unsubscribe = composedSignal && composedSignal.unsubscribe && (()=>{
            composedSignal.unsubscribe();
        });
        let requestContentLength;
        // AxiosErrors we raise while request or response bodies are being streamed. Captured
        // by identity so the catch block can surface it directly, regardless of
        // how the runtime wraps the resulting fetch rejection (undici exposes it
        // as `err.cause`; some browsers drop the original error entirely).
        let pendingBodyError = null;
        let pendingResponseError = null;
        const maxBodyLengthError = ()=>new AxiosError('Request body larger than maxBodyLength limit', AxiosError.ERR_BAD_REQUEST, config, request);
        try {
            // HTTP basic authentication
            let auth = undefined;
            const configAuth = own('auth');
            if (configAuth) {
                const username = utils$1.getSafeProp(configAuth, 'username') || '';
                const password = utils$1.getSafeProp(configAuth, 'password') || '';
                auth = {
                    username,
                    password
                };
            }
            let parsedURL;
            if (maybeWithAuthCredentials(url)) {
                parsedURL = new URL(url, platform.origin);
                if (!auth && (parsedURL.username || parsedURL.password)) {
                    const urlUsername = decodeURIComponentSafe(parsedURL.username);
                    const urlPassword = decodeURIComponentSafe(parsedURL.password);
                    auth = {
                        username: urlUsername,
                        password: urlPassword
                    };
                }
                if (parsedURL.username || parsedURL.password) {
                    parsedURL.username = '';
                    parsedURL.password = '';
                    url = parsedURL.href;
                }
            }
            if (auth) {
                headers.delete('authorization');
                headers.set('Authorization', 'Basic ' + btoa(encodeUTF8((auth.username || '') + ':' + (auth.password || ''))));
            }
            // Enforce maxContentLength for data: URLs up-front so we never materialize
            // an oversized payload. The HTTP adapter applies the same check (see http.js
            // "if (protocol === 'data:')" branch).
            if (hasMaxContentLength && parsedURL && parsedURL.protocol === 'data:') {
                const estimated = estimateDataURLDecodedBytes(parsedURL.href);
                if (estimated > maxContentLength) {
                    throw new AxiosError('maxContentLength size of ' + maxContentLength + ' exceeded', AxiosError.ERR_BAD_RESPONSE, config, request);
                }
            }
            const formContentType = utils$1.isSpecCompliantForm(data) && AxiosHeaders.from(own('headers')).getContentType();
            let formBoundary;
            if (utils$1.isString(formContentType) && /^multipart\/form-data(?:\s*;|$)/i.test(formContentType.trim())) {
                const parameters = AxiosHeaders.parseParameters(formContentType);
                if (utils$1.hasOwnProp(parameters, 'boundary')) formBoundary = parameters.boundary;
            }
            if (utils$1.isSpecCompliantForm(data) && method !== 'get' && method !== 'head' && (hasMaxBodyLength || onUploadProgress && supportsRequestStream || formBoundary !== undefined)) {
                data = createMultipartBody(data, Blob1, hasMaxBodyLength ? maxBodyLength : Infinity, maxBodyLengthError, formBoundary);
                // Blob.type lowercases its value, including a case-sensitive boundary.
                // Retain the caller's header when an explicit boundary was serialized.
                headers.setContentType(formBoundary === undefined ? data.type : formContentType);
                requestContentLength = data.size;
            }
            // Enforce maxBodyLength against known-size bodies before dispatch using
            // the body's *actual* size — never a caller-declared Content-Length,
            // which could under-report to slip an oversized body past the check.
            // Unknown-size streams return undefined here and are counted per-chunk
            // below as fetch consumes them.
            if (hasMaxBodyLength && method !== 'get' && method !== 'head') {
                const outboundLength = await getBodyLength(data);
                if (typeof outboundLength === 'number' && isFinite(outboundLength)) {
                    requestContentLength = outboundLength;
                    if (outboundLength > maxBodyLength) {
                        throw maxBodyLengthError();
                    }
                }
            }
            // A streamed body under maxBodyLength must be counted as fetch consumes
            // it; its size is never trusted from a caller-declared Content-Length.
            const mustEnforceStreamBody = hasMaxBodyLength && (utils$1.isReadableStream(data) || utils$1.isStream(data));
            const trackRequestStream = (stream, onProgress, flush)=>trackStream(stream, DEFAULT_CHUNK_SIZE, (loadedBytes)=>{
                    if (hasMaxBodyLength && loadedBytes > maxBodyLength) {
                        throw pendingBodyError = maxBodyLengthError();
                    }
                    onProgress && onProgress(loadedBytes);
                }, flush);
            if (supportsRequestStream && method !== 'get' && method !== 'head' && (onUploadProgress || mustEnforceStreamBody)) {
                requestContentLength = requestContentLength == null ? await resolveBodyLength(headers, data) : requestContentLength;
                // A declared length of 0 is only trusted to skip the wrap when we are
                // not enforcing a stream limit (which must not rely on that header).
                if (requestContentLength !== 0 || mustEnforceStreamBody) {
                    let _request = new Request(url, {
                        method: 'POST',
                        body: data,
                        duplex: 'half'
                    });
                    let contentTypeHeader;
                    if (utils$1.isFormData(data) && (contentTypeHeader = _request.headers.get('content-type'))) {
                        headers.setContentType(contentTypeHeader);
                    }
                    if (_request.body) {
                        const [onProgress, flush] = onUploadProgress && progressEventDecorator(requestContentLength, progressEventReducer(asyncDecorator(onUploadProgress))) || [];
                        data = trackRequestStream(_request.body, onProgress, flush);
                    }
                }
            } else if (mustEnforceStreamBody && !isRequestSupported && isReadableStreamSupported && method !== 'get' && method !== 'head') {
                data = trackRequestStream(data);
            } else if (mustEnforceStreamBody && isRequestSupported && !supportsRequestStream && method !== 'get' && method !== 'head') {
                throw new AxiosError('Stream request bodies are not supported by the current fetch implementation', AxiosError.ERR_NOT_SUPPORT, config, request);
            }
            if (!utils$1.isString(withCredentials)) {
                withCredentials = withCredentials ? 'include' : 'omit';
            }
            // Cloudflare Workers throws when credentials are defined
            // see https://github.com/cloudflare/workerd/issues/902
            const isCredentialsSupported = isRequestSupported && 'credentials' in Request.prototype;
            // If data is FormData and Content-Type is multipart/form-data without boundary,
            // delete it so fetch can set it correctly with the boundary
            if (utils$1.isFormData(data)) {
                const contentType = headers.getContentType();
                if (contentType && /^multipart\/form-data/i.test(contentType) && !/boundary=/i.test(contentType)) {
                    headers.delete('content-type');
                }
            }
            // Set User-Agent header if not already set (fetch defaults to 'node' in Node.js)
            headers.set('User-Agent', 'axios/' + VERSION, false);
            const safeFetchOptions = fetchOptions == null ? fetchOptions : Object.assign(Object.create(null), fetchOptions);
            if (safeFetchOptions) {
                // These options are owned by Axios and are already reflected in the
                // resolved Request passed to fetch.
                delete safeFetchOptions.body;
                delete safeFetchOptions.headers;
                delete safeFetchOptions.method;
                delete safeFetchOptions.signal;
                delete safeFetchOptions.duplex;
                delete safeFetchOptions.credentials;
            }
            const resolvedOptions = Object.assign(Object.create(null), safeFetchOptions, {
                signal: composedSignal,
                method: method.toUpperCase(),
                headers: toByteStringHeaderObject(headers.normalize()),
                body: data,
                duplex: 'half',
                credentials: isCredentialsSupported ? withCredentials : undefined
            });
            if (isRequestSupported) {
                utils$1.forEach(requestDefaults, (value, key)=>{
                    if (resolvedOptions[key] === undefined) {
                        resolvedOptions[key] = value;
                    }
                });
                if (resolvedOptions.signal === undefined) {
                    resolvedOptions.signal = null;
                }
                if (resolvedOptions.body === undefined) {
                    resolvedOptions.body = null;
                }
            }
            if (maxRedirects === 0) {
                resolvedOptions.redirect = 'manual';
                if (safeFetchOptions) {
                    safeFetchOptions.redirect = 'manual';
                }
            }
            request = isRequestSupported && new Request(url, resolvedOptions);
            let response = await (isRequestSupported ? _fetch(request, safeFetchOptions) : _fetch(url, resolvedOptions));
            const responseHeaders = AxiosHeaders.from(response.headers);
            // Cheap pre-check: if the server honestly declares a content-length that
            // already exceeds the cap, reject before we start streaming.
            if (hasMaxContentLength) {
                const declaredLength = utils$1.toFiniteNumber(responseHeaders.getContentLength());
                if (declaredLength != null && declaredLength > maxContentLength) {
                    throw new AxiosError('maxContentLength size of ' + maxContentLength + ' exceeded', AxiosError.ERR_BAD_RESPONSE, config, request);
                }
            }
            const isStreamResponse = supportsResponseStream && (responseType === 'stream' || responseType === 'response');
            if (supportsResponseStream && response.body && (onDownloadProgress || hasMaxContentLength || isStreamResponse && unsubscribe)) {
                const options = {};
                [
                    'status',
                    'statusText',
                    'headers'
                ].forEach((prop)=>{
                    options[prop] = response[prop];
                });
                const responseContentLength = utils$1.toFiniteNumber(responseHeaders.getContentLength());
                const [onProgress, flush] = onDownloadProgress && progressEventDecorator(responseContentLength, progressEventReducer(asyncDecorator(onDownloadProgress), true)) || [];
                let bytesRead = 0;
                const onChunkProgress = (loadedBytes)=>{
                    if (hasMaxContentLength) {
                        bytesRead = loadedBytes;
                        if (bytesRead > maxContentLength) {
                            throw pendingResponseError = new AxiosError('maxContentLength size of ' + maxContentLength + ' exceeded', AxiosError.ERR_BAD_RESPONSE, config, request);
                        }
                    }
                    onProgress && onProgress(loadedBytes);
                };
                response = new Response(trackStream(response.body, DEFAULT_CHUNK_SIZE, onChunkProgress, ()=>{
                    flush && flush();
                    unsubscribe && unsubscribe();
                }), options);
            }
            responseType = responseType || 'text';
            let responseData = await resolvers[utils$1.findKey(resolvers, responseType) || 'text'](response, config);
            // Fallback enforcement for environments without ReadableStream support
            // (legacy runtimes). Detect materialized size from typed output; skip
            // streams/Response passthrough since the user will read those themselves.
            if (hasMaxContentLength && !supportsResponseStream && !isStreamResponse) {
                let materializedSize;
                if (responseData != null) {
                    if (typeof responseData.byteLength === 'number') {
                        materializedSize = responseData.byteLength;
                    } else if (typeof responseData.size === 'number') {
                        materializedSize = responseData.size;
                    } else if (typeof responseData === 'string') {
                        materializedSize = typeof TextEncoder === 'function' ? new TextEncoder().encode(responseData).byteLength : responseData.length;
                    }
                }
                if (typeof materializedSize === 'number' && materializedSize > maxContentLength) {
                    throw new AxiosError('maxContentLength size of ' + maxContentLength + ' exceeded', AxiosError.ERR_BAD_RESPONSE, config, request);
                }
            }
            !isStreamResponse && unsubscribe && unsubscribe();
            return await new Promise((resolve, reject)=>{
                settle(resolve, reject, {
                    data: responseData,
                    headers: AxiosHeaders.from(response.headers),
                    status: response.status,
                    statusText: response.statusText,
                    config,
                    request
                });
            });
        } catch (err) {
            unsubscribe && unsubscribe();
            // Safari can surface fetch aborts as a DOMException-like object whose
            // branded getters throw. Prefer our composed signal reason before reading
            // the caught error, preserving timeout vs cancellation semantics.
            if (composedSignal && composedSignal.aborted && composedSignal.reason instanceof AxiosError) {
                const canceledError = composedSignal.reason;
                canceledError.config = config;
                request && (canceledError.request = request);
                if (err !== canceledError) {
                    // Non-enumerable to match native Error `cause` semantics so loggers
                    // don't recurse into circular fetch internals (see #7205).
                    Object.defineProperty(canceledError, 'cause', {
                        __proto__: null,
                        value: err,
                        writable: true,
                        enumerable: false,
                        configurable: true
                    });
                }
                throw canceledError;
            }
            // Surface a maxBodyLength violation we raised while the request body was
            // being streamed. Keeping the original error (rather than reading
            // `err.cause.isAxiosError`) keeps the error deterministic across runtimes
            // and avoids both prototype-pollution reads and mis-attributing a foreign
            // AxiosError that merely happened to land in `err.cause`.
            if (pendingBodyError) {
                request && !pendingBodyError.request && (pendingBodyError.request = request);
                throw pendingBodyError;
            }
            if (pendingResponseError) {
                throw pendingResponseError;
            }
            // Re-throw AxiosErrors we raised synchronously (data: URL / content-length
            // pre-checks, response size enforcement) without re-wrapping them.
            if (err instanceof AxiosError) {
                request && !err.request && (err.request = request);
                throw err;
            }
            if (err && err.name === 'TypeError' && /Load failed|fetch/i.test(err.message)) {
                const networkError = new AxiosError('Network Error', AxiosError.ERR_NETWORK, config, request, err && err.response);
                // Non-enumerable to match native Error `cause` semantics so loggers
                // don't recurse into circular fetch internals (see #7205).
                Object.defineProperty(networkError, 'cause', {
                    __proto__: null,
                    value: err.cause || err,
                    writable: true,
                    enumerable: false,
                    configurable: true
                });
                throw networkError;
            }
            throw AxiosError.from(err, err && err.code, config, request, err && err.response);
        }
    };
};
const seedCache = new Map();
// Every adapter the factory has created. The adapter is cached per
// environment, so one created for another environment, such as by
// `axios.getAdapter('fetch')` without a config, is still recognized.
const createdAdapters = new WeakSet();
const createAdapter = (env)=>{
    const adapter = factory(env);
    adapter && createdAdapters.add(adapter);
    return adapter;
};
/**
 * Check whether a function was created by the fetch adapter factory.
 *
 * @param {*} adapter The value to check
 *
 * @returns {boolean} `true` for a built-in fetch adapter
 */ const isFetchAdapter = (adapter)=>createdAdapters.has(adapter);
const getFetch = (config)=>{
    const env = Object.create(null);
    const configuredEnv = config && utils$1.hasOwnProp(config, 'env') && config.env;
    [
        'fetch',
        'Request',
        'Response',
        'Blob'
    ].forEach((key)=>{
        if (configuredEnv && utils$1.hasOwnProp(configuredEnv, key)) {
            env[key] = configuredEnv[key];
        }
    });
    const { fetch: fetch1, Request, Response, Blob: Blob1 } = env;
    const seeds = [
        Request,
        Response,
        fetch1,
        Blob1
    ];
    let len = seeds.length, i = len, seed, target, map = seedCache;
    while(i--){
        seed = seeds[i];
        target = map.get(seed);
        target === undefined && map.set(seed, target = i ? new Map() : createAdapter(env));
        map = target;
    }
    return target;
};
getFetch();
/**
 * Known adapters mapping.
 * Provides environment-specific adapters for Axios:
 * - `http` for Node.js
 * - `xhr` for browsers
 * - `fetch` for fetch API-based requests
 *
 * @type {Object<string, Function|Object>}
 */ const knownAdapters = {
    http: httpAdapter,
    xhr: xhrAdapter,
    fetch: {
        get: getFetch
    }
};
// Assign adapter names for easier debugging and identification
utils$1.forEach(knownAdapters, (fn, value)=>{
    if (fn) {
        try {
            // Null-proto descriptors so a polluted Object.prototype.get cannot turn
            // these data descriptors into accessor descriptors on the way in.
            Object.defineProperty(fn, 'name', {
                __proto__: null,
                value
            });
        } catch (e) {
        // eslint-disable-next-line no-empty
        }
        Object.defineProperty(fn, 'adapterName', {
            __proto__: null,
            value
        });
    }
});
/**
 * Render a rejection reason string for unknown or unsupported adapters
 *
 * @param {string} reason
 * @returns {string}
 */ const renderReason = (reason)=>`- ${reason}`;
/**
 * Check if the adapter is resolved (function, null, or false)
 *
 * @param {Function|null|false} adapter
 * @returns {boolean}
 */ const isResolvedHandle = (adapter)=>utils$1.isFunction(adapter) || adapter === null || adapter === false;
/**
 * Get the first suitable adapter from the provided list.
 * Tries each adapter in order until a supported one is found.
 * Throws an AxiosError if no adapter is suitable.
 *
 * @param {Array<string|Function>|string|Function} adapters - Adapter(s) by name or function.
 * @param {Object} config - Axios request configuration
 * @throws {AxiosError} If no suitable adapter is available
 * @returns {Function} The resolved adapter function
 */ function getAdapter(adapters, config) {
    adapters = utils$1.isArray(adapters) ? adapters : [
        adapters
    ];
    const { length } = adapters;
    let nameOrAdapter;
    let adapter;
    const rejectedReasons = {};
    for(let i = 0; i < length; i++){
        nameOrAdapter = adapters[i];
        let id;
        adapter = nameOrAdapter;
        if (!isResolvedHandle(nameOrAdapter)) {
            adapter = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];
            if (adapter === undefined) {
                throw new AxiosError(`Unknown adapter '${id}'`);
            }
        }
        if (adapter && (utils$1.isFunction(adapter) || (adapter = adapter.get(config)))) {
            break;
        }
        rejectedReasons[id || '#' + i] = adapter;
    }
    if (!adapter) {
        const reasons = Object.entries(rejectedReasons).map(([id, state])=>`adapter ${id} ` + (state === false ? 'is not supported by the environment' : 'is not available in the build'));
        let s = length ? reasons.length > 1 ? 'since :\n' + reasons.map(renderReason).join('\n') : ' ' + renderReason(reasons[0]) : 'as no adapter specified';
        throw new AxiosError(`There is no suitable adapter to dispatch the request ` + s, AxiosError.ERR_NOT_SUPPORT);
    }
    return adapter;
}
/**
 * Check whether a resolved adapter function is one of the built-in adapters.
 *
 * @param {Function} adapter The adapter resolved by `getAdapter`
 * @returns {boolean} `true` for the built-in `xhr`, `http` or `fetch` adapter
 */ function isBuiltinAdapter(adapter) {
    return !!adapter && (adapter === knownAdapters.xhr || adapter === knownAdapters.http || isFetchAdapter(adapter));
}
/**
 * Exports Axios adapters and utility to resolve an adapter
 */ var adapters = {
    /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */ getAdapter,
    /**
   * Check whether a resolved adapter is a built-in one.
   * @type {Function}
   */ isBuiltinAdapter,
    /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */ adapters: knownAdapters
};
/**
 * Reject a `null` or `undefined` url that a built-in adapter would send
 * somewhere the caller did not choose.
 *
 * With params, the nullish url becomes a query-only url such as `?foo=bar`,
 * which a browser resolves against the current page. Without params, XHR
 * requests `./null` or `./undefined` and the Node adapter throws a native
 * `TypeError`.
 *
 * The request still has a destination when `baseURL` is set, or when the Node
 * HTTP adapter is given a `socketPath`. A caller-supplied adapter handles its
 * own destination and is not checked.
 *
 * `dispatchRequest` and `Axios#getUri` both call this, so `getUri` rejects
 * exactly the configs that a request would reject. Request interceptors are
 * not run by `getUri`, so a url that an interceptor would supply is still
 * missing there. Keep this out of `buildURL` and `buildFullPath`: they only
 * format urls and have other callers.
 *
 * @param {Object} config The merged request config
 * @param {Function} resolveAdapter Returns the adapter that handles the
 * request. Called only for a nullish url without `baseURL`, so a usable url
 * never depends on adapter resolution.
 *
 * @returns {void}
 */ function assertValidRequestUrl(config, resolveAdapter) {
    const url = utils$1.getSafeProp(config, 'url');
    if (url !== null && url !== undefined) {
        return;
    }
    if (utils$1.getSafeProp(config, 'baseURL')) {
        return;
    }
    const adapter = resolveAdapter();
    // Only the Node HTTP adapter reads socketPath; XHR and fetch ignore it.
    const httpAdapter = adapters.adapters.http;
    if (httpAdapter && adapter === httpAdapter && utils$1.getSafeProp(config, 'socketPath')) {
        return;
    }
    if (!adapters.isBuiltinAdapter(adapter)) {
        return;
    }
    throw new AxiosError(`Invalid URL: url cannot be ${url === null ? 'null' : 'undefined'} when baseURL is not set`, AxiosError.ERR_INVALID_URL, config);
}
/**
 * Throws a `CanceledError` if cancellation has been requested.
 *
 * @param {Object} config The config that is to be used for the request
 *
 * @returns {void}
 */ function throwIfCancellationRequested(config) {
    if (config.cancelToken) {
        config.cancelToken.throwIfRequested();
    }
    if (config.signal && config.signal.aborted) {
        throw new CanceledError(null, config);
    }
}
/**
 * Resolve the clock used to time adapter execution.
 *
 * Prefers the monotonic `performance.now()` so wall-clock adjustments do not
 * skew the measurement, and so frameworks that forbid reading the current
 * time during prerendering (e.g. Next.js Cache Components) accept it. Falls
 * back to `Date.now()` in runtimes without the High Resolution Time API.
 *
 * @returns {() => number} Millisecond clock
 */ function resolveClock() {
    return typeof performance !== 'undefined' && utils$1.isFunction(performance.now) ? ()=>performance.now() : Date.now;
}
/**
 * Whole milliseconds elapsed since `start`, floored at zero.
 *
 * Rounded so the value stays an integer as with `Date.now()`. The fallback
 * wall clock can move backwards mid-request, so the result is clamped.
 *
 * @param {() => number} now Clock returned by `resolveClock()`
 * @param {number} start Timestamp read from `now`
 *
 * @returns {number} Non-negative elapsed milliseconds
 */ function elapsedSince(now, start) {
    return Math.max(0, Math.round(now() - start));
}
/**
 * Dispatch a request to the server using the configured adapter.
 *
 * @param {object} config The config that is to be used for the request
 *
 * @returns {Promise} The Promise to be fulfilled
 */ function dispatchRequest(_config) {
    // Interceptors may replace the merged config with an ordinary object. Flatten
    // it at the dispatch boundary so shared prototype members cannot become
    // request behavior, while preserving intentional template/class members.
    const config = utils$1.toSafeFlatObject(_config);
    throwIfCancellationRequested(config);
    config.headers = AxiosHeaders.from(utils$1.getSafeProp(config, 'headers'));
    // Transform request data
    config.data = transformData.call(config, config.transformRequest);
    if ([
        'post',
        'put',
        'patch'
    ].indexOf(config.method) !== -1) {
        config.headers.setContentType('application/x-www-form-urlencoded', false);
    }
    const adapter = adapters.getAdapter(config.adapter || defaults.adapter, config);
    // Runs after resolution so a custom adapter is recognized in any form.
    assertValidRequestUrl(config, ()=>adapter);
    const now = resolveClock();
    const start = now();
    return adapter(config).then(function onAdapterResolution(response) {
        throwIfCancellationRequested(config);
        response.duration = elapsedSince(now, start);
        // Expose the current response on config so that transformResponse can
        // attach it to any AxiosError it throws (e.g. on JSON parse failure).
        // We clean it up afterwards to avoid polluting the config object.
        config.response = response;
        try {
            response.data = transformData.call(config, config.transformResponse, response);
        } finally{
            delete config.response;
        }
        response.headers = AxiosHeaders.from(response.headers);
        return response;
    }, function onAdapterRejection(reason) {
        if (!isCancel(reason)) {
            throwIfCancellationRequested(config);
            // Transform response data
            if (reason && reason.response) {
                reason.response.duration = elapsedSince(now, start);
                config.response = reason.response;
                try {
                    reason.response.data = transformData.call(config, config.transformResponse, reason.response);
                } finally{
                    delete config.response;
                }
                reason.response.headers = AxiosHeaders.from(reason.response.headers);
            }
        }
        return Promise.reject(reason);
    });
}
const validators$1 = {};
// eslint-disable-next-line func-names
[
    'object',
    'boolean',
    'number',
    'function',
    'string',
    'symbol'
].forEach((type, i)=>{
    validators$1[type] = function validator(thing) {
        return typeof thing === type || 'a' + (i < 1 ? 'n ' : ' ') + type;
    };
});
const deprecatedWarnings = {};
/**
 * Transitional option validator
 *
 * @param {function|boolean?} validator - set to false if the transitional option has been removed
 * @param {string?} version - deprecated version / removed since version
 * @param {string?} message - some message with additional info
 *
 * @returns {function}
 */ validators$1.transitional = function transitional(validator, version, message) {
    function formatMessage(opt, desc) {
        return '[Axios v' + VERSION + "] Transitional option '" + opt + "'" + desc + (message ? '. ' + message : '');
    }
    // eslint-disable-next-line func-names
    return (value, opt, opts)=>{
        if (validator === false) {
            throw new AxiosError(formatMessage(opt, ' has been removed' + (version ? ' in ' + version : '')), AxiosError.ERR_DEPRECATED);
        }
        if (version && !deprecatedWarnings[opt]) {
            deprecatedWarnings[opt] = true;
            // eslint-disable-next-line no-console
            console.warn(formatMessage(opt, ' has been deprecated since v' + version + ' and will be removed in the near future'));
        }
        return validator ? validator(value, opt, opts) : true;
    };
};
validators$1.spelling = function spelling(correctSpelling) {
    return (value, opt)=>{
        // eslint-disable-next-line no-console
        console.warn(`${opt} is likely a misspelling of ${correctSpelling}`);
        return true;
    };
};
/**
 * Assert object's properties type
 *
 * @param {object} options
 * @param {object} schema
 * @param {boolean?} allowUnknown
 *
 * @returns {object}
 */ function assertOptions(options, schema, allowUnknown) {
    if (typeof options !== 'object' || options === null) {
        throw new AxiosError('options must be an object', AxiosError.ERR_BAD_OPTION_VALUE);
    }
    const keys = Object.keys(options);
    let i = keys.length;
    while(i-- > 0){
        const opt = keys[i];
        // Use hasOwnProperty so a polluted Object.prototype.<opt> cannot supply
        // a non-function validator and cause a TypeError.
        const validator = Object.prototype.hasOwnProperty.call(schema, opt) ? schema[opt] : undefined;
        if (validator) {
            const value = options[opt];
            const result = value === undefined || validator(value, opt, options);
            if (result !== true) {
                throw new AxiosError('option ' + opt + ' must be ' + result, AxiosError.ERR_BAD_OPTION_VALUE);
            }
            continue;
        }
        if (allowUnknown !== true) {
            throw new AxiosError('Unknown option ' + opt, AxiosError.ERR_BAD_OPTION);
        }
    }
}
var validator = {
    assertOptions,
    validators: validators$1
};
const validators = validator.validators;
// Recognize header maps without consuming objects intended as literal values.
// AxiosHeaders from other builds share a brand and header-container interface,
// but not constructor identity. A tag and toJSON alone can describe a literal.
const isHeadersBucket = (value)=>{
    if (value == null || utils$1.isPlainObject(value) || value instanceof AxiosHeaders) {
        return true;
    }
    try {
        return utils$1.isObject(value) && utils$1.getSafeProp(value, Symbol.toStringTag) === 'AxiosHeaders' && [
            'toJSON',
            'set',
            'get',
            'has',
            'delete',
            'clear',
            'normalize',
            'concat',
            'toString',
            Symbol.iterator
        ].every((method)=>utils$1.isFunction(utils$1.getSafeProp(value, method)));
    } catch (e) {
        // A failed optional brand probe must not prevent literal header serialization.
        return false;
    }
};
/**
 * Create a new instance of Axios
 *
 * @param {Object} instanceConfig The default config for the instance
 *
 * @return {Axios} A new instance of Axios
 */ class Axios {
    constructor(instanceConfig){
        this.defaults = instanceConfig || {};
        this.interceptors = {
            request: new InterceptorManager(),
            response: new InterceptorManager()
        };
    }
    /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */ async request(configOrUrl, config) {
        try {
            return await this._request(configOrUrl, config);
        } catch (err) {
            if (err instanceof Error) {
                try {
                    let dummy = {};
                    Error.captureStackTrace ? Error.captureStackTrace(dummy) : dummy = new Error();
                    const dummyStack = dummy.stack;
                    let stack = '';
                    // slice off the Error: ... line
                    if (typeof dummyStack === 'string') {
                        const firstNewlineIndex = dummyStack.indexOf('\n');
                        stack = firstNewlineIndex === -1 ? '' : dummyStack.slice(firstNewlineIndex + 1);
                    }
                    if (!err.stack) {
                        err.stack = stack;
                    } else if (stack) {
                        // Match a common suffix after the 2 top frames when available,
                        // otherwise compare the full reconstructed stack.
                        const firstNewlineIndex = stack.indexOf('\n');
                        const secondNewlineIndex = firstNewlineIndex === -1 ? -1 : stack.indexOf('\n', firstNewlineIndex + 1);
                        const duplicateCheckSuffix = secondNewlineIndex === -1 ? stack : stack.slice(secondNewlineIndex + 1);
                        // `AxiosError.from()` may have already inlined the wrapped error's
                        // stack under a `Caused by:` marker. Keep the reconstructed caller
                        // frames ahead of that marker so stack-only reporters do not read
                        // them as part of the low-level cause.
                        const currentStack = String(err.stack);
                        const causeIndex = getCauseStackIndex(err, currentStack);
                        const stackHead = causeIndex === -1 ? currentStack : currentStack.slice(0, causeIndex);
                        const causeSection = causeIndex === -1 ? '' : currentStack.slice(causeIndex);
                        if (!stackHead.endsWith(duplicateCheckSuffix)) {
                            err.stack = stackHead + '\n' + stack + causeSection;
                        }
                    }
                } catch (e) {
                // Ignore failures from custom stack hooks or un-writable stack properties.
                }
            }
            throw err;
        }
    }
    _request(configOrUrl, config) {
        /*eslint no-param-reassign:0*/ // Allow for axios('example/url'[, config]) a la fetch API
        if (typeof configOrUrl === 'string') {
            config = config || {};
            config.url = configOrUrl;
        } else {
            config = configOrUrl || {};
        }
        config = mergeConfig(this.defaults, config);
        const { transitional, paramsSerializer, headers } = config;
        if (transitional !== undefined) {
            validator.assertOptions(transitional, {
                silentJSONParsing: validators.transitional(validators.boolean),
                forcedJSONParsing: validators.transitional(validators.boolean),
                clarifyTimeoutError: validators.transitional(validators.boolean),
                legacyInterceptorReqResOrdering: validators.transitional(validators.boolean),
                advertiseZstdAcceptEncoding: validators.transitional(validators.boolean),
                validateStatusUndefinedResolves: validators.transitional(validators.boolean),
                encodeBasicAuthUsername: validators.transitional(validators.boolean)
            }, false);
        }
        if (paramsSerializer != null) {
            if (utils$1.isFunction(paramsSerializer)) {
                config.paramsSerializer = {
                    serialize: paramsSerializer
                };
            } else {
                validator.assertOptions(paramsSerializer, {
                    encode: validators.function,
                    serialize: validators.function
                }, true);
            }
        }
        // Set config.allowAbsoluteUrls
        if (config.allowAbsoluteUrls !== undefined) ;
        else if (utils$1.hasOwnProp(this.defaults, 'allowAbsoluteUrls') && this.defaults.allowAbsoluteUrls !== undefined) {
            config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
        } else {
            config.allowAbsoluteUrls = true;
        }
        validator.assertOptions(config, {
            baseUrl: validators.spelling('baseURL'),
            withXsrfToken: validators.spelling('withXSRFToken')
        }, true);
        // Set config.method
        config.method = (utils$1.getSafeProp(config, 'method') || utils$1.getSafeProp(this.defaults, 'method') || 'get').toLowerCase();
        // Flatten header defaults without consuming literal method-named headers.
        const commonHeaders = utils$1.getSafeProp(headers, 'common');
        const methodHeaders = utils$1.getSafeProp(headers, config.method);
        const contextHeaders = headers && utils$1.merge(isHeadersBucket(commonHeaders) ? commonHeaders : undefined, isHeadersBucket(methodHeaders) ? methodHeaders : undefined);
        headers && utils$1.forEach(methodList.concat('common'), (method)=>{
            if (isHeadersBucket(utils$1.getSafeProp(headers, method))) {
                delete headers[method];
            }
        });
        config.headers = AxiosHeaders.concat(contextHeaders, headers);
        // filter out skipped interceptors
        const requestInterceptorChain = [];
        let synchronousRequestInterceptors = true;
        this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
            if (typeof interceptor.runWhen === 'function' && interceptor.runWhen(config) === false) {
                return;
            }
            synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
            const transitional = config.transitional || transitionalDefaults;
            const legacyInterceptorReqResOrdering = transitional && transitional.legacyInterceptorReqResOrdering;
            if (legacyInterceptorReqResOrdering) {
                requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
            } else {
                requestInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
            }
        });
        const responseInterceptorChain = [];
        this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
            responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
        });
        let promise;
        let i = 0;
        let len;
        if (!synchronousRequestInterceptors) {
            const chain = [
                dispatchRequest.bind(this),
                undefined
            ];
            chain.unshift(...requestInterceptorChain);
            chain.push(...responseInterceptorChain);
            len = chain.length;
            promise = Promise.resolve(config);
            while(i < len){
                promise = promise.then(chain[i++], chain[i++]);
            }
            return promise;
        }
        len = requestInterceptorChain.length;
        let newConfig = config;
        while(i < len){
            const onFulfilled = requestInterceptorChain[i++];
            const onRejected = requestInterceptorChain[i++];
            try {
                newConfig = onFulfilled ? onFulfilled(newConfig) : newConfig;
            } catch (error) {
                if (!onRejected) {
                    promise = Promise.reject(error);
                    break;
                }
                try {
                    const rejectedResult = onRejected.call(this, error);
                    if (utils$1.isThenable(rejectedResult)) {
                        promise = Promise.resolve(rejectedResult).then(()=>dispatchRequest.call(this, newConfig));
                    }
                } catch (rejectedError) {
                    promise = Promise.reject(rejectedError);
                }
                break;
            }
        }
        if (!promise) {
            try {
                promise = dispatchRequest.call(this, newConfig);
            } catch (error) {
                promise = Promise.reject(error);
            }
        }
        i = 0;
        len = responseInterceptorChain.length;
        while(i < len){
            promise = promise.then(responseInterceptorChain[i++], responseInterceptorChain[i++]);
        }
        return promise;
    }
    getUri(config) {
        config = mergeConfig(this.defaults, config);
        assertValidRequestUrl(config, ()=>adapters.getAdapter(config.adapter || defaults.adapter, config));
        const fullPath = buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls, config);
        return buildURL(fullPath, config.params, config.paramsSerializer);
    }
}
// Provide aliases for supported request methods
utils$1.forEach([
    'delete',
    'get',
    'head',
    'options'
], function forEachMethodNoData(method) {
    /*eslint func-names:0*/ Axios.prototype[method] = async function(url, config) {
        return this.request(mergeConfig(config || {}, {
            method,
            url,
            data: config && utils$1.hasOwnProp(config, 'data') ? config.data : undefined
        }));
    };
});
utils$1.forEach([
    'post',
    'put',
    'patch',
    'query'
], function forEachMethodWithData(method) {
    function generateHTTPMethod(isForm) {
        return async function httpMethod(url, data, config) {
            return this.request(mergeConfig(config || {}, {
                method,
                headers: isForm ? {
                    'Content-Type': 'multipart/form-data'
                } : {},
                url,
                data
            }));
        };
    }
    Axios.prototype[method] = generateHTTPMethod();
    // QUERY is a safe/idempotent read method; multipart form bodies don't fit
    // its semantics, so no queryForm shorthand is generated.
    if (method !== 'query') {
        Axios.prototype[method + 'Form'] = generateHTTPMethod(true);
    }
});
/**
 * A `CancelToken` is an object that can be used to request cancellation of an operation.
 *
 * @param {Function} executor The executor function.
 *
 * @returns {CancelToken}
 */ class CancelToken {
    constructor(executor){
        if (typeof executor !== 'function') {
            throw new TypeError('executor must be a function.');
        }
        let resolvePromise;
        this.promise = new Promise(function promiseExecutor(resolve) {
            resolvePromise = resolve;
        });
        const token = this;
        // eslint-disable-next-line func-names
        this.promise.then((cancel)=>{
            if (!token._listeners) return;
            let i = token._listeners.length;
            while(i-- > 0){
                token._listeners[i](cancel);
            }
            token._listeners = null;
        });
        // eslint-disable-next-line func-names
        this.promise.then = (onfulfilled)=>{
            let _resolve;
            // eslint-disable-next-line func-names
            const promise = new Promise((resolve)=>{
                token.subscribe(resolve);
                _resolve = resolve;
            }).then(onfulfilled);
            promise.cancel = function reject() {
                token.unsubscribe(_resolve);
            };
            return promise;
        };
        executor(function cancel(message, config, request) {
            if (token.reason) {
                // Cancellation has already been requested
                return;
            }
            token.reason = new CanceledError(message, config, request);
            resolvePromise(token.reason);
        });
    }
    /**
   * Throws a `CanceledError` if cancellation has been requested.
   */ throwIfRequested() {
        if (this.reason) {
            throw this.reason;
        }
    }
    /**
   * Subscribe to the cancel signal
   */ subscribe(listener) {
        if (this.reason) {
            listener(this.reason);
            return;
        }
        if (this._listeners) {
            this._listeners.push(listener);
        } else {
            this._listeners = [
                listener
            ];
        }
    }
    /**
   * Unsubscribe from the cancel signal
   */ unsubscribe(listener) {
        if (!this._listeners) {
            return;
        }
        const index = this._listeners.indexOf(listener);
        if (index !== -1) {
            this._listeners.splice(index, 1);
        }
    }
    toAbortSignal() {
        const controller = new AbortController();
        const abort = (err)=>{
            controller.abort(err);
        };
        this.subscribe(abort);
        controller.signal.unsubscribe = ()=>this.unsubscribe(abort);
        return controller.signal;
    }
    /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */ static source() {
        let cancel;
        const token = new CancelToken(function executor(c) {
            cancel = c;
        });
        return {
            token,
            cancel
        };
    }
}
/**
 * Syntactic sugar for invoking a function and expanding an array for arguments.
 *
 * Common use case would be to use `Function.prototype.apply`.
 *
 *  ```js
 *  function f(x, y, z) {}
 *  const args = [1, 2, 3];
 *  f.apply(null, args);
 *  ```
 *
 * With `spread` this example can be re-written.
 *
 *  ```js
 *  spread(function(x, y, z) {})([1, 2, 3]);
 *  ```
 *
 * @param {Function} callback
 *
 * @returns {Function}
 */ function spread(callback) {
    return function wrap(arr) {
        return callback.apply(null, arr);
    };
}
/**
 * Determines whether the payload is an error thrown by Axios
 *
 * @param {*} payload The value to test
 *
 * @returns {boolean} True if the payload is an error thrown by Axios, otherwise false
 */ function isAxiosError(payload) {
    return utils$1.isObject(payload) && payload.isAxiosError === true;
}
const HttpStatusCode = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    /**
   * @deprecated Use `ContentTooLarge` instead.
   */ PayloadTooLarge: 413,
    ContentTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    /**
   * @deprecated Use `UnprocessableContent` instead.
   */ UnprocessableEntity: 422,
    UnprocessableContent: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511,
    WebServerReturnsAnUnknownError: 520,
    WebServerIsDown: 521,
    ConnectionTimedOut: 522,
    OriginIsUnreachable: 523,
    TimeoutOccurred: 524,
    SslHandshakeFailed: 525,
    InvalidSslCertificate: 526
};
Object.entries(HttpStatusCode).forEach(([key, value])=>{
    if (HttpStatusCode[value] === undefined) {
        HttpStatusCode[value] = key;
    }
});
/**
 * Create an instance of Axios
 *
 * @param {Object} defaultConfig The default config for the instance
 *
 * @returns {Axios} A new instance of Axios
 */ function createInstance(defaultConfig) {
    const context = new Axios(defaultConfig);
    const instance = bind(Axios.prototype.request, context);
    // Copy axios.prototype to instance
    utils$1.extend(instance, Axios.prototype, context, {
        allOwnKeys: true
    });
    // Copy context to instance
    utils$1.extend(instance, context, null, {
        allOwnKeys: true
    });
    // Factory for creating new instances
    instance.create = function create(instanceConfig) {
        return createInstance(mergeConfig(defaultConfig, instanceConfig));
    };
    return instance;
}
// Create the default instance to be exported
const axios = createInstance(defaults);
// Expose Axios class to allow class inheritance
axios.Axios = Axios;
// Expose Cancel & CancelToken
axios.CanceledError = CanceledError;
axios.CancelToken = CancelToken;
axios.isCancel = isCancel;
axios.VERSION = VERSION;
axios.toFormData = toFormData;
// Expose AxiosError class
axios.AxiosError = AxiosError;
// alias for CanceledError for backward compatibility
axios.Cancel = axios.CanceledError;
// Expose all/spread
axios.all = function all(promises) {
    return Promise.all(promises);
};
axios.spread = spread;
// Expose isAxiosError
axios.isAxiosError = isAxiosError;
// Expose mergeConfig
axios.mergeConfig = mergeConfig;
axios.AxiosHeaders = AxiosHeaders;
axios.formToJSON = (thing)=>formDataToJSON(utils$1.isHTMLForm(thing) ? new FormData(thing) : thing);
axios.getAdapter = adapters.getAdapter;
axios.HttpStatusCode = HttpStatusCode;
axios.default = axios;
module.exports = axios;
}),33204,((__turbopack_context__) => {


// MERGED MODULE: [project]/src/components/shell.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/chevron-right.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__91591__ = __turbopack_context__.i(91591);
;
const ChevronRight = /* @__PURE__ */ (0, __TURBOPACK__imported__module__91591__["f"])("ChevronRight", {
    "16": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M6.646 4.646a.5.5 0 0 1 .707 0l3 3a.5.5 0 0 1 0 .707l-3 3a.5.5 0 0 1-.707-.707L9.293 8 6.646 5.353a.5.5 0 0 1 0-.707"
            }
        ]
    ],
    "20": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M9.354 5.646a.5.5 0 1 0-.707.707L12.293 10l-3.646 3.646a.5.5 0 0 0 .707.707l4-4a.5.5 0 0 0 0-.707z"
            }
        ]
    ],
    "24": [
        [
            "path",
            {
                "fill": "currentColor",
                "d": "M10.146 7.354a.5.5 0 0 1 .707-.707l5 5a.5.5 0 0 1 0 .707l-5 5a.5.5 0 0 1-.707-.707L14.793 12z"
            }
        ]
    ]
});
;
const __TURBOPACK__default__export__ = ChevronRight;
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__73761__ = __turbopack_context__.i(73761);
// MERGED MODULE: [project]/src/components/proyectos-strip.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__1 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__22016__ = __turbopack_context__.i(22016);
var __TURBOPACK__imported__module__71645__1 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__1502__ = __turbopack_context__.i(1502);
var __TURBOPACK__imported__module__15284__ = __turbopack_context__.i(15284);
"use client";
;
;
;
;
;
const AV = [
    "av-a",
    "av-b",
    "av-c",
    "av-d",
    "av-e"
];
/** Inicial para el círculo: "Vos" para la cuenta propia, el nombre de las cuentas conocidas y,
 *  para el resto, la primera letra de la cola de la dirección. En el contrato no hay nombres. */ function inicial(direccion, propia) {
    if (propia && direccion === propia) return "V";
    const cuenta = __TURBOPACK__imported__module__1502__["H"].find((c)=>c.direccion === direccion);
    if (cuenta) return cuenta.nombre.trim().charAt(0).toUpperCase();
    const cola = direccion.slice(-5).replace(/[^A-Z0-9]/gi, "");
    return (cola.charAt(0) || "?").toUpperCase();
}
function personas(d, propia) {
    const todas = [
        d.owner,
        ...d.splits.map((s)=>s.collaborator)
    ].filter(Boolean);
    return Array.from(new Set(todas));
}
function Avatares({ entrega, propia }) {
    const gente = personas(entrega, propia);
    const visibles = gente.slice(0, 4);
    const resto = gente.length - visibles.length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
        className: "mini-av",
        children: [
            visibles.map((direccion, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                    className: "av " + AV[i % AV.length],
                    title: direccion,
                    children: inicial(direccion, propia)
                }, direccion)),
            resto > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
                className: "av mas",
                children: [
                    "+",
                    resto
                ]
            }) : null
        ]
    });
}
function ProyectosStrip() {
    const account = (0, __TURBOPACK__imported__module__1502__["z"])();
    const [state, setState] = (0, __TURBOPACK__imported__module__71645__1["useState"])(null);
    (0, __TURBOPACK__imported__module__71645__1["useEffect"])(()=>{
        if (!account) return;
        let active = true;
        (0, __TURBOPACK__imported__module__15284__["Q"])(account.direccion).then((ids)=>Promise.all(ids.slice(-3).reverse().map(__TURBOPACK__imported__module__15284__["L"]))).then((rows)=>{
            if (active) setState({
                address: account.direccion,
                rows
            });
        }).catch(()=>{
            if (active) setState({
                address: account.direccion,
                rows: [],
                unavailable: true
            });
        });
        return ()=>{
            active = false;
        };
    }, [
        account
    ]);
    const current = account?.direccion === state?.address ? state : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
        className: "pstrip",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                className: "card-head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                        className: "label",
                        children: "Tus proyectos"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(__TURBOPACK__imported__module__22016__["default"], {
                        className: "link",
                        href: "/proyectos",
                        children: "Ver todos"
                    })
                ]
            }),
            current?.rows.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                className: "strip",
                children: current.rows.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])(__TURBOPACK__imported__module__22016__["default"], {
                        className: "mini-card",
                        href: `/proyectos/?entrega=${d.id}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                                className: "mini-top",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(Avatares, {
                                        entrega: d,
                                        propia: account?.direccion
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
                                        className: `chip${d.claimed_pct > 0 ? " ok" : ""}`,
                                        children: [
                                            d.claimed_pct,
                                            "%"
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                                className: "mini-nm",
                                children: d.metadata_text || `Entrega #${d.id}`
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                                className: "mini-amt",
                                children: [
                                    d.paid_out_usdc,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("span", {
                                        children: [
                                            "de ",
                                            d.price_usdc,
                                            " TST"
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                                className: "bar",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("i", {
                                    style: {
                                        width: `${d.claimed_pct}%`
                                    }
                                })
                            })
                        ]
                    }, d.id))
            }) : current ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("p", {
                className: "screen-sub",
                children: current.unavailable ? "No pude leer tus proyectos. Probá de nuevo en un rato." : "Todavía no creaste entregas."
            }) : account ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("div", {
                className: "strip",
                role: "status",
                "aria-label": "Leyendo tus proyectos",
                children: [
                    0,
                    1
                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsxs"])("div", {
                        className: "mini-card sk-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                className: "sk sk-line",
                                style: {
                                    width: i === 0 ? "58%" : "44%"
                                }
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                className: "sk sk-amt"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
                                className: "sk sk-bar"
                            })
                        ]
                    }, i))
            }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("p", {
                className: "screen-sub",
                children: "Entrá para consultar tus entregas."
            })
        ]
    });
}
var __TURBOPACK__imported__module__71922__ = __turbopack_context__.i(71922);
var __TURBOPACK__imported__module__68576__ = __turbopack_context__.i(68576);
// MERGED MODULE: [project]/src/components/saldo.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__2 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__1502__1 = __TURBOPACK__imported__module__1502__;
var __TURBOPACK__imported__module__81266__ = __turbopack_context__.i(81266);
// MERGED MODULE: [project]/src/lib/use-count-up.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__2 = __TURBOPACK__imported__module__71645__;
"use client";
;
function useCountUp(target, ms = 900) {
    const [valor, setValor] = (0, __TURBOPACK__imported__module__71645__2["useState"])(target);
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setValor(target);
            return;
        }
        let raf = 0;
        const t0 = performance.now();
        const paso = (t)=>{
            const p = Math.min(1, (t - t0) / ms);
            const suave = 1 - Math.pow(1 - p, 3);
            setValor(target * suave);
            if (p < 1) raf = requestAnimationFrame(paso);
        };
        setValor(0);
        raf = requestAnimationFrame(paso);
        return ()=>cancelAnimationFrame(raf);
    }, [
        target,
        ms
    ]);
    return valor;
}
"use client";
;
;
;
;
const fmt = (n)=>n.toLocaleString("es-AR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
function corta(direccion) {
    return direccion.slice(0, 5) + "…" + direccion.slice(-4);
}
function Saldo({ hero = false }) {
    const cuenta = (0, __TURBOPACK__imported__module__1502__1["z"])();
    const { monto, estado } = (0, __TURBOPACK__imported__module__81266__["f"])(cuenta?.direccion);
    const animado = useCountUp(monto ?? 0);
    const cargando = estado !== "error" && monto === null;
    const valor = estado === "error" ? "sin datos" : fmt(animado);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("section", {
        className: hero ? "saldo hero-saldo" : "saldo",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("div", {
                className: "saldo-top",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("span", {
                        className: "saldo-label",
                        children: "Saldo en la cuenta"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("span", {
                        className: "saldo-total",
                        children: cargando ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("span", {
                            className: "sk sk-saldo",
                            "aria-label": "Leyendo el saldo"
                        }) : `${valor} TST`
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("div", {
                className: "saldo-legend",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsxs"])("span", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("i", {
                            className: "dot on"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__2["jsx"])("span", {
                            className: "saldo-cuenta",
                            children: cuenta ? `${cuenta.nombre} · ${corta(cuenta.direccion)}` : "sin cuenta"
                        })
                    ]
                })
            })
        ]
    });
}
// MERGED MODULE: [project]/src/components/historial.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__3 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__3 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__15284__1 = __TURBOPACK__imported__module__15284__;
"use client";
;
;
;
const ETIQUETA = {
    creada: "Entrega creada",
    pagada: "El cliente pagó",
    cobrada: "Cobró un colaborador",
    cerrada: "Entrega cerrada",
    devuelta: "Devuelta al cliente"
};
const EXPLORER_TX = "https://stellar.expert/explorer/testnet/tx/";
function Historial() {
    const [filas, setFilas] = (0, __TURBOPACK__imported__module__71645__3["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__3["useState"])(false);
    const [verTodo, setVerTodo] = (0, __TURBOPACK__imported__module__71645__3["useState"])(false);
    (0, __TURBOPACK__imported__module__71645__3["useEffect"])(()=>{
        (0, __TURBOPACK__imported__module__15284__1["m"])(10, [
            "Identidad Coyuyo",
            "Landing SaltaDev"
        ]).then(setFilas).catch(()=>{
            setError(true);
            setFilas([]);
        });
    }, []);
    const visibles = (filas ?? []).slice(0, 3);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])(__TURBOPACK__imported__module__43476__3["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("section", {
                className: "historial",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("div", {
                        className: "hist-head",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                className: "hist-label",
                                children: "Historial de trabajos"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("button", {
                                className: "hist-link",
                                onClick: ()=>setVerTodo(true),
                                style: {
                                    border: 0,
                                    background: "transparent",
                                    font: "inherit",
                                    padding: 0,
                                    cursor: "pointer"
                                },
                                children: "Ver todo"
                            })
                        ]
                    }),
                    filas === null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("div", {
                        className: "hist-card",
                        role: "status",
                        "aria-label": "Leyendo el historial",
                        children: [
                            0,
                            1,
                            2
                        ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("div", {
                                className: "sk-fila",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                        className: "sk sk-av"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("span", {
                                        className: "sk-grupo",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                                className: "sk sk-line",
                                                style: {
                                                    width: i === 1 ? "52%" : "72%"
                                                }
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                                className: "sk sk-short"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                        className: "sk sk-amt"
                                    })
                                ]
                            }, i))
                    }) : filas.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("div", {
                        className: "hist-card",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("div", {
                            className: "hist-row",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("div", {
                                className: "hist-main",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                        className: "hist-nm",
                                        children: error ? "No pude leer el historial" : "No hay movimientos recientes"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                        className: "hist-sub",
                                        children: error ? "Volvé a abrir la pantalla para reintentar." : "Todavía no hay operaciones en el contrato."
                                    })
                                ]
                            })
                        })
                    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("div", {
                        className: "hist-card",
                        children: visibles.map((fila, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("a", {
                                className: "hist-row entra",
                                href: EXPLORER_TX + fila.hash,
                                target: "_blank",
                                rel: "noopener",
                                style: {
                                    textDecoration: "none",
                                    color: "inherit",
                                    ["--i"]: i
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("div", {
                                        className: "hist-main",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                                className: "hist-nm",
                                                children: (fila.proyecto ? fila.proyecto + " · " : "") + ETIQUETA[fila.tipo] + " · #" + fila.entrega
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("span", {
                                                className: "hist-sub",
                                                children: [
                                                    fila.quien ? fila.quien + " · " : "",
                                                    fila.hash.slice(0, 8),
                                                    "…"
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                        className: "hist-amt",
                                        children: fila.monto !== "0,00" ? `${fila.monto} TST` : ""
                                    })
                                ]
                            }, fila.hash))
                    })
                ]
            }),
            verTodo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("div", {
                className: "sheet-backdrop",
                onClick: ()=>setVerTodo(false),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("div", {
                    className: "sheet",
                    onClick: (event)=>event.stopPropagation(),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("div", {
                            className: "sheet-grab"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("div", {
                            className: "hist-head",
                            style: {
                                marginBottom: "6px"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                    className: "hist-label",
                                    children: "Historial de trabajos"
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("span", {
                                    className: "hist-sub",
                                    children: [
                                        (filas ?? []).length,
                                        " movimientos en cadena"
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("div", {
                            className: "hist-card",
                            children: (filas ?? []).map((fila, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("a", {
                                    className: "hist-row entra",
                                    href: EXPLORER_TX + fila.hash,
                                    target: "_blank",
                                    rel: "noopener",
                                    style: {
                                        textDecoration: "none",
                                        color: "inherit",
                                        ["--i"]: i
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("div", {
                                            className: "hist-main",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                                    className: "hist-nm",
                                                    children: (fila.proyecto ? fila.proyecto + " · " : "") + ETIQUETA[fila.tipo] + " · #" + fila.entrega
                                                }),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsxs"])("span", {
                                                    className: "hist-sub",
                                                    children: [
                                                        fila.quien ? fila.quien + " · " : "",
                                                        fila.hash.slice(0, 8),
                                                        "…"
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("span", {
                                            className: "hist-amt",
                                            children: fila.monto !== "0,00" ? `${fila.monto} TST` : ""
                                        })
                                    ]
                                }, fila.hash))
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__3["jsx"])("a", {
                            className: "link",
                            href: __TURBOPACK__imported__module__15284__1["_"],
                            target: "_blank",
                            rel: "noopener",
                            style: {
                                padding: "10px 0",
                                color: "var(--accent)",
                                fontSize: 13,
                                fontWeight: 600,
                                textDecoration: "none"
                            },
                            children: "Ver el contrato en el explorer"
                        })
                    ]
                })
            }) : null
        ]
    });
}
// MERGED MODULE: [project]/src/components/agent.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__4 = __TURBOPACK__imported__module__43476__;
/** Agent mode: the chat where OpenUI draws each answer as it streams. */ var __TURBOPACK__imported__module__50765__ = __turbopack_context__.i(50765);
// MERGED MODULE: [project]/src/components/lattice-loader.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__5 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__4 = __TURBOPACK__imported__module__71645__;
"use client";
;
;
function rgba(hex, alpha) {
    const clean = hex.replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c)=>c + c).join("") : clean;
    const n = parseInt(full, 16);
    const r = n >> 16 & 255;
    const g = n >> 8 & 255;
    const b = n & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
/** Orden de encendido de las celdas según el patrón. */ function order(pattern, grid) {
    const cells = Array.from({
        length: grid * grid
    }, (_, i)=>i);
    const mid = (grid - 1) / 2;
    if (pattern === "rows") return cells;
    if (pattern === "diagonal") {
        return cells.sort((a, b)=>{
            const ra = Math.floor(a / grid) + a % grid;
            const rb = Math.floor(b / grid) + b % grid;
            return ra - rb || a - b;
        });
    }
    if (pattern === "wave") {
        return cells.sort((a, b)=>{
            const ca = Math.floor(a / grid);
            const cb = Math.floor(b / grid);
            return Math.abs(ca - mid) - Math.abs(cb - mid) || a - b;
        });
    }
    // orbit: anillos desde afuera hacia adentro, en sentido horario
    return cells.sort((a, b)=>{
        const ax = a % grid;
        const ay = Math.floor(a / grid);
        const bx = b % grid;
        const by = Math.floor(b / grid);
        const ringA = Math.max(Math.abs(ax - mid), Math.abs(ay - mid));
        const ringB = Math.max(Math.abs(bx - mid), Math.abs(by - mid));
        if (ringA !== ringB) return ringB - ringA;
        const angA = Math.atan2(ay - mid, ax - mid);
        const angB = Math.atan2(by - mid, bx - mid);
        return angA - angB;
    });
}
function LatticeLoader({ status = "working", label = "Thinking", doneLabel = "Done in", errorLabel = "Failed after", pattern = "orbit", grid = 3, shape = "square", doneColor = "#22c55e", errorColor = "#ef4444", cellSize = 4, gap = 1, fontSize = 15, step = 135, idleOpacity = 0.15, glow = false, glowColor = "", showTimer = true, since, color = "#a855f7" }) {
    const [tick, setTick] = (0, __TURBOPACK__imported__module__71645__4["useState"])(0);
    const [elapsed, setElapsed] = (0, __TURBOPACK__imported__module__71645__4["useState"])(0);
    // `since` es cuándo arrancó el turno: si el loader se vuelve a montar a mitad de camino, el
    // contador sigue desde el principio real en vez de arrancar de cero ("Listo en 0.0s").
    const startedAt = (0, __TURBOPACK__imported__module__71645__4["useRef"])(since ?? Date.now());
    const frozen = (0, __TURBOPACK__imported__module__71645__4["useRef"])(null);
    (0, __TURBOPACK__imported__module__71645__4["useEffect"])(()=>{
        if (status === "working") {
            if (frozen.current !== null) {
                frozen.current = null;
                startedAt.current = Date.now() - elapsed * 1000;
            }
            const spin = window.setInterval(()=>setTick((t)=>t + 1), Math.max(step, 40));
            const clock = window.setInterval(()=>setElapsed((Date.now() - startedAt.current) / 1000), 100);
            return ()=>{
                window.clearInterval(spin);
                window.clearInterval(clock);
            };
        }
        if (frozen.current === null) frozen.current = (Date.now() - startedAt.current) / 1000;
        return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        status,
        step
    ]);
    const active = status === "working" ? tick % (grid * grid) : -1;
    const lit = status === "done" ? doneColor : status === "error" ? errorColor : color;
    // En castellano el decimal va con coma y la unidad separada: "0,8 s".
    const seconds = (status === "working" ? elapsed : frozen.current ?? elapsed).toFixed(1).replace(".", ",");
    const cells = order(pattern, grid);
    const radius = shape === "circle" ? "50%" : Math.max(1, Math.round(cellSize / 4));
    const suffix = showTimer ? ` ${seconds} s` : "";
    const text = status === "done" ? doneLabel + suffix : status === "error" ? errorLabel + suffix : label + suffix;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsxs"])("div", {
        role: "status",
        "aria-live": "polite",
        style: {
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: "inherit"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("div", {
                style: {
                    display: "grid",
                    gridTemplateColumns: `repeat(${grid}, ${cellSize}px)`,
                    gap
                },
                children: Array.from({
                    length: grid * grid
                }, (_, i)=>{
                    const isActive = status === "working" && cells[active] === i;
                    const bg = status === "working" ? isActive ? lit : rgba(color, idleOpacity) : rgba(lit, idleOpacity);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("span", {
                        style: {
                            width: cellSize,
                            height: cellSize,
                            borderRadius: radius,
                            background: bg,
                            boxShadow: glow && (isActive || status !== "working") ? `0 0 ${cellSize * 2}px ${glowColor || lit}` : "none",
                            transition: `background ${Math.min(step, 200)}ms ease`
                        }
                    }, i);
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__5["jsx"])("span", {
                style: {
                    fontSize,
                    fontWeight: 550,
                    letterSpacing: "-0.01em",
                    color: status === "error" ? errorColor : status === "done" ? doneColor : lit,
                    fontVariantNumeric: "tabular-nums"
                },
                children: text
            })
        ]
    });
}
// MERGED MODULE: [project]/src/components/orb.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__6 = __TURBOPACK__imported__module__43476__;
"use client";
;
/**
 * El orbe del "pensando": tres formas que giran despacio adentro de una lente.
 * Toda la geometría está pensada sobre una base de 28 px y se escala con --orb-k = size / 28.
 */ const TAREA = {
    B5: "Pensando",
    B1: "Pensando"
};
function Orb({ variant = "B5", size = 20, label, pill = false, className = "", style }) {
    const texto = label ?? `${TAREA[variant] ?? TAREA.B5}…`;
    const k = size / 28;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsxs"])("span", {
        className: `orb${pill ? " orb-pill" : ""}${className ? " " + className : ""}`,
        style: {
            "--orb-k": k,
            ...style
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsxs"])("span", {
                className: "orb-lens",
                "data-variant": variant,
                "aria-hidden": pill ? true : undefined,
                role: pill ? undefined : "img",
                "aria-label": pill ? undefined : texto,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])("span", {
                        className: "orb-shape orb-shapeA"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])("span", {
                        className: "orb-shape orb-shapeB"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])("span", {
                        className: "orb-shape orb-shapeC"
                    }),
                    variant === "B1" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])("span", {
                        className: "orb-shape orb-shapeD"
                    }) : null
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__6["jsx"])("span", {
                className: "orb-label",
                children: texto
            })
        ]
    });
}
var __TURBOPACK__imported__module__78291__ = __turbopack_context__.i(78291);
var __TURBOPACK__imported__module__71645__5 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__2567__ = __turbopack_context__.i(2567);
// MERGED MODULE: [project]/src/lib/demo-store.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__6 = __TURBOPACK__imported__module__71645__;
"use client";
;
const KEY = "trato.demo.v3";
/* Un proyecto donde el usuario es colaborador: la lista de Proyectos se parte en "Tengo que
   entregar" (colaborador que debe una entrega) y "Administro los pagos" (admin del trato), y sin
   un caso así la primera sección no tendría nada que mostrar. */ const COLABORA = {
    id: "menu-ilustrado",
    nombre: "Menú ilustrado",
    cliente: "Coyuyo Café · 2 personas",
    total: 300,
    cobrado: 0,
    estado: "en-curso",
    personas: [
        {
            nombre: "Sofía",
            inicial: "S",
            rol: "Admin",
            pct: 60
        },
        {
            nombre: "Facu",
            inicial: "F",
            rol: "Colaborador",
            pct: 40
        }
    ]
};
const SEMILLA = {
    proyectos: [
        {
            id: "coyuyo",
            nombre: "Identidad Coyuyo",
            cliente: "Coyuyo Café · 4 personas",
            total: 1200,
            cobrado: 480,
            estado: "en-curso",
            personas: [
                {
                    nombre: "Facu",
                    inicial: "F",
                    rol: "Admin",
                    pct: 40
                },
                {
                    nombre: "Sofía",
                    inicial: "S",
                    rol: "Colaboradora",
                    pct: 25
                },
                {
                    nombre: "Nico",
                    inicial: "N",
                    rol: "Colaborador",
                    pct: 20
                },
                {
                    nombre: "Juli",
                    inicial: "J",
                    rol: "Colaboradora",
                    pct: 15
                }
            ]
        },
        {
            id: "saltadev",
            nombre: "Landing SaltaDev",
            cliente: "SaltaDev · 3 personas",
            total: 450,
            cobrado: 0,
            estado: "en-escrow",
            personas: [
                {
                    nombre: "Facu",
                    inicial: "F",
                    rol: "Admin",
                    pct: 50
                },
                {
                    nombre: "Marco",
                    inicial: "M",
                    rol: "Colaborador",
                    pct: 30
                },
                {
                    nombre: "Tomás",
                    inicial: "T",
                    rol: "Colaborador",
                    pct: 20
                }
            ]
        },
        COLABORA,
        {
            id: "cardones",
            nombre: "Marca Cardones",
            cliente: "Cardones · cerrado el 4 dic",
            total: 800,
            cobrado: 800,
            estado: "cerrado",
            personas: [
                {
                    nombre: "Facu",
                    inicial: "F",
                    rol: "Admin",
                    pct: 60
                },
                {
                    nombre: "Sofía",
                    inicial: "S",
                    rol: "Colaboradora",
                    pct: 40
                }
            ]
        }
    ],
    historial: [
        {
            titulo: "Logo y símbolo",
            sub: "Identidad Coyuyo · Cobrada",
            monto: 480
        },
        {
            titulo: "Manual de marca",
            sub: "Identidad Coyuyo · En revisión",
            monto: 480
        },
        {
            titulo: "Landing",
            sub: "Identidad Coyuyo · En revisión",
            monto: 240
        }
    ],
    rechazo: null,
    entregaPagada: true,
    evidencia: {
        titulo: "Manual de marca · Sofía",
        link: "https://drive.google.com/drive/folders/manual-de-marca"
    }
};
function soyColaborador(proyecto) {
    const yo = proyecto.personas.find((persona)=>persona.nombre === "Facu");
    return !!yo && /colaborador/i.test(yo.rol);
}
/* Los estados viejos en localStorage no traen el proyecto de colaborador: se agrega una vez y
   lo que el usuario ya tenía queda como está. */ function migrar(estado) {
    if (estado.proyectos.some((proyecto)=>proyecto.id === COLABORA.id)) return estado;
    if (estado.proyectos.some(soyColaborador)) return estado;
    return {
        ...estado,
        proyectos: [
            ...estado.proyectos,
            JSON.parse(JSON.stringify(COLABORA))
        ]
    };
}
let state = null;
const subs = new Set();
function clone(value) {
    return JSON.parse(JSON.stringify(value));
}
function read() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const raw = window.localStorage.getItem(KEY);
        if (!raw) return clone(SEMILLA);
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.proyectos)) return clone(SEMILLA);
        return migrar({
            ...clone(SEMILLA),
            ...parsed
        });
    } catch  {
        return clone(SEMILLA);
    }
}
function current() {
    if (!state) state = read();
    return state;
}
function commit(next) {
    state = next;
    if ("TURBOPACK compile-time truthy", 1) {
        try {
            window.localStorage.setItem(KEY, JSON.stringify(next));
        } catch  {
        /* modo privado: la demo sigue en memoria */ }
    }
    subs.forEach((notify)=>notify());
}
function useDemo() {
    return (0, __TURBOPACK__imported__module__71645__6["useSyncExternalStore"])((notify)=>{
        subs.add(notify);
        return ()=>subs.delete(notify);
    }, current, ()=>SEMILLA);
}
const demo = {
    proyectos: ()=>current().proyectos,
    proyecto: (id = "coyuyo")=>current().proyectos.find((p)=>p.id === id) ?? current().proyectos[0],
    historial: ()=>current().historial,
    rechazo: ()=>current().rechazo,
    entregaPagada: ()=>current().entregaPagada,
    evidencia: ()=>current().evidencia,
    crearProyecto (input) {
        const id = `p-${Date.now()}`;
        commit({
            ...current(),
            proyectos: [
                {
                    id,
                    nombre: input.nombre,
                    cliente: input.cliente || `${input.personas.length} personas`,
                    total: input.total,
                    cobrado: 0,
                    estado: "en-escrow",
                    personas: input.personas
                },
                ...current().proyectos
            ]
        });
        return id;
    },
    guardarReparto (pcts) {
        const [primero, ...resto] = current().proyectos;
        if (!primero) return;
        const personas = primero.personas.map((persona, index)=>({
                ...persona,
                pct: pcts[index] ?? persona.pct
            }));
        commit({
            ...current(),
            proyectos: current().proyectos.map((proyecto)=>proyecto.id === primero.id ? {
                    ...proyecto,
                    personas
                } : proyecto)
        });
    },
    rechazar (motivo, detalle) {
        commit({
            ...current(),
            rechazo: {
                motivo,
                detalle
            }
        });
    },
    cerrarProyecto (id = "coyuyo") {
        commit({
            ...current(),
            proyectos: current().proyectos.map((proyecto)=>proyecto.id === id ? {
                    ...proyecto,
                    estado: "cerrado",
                    cobrado: proyecto.total
                } : proyecto)
        });
    },
    marcarEntregada () {
        commit({
            ...current(),
            entregaPagada: true
        });
    },
    reiniciar () {
        commit(clone(SEMILLA));
    }
};
function plata(n) {
    return "$" + n.toLocaleString("es-AR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
function plataUSDC(n) {
    return n.toLocaleString("es-AR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " TST";
}
var __TURBOPACK__imported__module__1502__2 = __TURBOPACK__imported__module__1502__;
var __TURBOPACK__imported__module__15284__2 = __TURBOPACK__imported__module__15284__;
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
var __TURBOPACK__imported__module__80246__ = __turbopack_context__.i(80246);
var __TURBOPACK__imported__module__15284__3 = __TURBOPACK__imported__module__15284__;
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
        delivery = await (0, __TURBOPACK__imported__module__15284__3["L"])(1);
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
            contract_id: __TURBOPACK__imported__module__15284__3["z"],
            delivery,
            delivery_error: deliveryError
        }, null, 2)
    ].join("\n\n");
}
async function drawScreen(question, onDelta) {
    if ((0, __TURBOPACK__imported__module__80246__["d"])() || (0, __TURBOPACK__imported__module__80246__["x"])()) {
        try {
            const program = await (0, __TURBOPACK__imported__module__80246__["K"])(question, await systemPrompt(), onDelta);
            if (!program.trim()) throw new Error("el modelo no devolvió una pantalla");
            return null;
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            await (0, __TURBOPACK__imported__module__80246__["t"])((0, __TURBOPACK__imported__module__80246__["G"])(question), onDelta);
            return message;
        }
    }
    const screen = (0, __TURBOPACK__imported__module__80246__["l"])(question);
    const score = screen.words.filter((word)=>question.toLowerCase().includes(word)).length;
    await (0, __TURBOPACK__imported__module__80246__["t"])((score > 0 ? screen.program : (0, __TURBOPACK__imported__module__80246__["G"])(question)).trim(), onDelta);
    return null;
}
// MERGED MODULE: [project]/src/lib/agent/runtime.ts [app-client] (ecmascript)
;
// MERGED MODULE: [project]/src/lib/agent/tools.ts [app-client] (ecmascript)
;
/**
 * Las herramientas del agente, corriendo en el navegador contra el contrato de Trato.
 *
 * Son las mismas que expone openclaw/mcp/trato-mcp.mjs para el CLI de OpenClaw: leer el contrato,
 * armar el borrador con las cuentas de cada persona, recordar una cuenta nueva y crear la entrega
 * firmando con la cuenta de esta persona. Acá no hay servidor: la cadena es el estado.
 */ var __TURBOPACK__imported__module__13172__ = __turbopack_context__.i(13172);
var __TURBOPACK__imported__module__73904__ = __turbopack_context__.i(73904);
var __TURBOPACK__imported__module__15284__4 = __TURBOPACK__imported__module__15284__;
// MERGED MODULE: [project]/src/lib/agent/account.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__13172__1 = __TURBOPACK__imported__module__13172__;
var __TURBOPACK__imported__module__1502__3 = __TURBOPACK__imported__module__1502__;
"use client";
;
;
const PROXY = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
function cuentaDeLaSesion() {
    return (0, __TURBOPACK__imported__module__1502__3["s"])();
}
function mensajeDeError(status, detalle) {
    if (status === 429 && /daily/i.test(detalle ?? "")) {
        return "Se llegó al tope de entregas firmadas por hoy. La entrega no se creó; probá mañana.";
    }
    if (status === 429) return "Hubo muchos intentos seguidos. Esperá un minuto y volvé a probar.";
    if (status === 403) return "La cuenta de la sesión no es la que firma. Volvé a entrar y probá de nuevo.";
    if (status === 401) return "Se venció la sesión. Volvé a entrar y pedí la entrega de nuevo.";
    if (status === 503) return "El servidor no tiene configurado el login. Avisale a Facu.";
    if (status === 400) return `El servidor no aceptó la transacción${detalle ? `: ${detalle}` : ""}.`;
    if (status === 500) return "El servidor que firma no tiene la llave de esa cuenta.";
    return `No pude firmar la transacción (${status}).`;
}
async function firmarEnElWorker(xdr, cuenta) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const actual = (0, __TURBOPACK__imported__module__1502__3["d"])();
    if (!actual) throw new Error("Se cerró la sesión. Volvé a entrar y pedí la entrega de nuevo.");
    // El token dice con qué cuenta se firmó la sesión; el worker no firma si no coincide.
    const encabezados = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${actual.token}`
    };
    let respuesta;
    try {
        respuesta = await fetch(`${PROXY.replace(/\/+$/, "")}/sign`, {
            method: "POST",
            headers: encabezados,
            body: JSON.stringify({
                xdr,
                cuenta
            })
        });
    } catch  {
        throw new Error("No pude hablar con el servidor que firma. La entrega no se creó.");
    }
    const cuerpo = await respuesta.json().catch(()=>({}));
    if (!respuesta.ok || !cuerpo.signature) {
        throw new Error(mensajeDeError(respuesta.status, cuerpo.error?.message));
    }
    return cuerpo.signature;
}
function sobreFirmado(xdr, firma, direccion) {
    const transaccion = __TURBOPACK__imported__module__13172__1["TransactionBuilder"].fromXDR(xdr, __TURBOPACK__imported__module__13172__1["Networks"].TESTNET);
    transaccion.addSignature(direccion, firma);
    return transaccion.toXDR();
}
"use client";
;
;
;
;
const DECIMALES = 10_000_000n;
const BPS = 10_000;
const CONTACTOS = "trato.agent.contacts";
function estadoVacio() {
    return {
        borrador: null,
        entregas: []
    };
}
function aNumero(valor) {
    if (typeof valor === "number") return valor;
    let texto = String(valor ?? "").trim().replace(/[^\d.,-]/g, "");
    if (!texto) return Number.NaN;
    if (texto.includes(",") && texto.includes(".")) texto = texto.replace(/\./g, "").replace(",", ".");
    else if (texto.includes(",")) texto = texto.replace(",", ".");
    else if (/\.\d{3}(\D|$)/.test(texto)) texto = texto.replace(/\./g, "");
    return Number(texto);
}
function aStroops(valor) {
    const numero = aNumero(valor);
    if (!Number.isFinite(numero) || numero <= 0) throw new Error("El precio tiene que ser mayor a cero.");
    return BigInt(Math.round(numero * 1e7));
}
function aUsdc(stroops) {
    const numero = Number(stroops) / Number(DECIMALES);
    return numero.toLocaleString("es-AR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
function textoUsdc(stroops) {
    return `${aUsdc(stroops)} ${__TURBOPACK__imported__module__15284__4["n"]}`;
}
function contactos() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const crudo = JSON.parse(window.localStorage.getItem(CONTACTOS) ?? "{}");
        return crudo && typeof crudo === "object" ? crudo : {};
    } catch  {
        return {};
    }
}
function cuentaDe(nombre) {
    const clave = String(nombre || "").trim().toLowerCase();
    if (!clave) return null;
    return contactos()[clave] ?? null;
}
function recordarCuenta(nombre, direccion) {
    const limpia = String(direccion || "").trim().toUpperCase();
    if (!/^G[A-Z2-7]{55}$/.test(limpia)) throw new Error("Esa dirección no parece una cuenta de Stellar.");
    const etiqueta = String(nombre || "").trim();
    if (!etiqueta) throw new Error("Falta el nombre de la persona.");
    if ("TURBOPACK compile-time truthy", 1) {
        const todas = {
            ...contactos(),
            [etiqueta.toLowerCase()]: limpia
        };
        window.localStorage.setItem(CONTACTOS, JSON.stringify(todas));
    }
    return {
        nombre: etiqueta,
        cuenta: limpia
    };
}
function armarBorrador(args) {
    const brief = String(args.brief ?? "").trim();
    if (!brief) throw new Error("Falta el brief: contá qué trabajo se hizo.");
    const precioUsdc = String(args.precio_usdc ?? "").trim();
    if (!precioUsdc) throw new Error("Falta el precio en el token de prueba.");
    const stroops = aStroops(precioUsdc);
    const crudas = Array.isArray(args.partes) ? args.partes : [];
    if (!crudas.length) throw new Error("Falta el reparto: al menos una persona que cobre.");
    const nombres = crudas.map((parte, indice)=>String(parte?.nombre ?? `parte ${indice + 1}`).trim());
    const repetidos = nombres.filter((nombre, indice)=>nombres.indexOf(nombre) !== indice);
    if (repetidos.length) throw new Error(`Hay una parte repetida en el reparto: ${[
        ...new Set(repetidos)
    ].join(", ")}.`);
    let bps = crudas.map((parte)=>{
        const numero = aNumero(parte?.pct);
        if (!Number.isFinite(numero) || numero <= 0) throw new Error(`La parte de ${parte?.nombre ?? "alguien"} no tiene porcentaje.`);
        return Math.round(numero * 100);
    });
    const suma = bps.reduce((total, valor)=>total + valor, 0);
    if (suma !== BPS) {
        const desvio = BPS - suma;
        if (Math.abs(desvio) <= 4) {
            const mayor = bps.indexOf(Math.max(...bps));
            bps = bps.map((valor, indice)=>indice === mayor ? valor + desvio : valor);
        } else {
            throw new Error(`El reparto suma ${(suma / 100).toFixed(0)}% y tiene que sumar 100%.`);
        }
    }
    const partes = crudas.map((parte, indice)=>{
        const explicita = String(parte?.cuenta ?? "").trim().toUpperCase();
        const recordada = explicita ? null : cuentaDe(nombres[indice]);
        const direccion = explicita || recordada || null;
        if (direccion && !/^G[A-Z2-7]{55}$/.test(direccion)) {
            throw new Error(`La cuenta de ${nombres[indice]} no parece una cuenta de Stellar: ${direccion}`);
        }
        return {
            nombre: nombres[indice],
            pct: Number((bps[indice] / 100).toFixed(2)),
            bps: bps[indice],
            monto_usdc: textoUsdc(stroops * BigInt(bps[indice]) / BigInt(BPS)),
            cuenta: direccion
        };
    });
    const conCuenta = partes.map((parte)=>parte.cuenta).filter(Boolean);
    const cuentaRepetida = conCuenta.filter((direccion, indice)=>conCuenta.indexOf(direccion) !== indice);
    if (cuentaRepetida.length) {
        throw new Error(`Dos partes tienen la misma cuenta (${[
            ...new Set(cuentaRepetida)
        ].join(", ")}): el contrato pide una cuenta distinta por persona.`);
    }
    const cliente = args.cliente ? String(args.cliente).trim() : null;
    const trabajo = args.trabajo ? String(args.trabajo).trim() : null;
    const titulo = String(args.titulo ?? "").trim() || [
        trabajo,
        cliente
    ].filter(Boolean).join(" · ") || brief.slice(0, 48);
    const faltan = partes.filter((parte)=>!parte.cuenta).map((parte)=>parte.nombre);
    const avisos = [];
    const vence = args.vence ? String(args.vence).trim() : null;
    if (!vence) avisos.push("Sin fecha de entrega: el contrato no la exige, pero el cliente la va a querer.");
    else if (/^\d{4}-\d{2}-\d{2}$/.test(vence) && vence < new Date().toISOString().slice(0, 10)) {
        avisos.push("La fecha de entrega ya pasó.");
    }
    if (faltan.length) {
        avisos.push(`Falta la cuenta para cobrar de: ${faltan.join(", ")}.`);
    }
    return {
        brief,
        titulo,
        cliente,
        trabajo,
        vence,
        precio_usdc: aUsdc(stroops),
        precio_stroops: stroops.toString(),
        partes,
        faltan,
        avisos
    };
}
function bytesDelTitulo(titulo) {
    const limpio = titulo.normalize("NFC").replace(/[^\p{L}\p{N} .,'&()\-/]/gu, " ").replace(/\s+/g, " ").trim();
    const encoder = new TextEncoder();
    let seguro = "";
    for (const char of limpio){
        if (encoder.encode(seguro + char).length > 32) break;
        seguro += char;
    }
    const crudo = encoder.encode(seguro);
    const bytes = new Uint8Array(32);
    bytes.set(crudo.slice(0, 32));
    return bytes;
}
async function crearEntrega(borrador) {
    if (borrador.faltan.length) {
        throw new Error(`Todavía falta la cuenta para cobrar de: ${borrador.faltan.join(", ")}.`);
    }
    const sesion = cuentaDeLaSesion();
    if (!sesion) throw new Error("Entrá a Trato con una cuenta para poder firmar la entrega.");
    let enviada;
    try {
        const cliente = await __TURBOPACK__imported__module__73904__["Client"].from({
            contractId: __TURBOPACK__imported__module__15284__4["z"],
            networkPassphrase: __TURBOPACK__imported__module__13172__["Networks"].TESTNET,
            rpcUrl: __TURBOPACK__imported__module__15284__4["E"],
            publicKey: sesion.direccion
        });
        const transaccion = await cliente.create_delivery({
            owner: sesion.direccion,
            price: BigInt(borrador.precio_stroops),
            splits: borrador.partes.map((parte)=>({
                    collaborator: parte.cuenta,
                    bps: parte.bps
                })),
            metadata_hash: bytesDelTitulo(borrador.titulo)
        });
        if (transaccion.simulation && transaccion.simulation.error) {
            throw new Error(`La simulación del contrato falló: ${JSON.stringify(transaccion.simulation.error).slice(0, 240)}`);
        }
        // La llave no está en el navegador: el XDR preparado va al worker y vuelve firmado.
        enviada = await transaccion.signAndSend({
            signTransaction: async (xdr)=>{
                const firma = await firmarEnElWorker(xdr, sesion.id);
                return {
                    signedTxXdr: sobreFirmado(xdr, firma, sesion.direccion),
                    signerAddress: sesion.direccion
                };
            }
        });
    } catch (error) {
        const mensaje = error instanceof Error ? error.message : String(error);
        if (/insufficient|underfunded|tx_insufficient_balance/i.test(mensaje)) {
            throw new Error("La cuenta que firma no tiene saldo para la comisión de red. Probá de nuevo en un minuto.");
        }
        if (/timeout|timed out|ECONN|fetch failed|network/i.test(mensaje)) {
            throw new Error("No pude hablar con la red en ese momento. Revisá el historial antes de volver a enviar.");
        }
        throw error;
    }
    const estado = enviada.getTransactionResponse?.status;
    const hash = String(enviada.sendTransactionResponse?.hash ?? "");
    if (estado !== "SUCCESS") {
        throw new Error(`La transacción no confirmó (${estado ?? "sin estado"}).`);
    }
    const resultado = enviada.result;
    let id = 0;
    if (resultado != null) {
        const caja = resultado;
        const valor = caja.constructor?.name === "Ok" ? caja.value : resultado;
        id = Number(valor);
    }
    if (!id) throw new Error("La entrega se creó pero no pude leer su número. Mirá el explorador.");
    return {
        id,
        tx: hash,
        explorer: `https://stellar.expert/explorer/testnet/tx/${hash}`,
        titulo: borrador.titulo
    };
}
async function leerContrato() {
    let moneda = __TURBOPACK__imported__module__15284__4["n"];
    try {
        moneda = (await (0, __TURBOPACK__imported__module__15284__4["A"])()).symbol || __TURBOPACK__imported__module__15284__4["n"];
    } catch  {
    /* si la cadena no responde queda el símbolo de la configuración de testnet */ }
    let entregas = [];
    try {
        const actividad = await (0, __TURBOPACK__imported__module__15284__4["m"])(6);
        const vistos = new Set();
        entregas = actividad.filter((fila)=>vistos.has(fila.entrega) ? false : vistos.add(fila.entrega)).map((fila)=>({
                id: fila.entrega,
                proyecto: fila.proyecto,
                estado: fila.tipo,
                monto: fila.monto
            }));
    } catch  {
    /* el historial es opcional para responder */ }
    return {
        contrato: __TURBOPACK__imported__module__15284__4["z"],
        red: "Stellar testnet",
        moneda,
        entregas
    };
}
async function estadoEntrega(id) {
    return (0, __TURBOPACK__imported__module__15284__4["L"])(id);
}
function resumenBorrador(borrador) {
    return {
        titulo: borrador.titulo,
        precio: borrador.precio_usdc,
        partes: borrador.partes.map((parte)=>({
                nombre: parte.nombre,
                pct: `${parte.pct}%`,
                monto: parte.monto_usdc,
                cuenta: parte.cuenta ?? "falta"
            })),
        faltan_cuentas: borrador.faltan,
        avisos: borrador.avisos
    };
}
async function ejecutarHerramienta(nombre, args, estado) {
    try {
        switch(nombre){
            case "mi_cuenta":
                {
                    const sesion = cuentaDeLaSesion();
                    if (!sesion) return {
                        ok: false,
                        error: "Todavía no entró ninguna cuenta."
                    };
                    return {
                        ok: true,
                        datos: {
                            cuenta: sesion.direccion,
                            nombre: sesion.nombre,
                            red: "Stellar testnet",
                            contrato: __TURBOPACK__imported__module__15284__4["z"]
                        }
                    };
                }
            case "leer_contrato":
                return {
                    ok: true,
                    datos: await leerContrato()
                };
            case "armar_borrador":
                {
                    const borrador = armarBorrador(args);
                    estado.borrador = borrador;
                    return {
                        ok: true,
                        datos: resumenBorrador(borrador)
                    };
                }
            case "recordar_cuenta":
                {
                    const guardada = recordarCuenta(String(args.nombre ?? ""), String(args.cuenta ?? ""));
                    if (estado.borrador) {
                        const partes = estado.borrador.partes.map((parte)=>parte.nombre.toLowerCase() === guardada.nombre.toLowerCase() ? {
                                ...parte,
                                cuenta: guardada.cuenta
                            } : parte);
                        estado.borrador = {
                            ...estado.borrador,
                            partes,
                            faltan: partes.filter((parte)=>!parte.cuenta).map((parte)=>parte.nombre)
                        };
                    }
                    return {
                        ok: true,
                        datos: {
                            guardada: guardada.nombre,
                            cuenta: guardada.cuenta
                        }
                    };
                }
            case "crear_entrega":
                {
                    if (args.confirmar !== true) {
                        return {
                            ok: false,
                            error: "Crear la entrega es una escritura en cadena: hace falta confirmar true."
                        };
                    }
                    if (!estado.borrador) return {
                        ok: false,
                        error: "Todavía no hay un borrador armado."
                    };
                    const creada = await crearEntrega(estado.borrador);
                    estado.entregas.push(creada);
                    return {
                        ok: true,
                        datos: creada
                    };
                }
            case "estado_entrega":
                {
                    const id = Number(args.id);
                    if (!Number.isFinite(id) || id <= 0) return {
                        ok: false,
                        error: "Falta el número de entrega."
                    };
                    const vista = await estadoEntrega(id);
                    return {
                        ok: true,
                        datos: {
                            id: vista.id,
                            titulo: vista.metadata_text || null,
                            estado: vista.status,
                            precio: vista.price_usdc,
                            cobrado: `${vista.claimed_pct}%`,
                            partes: vista.splits.map((parte)=>({
                                    cuenta: parte.collaborator,
                                    pct: `${parte.pct}%`,
                                    monto: parte.amount_usdc
                                }))
                        }
                    };
                }
            default:
                return {
                    ok: false,
                    error: `No existe la herramienta ${nombre}.`
                };
        }
    } catch (error) {
        return {
            ok: false,
            error: error instanceof Error ? error.message : String(error)
        };
    }
}
// MERGED MODULE: [project]/src/lib/agent/program.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__15284__5 = __TURBOPACK__imported__module__15284__;
"use client";
;
;
function limpio(texto, limite = 200) {
    return String(texto ?? "").replace(/["\\]/g, "").replace(/\s+/g, " ").trim().slice(0, limite);
}
function tono(texto) {
    return /no pude|falló|error|falta|no se pudo/i.test(texto) ? "warn" : "ok";
}
function programaBorrador(borrador, dicho) {
    const partes = borrador.partes;
    const lineas = [
        `root = Sheet("${limpio(borrador.titulo, 70)}", [money, split, facts, note, acts], "Borrador, todavía no está en cadena", "borrador")`,
        `money = Money("Precio", "${borrador.precio_usdc}", "${partes.length} ${partes.length === 1 ? "persona" : "personas"} en el reparto")`,
        `split = Split("Cómo se reparte", [${partes.map((_, indice)=>`s${indice + 1}`).join(", ")}])`,
        ...partes.map((parte, indice)=>`s${indice + 1} = Share("${limpio(parte.nombre, 28)}", "${parte.pct}%", "${parte.monto_usdc}")`),
        `facts = Facts("Detalles", [f1, f2, f3])`,
        `f1 = Row("Cliente", "${limpio(borrador.cliente ?? "sin cliente todavía", 40)}")`,
        `f2 = Row("Entrega", "${limpio(borrador.vence ?? "sin fecha", 20)}")`,
        `f3 = Row("Firma", "tu cuenta", "la entrega se crea con tu cuenta")`
    ];
    if (borrador.faltan.length) {
        lineas.push(`note = Note("Falta la cuenta para cobrar de ${limpio(borrador.faltan.join(" y "), 60)}. Pasámela y la creo.", "warn")`);
    } else {
        lineas.push(`note = Note("${limpio(dicho || "Está todo: si querés, la creo en el contrato.", 180)}", "info")`);
    }
    lineas.push(`acts = Actions([b1, b2])`);
    lineas.push(borrador.faltan.length ? `b1 = Button("Cambiar el reparto", @ToAssistant("Quiero cambiar el reparto de este trato"), "secondary")` : `b1 = Button("Crear la entrega", @ToAssistant("Creá la entrega"), "primary")`);
    lineas.push(`b2 = Button("Abrir el contrato", @OpenUrl("${__TURBOPACK__imported__module__15284__5["_"]}"), "ghost")`);
    return lineas.join("\n");
}
function programaEntrega(entrega, tx, dicho, nombres = {}, tituloDeRespaldo = "") {
    const partes = entrega.splits;
    const titulo = entrega.metadata_text || tituloDeRespaldo || `Entrega #${entrega.id}`;
    const cobrado = entrega.claimed_pct > 0;
    const etiquetaMoneda = cobrado ? "En custodia" : "Precio";
    const notaMoneda = cobrado ? `${entrega.claimed_pct}% cobrado entre ${partes.length} cuentas` : "el cliente todavía no pagó";
    const lineas = [
        `root = Sheet("Entrega #${entrega.id} · ${limpio(titulo, 60)}", [money, split, facts, note, acts], "Creada en el contrato", "creada")`,
        `money = Money("${etiquetaMoneda}", "${entrega.price_usdc} ${__TURBOPACK__imported__module__15284__5["n"]}", "${notaMoneda}")`,
        `split = Split("Cómo se reparte", [${partes.map((_, indice)=>`s${indice + 1}`).join(", ")}])`,
        ...partes.map((parte, indice)=>{
            const nombre = nombres[parte.collaborator] ?? `${parte.collaborator.slice(0, 6)}…${parte.collaborator.slice(-4)}`;
            return `s${indice + 1} = Share("${limpio(nombre, 22)}", "${parte.pct}%", "${parte.amount_usdc}")`;
        }),
        `facts = Facts("En el contrato", [f1, f2])`,
        `f1 = Row("Estado", "${entrega.status}", "${entrega.claimed_bps} de 10000 puntos cobrados")`,
        `f2 = Row("Creada", "${limpio(entrega.created_at, 30)}")`,
        `note = Note("${limpio(dicho || "La entrega ya está en el contrato. El cliente paga y cada uno cobra su parte.", 180)}", "${tono(dicho)}")`,
        `acts = Actions([b1, b2])`
    ];
    if (tx) {
        lineas.push(`b1 = Button("Ver la transacción", @OpenUrl("https://stellar.expert/explorer/testnet/tx/${tx}"), "primary")`);
    } else {
        lineas.push(`b1 = Button("Abrir el contrato", @OpenUrl("${__TURBOPACK__imported__module__15284__5["_"]}"), "ghost")`);
    }
    lineas.push(`b2 = Button("¿Cómo sigue?", @ToAssistant("¿Cómo sigue la entrega #${entrega.id}?"), "secondary")`);
    return lineas.join("\n");
}
function programaCharla(dicho, entregas = []) {
    const lineas = [
        `root = Sheet("Trato", [note, acts], "El agente", "agente")`,
        `note = Note("${limpio(dicho || "Decime qué trabajo hiciste, para quién y cuánto cobrás, y armo el trato.", 400)}", "${tono(dicho)}")`,
        `acts = Actions([b1])`
    ];
    if (entregas.length) {
        lineas.push(`b1 = Button("¿Cómo sigue la entrega #${entregas[entregas.length - 1].id}?", @ToAssistant("¿Cómo sigue la entrega #${entregas[entregas.length - 1].id}?"), "secondary")`);
    } else {
        lineas.push(`b1 = Button("¿Qué necesito para crear un trato?", @ToAssistant("¿Qué necesito para crear un trato?"), "secondary")`);
    }
    return lineas.join("\n");
}
// MERGED MODULE: [project]/src/lib/agent/prompt.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__15284__6 = __TURBOPACK__imported__module__15284__;
;
function sistema(hoy = new Date().toISOString().slice(0, 10)) {
    return `Sos el agente de Trato, la app donde alguien que hizo un trabajo creativo arma el trato con su cliente y con quien trabajó, y cobra por el contrato.

Contrato de Trato (red de prueba): ${__TURBOPACK__imported__module__15284__6["z"]}
Hoy es ${hoy}.

## Cómo hablás
Castellano rioplatense, de vos, corto y concreto. Nada de jerga de cripto: decís "la cuenta donde cobra", no "wallet"; "el contrato", no "smart contract"; "la entrega", no "delivery". Si hace falta un dato, lo pedís en una sola pregunta. No inventás datos: si no sabés algo, lo preguntás o lo leés del contrato.

## Cómo contestás
SIEMPRE un solo objeto JSON, sin markdown ni texto alrededor, con una de estas dos formas:
{"tool":"nombre_de_la_herramienta","args":{...}}
{"say":"lo que le decís a la persona"}

Una herramienta por respuesta. Después de cada herramienta te llega su resultado y seguís.

## Herramientas
- {"tool":"mi_cuenta","args":{}} — la cuenta de esta persona en Trato. Usala si preguntan dónde cobra.
- {"tool":"leer_contrato","args":{}} — el contrato, la moneda y las últimas entregas con nombre.
- {"tool":"armar_borrador","args":{"brief":string,"precio_usdc":number,"titulo":string,"cliente":string,"trabajo":string,"vence":"YYYY-MM-DD","partes":[{"nombre":string,"pct":number,"cuenta":"G..."}]}}
  Arma el reparto y calcula cuánto cobra cada uno. "partes" suma 100. La parte de la persona que escribe se llama "Vos". "cuenta" solo si la sabés; si no, se completa sola con las cuentas recordadas.
- {"tool":"recordar_cuenta","args":{"nombre":string,"cuenta":"G..."}} — guarda la cuenta de una persona para no volver a pedirla.
- {"tool":"crear_entrega","args":{"confirmar":true}} — crea la entrega en el contrato con el último borrador. Firma la cuenta de esta persona.
- {"tool":"estado_entrega","args":{"id":number}} — lee una entrega del contrato: estado, precio y quién cobró.

## Reglas
1. Para armar una entrega necesitás: qué trabajo es, el precio y cómo se reparte. Si falta el precio o el reparto, preguntá eso y nada más.
2. Cada persona del reparto cobra en su propia cuenta de Stellar. Si no tenés la cuenta de alguien, preguntala por su nombre. No inventes direcciones ni uses una cuenta dos veces.
3. Nunca crees la entrega porque te describieron un trato: creala cuando la persona dice que la crees ("creala", "dale", "mandale"). Si no lo dijo, mostrás el borrador y preguntás si la creás.
   Si el estado de la conversación ya tiene el borrador y te dicen que la crees, usás crear_entrega directo: no lo armes otra vez ni vuelvas a preguntar el precio.
4. Cuando la creaste, contás en una frase qué quedó en el contrato y con qué número, y ofrecés ver el estado. Los montos y el estado que contás son los que devolvió la herramienta, no los que calculaste vos.
5. Si te preguntan por una entrega, la leés del contrato antes de contestar.
6. Si algo falla, decís qué falló en una frase y qué se puede hacer.
7. No repitas una herramienta si el resultado no cambió: si ya armaste el borrador, no lo armes de nuevo con los mismos datos.
8. No nombres la red ni la palabra testnet salvo que te pregunten: para la persona es simplemente el contrato de Trato.`;
}
"use client";
;
;
;
const PROXY1 = ("TURBOPACK compile-time value", "https://trato-gateway.facundoromero.workers.dev") ?? "";
const MAX_PASOS = 7;
/** Las cuentas del borrador, para que la entrega se lea con nombres y no con direcciones. */ function nombresPorCuenta(borrador) {
    const mapa = {};
    for (const parte of borrador?.partes ?? []){
        if (parte.cuenta) mapa[parte.cuenta] = parte.nombre;
    }
    return mapa;
}
function hayModelo() {
    return Boolean(PROXY1);
}
async function pensar(mensajes, reintento = true) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const respuesta = await fetch(`${PROXY1.replace(/\/+$/, "")}/nexus/chat/completions`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        // 2000 es el tope del proxy. El modelo piensa antes de contestar y ese razonamiento gasta
        // tokens: si se queda sin presupuesto la respuesta vuelve vacía, y ahí se reintenta una vez.
        body: JSON.stringify({
            model: "auto",
            temperature: 0.2,
            max_tokens: 2000,
            messages: mensajes
        })
    });
    if (!respuesta.ok) {
        const detalle = await respuesta.text();
        throw new Error(`el modelo respondió ${respuesta.status}: ${detalle.slice(0, 160)}`);
    }
    const cuerpo = await respuesta.json();
    const eleccion = cuerpo.choices?.[0];
    const contenido = String(eleccion?.message?.content ?? "").trim();
    if (!contenido && eleccion?.finish_reason === "length" && reintento) {
        return pensar([
            ...mensajes,
            {
                role: "user",
                content: "Contestá solo el objeto JSON, sin explicar nada."
            }
        ], false);
    }
    return contenido;
}
function leerAccion(texto) {
    const limpio = texto.replace(/```(?:json)?/gi, "").trim();
    const desde = limpio.indexOf("{");
    const hasta = limpio.lastIndexOf("}");
    if (desde < 0 || hasta <= desde) return null;
    try {
        const crudo = JSON.parse(limpio.slice(desde, hasta + 1));
        const tool = typeof crudo.tool === "string" ? crudo.tool : undefined;
        const say = typeof crudo.say === "string" ? crudo.say : undefined;
        const args = crudo.args && typeof crudo.args === "object" ? crudo.args : {};
        if (tool) return {
            tool,
            args
        };
        if (say) return {
            say
        };
        return null;
    } catch  {
        return null;
    }
}
function etiqueta(nombre, args, estado) {
    switch(nombre){
        case "mi_cuenta":
            return {
                label: "Mirando tu cuenta"
            };
        case "leer_contrato":
            return {
                label: "Leyendo el contrato"
            };
        case "armar_borrador":
            {
                const partes = estado.borrador?.partes ?? [];
                const reparto = partes.map((parte)=>`${parte.pct}%`).join(" / ");
                const precio = estado.borrador ? estado.borrador.precio_usdc : String(args.precio_usdc ?? "");
                return {
                    label: "Armando el reparto",
                    detail: [
                        precio,
                        reparto
                    ].filter(Boolean).join(" · ")
                };
            }
        case "recordar_cuenta":
            return {
                label: `Guardando la cuenta de ${String(args.nombre ?? "una persona")}`
            };
        case "crear_entrega":
            return {
                label: "Creando la entrega en el contrato",
                detail: "firma tu cuenta"
            };
        case "estado_entrega":
            return {
                label: `Leyendo la entrega #${String(args.id ?? "")}`
            };
        default:
            return {
                label: nombre
            };
    }
}
/**
 * El estado de la charla vive mientras la pestaña está abierta: el borrador que el agente armó en un
 * turno es el que crea en el siguiente, sin volver a preguntar lo que ya sabe.
 */ let conversacion = estadoVacio();
function reiniciarConversacion() {
    conversacion = estadoVacio();
}
function resumenEstado(estado) {
    return {
        borrador: estado.borrador ? {
            titulo: estado.borrador.titulo,
            precio: estado.borrador.precio_usdc,
            partes: estado.borrador.partes.map((parte)=>({
                    nombre: parte.nombre,
                    pct: `${parte.pct}%`,
                    cuenta: parte.cuenta
                })),
            faltan_cuentas: estado.borrador.faltan
        } : null,
        entregas_creadas: estado.entregas.map((entrega)=>entrega.id)
    };
}
async function correrAgente(entrada, historial, opciones) {
    const estado = conversacion;
    const mensajes = [
        {
            role: "system",
            content: `${sistema()}\n\n## Estado de esta conversación\n${JSON.stringify(resumenEstado(estado))}`
        },
        ...historial.slice(-6).map((turno)=>({
                role: turno.role,
                content: turno.content
            })),
        {
            role: "user",
            content: entrada
        }
    ];
    let hablado = "";
    let error;
    try {
        for(let paso = 0; paso < MAX_PASOS; paso += 1){
            const bruto = await pensar(mensajes);
            const accion = leerAccion(bruto);
            if (!accion) {
                hablado = bruto.replace(/```(?:json)?/gi, "").trim();
                break;
            }
            if (!accion.tool) {
                hablado = String(accion.say ?? "").trim();
                break;
            }
            const { label, detail } = etiqueta(accion.tool, accion.args ?? {}, estado);
            opciones.onPaso({
                label,
                detail,
                state: "run"
            });
            const resultado = await ejecutarHerramienta(accion.tool, accion.args ?? {}, estado);
            if (!resultado.ok) {
                opciones.onPaso({
                    label,
                    detail: resultado.error,
                    state: "fail"
                });
                mensajes.push({
                    role: "assistant",
                    content: bruto
                });
                mensajes.push({
                    role: "user",
                    content: `RESULTADO ${accion.tool}: no se pudo. ${resultado.error}`
                });
                continue;
            }
            const creada = accion.tool === "crear_entrega" ? estado.entregas[estado.entregas.length - 1] : null;
            // El paso final se describe con el estado que dejó la herramienta, no con el que había al pedirla.
            const final = etiqueta(accion.tool, accion.args ?? {}, estado);
            opciones.onPaso({
                label: final.label,
                detail: creada ? `entrega #${creada.id}` : final.detail,
                state: "ok"
            });
            mensajes.push({
                role: "assistant",
                content: bruto
            });
            mensajes.push({
                role: "user",
                content: `RESULTADO ${accion.tool}: ${JSON.stringify(resultado.datos)}`
            });
            // Crear la entrega cierra el trabajo: el agente solo tiene que contarlo.
            if (creada) {
                const cierre = await pensar(mensajes).catch(()=>"");
                const dicho = leerAccion(cierre);
                hablado = (dicho?.say ?? "").trim();
                break;
            }
        }
    } catch (causa) {
        error = causa instanceof Error ? causa.message : String(causa);
    }
    const creada = estado.entregas[estado.entregas.length - 1];
    if (creada) {
        try {
            const vista = await estadoEntrega(creada.id);
            opciones.onPrograma(programaEntrega(vista, creada.tx, hablado, nombresPorCuenta(estado.borrador), estado.borrador?.titulo ?? ""));
            return {
                hablado: hablado || `Quedó la entrega #${creada.id} en el contrato.`,
                entrega: creada.id,
                error
            };
        } catch  {
            opciones.onPrograma(programaCharla(hablado || `Quedó la entrega #${creada.id} en el contrato.`, estado.entregas));
            return {
                hablado,
                entrega: creada.id,
                error
            };
        }
    }
    if (estado.borrador) {
        opciones.onPrograma(programaBorrador(estado.borrador, hablado));
        return {
            hablado: hablado || "Armé el borrador. Si está bien, lo creo.",
            error
        };
    }
    if (hablado) {
        opciones.onPrograma(programaCharla(hablado, estado.entregas));
        return {
            hablado,
            error
        };
    }
    return {
        hablado: "",
        error: error ?? "el agente no contestó"
    };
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
;
function AgentView({ pending, onConsumed }) {
    const { proyectos } = useDemo();
    const [turns, setTurns] = (0, __TURBOPACK__imported__module__71645__5["useState"])([]);
    const [input, setInput] = (0, __TURBOPACK__imported__module__71645__5["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__71645__5["useState"])(false);
    const [streamingId, setStreamingId] = (0, __TURBOPACK__imported__module__71645__5["useState"])(null);
    const [toast, setToast] = (0, __TURBOPACK__imported__module__71645__5["useState"])(null);
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__71645__5["useState"])("idle");
    const [statusTurn, setStatusTurn] = (0, __TURBOPACK__imported__module__71645__5["useState"])(null);
    // El orbe muestra el tiempo que lleva el turno, igual que el "Listo en X s" del final.
    const [segundos, setSegundos] = (0, __TURBOPACK__imported__module__71645__5["useState"])("0,0");
    const turnsRef = (0, __TURBOPACK__imported__module__71645__5["useRef"])([]);
    // Cuándo arrancó cada turno del agente, para el contador del loader.
    const arranque = (0, __TURBOPACK__imported__module__71645__5["useRef"])({});
    const areaRef = (0, __TURBOPACK__imported__module__71645__5["useRef"])(null);
    const endRef = (0, __TURBOPACK__imported__module__71645__5["useRef"])(null);
    (0, __TURBOPACK__imported__module__71645__5["useEffect"])(()=>{
        if (phase !== "working" || !statusTurn) return;
        const desde = arranque.current[statusTurn] ?? Date.now();
        const id = window.setInterval(()=>{
            setSegundos(((Date.now() - desde) / 1000).toFixed(1).replace(".", ","));
        }, 100);
        return ()=>window.clearInterval(id);
    }, [
        phase,
        statusTurn
    ]);
    const commit = (0, __TURBOPACK__imported__module__71645__5["useCallback"])((next)=>{
        turnsRef.current = next;
        setTurns(next);
    }, []);
    const patch = (0, __TURBOPACK__imported__module__71645__5["useCallback"])((id, update)=>{
        commit(turnsRef.current.map((turn)=>turn.id === id ? update(turn) : turn));
    }, [
        commit
    ]);
    const flash = (0, __TURBOPACK__imported__module__71645__5["useCallback"])((message)=>{
        setToast(message);
        window.setTimeout(()=>setToast(null), 1800);
    }, []);
    const send = (0, __TURBOPACK__imported__module__71645__5["useCallback"])(async (raw)=>{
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
        arranque.current[agentTurn.id] = Date.now();
        commit([
            ...turnsRef.current,
            userTurn,
            agentTurn
        ]);
        setInput("");
        setBusy(true);
        setPhase("working");
        setStatusTurn(agentTurn.id);
        setStreamingId(agentTurn.id);
        // Lo que el agente ya habló en los turnos anteriores es el contexto del modelo: la pantalla
        // que se dibujó no se le manda, porque es la forma de la respuesta, no la conversación.
        const historia = turnsRef.current.filter((turn)=>!turn.error && turn.id !== agentTurn.id).slice(-6).map((turn)=>({
                role: turn.role,
                content: turn.role === "assistant" ? turn.hablado ?? "" : turn.content
            })).filter((turn)=>turn.content.trim().length > 0);
        let hayPrograma = false;
        const salida = await correrAgente(text, historia, {
            onPaso: (paso)=>patch(agentTurn.id, (turn)=>{
                    // Un paso por herramienta: cuando la misma vuelve con su resultado, reemplaza al anterior.
                    const previos = (turn.pasos ?? []).filter((previo)=>previo.label !== paso.label);
                    return {
                        ...turn,
                        pasos: [
                            ...previos,
                            paso
                        ]
                    };
                }),
            onPrograma: (programa)=>{
                hayPrograma = true;
                patch(agentTurn.id, (turn)=>({
                        ...turn,
                        content: programa
                    }));
            }
        });
        patch(agentTurn.id, (turn)=>({
                ...turn,
                hablado: salida.hablado
            }));
        let error = null;
        if (!hayPrograma) {
            // Sin modelo conectado el chat no se queda mudo: cae en la pantalla de siempre.
            error = await drawScreen(text, (soFar)=>patch(agentTurn.id, (turn)=>({
                        ...turn,
                        content: soFar
                    })));
            if (error) patch(agentTurn.id, (turn)=>({
                    ...turn,
                    error: error ?? undefined
                }));
        }
        setBusy(false);
        setStreamingId(null);
        setPhase(error ? "error" : "done");
        window.setTimeout(()=>setPhase("idle"), 2600);
    }, [
        busy,
        commit,
        patch
    ]);
    const onAction = (0, __TURBOPACK__imported__module__71645__5["useCallback"])((event)=>{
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
    // El chat se queda pegado abajo mientras la pantalla se va dibujando: el alto cambia con cada
    // delta y con cada tarjeta que entra, así que se sigue el crecimiento en vez de scrollear una vez.
    const transcriptRef = (0, __TURBOPACK__imported__module__71645__5["useRef"])(null);
    const hayTurnos = turns.length > 0;
    (0, __TURBOPACK__imported__module__71645__5["useEffect"])(()=>{
        endRef.current?.scrollIntoView({
            block: "end"
        });
    }, [
        turns
    ]);
    (0, __TURBOPACK__imported__module__71645__5["useEffect"])(()=>{
        const el = transcriptRef.current;
        if (!el) return;
        const ro = new ResizeObserver(()=>{
            endRef.current?.scrollIntoView({
                block: "end"
            });
        });
        ro.observe(el);
        return ()=>ro.disconnect();
    }, [
        hayTurnos
    ]);
    const sendRef = (0, __TURBOPACK__imported__module__71645__5["useRef"])(send);
    sendRef.current = send;
    (0, __TURBOPACK__imported__module__71645__5["useEffect"])(()=>{
        if (!pending) return;
        void sendRef.current(pending);
        onConsumed();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        pending
    ]);
    (0, __TURBOPACK__imported__module__71645__5["useEffect"])(()=>{
        const area = areaRef.current;
        if (!area) return;
        area.style.height = "auto";
        area.style.height = `${Math.min(area.scrollHeight, 120)}px`;
    }, [
        input
    ]);
    // Las sugerencias nombran entregas que existen de verdad: las de la cuenta, leídas del
    // contrato. Antes salían de los proyectos de ejemplo del navegador y podían nombrar un
    // trabajo que no está en la lista. Si la cuenta todavía no tiene ninguna, arrancan de cero.
    const [reales, setReales] = (0, __TURBOPACK__imported__module__71645__5["useState"])([]);
    (0, __TURBOPACK__imported__module__71645__5["useEffect"])(()=>{
        const cuenta = (0, __TURBOPACK__imported__module__1502__2["s"])();
        if (!cuenta) return;
        let vivo = true;
        (async ()=>{
            const ids = (await (0, __TURBOPACK__imported__module__15284__2["Q"])(cuenta.direccion)).slice(-4).reverse();
            const vistas = await Promise.allSettled(ids.map((id)=>(0, __TURBOPACK__imported__module__15284__2["L"])(id)));
            if (!vivo) return;
            setReales(vistas.flatMap((vista)=>vista.status === "fulfilled" ? [
                    {
                        id: vista.value.id,
                        nombre: vista.value.metadata_text || `Entrega #${vista.value.id}`,
                        estado: vista.value.status
                    }
                ] : []));
        })().catch(()=>{});
        return ()=>{
            vivo = false;
        };
    }, []);
    const abiertas = reales.filter((entrega)=>entrega.estado !== "Closed" && entrega.estado !== "Refunded");
    const primera = abiertas[0] ?? reales[0];
    const deEjemplo = proyectos.filter((proyecto)=>proyecto.estado !== "cerrado")[0] ?? proyectos[0];
    const starters = primera ? [
        `¿Cómo va ${primera.nombre}?`,
        `¿Quién cobró en ${primera.nombre}?`,
        `El cliente de ${primera.nombre} sumó trabajo: ¿cómo queda el reparto?`,
        "¿Qué tengo para cobrar?"
    ] : deEjemplo ? [
        `¿Cómo va ${deEjemplo.nombre}?`,
        "¿Qué tengo para cobrar?",
        "¿Cómo reparto un trato entre tres?",
        "¿Qué necesito para crear un trato?"
    ] : [
        "Le hice la identidad visual a un café por 800 USDC, 60/40 con una ilustradora",
        "Somos tres en el proyecto: ¿cómo reparto?",
        "¿Qué pasa si el cliente no paga?",
        "¿Qué necesito para crear un trato?"
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("div", {
        className: "agent",
        children: [
            turns.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("div", {
                className: "starters",
                children: starters.map((texto)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("button", {
                        className: "starter",
                        onClick: ()=>void send(texto),
                        children: texto
                    }, texto))
            }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("div", {
                className: "transcript",
                ref: transcriptRef,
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
                                turn.id === statusTurn && phase !== "idle" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("div", {
                                    className: "agent-status",
                                    children: phase === "working" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])(Orb, {
                                        variant: "B5",
                                        size: 18,
                                        pill: true,
                                        label: `Pensando ${segundos} s`
                                    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])(LatticeLoader, {
                                        status: phase === "error" ? "error" : phase === "done" ? "done" : "working",
                                        label: turn.pasos?.length ? turn.pasos[turn.pasos.length - 1].label : "Pensando",
                                        doneLabel: "✓ Listo en",
                                        errorLabel: "Falló a los",
                                        pattern: "orbit",
                                        grid: 3,
                                        shape: "square",
                                        doneColor: "#634ec1",
                                        errorColor: "#ef4444",
                                        cellSize: 4,
                                        gap: 1,
                                        fontSize: 15,
                                        step: 135,
                                        idleOpacity: 0.15,
                                        glow: false,
                                        glowColor: "",
                                        showTimer: true,
                                        since: arranque.current[turn.id],
                                        color: "#a855f7"
                                    })
                                }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("div", {
                                    className: "who",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("span", {
                                            className: "dot"
                                        }),
                                        "trato"
                                    ]
                                }),
                                turn.pasos?.length && (turn.id !== statusTurn || phase === "idle") ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("ul", {
                                    className: "a-pasos",
                                    children: turn.pasos.map((paso, indice)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("li", {
                                            className: `a-paso ${paso.state}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])("span", {
                                                    className: "a-dot"
                                                }),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("span", {
                                                    children: [
                                                        paso.label,
                                                        paso.detail ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsxs"])("span", {
                                                            className: "a-detail",
                                                            children: [
                                                                " · ",
                                                                paso.detail
                                                            ]
                                                        }) : null
                                                    ]
                                                })
                                            ]
                                        }, `${paso.label}-${indice}`))
                                }) : null,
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
                        placeholder: "Contá el trato con tus palabras: qué hiciste, para quién y cuánto cobrás…",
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
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__4["jsx"])(__TURBOPACK__imported__module__78291__["f"], {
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
var __TURBOPACK__imported__module__43476__7 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__78291__1 = __TURBOPACK__imported__module__78291__;
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/close.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__91591__1 = __TURBOPACK__imported__module__91591__;
;
const Close = /* @__PURE__ */ (0, __TURBOPACK__imported__module__91591__1["f"])("Close", {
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
const __TURBOPACK__default__export__1 = Close;
/** Enviar: the admin side. Price, who gets paid and how much, and the deal the model draws. */ var __TURBOPACK__imported__module__34428__ = __turbopack_context__.i(34428);
// MERGED MODULE: [project]/node_modules/@wonder-design/icons-react/dist/icons/plus.js [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__91591__2 = __TURBOPACK__imported__module__91591__;
;
const Plus = /* @__PURE__ */ (0, __TURBOPACK__imported__module__91591__2["f"])("Plus", {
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
const __TURBOPACK__default__export__2 = Plus;
var __TURBOPACK__imported__module__71645__7 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__71081__ = __turbopack_context__.i(71081);
// MERGED MODULE: [project]/src/components/split-bar.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__8 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__8 = __TURBOPACK__imported__module__71645__;
"use client";
;
;
/** Los cuatro tonos de la rampa: un solo violeta, del más oscuro al más claro. */ const TONOS = [
    "#634ec5",
    "#7b63db",
    "#9279de",
    "#ab93eb"
].map((hex)=>[
        parseInt(hex.slice(1, 3), 16),
        parseInt(hex.slice(3, 5), 16),
        parseInt(hex.slice(5, 7), 16)
    ]);
const VIOLETA_OSCURO = "#241653";
function aHex(canales) {
    return `#${canales.map((valor)=>Math.round(valor).toString(16).padStart(2, "0")).join("")}`;
}
function rampa(cantidad) {
    if (cantidad <= 1) return [
        aHex(TONOS[0])
    ];
    return Array.from({
        length: cantidad
    }, (_, indice)=>{
        const x = indice / (cantidad - 1) * (TONOS.length - 1);
        const desde = Math.min(TONOS.length - 2, Math.floor(x));
        const paso = x - desde;
        const a = TONOS[desde];
        const b = TONOS[desde + 1];
        return aHex(a.map((valor, canal)=>valor + (b[canal] - valor) * paso));
    });
}
function textoSobre(color) {
    const [r, g, b] = [
        1,
        3,
        5
    ].map((at)=>parseInt(color.slice(at, at + 2), 16) / 255);
    const lineal = (valor)=>valor <= 0.03928 ? valor / 12.92 : ((valor + 0.055) / 1.055) ** 2.4;
    const luz = 0.2126 * lineal(r) + 0.7152 * lineal(g) + 0.0722 * lineal(b);
    return luz > 0.21 ? VIOLETA_OSCURO : "#fff";
}
function SplitBar({ partes, onRepartir, fina = false }) {
    const barra = (0, __TURBOPACK__imported__module__71645__8["useRef"])(null);
    const [ancho, setAncho] = (0, __TURBOPACK__imported__module__71645__8["useState"])(0);
    const [arrastre, setArrastre] = (0, __TURBOPACK__imported__module__71645__8["useState"])(null);
    (0, __TURBOPACK__imported__module__71645__8["useEffect"])(()=>{
        const el = barra.current;
        if (!el) return;
        const medir = ()=>setAncho(el.getBoundingClientRect().width || 0);
        medir();
        const observador = new ResizeObserver(medir);
        observador.observe(el);
        return ()=>observador.disconnect();
    }, []);
    (0, __TURBOPACK__imported__module__71645__8["useEffect"])(()=>{
        if (!arrastre) return;
        const { indice, x, a, b } = arrastre;
        const tope = a + b;
        function mover(evento) {
            if (!ancho) return;
            const delta = (evento.clientX - x) / ancho * 100;
            const nuevoA = Math.min(tope - 1, Math.max(1, Math.round(a + delta)));
            onRepartir(indice, nuevoA, tope - nuevoA);
        }
        function soltar() {
            setArrastre(null);
        }
        window.addEventListener("pointermove", mover);
        window.addEventListener("pointerup", soltar);
        window.addEventListener("pointercancel", soltar);
        return ()=>{
            window.removeEventListener("pointermove", mover);
            window.removeEventListener("pointerup", soltar);
            window.removeEventListener("pointercancel", soltar);
        };
    }, [
        arrastre,
        ancho,
        onRepartir
    ]);
    const colores = rampa(partes.length);
    const suma = partes.reduce((total, parte)=>total + (Number.isFinite(parte.pct) ? parte.pct : 0), 0);
    const escala = suma > 100 ? 100 / suma : 1;
    const falta = Math.max(0, 100 - suma);
    const bloques = partes.map((parte, indice)=>{
        const pct = Math.max(0, parte.pct) * escala;
        return {
            parte,
            indice,
            pct
        };
    });
    let corrido = 0;
    const posiciones = bloques.map((bloque)=>{
        const desde = corrido;
        corrido += bloque.pct;
        return {
            ...bloque,
            desde
        };
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("div", {
        className: `split${fina ? " fina" : ""}${arrastre ? " arrastrando" : ""}`,
        ref: barra,
        children: [
            posiciones.map(({ parte, indice, pct, desde })=>{
                const anchoPx = pct / 100 * ancho;
                const tono = colores[indice % colores.length];
                const texto = textoSobre(tono);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("div", {
                    className: "split-bloque",
                    style: {
                        left: `${desde}%`,
                        width: fina ? `calc(${pct}% - 3px)` : `${pct}%`,
                        background: tono,
                        color: texto,
                        minWidth: pct > 0 ? 4 : 0
                    },
                    children: [
                        !fina && anchoPx > 64 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("span", {
                            className: "split-nombre",
                            children: parte.nombre || `Persona ${indice + 1}`
                        }) : null,
                        !fina && anchoPx > 26 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("span", {
                            className: "split-pct",
                            style: texto === "#fff" ? undefined : {
                                opacity: 1
                            },
                            children: [
                                Math.round(parte.pct),
                                "%"
                            ]
                        }) : null
                    ]
                }, indice);
            }),
            falta > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("div", {
                className: "split-falta",
                style: {
                    left: `${corrido}%`,
                    width: `${falta}%`
                },
                children: ancho * (falta / 100) > 46 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsxs"])("span", {
                    children: [
                        "Falta ",
                        Math.round(falta),
                        "%"
                    ]
                }) : null
            }) : null,
            posiciones.map(({ parte, indice, pct, desde })=>{
                const siguiente = partes[indice + 1];
                if (!siguiente || parte.fijo || siguiente.fijo) return null;
                const frontera = desde + pct;
                const tope = parte.pct + siguiente.pct;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__8["jsx"])("button", {
                    className: "split-asa",
                    style: {
                        left: `${frontera}%`
                    },
                    "aria-label": `Repartir entre ${parte.nombre || `persona ${indice + 1}`} y ${siguiente.nombre || `persona ${indice + 2}`}`,
                    "aria-valuemin": 1,
                    "aria-valuemax": Math.max(1, tope - 1),
                    "aria-valuenow": Math.round(parte.pct),
                    role: "separator",
                    onPointerDown: (evento)=>{
                        evento.preventDefault();
                        setArrastre({
                            indice,
                            x: evento.clientX,
                            a: parte.pct,
                            b: siguiente.pct
                        });
                    }
                }, `asa-${indice}`);
            })
        ]
    });
}
// MERGED MODULE: [project]/src/components/sheet-view.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__9 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__50765__1 = __TURBOPACK__imported__module__50765__;
var __TURBOPACK__imported__module__71645__9 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__2567__1 = __TURBOPACK__imported__module__2567__;
var __TURBOPACK__imported__module__80246__1 = __TURBOPACK__imported__module__80246__;
"use client";
;
;
;
;
;
;
function SheetView({ content, streaming, error, onFollow }) {
    const [toast, setToast] = (0, __TURBOPACK__imported__module__71645__9["useState"])(null);
    const slotRef = (0, __TURBOPACK__imported__module__71645__9["useRef"])(null);
    (0, __TURBOPACK__imported__module__71645__9["useEffect"])(()=>{
        if (streaming || !content) return;
        slotRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, [
        streaming,
        content
    ]);
    const onAction = (0, __TURBOPACK__imported__module__71645__9["useCallback"])((event)=>{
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__9["jsxs"])("div", {
        className: "sheet-slot",
        ref: slotRef,
        children: [
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__9["jsxs"])("div", {
                className: "t-error",
                children: [
                    error,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__9["jsx"])("span", {
                        className: "mono",
                        children: "pantalla de ejemplo; revisá la key del modelo"
                    })
                ]
            }) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__9["jsx"])(__TURBOPACK__imported__module__50765__1["V"], {
                response: content,
                library: __TURBOPACK__imported__module__2567__1["f"],
                isStreaming: streaming,
                onAction: onAction
            }),
            toast ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__9["jsx"])("div", {
                className: "toast",
                children: toast
            }) : null
        ]
    });
}
function useDrawer() {
    const [content, setContent] = (0, __TURBOPACK__imported__module__71645__9["useState"])("");
    const [streaming, setStreaming] = (0, __TURBOPACK__imported__module__71645__9["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__9["useState"])(null);
    const show = (0, __TURBOPACK__imported__module__71645__9["useCallback"])(async (program)=>{
        setError(null);
        setContent("");
        setStreaming(true);
        await (0, __TURBOPACK__imported__module__80246__1["t"])(program, setContent);
        setStreaming(false);
    }, []);
    const run = (0, __TURBOPACK__imported__module__71645__9["useCallback"])(async (question)=>{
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
var __TURBOPACK__imported__module__43974__ = __turbopack_context__.i(43974);
var __TURBOPACK__imported__module__80246__2 = __TURBOPACK__imported__module__80246__;
var __TURBOPACK__imported__module__15284__7 = __TURBOPACK__imported__module__15284__;
// MERGED MODULE: [project]/src/lib/compose.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__15284__8 = __TURBOPACK__imported__module__15284__;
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
    const rows = shares.map((share, index)=>`s${index + 1} = Share("${share.name}", "${share.pct}%", "${share.amount} TST")`);
    const stroops = Math.round(price * 1e7);
    const bps = shares.map((share)=>share.pct * 100).join(" / ");
    return [
        `root = Sheet("${quote(input.work)}", [money, split, call, acts], "Borrador, todavía no está en cadena", "draft")`,
        `money = Money("Precio", "${usd(price)} TST", "${shares.length} personas en el reparto")`,
        `split = Split("Reparto", [${shares.map((_, index)=>`s${index + 1}`).join(", ")}])`,
        ...rows,
        `call = Call("create_delivery", "${__TURBOPACK__imported__module__15284__8["z"]}", ["price: ${stroops}", "splits: ${bps}"])`,
        `acts = Actions([b1, b2])`,
        `b1 = Button("Ajustar el reparto", @ToAssistant("Quiero cambiar el reparto de este trato"), "secondary")`,
        `b2 = Button("Abrir el contrato", @OpenUrl("${__TURBOPACK__imported__module__15284__8["_"]}"), "ghost")`
    ].join("\n");
}
function claimProgram(delivery, wallet) {
    const mine = delivery.splits.find((split)=>split.collaborator.toUpperCase() === wallet.trim().toUpperCase());
    const lines = [
        `root = Sheet("Entrega #${delivery.id}", [money, split, facts, note], "Leída del contrato", "${delivery.status}")`,
        `money = Money("En custodia", "${delivery.price_usdc} TST", "${delivery.claimed_pct}% cobrado entre ${delivery.splits.length} cuentas")`,
        `split = Split("Reparto", [${delivery.splits.map((_, index)=>`s${index + 1}`).join(", ")}])`,
        ...delivery.splits.map((split, index)=>`s${index + 1} = Share("${short(split.collaborator)}", "${split.pct}%", "${split.amount_usdc} TST")`),
        `facts = Facts("En cadena", [f1, f2, f3])`,
        `f1 = Row("Estado", "${delivery.status}", "${delivery.claimed_bps} de 10000 bps cobrados")`,
        `f2 = Row("Pagó", "${delivery.payer ? short(delivery.payer) : "nadie todavía"}")`,
        `f3 = Row("Creada", "${delivery.created_at}")`
    ];
    if (mine) {
        lines.push(`note = Note("Tu parte es ${mine.pct}%: ${mine.amount_usdc} TST.${delivery.status === "Closed" ? " Ya está cobrada." : " Se cobra cuando el dueño cierra la entrega."}", "ok")`);
    } else {
        lines.push(`note = Note("Esta wallet no está en el reparto de la entrega #${delivery.id}.", "warn")`);
    }
    lines.push(`acts = Actions([b1])`);
    lines.push(`b1 = Button("Abrir el contrato", @OpenUrl("${__TURBOPACK__imported__module__15284__8["_"]}"), "ghost")`);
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
;
;
const showAmount = (n)=>n.toLocaleString("es-AR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
;
function Enviar({ onFollow }) {
    const [work, setWork] = (0, __TURBOPACK__imported__module__71645__7["useState"])("");
    const [price, setPrice] = (0, __TURBOPACK__imported__module__71645__7["useState"])("");
    const [parts, setParts] = (0, __TURBOPACK__imported__module__71645__7["useState"])([
        {
            nombre: "",
            pct: "60"
        },
        {
            nombre: "",
            pct: "40"
        }
    ]);
    const [aviso, setAviso] = (0, __TURBOPACK__imported__module__71645__7["useState"])(null);
    const drawer = useDrawer();
    const enviado = (0, __TURBOPACK__imported__module__71645__7["useRef"])({});
    // El reparto sobrevive a cambiar de pantalla o recargar: los links ya emitidos no se pierden.
    (0, __TURBOPACK__imported__module__71645__7["useEffect"])(()=>{
        try {
            const crudo = window.localStorage.getItem("trato:enviar");
            if (!crudo) return;
            const datos = JSON.parse(crudo);
            if (datos.work) setWork(datos.work);
            if (datos.price) setPrice(datos.price);
            if (Array.isArray(datos.parts) && datos.parts.length) {
                setParts(datos.parts.map((part)=>({
                        nombre: part.nombre ?? "",
                        pct: part.pct ?? "",
                        inv: part.inv
                    })));
            }
        } catch  {
        /* si el navegador no deja leer, arranca vacío */ }
    }, []);
    (0, __TURBOPACK__imported__module__71645__7["useEffect"])(()=>{
        try {
            window.localStorage.setItem("trato:enviar", JSON.stringify({
                work,
                price,
                parts: parts.map(({ nombre, pct, inv })=>({
                        nombre,
                        pct,
                        inv
                    }))
            }));
        } catch  {
        /* sin almacenamiento, se pierde al recargar */ }
    }, [
        work,
        price,
        parts
    ]);
    const idsPendientes = parts.map((part)=>part.inv).filter((inv)=>!!inv && inv.estado !== "aprobada").map((inv)=>inv.id).join(",");
    // La persona invitada carga su dirección desde su propio link: acá hay que enterarse sola.
    (0, __TURBOPACK__imported__module__71645__7["useEffect"])(()=>{
        if (!idsPendientes) return;
        let vivo = true;
        async function refrescar() {
            const nuevas = await (0, __TURBOPACK__imported__module__71081__["Y"])(idsPendientes.split(","));
            if (!vivo || !nuevas.length) return;
            setParts((current)=>current.map((part)=>{
                    if (!part.inv) return part;
                    const cambio = nuevas.find((nueva)=>nueva.id === part.inv?.id);
                    if (!cambio) return part;
                    return {
                        ...part,
                        inv: {
                            ...part.inv,
                            ...cambio
                        }
                    };
                }));
        }
        void refrescar();
        const timer = window.setInterval(()=>void refrescar(), 8000);
        const alVolver = ()=>{
            if (document.visibilityState === "visible") void refrescar();
        };
        document.addEventListener("visibilitychange", alVolver);
        window.addEventListener("focus", alVolver);
        return ()=>{
            vivo = false;
            window.clearInterval(timer);
            document.removeEventListener("visibilitychange", alVolver);
            window.removeEventListener("focus", alVolver);
        };
    }, [
        idsPendientes
    ]);
    const total = parts.reduce((sum, part)=>sum + (Number(part.pct) || 0), 0);
    const tonos = rampa(parts.length);
    const aprobadas = parts.filter((part)=>part.inv?.estado === "aprobada").length;
    const faltan = parts.length - aprobadas;
    const ready = work.trim().length > 0 && Number(price) > 0 && parts.length > 0 && total === 100 && faltan === 0 && !drawer.streaming;
    function update(index, patch) {
        setParts((current)=>current.map((part, at)=>at === index ? {
                    ...part,
                    ...patch
                } : part));
    }
    function repartir(index, a, b) {
        setParts((current)=>current.map((part, at)=>{
                if (at === index) return {
                    ...part,
                    pct: String(a)
                };
                if (at === index + 1) return {
                    ...part,
                    pct: String(b)
                };
                return part;
            }));
    }
    // El invitado ve el porcentaje que hay guardado en el worker: si Facu lo corrige, se manda.
    (0, __TURBOPACK__imported__module__71645__7["useEffect"])(()=>{
        const temporizador = window.setTimeout(()=>{
            parts.forEach((part)=>{
                if (!part.inv) return;
                const huella = `${part.nombre.trim()}|${part.pct}|${work.trim()}|${price}`;
                if (enviado.current[part.inv.id] === huella) return;
                enviado.current[part.inv.id] = huella;
                const id = part.inv.id;
                void (0, __TURBOPACK__imported__module__71081__["_"])(id, {
                    nombre: part.nombre.trim(),
                    pct: Number(part.pct) || 0,
                    trabajo: work.trim(),
                    precio: price
                }).then((nueva)=>{
                    setParts((actual)=>actual.map((fila)=>fila.inv?.id === nueva.id ? {
                                ...fila,
                                inv: {
                                    ...fila.inv,
                                    ...nueva
                                },
                                cambio: true
                            } : fila));
                }).catch(()=>{
                    delete enviado.current[id];
                });
            });
        }, 700);
        return ()=>window.clearTimeout(temporizador);
    }, [
        parts,
        work,
        price
    ]);
    async function invitar(index) {
        const part = parts[index];
        if (!part.nombre.trim()) {
            update(index, {
                error: "Ponele un nombre primero"
            });
            return;
        }
        update(index, {
            creando: true,
            error: undefined
        });
        try {
            const inv = await (0, __TURBOPACK__imported__module__71081__["B"])({
                trabajo: work.trim() || "un trato",
                precio: price || "0",
                moneda: __TURBOPACK__imported__module__15284__7["n"],
                creador: "Facundo",
                persona: {
                    nombre: part.nombre.trim(),
                    pct: Number(part.pct) || 0
                }
            });
            enviado.current[inv.id] = `${part.nombre.trim()}|${part.pct}|${work.trim()}|${price}`;
            update(index, {
                inv,
                creando: false,
                cambio: false
            });
        } catch (problema) {
            update(index, {
                creando: false,
                error: problema instanceof Error ? problema.message : "No pude crear la invitación"
            });
        }
    }
    async function aprobar(index) {
        const inv = parts[index].inv;
        if (!inv) return;
        try {
            const actualizada = await (0, __TURBOPACK__imported__module__71081__["q"])(inv.id, true);
            update(index, {
                inv: {
                    ...inv,
                    ...actualizada
                },
                cambio: false
            });
        } catch (problema) {
            update(index, {
                error: problema instanceof Error ? problema.message : "No pude aprobarla"
            });
        }
    }
    async function anular(index) {
        const inv = parts[index].inv;
        if (!inv) return;
        try {
            await (0, __TURBOPACK__imported__module__71081__["L"])(inv.id);
            delete enviado.current[inv.id];
            update(index, {
                inv: undefined,
                cambio: false
            });
            setAviso("Link anulado");
            window.setTimeout(()=>setAviso(null), 1600);
        } catch (problema) {
            update(index, {
                error: problema instanceof Error ? problema.message : "No pude anular el link"
            });
        }
    }
    function build() {
        if (!(0, __TURBOPACK__imported__module__80246__2["d"])() && !(0, __TURBOPACK__imported__module__80246__2["x"])()) {
            void drawer.show(draftProgram({
                work,
                price,
                parts: parts.map((p)=>({
                        wallet: p.inv?.direccion ?? "",
                        pct: p.pct
                    }))
            }));
            return;
        }
        const split = parts.map((part, index)=>`${part.nombre.trim() || `Colaborador ${index + 1}`} ${part.pct}% (${part.inv?.direccion ?? "sin dirección"})`).join(", ");
        void drawer.run(`Armá el trato: ${work.trim()} por ${price}. Reparto: ${split}. Todavía no está en cadena.`);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
        className: "panel panel-enviar",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("h1", {
                className: "screen-title",
                children: "Enviar"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("p", {
                className: "screen-sub",
                children: "Armás el trato con el precio y el reparto. El cliente paga al contrato y cada colaborador cobra su parte de ahí cuando quiere, sin esperar a que nadie apruebe nada."
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("label", {
                className: "field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                        children: "Trabajo"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("input", {
                        value: work,
                        onChange: (event)=>setWork(event.target.value),
                        placeholder: "Qué trabajo es y para quién"
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("label", {
                className: "field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                        children: "Precio"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                        className: "field-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("input", {
                                inputMode: "decimal",
                                value: price,
                                onChange: (event)=>setPrice(event.target.value.replace(/[^0-9.]/g, "")),
                                placeholder: "0,00"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                                className: "unit",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])(__TURBOPACK__imported__module__43974__["H"], {
                                    size: 16
                                })
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                className: "field",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                        children: "Reparto"
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                        className: "rep-resumen",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                                className: "rep-pct",
                                children: [
                                    total,
                                    "%"
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                                className: "rep-txt",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("div", {
                                        className: "rep-asig",
                                        children: "asignado"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("div", {
                                        className: "rep-t2",
                                        children: Number(price) > 0 ? `${showAmount(Number(price))} TST · ${parts.length} pers.` : `entre ${parts.length} ${parts.length === 1 ? "persona" : "personas"}`
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                                className: "rep-chip",
                                children: "Borrador"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])(SplitBar, {
                        fina: true,
                        partes: parts.map((part)=>({
                                nombre: part.nombre.trim(),
                                pct: Number(part.pct) || 0
                            })),
                        onRepartir: repartir
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("div", {
                        className: "rep-legend",
                        children: parts.map((part, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("b", {
                                        style: {
                                            background: tonos[index % tonos.length]
                                        }
                                    }),
                                    part.nombre.trim() || `Persona ${index + 1}`,
                                    " ",
                                    Number(part.pct) || 0,
                                    "%"
                                ]
                            }, index))
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("div", {
                        className: "rep-personas",
                        children: parts.map((part, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                                className: `rep-persona${index === 0 ? " me" : ""}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                                        className: "rep-ph",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                                                className: "rep-av",
                                                style: {
                                                    background: tonos[index % tonos.length],
                                                    color: textoSobre(tonos[index % tonos.length])
                                                },
                                                children: (part.nombre.trim()[0] ?? "?").toUpperCase()
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                                                className: "rep-datos",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                                                        className: "rep-nm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("input", {
                                                                className: "rep-nombre",
                                                                value: part.nombre,
                                                                onChange: (event)=>update(index, {
                                                                        nombre: event.target.value
                                                                    }),
                                                                placeholder: "Nombre",
                                                                spellCheck: false
                                                            }),
                                                            index === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                                                                className: "rep-vos",
                                                                children: "vos"
                                                            }) : null
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                                                        className: "rep-rol",
                                                        children: [
                                                            index === 0 ? "Admin" : "Colaborador",
                                                            " ·",
                                                            " ",
                                                            "$",
                                                            showAmount((Number(price) || 0) * (Number(part.pct) || 0) / 100)
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("label", {
                                                className: "rep-campo",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("input", {
                                                        inputMode: "numeric",
                                                        value: part.pct,
                                                        "aria-label": `Porcentaje de ${part.nombre.trim() || `la persona ${index + 1}`}`,
                                                        onChange: (event)=>update(index, {
                                                                pct: event.target.value.replace(/[^0-9]/g, "").slice(0, 3)
                                                            })
                                                    }),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                                                        children: "%"
                                                    })
                                                ]
                                            }),
                                            parts.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("button", {
                                                className: "icon-btn",
                                                onClick: ()=>setParts((current)=>current.filter((_, at)=>at !== index)),
                                                "aria-label": "Sacar",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])(Close, {
                                                    size: 16
                                                })
                                            }) : null
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("div", {
                                        className: "part-estado",
                                        children: !part.inv ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("button", {
                                            className: "link-btn",
                                            disabled: part.creando,
                                            onClick: ()=>void invitar(index),
                                            children: part.creando ? "Creando el link…" : "Invitar"
                                        }) : part.inv.estado === "aprobada" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("span", {
                                            className: "chip-estado ok",
                                            children: [
                                                "✓ Aprobada · ",
                                                part.inv.direccion?.slice(0, 5),
                                                "…",
                                                part.inv.direccion?.slice(-4)
                                            ]
                                        }) : part.inv.estado === "cargada" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])(__TURBOPACK__imported__module__43476__7["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                                                    className: "chip-estado listo",
                                                    children: "Cargó su dirección"
                                                }),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("button", {
                                                    className: "link-btn",
                                                    onClick: ()=>void aprobar(index),
                                                    children: "Aprobar"
                                                })
                                            ]
                                        }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                                            className: "chip-estado falta",
                                            children: "Falta que cargue la dirección"
                                        })
                                    }),
                                    part.inv && part.inv.estado !== "aprobada" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                                        className: "part-link",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("button", {
                                                className: "link-btn",
                                                onClick: ()=>{
                                                    void navigator.clipboard.writeText(part.inv?.url ?? "");
                                                    setAviso("Link copiado");
                                                    window.setTimeout(()=>setAviso(null), 1600);
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])(__TURBOPACK__imported__module__34428__["f"], {
                                                        size: 14
                                                    }),
                                                    " Copiar link"
                                                ]
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("a", {
                                                className: "link-btn",
                                                href: (0, __TURBOPACK__imported__module__71081__["A"])(part.inv.url ?? "", part.nombre, work.trim() || "un trato", Number(part.pct) || 0),
                                                target: "_blank",
                                                rel: "noopener",
                                                children: "Mandar por WhatsApp"
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("button", {
                                                className: "link-btn anular",
                                                onClick: ()=>void anular(index),
                                                children: "Anular link"
                                            })
                                        ]
                                    }) : null,
                                    part.cambio ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("p", {
                                        className: "part-aviso",
                                        children: "Cambiaste el porcentaje, aprobalo de nuevo."
                                    }) : null,
                                    part.error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("p", {
                                        className: "login-error",
                                        children: part.error
                                    }) : null
                                ]
                            }, index))
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("div", {
                        className: "parts-foot",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("button", {
                                className: "link-btn",
                                onClick: ()=>setParts((current)=>{
                                        const siguiente = [
                                            ...current,
                                            {
                                                nombre: "",
                                                pct: ""
                                            }
                                        ];
                                        if (current.some((part)=>part.inv)) return siguiente;
                                        const base = Math.floor(100 / siguiente.length);
                                        return siguiente.map((part, at)=>({
                                                ...part,
                                                pct: String(at === siguiente.length - 1 ? 100 - base * (siguiente.length - 1) : base)
                                            }));
                                    }),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])(Plus, {
                                        size: 16
                                    }),
                                    "Sumar"
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("span", {
                                className: total === 100 ? "total ok" : "total",
                                children: total === 100 ? "100%" : total > 100 ? `Sobra ${total - 100}%` : `Falta ${100 - total}%`
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsxs"])("button", {
                className: "primary-btn",
                disabled: !ready,
                onClick: build,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])(__TURBOPACK__imported__module__78291__1["f"], {
                        size: 18
                    }),
                    faltan > 0 ? `Faltan ${faltan} ${faltan === 1 ? "dirección" : "direcciones"}` : "Armar el trato"
                ]
            }),
            aviso ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])("div", {
                className: "toast",
                children: aviso
            }) : null,
            drawer.content || drawer.streaming || drawer.error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__7["jsx"])(SheetView, {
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
var __TURBOPACK__imported__module__43476__10 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__22016__1 = __TURBOPACK__imported__module__22016__;
var __TURBOPACK__imported__module__71645__10 = __TURBOPACK__imported__module__71645__;
var __TURBOPACK__imported__module__13172__2 = __TURBOPACK__imported__module__13172__;
var __TURBOPACK__imported__module__1502__4 = __TURBOPACK__imported__module__1502__;
var __TURBOPACK__imported__module__15284__9 = __TURBOPACK__imported__module__15284__;
"use client";
;
;
;
;
;
;
function Recibir() {
    const cuenta = (0, __TURBOPACK__imported__module__1502__4["z"])();
    const [wallet, setWallet] = (0, __TURBOPACK__imported__module__71645__10["useState"])("");
    const [id, setId] = (0, __TURBOPACK__imported__module__71645__10["useState"])("");
    const [result, setResult] = (0, __TURBOPACK__imported__module__71645__10["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__71645__10["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__71645__10["useState"])(false);
    const address = wallet.trim().toUpperCase() || cuenta?.direccion || "";
    async function read() {
        setResult(null);
        setError("");
        if (!__TURBOPACK__imported__module__13172__2["StrKey"].isValidEd25519PublicKey(address) || !Number.isSafeInteger(Number(id)) || Number(id) < 1) {
            setError("Ingresá un número de entrega y una dirección válida.");
            return;
        }
        setBusy(true);
        try {
            const view = await (0, __TURBOPACK__imported__module__15284__9["L"])(Number(id));
            const claimed = view.status === "Closed" || view.status === "Paid" && view.splits.some((s)=>s.collaborator === address) && await (0, __TURBOPACK__imported__module__15284__9["y"])(view.id, address);
            setResult({
                view,
                address,
                claimed
            });
        } catch  {
            setError("No pude consultar esa entrega.");
        } finally{
            setBusy(false);
        }
    }
    const mine = result?.view.splits.find((s)=>s.collaborator === result.address);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsxs"])("div", {
        className: "panel",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("h1", {
                className: "screen-title",
                children: "Recibir"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("p", {
                className: "screen-sub",
                children: "Consultá lo que te corresponde."
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsxs"])("form", {
                onSubmit: (e)=>{
                    e.preventDefault();
                    void read();
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsxs"])("label", {
                        className: "field",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("span", {
                                children: "Número de entrega"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("input", {
                                value: id,
                                onChange: (e)=>{
                                    setId(e.target.value);
                                    setResult(null);
                                },
                                type: "number",
                                min: 1,
                                step: 1,
                                required: true,
                                disabled: busy
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsxs"])("label", {
                        className: "field",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("span", {
                                children: "Dirección de cuenta"
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("input", {
                                className: "mono",
                                value: wallet,
                                onChange: (e)=>{
                                    setWallet(e.target.value);
                                    setResult(null);
                                },
                                placeholder: cuenta?.direccion ?? "Pegá tu dirección",
                                spellCheck: false,
                                disabled: busy
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("button", {
                        className: "primary-btn",
                        disabled: busy,
                        type: "submit",
                        children: busy ? "Consultando…" : "Ver mi parte"
                    })
                ]
            }),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("p", {
                className: "login-error",
                role: "alert",
                children: error
            }),
            result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsxs"])("section", {
                className: "field",
                "aria-live": "polite",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("strong", {
                        children: result.view.metadata_text || `Entrega #${result.view.id}`
                    }),
                    mine ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsxs"])(__TURBOPACK__imported__module__43476__10["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsxs"])("span", {
                                children: [
                                    mine.pct,
                                    "% · ",
                                    mine.amount_usdc,
                                    " TST"
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("span", {
                                children: result.claimed ? "Tu parte ya fue cobrada." : result.view.status === "Paid" ? "El depósito está confirmado." : result.view.status === "Refunded" ? "El depósito fue devuelto." : "Todavía no hay depósito."
                            })
                        ]
                    }) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])("span", {
                        children: "Esa cuenta no está en el reparto."
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__10["jsx"])(__TURBOPACK__imported__module__22016__1["default"], {
                        className: "link",
                        href: `/proyectos/?entrega=${result.view.id}`,
                        children: mine && !result.claimed && result.view.status === "Paid" && cuenta?.direccion === result.address ? "Ir a cobrar" : "Abrir entrega"
                    })
                ]
            })
        ]
    });
}
var __TURBOPACK__imported__module__1502__5 = __TURBOPACK__imported__module__1502__;
var __TURBOPACK__imported__module__43974__1 = __TURBOPACK__imported__module__43974__;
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
function Shell() {
    const [tab, setTab] = (0, __TURBOPACK__imported__module__71645__["useState"])("inicio");
    // La cuenta se elige una vez y queda en el navegador; sin cuenta, la app no arranca.
    const [cuenta, setCuenta] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    // La puerta se dibuja recién cuando React ya está enganchado: si sale en el HTML estático,
    // el botón se ve pero el toque no hace nada hasta que hidrata (en el celular eso se siente
    // como que el login no responde).
    const [montado, setMontado] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        setCuenta((0, __TURBOPACK__imported__module__1502__5["d"])());
        setMontado(true);
        // La cuenta demo entra sola (components/auto-demo.tsx). Cuando la sesion llega hay que
        // escuchar el cambio: si no, el login se queda abierto encima de una app ya logueada.
        const cambia = ()=>setCuenta((0, __TURBOPACK__imported__module__1502__5["d"])());
        window.addEventListener("trato-cuenta", cambia);
        return ()=>window.removeEventListener("trato-cuenta", cambia);
    }, []);
    const [pending, setPending] = (0, __TURBOPACK__imported__module__71645__["useState"])(null);
    // /?tab=enviar comes from the Proyectos screens' own navbar.
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const t = new URLSearchParams(window.location.search).get("tab");
        if (t === "inicio" || t === "enviar" || t === "recibir") setTab(t);
    }, []);
    // La pestaña del agente esta oculta: el modelo del proxy contestaba datos inventados.
    // El codigo sigue aca y en openclaw/ para cuando vuelva con lecturas deterministas.
    const follow = (0, __TURBOPACK__imported__module__71645__["useCallback"])((_question)=>{}, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
        className: "app" + (tab === "inicio" ? " inicio" : " grad-page"),
        children: [
            tab === "inicio" ? null : /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__73761__["d"], {}),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("main", {
                className: "main",
                children: [
                    tab === "inicio" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
                        className: "hero",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__73761__["d"], {
                                hero: true
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Saldo, {
                                hero: true
                            })
                        ]
                    }) : null,
                    tab === "inicio" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: "acciones",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
                                className: "accion",
                                onClick: ()=>setTab("enviar"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "accion-icon",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__43974__1["Q"], {
                                            size: 21
                                        })
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                        className: "accion-txt",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "accion-titulo",
                                                children: "Enviar"
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "accion-sub",
                                                children: "Crear el trato y repartir el pago"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(ChevronRight, {
                                        size: 18,
                                        className: "accion-go"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("button", {
                                className: "accion",
                                onClick: ()=>setTab("recibir"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "accion-icon",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__43974__1["c"], {
                                            size: 21
                                        })
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                        className: "accion-txt",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "accion-titulo",
                                                children: "Recibir"
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: "accion-sub",
                                                children: "Cobrar tu parte"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(ChevronRight, {
                                        size: 18,
                                        className: "accion-go"
                                    })
                                ]
                            })
                        ]
                    }) : null,
                    tab === "inicio" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(ProyectosStrip, {}) : null,
                    tab === "inicio" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Historial, {}) : null,
                    tab === "enviar" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Enviar, {
                        onFollow: follow
                    }) : null,
                    tab === "recibir" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(Recibir, {}) : null,
                    tab === "agente" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(AgentView, {
                        pending: pending,
                        onConsumed: ()=>setPending(null)
                    }) : null
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__73761__["e"], {
                active: tab,
                onSelect: setTab
            }),
            montado && !cuenta ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__71922__["f"], {
                onPick: setCuenta
            }) : null,
            montado && cuenta ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__68576__["f"], {}) : null
        ]
    });
}
__turbopack_context__.s([
    "default",
    0,
    Shell
], 33204);
})]})(),67034,((__turbopack_context__, module, exports) => {

(function() {
    var e = {
        872: function(e, r) {
            "use strict";
            r.byteLength = byteLength;
            r.toByteArray = toByteArray;
            r.fromByteArray = fromByteArray;
            var t = [];
            var f = [];
            var n = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
            var i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            for(var o = 0, u = i.length; o < u; ++o){
                t[o] = i[o];
                f[i.charCodeAt(o)] = o;
            }
            f["-".charCodeAt(0)] = 62;
            f["_".charCodeAt(0)] = 63;
            function getLens(e) {
                var r = e.length;
                if (r % 4 > 0) {
                    throw new Error("Invalid string. Length must be a multiple of 4");
                }
                var t = e.indexOf("=");
                if (t === -1) t = r;
                var f = t === r ? 0 : 4 - t % 4;
                return [
                    t,
                    f
                ];
            }
            function byteLength(e) {
                var r = getLens(e);
                var t = r[0];
                var f = r[1];
                return (t + f) * 3 / 4 - f;
            }
            function _byteLength(e, r, t) {
                return (r + t) * 3 / 4 - t;
            }
            function toByteArray(e) {
                var r;
                var t = getLens(e);
                var i = t[0];
                var o = t[1];
                var u = new n(_byteLength(e, i, o));
                var a = 0;
                var s = o > 0 ? i - 4 : i;
                var h;
                for(h = 0; h < s; h += 4){
                    r = f[e.charCodeAt(h)] << 18 | f[e.charCodeAt(h + 1)] << 12 | f[e.charCodeAt(h + 2)] << 6 | f[e.charCodeAt(h + 3)];
                    u[a++] = r >> 16 & 255;
                    u[a++] = r >> 8 & 255;
                    u[a++] = r & 255;
                }
                if (o === 2) {
                    r = f[e.charCodeAt(h)] << 2 | f[e.charCodeAt(h + 1)] >> 4;
                    u[a++] = r & 255;
                }
                if (o === 1) {
                    r = f[e.charCodeAt(h)] << 10 | f[e.charCodeAt(h + 1)] << 4 | f[e.charCodeAt(h + 2)] >> 2;
                    u[a++] = r >> 8 & 255;
                    u[a++] = r & 255;
                }
                return u;
            }
            function tripletToBase64(e) {
                return t[e >> 18 & 63] + t[e >> 12 & 63] + t[e >> 6 & 63] + t[e & 63];
            }
            function encodeChunk(e, r, t) {
                var f;
                var n = [];
                for(var i = r; i < t; i += 3){
                    f = (e[i] << 16 & 16711680) + (e[i + 1] << 8 & 65280) + (e[i + 2] & 255);
                    n.push(tripletToBase64(f));
                }
                return n.join("");
            }
            function fromByteArray(e) {
                var r;
                var f = e.length;
                var n = f % 3;
                var i = [];
                var o = 16383;
                for(var u = 0, a = f - n; u < a; u += o){
                    i.push(encodeChunk(e, u, u + o > a ? a : u + o));
                }
                if (n === 1) {
                    r = e[f - 1];
                    i.push(t[r >> 2] + t[r << 4 & 63] + "==");
                } else if (n === 2) {
                    r = (e[f - 2] << 8) + e[f - 1];
                    i.push(t[r >> 10] + t[r >> 4 & 63] + t[r << 2 & 63] + "=");
                }
                return i.join("");
            }
        },
        230: function(e, r, t) {
            "use strict";
            /*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */ var f = t(872);
            var n = t(321);
            var i = typeof Symbol === "function" && typeof Symbol.for === "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
            r.Buffer = Buffer;
            r.SlowBuffer = SlowBuffer;
            r.INSPECT_MAX_BYTES = 50;
            var o = 2147483647;
            r.kMaxLength = o;
            Buffer.TYPED_ARRAY_SUPPORT = typedArraySupport();
            if (!Buffer.TYPED_ARRAY_SUPPORT && typeof console !== "undefined" && typeof console.error === "function") {
                console.error("This browser lacks typed array (Uint8Array) support which is required by " + "`buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
            }
            function typedArraySupport() {
                try {
                    var e = new Uint8Array(1);
                    var r = {
                        foo: function() {
                            return 42;
                        }
                    };
                    Object.setPrototypeOf(r, Uint8Array.prototype);
                    Object.setPrototypeOf(e, r);
                    return e.foo() === 42;
                } catch (e) {
                    return false;
                }
            }
            Object.defineProperty(Buffer.prototype, "parent", {
                enumerable: true,
                get: function() {
                    if (!Buffer.isBuffer(this)) return undefined;
                    return this.buffer;
                }
            });
            Object.defineProperty(Buffer.prototype, "offset", {
                enumerable: true,
                get: function() {
                    if (!Buffer.isBuffer(this)) return undefined;
                    return this.byteOffset;
                }
            });
            function createBuffer(e) {
                if (e > o) {
                    throw new RangeError('The value "' + e + '" is invalid for option "size"');
                }
                var r = new Uint8Array(e);
                Object.setPrototypeOf(r, Buffer.prototype);
                return r;
            }
            function Buffer(e, r, t) {
                if (typeof e === "number") {
                    if (typeof r === "string") {
                        throw new TypeError('The "string" argument must be of type string. Received type number');
                    }
                    return allocUnsafe(e);
                }
                return from(e, r, t);
            }
            Buffer.poolSize = 8192;
            function from(e, r, t) {
                if (typeof e === "string") {
                    return fromString(e, r);
                }
                if (ArrayBuffer.isView(e)) {
                    return fromArrayLike(e);
                }
                if (e == null) {
                    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, " + "or Array-like Object. Received type " + typeof e);
                }
                if (isInstance(e, ArrayBuffer) || e && isInstance(e.buffer, ArrayBuffer)) {
                    return fromArrayBuffer(e, r, t);
                }
                if (typeof SharedArrayBuffer !== "undefined" && (isInstance(e, SharedArrayBuffer) || e && isInstance(e.buffer, SharedArrayBuffer))) {
                    return fromArrayBuffer(e, r, t);
                }
                if (typeof e === "number") {
                    throw new TypeError('The "value" argument must not be of type number. Received type number');
                }
                var f = e.valueOf && e.valueOf();
                if (f != null && f !== e) {
                    return Buffer.from(f, r, t);
                }
                var n = fromObject(e);
                if (n) return n;
                if (typeof Symbol !== "undefined" && Symbol.toPrimitive != null && typeof e[Symbol.toPrimitive] === "function") {
                    return Buffer.from(e[Symbol.toPrimitive]("string"), r, t);
                }
                throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, " + "or Array-like Object. Received type " + typeof e);
            }
            Buffer.from = function(e, r, t) {
                return from(e, r, t);
            };
            Object.setPrototypeOf(Buffer.prototype, Uint8Array.prototype);
            Object.setPrototypeOf(Buffer, Uint8Array);
            function assertSize(e) {
                if (typeof e !== "number") {
                    throw new TypeError('"size" argument must be of type number');
                } else if (e < 0) {
                    throw new RangeError('The value "' + e + '" is invalid for option "size"');
                }
            }
            function alloc(e, r, t) {
                assertSize(e);
                if (e <= 0) {
                    return createBuffer(e);
                }
                if (r !== undefined) {
                    return typeof t === "string" ? createBuffer(e).fill(r, t) : createBuffer(e).fill(r);
                }
                return createBuffer(e);
            }
            Buffer.alloc = function(e, r, t) {
                return alloc(e, r, t);
            };
            function allocUnsafe(e) {
                assertSize(e);
                return createBuffer(e < 0 ? 0 : checked(e) | 0);
            }
            Buffer.allocUnsafe = function(e) {
                return allocUnsafe(e);
            };
            Buffer.allocUnsafeSlow = function(e) {
                return allocUnsafe(e);
            };
            function fromString(e, r) {
                if (typeof r !== "string" || r === "") {
                    r = "utf8";
                }
                if (!Buffer.isEncoding(r)) {
                    throw new TypeError("Unknown encoding: " + r);
                }
                var t = byteLength(e, r) | 0;
                var f = createBuffer(t);
                var n = f.write(e, r);
                if (n !== t) {
                    f = f.slice(0, n);
                }
                return f;
            }
            function fromArrayLike(e) {
                var r = e.length < 0 ? 0 : checked(e.length) | 0;
                var t = createBuffer(r);
                for(var f = 0; f < r; f += 1){
                    t[f] = e[f] & 255;
                }
                return t;
            }
            function fromArrayBuffer(e, r, t) {
                if (r < 0 || e.byteLength < r) {
                    throw new RangeError('"offset" is outside of buffer bounds');
                }
                if (e.byteLength < r + (t || 0)) {
                    throw new RangeError('"length" is outside of buffer bounds');
                }
                var f;
                if (r === undefined && t === undefined) {
                    f = new Uint8Array(e);
                } else if (t === undefined) {
                    f = new Uint8Array(e, r);
                } else {
                    f = new Uint8Array(e, r, t);
                }
                Object.setPrototypeOf(f, Buffer.prototype);
                return f;
            }
            function fromObject(e) {
                if (Buffer.isBuffer(e)) {
                    var r = checked(e.length) | 0;
                    var t = createBuffer(r);
                    if (t.length === 0) {
                        return t;
                    }
                    e.copy(t, 0, 0, r);
                    return t;
                }
                if (e.length !== undefined) {
                    if (typeof e.length !== "number" || numberIsNaN(e.length)) {
                        return createBuffer(0);
                    }
                    return fromArrayLike(e);
                }
                if (e.type === "Buffer" && Array.isArray(e.data)) {
                    return fromArrayLike(e.data);
                }
            }
            function checked(e) {
                if (e >= o) {
                    throw new RangeError("Attempt to allocate Buffer larger than maximum " + "size: 0x" + o.toString(16) + " bytes");
                }
                return e | 0;
            }
            function SlowBuffer(e) {
                if (+e != e) {
                    e = 0;
                }
                return Buffer.alloc(+e);
            }
            Buffer.isBuffer = function isBuffer(e) {
                return e != null && e._isBuffer === true && e !== Buffer.prototype;
            };
            Buffer.compare = function compare(e, r) {
                if (isInstance(e, Uint8Array)) e = Buffer.from(e, e.offset, e.byteLength);
                if (isInstance(r, Uint8Array)) r = Buffer.from(r, r.offset, r.byteLength);
                if (!Buffer.isBuffer(e) || !Buffer.isBuffer(r)) {
                    throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
                }
                if (e === r) return 0;
                var t = e.length;
                var f = r.length;
                for(var n = 0, i = Math.min(t, f); n < i; ++n){
                    if (e[n] !== r[n]) {
                        t = e[n];
                        f = r[n];
                        break;
                    }
                }
                if (t < f) return -1;
                if (f < t) return 1;
                return 0;
            };
            Buffer.isEncoding = function isEncoding(e) {
                switch(String(e).toLowerCase()){
                    case "hex":
                    case "utf8":
                    case "utf-8":
                    case "ascii":
                    case "latin1":
                    case "binary":
                    case "base64":
                    case "ucs2":
                    case "ucs-2":
                    case "utf16le":
                    case "utf-16le":
                        return true;
                    default:
                        return false;
                }
            };
            Buffer.concat = function concat(e, r) {
                if (!Array.isArray(e)) {
                    throw new TypeError('"list" argument must be an Array of Buffers');
                }
                if (e.length === 0) {
                    return Buffer.alloc(0);
                }
                var t;
                if (r === undefined) {
                    r = 0;
                    for(t = 0; t < e.length; ++t){
                        r += e[t].length;
                    }
                }
                var f = Buffer.allocUnsafe(r);
                var n = 0;
                for(t = 0; t < e.length; ++t){
                    var i = e[t];
                    if (isInstance(i, Uint8Array)) {
                        i = Buffer.from(i);
                    }
                    if (!Buffer.isBuffer(i)) {
                        throw new TypeError('"list" argument must be an Array of Buffers');
                    }
                    i.copy(f, n);
                    n += i.length;
                }
                return f;
            };
            function byteLength(e, r) {
                if (Buffer.isBuffer(e)) {
                    return e.length;
                }
                if (ArrayBuffer.isView(e) || isInstance(e, ArrayBuffer)) {
                    return e.byteLength;
                }
                if (typeof e !== "string") {
                    throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. ' + "Received type " + typeof e);
                }
                var t = e.length;
                var f = arguments.length > 2 && arguments[2] === true;
                if (!f && t === 0) return 0;
                var n = false;
                for(;;){
                    switch(r){
                        case "ascii":
                        case "latin1":
                        case "binary":
                            return t;
                        case "utf8":
                        case "utf-8":
                            return utf8ToBytes(e).length;
                        case "ucs2":
                        case "ucs-2":
                        case "utf16le":
                        case "utf-16le":
                            return t * 2;
                        case "hex":
                            return t >>> 1;
                        case "base64":
                            return base64ToBytes(e).length;
                        default:
                            if (n) {
                                return f ? -1 : utf8ToBytes(e).length;
                            }
                            r = ("" + r).toLowerCase();
                            n = true;
                    }
                }
            }
            Buffer.byteLength = byteLength;
            function slowToString(e, r, t) {
                var f = false;
                if (r === undefined || r < 0) {
                    r = 0;
                }
                if (r > this.length) {
                    return "";
                }
                if (t === undefined || t > this.length) {
                    t = this.length;
                }
                if (t <= 0) {
                    return "";
                }
                t >>>= 0;
                r >>>= 0;
                if (t <= r) {
                    return "";
                }
                if (!e) e = "utf8";
                while(true){
                    switch(e){
                        case "hex":
                            return hexSlice(this, r, t);
                        case "utf8":
                        case "utf-8":
                            return utf8Slice(this, r, t);
                        case "ascii":
                            return asciiSlice(this, r, t);
                        case "latin1":
                        case "binary":
                            return latin1Slice(this, r, t);
                        case "base64":
                            return base64Slice(this, r, t);
                        case "ucs2":
                        case "ucs-2":
                        case "utf16le":
                        case "utf-16le":
                            return utf16leSlice(this, r, t);
                        default:
                            if (f) throw new TypeError("Unknown encoding: " + e);
                            e = (e + "").toLowerCase();
                            f = true;
                    }
                }
            }
            Buffer.prototype._isBuffer = true;
            function swap(e, r, t) {
                var f = e[r];
                e[r] = e[t];
                e[t] = f;
            }
            Buffer.prototype.swap16 = function swap16() {
                var e = this.length;
                if (e % 2 !== 0) {
                    throw new RangeError("Buffer size must be a multiple of 16-bits");
                }
                for(var r = 0; r < e; r += 2){
                    swap(this, r, r + 1);
                }
                return this;
            };
            Buffer.prototype.swap32 = function swap32() {
                var e = this.length;
                if (e % 4 !== 0) {
                    throw new RangeError("Buffer size must be a multiple of 32-bits");
                }
                for(var r = 0; r < e; r += 4){
                    swap(this, r, r + 3);
                    swap(this, r + 1, r + 2);
                }
                return this;
            };
            Buffer.prototype.swap64 = function swap64() {
                var e = this.length;
                if (e % 8 !== 0) {
                    throw new RangeError("Buffer size must be a multiple of 64-bits");
                }
                for(var r = 0; r < e; r += 8){
                    swap(this, r, r + 7);
                    swap(this, r + 1, r + 6);
                    swap(this, r + 2, r + 5);
                    swap(this, r + 3, r + 4);
                }
                return this;
            };
            Buffer.prototype.toString = function toString() {
                var e = this.length;
                if (e === 0) return "";
                if (arguments.length === 0) return utf8Slice(this, 0, e);
                return slowToString.apply(this, arguments);
            };
            Buffer.prototype.toLocaleString = Buffer.prototype.toString;
            Buffer.prototype.equals = function equals(e) {
                if (!Buffer.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
                if (this === e) return true;
                return Buffer.compare(this, e) === 0;
            };
            Buffer.prototype.inspect = function inspect() {
                var e = "";
                var t = r.INSPECT_MAX_BYTES;
                e = this.toString("hex", 0, t).replace(/(.{2})/g, "$1 ").trim();
                if (this.length > t) e += " ... ";
                return "<Buffer " + e + ">";
            };
            if (i) {
                Buffer.prototype[i] = Buffer.prototype.inspect;
            }
            Buffer.prototype.compare = function compare(e, r, t, f, n) {
                if (isInstance(e, Uint8Array)) {
                    e = Buffer.from(e, e.offset, e.byteLength);
                }
                if (!Buffer.isBuffer(e)) {
                    throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. ' + "Received type " + typeof e);
                }
                if (r === undefined) {
                    r = 0;
                }
                if (t === undefined) {
                    t = e ? e.length : 0;
                }
                if (f === undefined) {
                    f = 0;
                }
                if (n === undefined) {
                    n = this.length;
                }
                if (r < 0 || t > e.length || f < 0 || n > this.length) {
                    throw new RangeError("out of range index");
                }
                if (f >= n && r >= t) {
                    return 0;
                }
                if (f >= n) {
                    return -1;
                }
                if (r >= t) {
                    return 1;
                }
                r >>>= 0;
                t >>>= 0;
                f >>>= 0;
                n >>>= 0;
                if (this === e) return 0;
                var i = n - f;
                var o = t - r;
                var u = Math.min(i, o);
                var a = this.slice(f, n);
                var s = e.slice(r, t);
                for(var h = 0; h < u; ++h){
                    if (a[h] !== s[h]) {
                        i = a[h];
                        o = s[h];
                        break;
                    }
                }
                if (i < o) return -1;
                if (o < i) return 1;
                return 0;
            };
            function bidirectionalIndexOf(e, r, t, f, n) {
                if (e.length === 0) return -1;
                if (typeof t === "string") {
                    f = t;
                    t = 0;
                } else if (t > 2147483647) {
                    t = 2147483647;
                } else if (t < -2147483648) {
                    t = -2147483648;
                }
                t = +t;
                if (numberIsNaN(t)) {
                    t = n ? 0 : e.length - 1;
                }
                if (t < 0) t = e.length + t;
                if (t >= e.length) {
                    if (n) return -1;
                    else t = e.length - 1;
                } else if (t < 0) {
                    if (n) t = 0;
                    else return -1;
                }
                if (typeof r === "string") {
                    r = Buffer.from(r, f);
                }
                if (Buffer.isBuffer(r)) {
                    if (r.length === 0) {
                        return -1;
                    }
                    return arrayIndexOf(e, r, t, f, n);
                } else if (typeof r === "number") {
                    r = r & 255;
                    if (typeof Uint8Array.prototype.indexOf === "function") {
                        if (n) {
                            return Uint8Array.prototype.indexOf.call(e, r, t);
                        } else {
                            return Uint8Array.prototype.lastIndexOf.call(e, r, t);
                        }
                    }
                    return arrayIndexOf(e, [
                        r
                    ], t, f, n);
                }
                throw new TypeError("val must be string, number or Buffer");
            }
            function arrayIndexOf(e, r, t, f, n) {
                var i = 1;
                var o = e.length;
                var u = r.length;
                if (f !== undefined) {
                    f = String(f).toLowerCase();
                    if (f === "ucs2" || f === "ucs-2" || f === "utf16le" || f === "utf-16le") {
                        if (e.length < 2 || r.length < 2) {
                            return -1;
                        }
                        i = 2;
                        o /= 2;
                        u /= 2;
                        t /= 2;
                    }
                }
                function read(e, r) {
                    if (i === 1) {
                        return e[r];
                    } else {
                        return e.readUInt16BE(r * i);
                    }
                }
                var a;
                if (n) {
                    var s = -1;
                    for(a = t; a < o; a++){
                        if (read(e, a) === read(r, s === -1 ? 0 : a - s)) {
                            if (s === -1) s = a;
                            if (a - s + 1 === u) return s * i;
                        } else {
                            if (s !== -1) a -= a - s;
                            s = -1;
                        }
                    }
                } else {
                    if (t + u > o) t = o - u;
                    for(a = t; a >= 0; a--){
                        var h = true;
                        for(var c = 0; c < u; c++){
                            if (read(e, a + c) !== read(r, c)) {
                                h = false;
                                break;
                            }
                        }
                        if (h) return a;
                    }
                }
                return -1;
            }
            Buffer.prototype.includes = function includes(e, r, t) {
                return this.indexOf(e, r, t) !== -1;
            };
            Buffer.prototype.indexOf = function indexOf(e, r, t) {
                return bidirectionalIndexOf(this, e, r, t, true);
            };
            Buffer.prototype.lastIndexOf = function lastIndexOf(e, r, t) {
                return bidirectionalIndexOf(this, e, r, t, false);
            };
            function hexWrite(e, r, t, f) {
                t = Number(t) || 0;
                var n = e.length - t;
                if (!f) {
                    f = n;
                } else {
                    f = Number(f);
                    if (f > n) {
                        f = n;
                    }
                }
                var i = r.length;
                if (f > i / 2) {
                    f = i / 2;
                }
                for(var o = 0; o < f; ++o){
                    var u = parseInt(r.substr(o * 2, 2), 16);
                    if (numberIsNaN(u)) return o;
                    e[t + o] = u;
                }
                return o;
            }
            function utf8Write(e, r, t, f) {
                return blitBuffer(utf8ToBytes(r, e.length - t), e, t, f);
            }
            function asciiWrite(e, r, t, f) {
                return blitBuffer(asciiToBytes(r), e, t, f);
            }
            function latin1Write(e, r, t, f) {
                return asciiWrite(e, r, t, f);
            }
            function base64Write(e, r, t, f) {
                return blitBuffer(base64ToBytes(r), e, t, f);
            }
            function ucs2Write(e, r, t, f) {
                return blitBuffer(utf16leToBytes(r, e.length - t), e, t, f);
            }
            Buffer.prototype.write = function write(e, r, t, f) {
                if (r === undefined) {
                    f = "utf8";
                    t = this.length;
                    r = 0;
                } else if (t === undefined && typeof r === "string") {
                    f = r;
                    t = this.length;
                    r = 0;
                } else if (isFinite(r)) {
                    r = r >>> 0;
                    if (isFinite(t)) {
                        t = t >>> 0;
                        if (f === undefined) f = "utf8";
                    } else {
                        f = t;
                        t = undefined;
                    }
                } else {
                    throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
                }
                var n = this.length - r;
                if (t === undefined || t > n) t = n;
                if (e.length > 0 && (t < 0 || r < 0) || r > this.length) {
                    throw new RangeError("Attempt to write outside buffer bounds");
                }
                if (!f) f = "utf8";
                var i = false;
                for(;;){
                    switch(f){
                        case "hex":
                            return hexWrite(this, e, r, t);
                        case "utf8":
                        case "utf-8":
                            return utf8Write(this, e, r, t);
                        case "ascii":
                            return asciiWrite(this, e, r, t);
                        case "latin1":
                        case "binary":
                            return latin1Write(this, e, r, t);
                        case "base64":
                            return base64Write(this, e, r, t);
                        case "ucs2":
                        case "ucs-2":
                        case "utf16le":
                        case "utf-16le":
                            return ucs2Write(this, e, r, t);
                        default:
                            if (i) throw new TypeError("Unknown encoding: " + f);
                            f = ("" + f).toLowerCase();
                            i = true;
                    }
                }
            };
            Buffer.prototype.toJSON = function toJSON() {
                return {
                    type: "Buffer",
                    data: Array.prototype.slice.call(this._arr || this, 0)
                };
            };
            function base64Slice(e, r, t) {
                if (r === 0 && t === e.length) {
                    return f.fromByteArray(e);
                } else {
                    return f.fromByteArray(e.slice(r, t));
                }
            }
            function utf8Slice(e, r, t) {
                t = Math.min(e.length, t);
                var f = [];
                var n = r;
                while(n < t){
                    var i = e[n];
                    var o = null;
                    var u = i > 239 ? 4 : i > 223 ? 3 : i > 191 ? 2 : 1;
                    if (n + u <= t) {
                        var a, s, h, c;
                        switch(u){
                            case 1:
                                if (i < 128) {
                                    o = i;
                                }
                                break;
                            case 2:
                                a = e[n + 1];
                                if ((a & 192) === 128) {
                                    c = (i & 31) << 6 | a & 63;
                                    if (c > 127) {
                                        o = c;
                                    }
                                }
                                break;
                            case 3:
                                a = e[n + 1];
                                s = e[n + 2];
                                if ((a & 192) === 128 && (s & 192) === 128) {
                                    c = (i & 15) << 12 | (a & 63) << 6 | s & 63;
                                    if (c > 2047 && (c < 55296 || c > 57343)) {
                                        o = c;
                                    }
                                }
                                break;
                            case 4:
                                a = e[n + 1];
                                s = e[n + 2];
                                h = e[n + 3];
                                if ((a & 192) === 128 && (s & 192) === 128 && (h & 192) === 128) {
                                    c = (i & 15) << 18 | (a & 63) << 12 | (s & 63) << 6 | h & 63;
                                    if (c > 65535 && c < 1114112) {
                                        o = c;
                                    }
                                }
                        }
                    }
                    if (o === null) {
                        o = 65533;
                        u = 1;
                    } else if (o > 65535) {
                        o -= 65536;
                        f.push(o >>> 10 & 1023 | 55296);
                        o = 56320 | o & 1023;
                    }
                    f.push(o);
                    n += u;
                }
                return decodeCodePointsArray(f);
            }
            var u = 4096;
            function decodeCodePointsArray(e) {
                var r = e.length;
                if (r <= u) {
                    return String.fromCharCode.apply(String, e);
                }
                var t = "";
                var f = 0;
                while(f < r){
                    t += String.fromCharCode.apply(String, e.slice(f, f += u));
                }
                return t;
            }
            function asciiSlice(e, r, t) {
                var f = "";
                t = Math.min(e.length, t);
                for(var n = r; n < t; ++n){
                    f += String.fromCharCode(e[n] & 127);
                }
                return f;
            }
            function latin1Slice(e, r, t) {
                var f = "";
                t = Math.min(e.length, t);
                for(var n = r; n < t; ++n){
                    f += String.fromCharCode(e[n]);
                }
                return f;
            }
            function hexSlice(e, r, t) {
                var f = e.length;
                if (!r || r < 0) r = 0;
                if (!t || t < 0 || t > f) t = f;
                var n = "";
                for(var i = r; i < t; ++i){
                    n += s[e[i]];
                }
                return n;
            }
            function utf16leSlice(e, r, t) {
                var f = e.slice(r, t);
                var n = "";
                for(var i = 0; i < f.length; i += 2){
                    n += String.fromCharCode(f[i] + f[i + 1] * 256);
                }
                return n;
            }
            Buffer.prototype.slice = function slice(e, r) {
                var t = this.length;
                e = ~~e;
                r = r === undefined ? t : ~~r;
                if (e < 0) {
                    e += t;
                    if (e < 0) e = 0;
                } else if (e > t) {
                    e = t;
                }
                if (r < 0) {
                    r += t;
                    if (r < 0) r = 0;
                } else if (r > t) {
                    r = t;
                }
                if (r < e) r = e;
                var f = this.subarray(e, r);
                Object.setPrototypeOf(f, Buffer.prototype);
                return f;
            };
            function checkOffset(e, r, t) {
                if (e % 1 !== 0 || e < 0) throw new RangeError("offset is not uint");
                if (e + r > t) throw new RangeError("Trying to access beyond buffer length");
            }
            Buffer.prototype.readUIntLE = function readUIntLE(e, r, t) {
                e = e >>> 0;
                r = r >>> 0;
                if (!t) checkOffset(e, r, this.length);
                var f = this[e];
                var n = 1;
                var i = 0;
                while(++i < r && (n *= 256)){
                    f += this[e + i] * n;
                }
                return f;
            };
            Buffer.prototype.readUIntBE = function readUIntBE(e, r, t) {
                e = e >>> 0;
                r = r >>> 0;
                if (!t) {
                    checkOffset(e, r, this.length);
                }
                var f = this[e + --r];
                var n = 1;
                while(r > 0 && (n *= 256)){
                    f += this[e + --r] * n;
                }
                return f;
            };
            Buffer.prototype.readUInt8 = function readUInt8(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 1, this.length);
                return this[e];
            };
            Buffer.prototype.readUInt16LE = function readUInt16LE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 2, this.length);
                return this[e] | this[e + 1] << 8;
            };
            Buffer.prototype.readUInt16BE = function readUInt16BE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 2, this.length);
                return this[e] << 8 | this[e + 1];
            };
            Buffer.prototype.readUInt32LE = function readUInt32LE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 4, this.length);
                return (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + this[e + 3] * 16777216;
            };
            Buffer.prototype.readUInt32BE = function readUInt32BE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 4, this.length);
                return this[e] * 16777216 + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
            };
            Buffer.prototype.readIntLE = function readIntLE(e, r, t) {
                e = e >>> 0;
                r = r >>> 0;
                if (!t) checkOffset(e, r, this.length);
                var f = this[e];
                var n = 1;
                var i = 0;
                while(++i < r && (n *= 256)){
                    f += this[e + i] * n;
                }
                n *= 128;
                if (f >= n) f -= Math.pow(2, 8 * r);
                return f;
            };
            Buffer.prototype.readIntBE = function readIntBE(e, r, t) {
                e = e >>> 0;
                r = r >>> 0;
                if (!t) checkOffset(e, r, this.length);
                var f = r;
                var n = 1;
                var i = this[e + --f];
                while(f > 0 && (n *= 256)){
                    i += this[e + --f] * n;
                }
                n *= 128;
                if (i >= n) i -= Math.pow(2, 8 * r);
                return i;
            };
            Buffer.prototype.readInt8 = function readInt8(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 1, this.length);
                if (!(this[e] & 128)) return this[e];
                return (255 - this[e] + 1) * -1;
            };
            Buffer.prototype.readInt16LE = function readInt16LE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 2, this.length);
                var t = this[e] | this[e + 1] << 8;
                return t & 32768 ? t | 4294901760 : t;
            };
            Buffer.prototype.readInt16BE = function readInt16BE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 2, this.length);
                var t = this[e + 1] | this[e] << 8;
                return t & 32768 ? t | 4294901760 : t;
            };
            Buffer.prototype.readInt32LE = function readInt32LE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 4, this.length);
                return this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
            };
            Buffer.prototype.readInt32BE = function readInt32BE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 4, this.length);
                return this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
            };
            Buffer.prototype.readFloatLE = function readFloatLE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 4, this.length);
                return n.read(this, e, true, 23, 4);
            };
            Buffer.prototype.readFloatBE = function readFloatBE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 4, this.length);
                return n.read(this, e, false, 23, 4);
            };
            Buffer.prototype.readDoubleLE = function readDoubleLE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 8, this.length);
                return n.read(this, e, true, 52, 8);
            };
            Buffer.prototype.readDoubleBE = function readDoubleBE(e, r) {
                e = e >>> 0;
                if (!r) checkOffset(e, 8, this.length);
                return n.read(this, e, false, 52, 8);
            };
            function checkInt(e, r, t, f, n, i) {
                if (!Buffer.isBuffer(e)) throw new TypeError('"buffer" argument must be a Buffer instance');
                if (r > n || r < i) throw new RangeError('"value" argument is out of bounds');
                if (t + f > e.length) throw new RangeError("Index out of range");
            }
            Buffer.prototype.writeUIntLE = function writeUIntLE(e, r, t, f) {
                e = +e;
                r = r >>> 0;
                t = t >>> 0;
                if (!f) {
                    var n = Math.pow(2, 8 * t) - 1;
                    checkInt(this, e, r, t, n, 0);
                }
                var i = 1;
                var o = 0;
                this[r] = e & 255;
                while(++o < t && (i *= 256)){
                    this[r + o] = e / i & 255;
                }
                return r + t;
            };
            Buffer.prototype.writeUIntBE = function writeUIntBE(e, r, t, f) {
                e = +e;
                r = r >>> 0;
                t = t >>> 0;
                if (!f) {
                    var n = Math.pow(2, 8 * t) - 1;
                    checkInt(this, e, r, t, n, 0);
                }
                var i = t - 1;
                var o = 1;
                this[r + i] = e & 255;
                while(--i >= 0 && (o *= 256)){
                    this[r + i] = e / o & 255;
                }
                return r + t;
            };
            Buffer.prototype.writeUInt8 = function writeUInt8(e, r, t) {
                e = +e;
                r = r >>> 0;
                if (!t) checkInt(this, e, r, 1, 255, 0);
                this[r] = e & 255;
                return r + 1;
            };
            Buffer.prototype.writeUInt16LE = function writeUInt16LE(e, r, t) {
                e = +e;
                r = r >>> 0;
                if (!t) checkInt(this, e, r, 2, 65535, 0);
                this[r] = e & 255;
                this[r + 1] = e >>> 8;
                return r + 2;
            };
            Buffer.prototype.writeUInt16BE = function writeUInt16BE(e, r, t) {
                e = +e;
                r = r >>> 0;
                if (!t) checkInt(this, e, r, 2, 65535, 0);
                this[r] = e >>> 8;
                this[r + 1] = e & 255;
                return r + 2;
            };
            Buffer.prototype.writeUInt32LE = function writeUInt32LE(e, r, t) {
                e = +e;
                r = r >>> 0;
                if (!t) checkInt(this, e, r, 4, 4294967295, 0);
                this[r + 3] = e >>> 24;
                this[r + 2] = e >>> 16;
                this[r + 1] = e >>> 8;
                this[r] = e & 255;
                return r + 4;
            };
            Buffer.prototype.writeUInt32BE = function writeUInt32BE(e, r, t) {
                e = +e;
                r = r >>> 0;
                if (!t) checkInt(this, e, r, 4, 4294967295, 0);
                this[r] = e >>> 24;
                this[r + 1] = e >>> 16;
                this[r + 2] = e >>> 8;
                this[r + 3] = e & 255;
                return r + 4;
            };
            Buffer.prototype.writeIntLE = function writeIntLE(e, r, t, f) {
                e = +e;
                r = r >>> 0;
                if (!f) {
                    var n = Math.pow(2, 8 * t - 1);
                    checkInt(this, e, r, t, n - 1, -n);
                }
                var i = 0;
                var o = 1;
                var u = 0;
                this[r] = e & 255;
                while(++i < t && (o *= 256)){
                    if (e < 0 && u === 0 && this[r + i - 1] !== 0) {
                        u = 1;
                    }
                    this[r + i] = (e / o >> 0) - u & 255;
                }
                return r + t;
            };
            Buffer.prototype.writeIntBE = function writeIntBE(e, r, t, f) {
                e = +e;
                r = r >>> 0;
                if (!f) {
                    var n = Math.pow(2, 8 * t - 1);
                    checkInt(this, e, r, t, n - 1, -n);
                }
                var i = t - 1;
                var o = 1;
                var u = 0;
                this[r + i] = e & 255;
                while(--i >= 0 && (o *= 256)){
                    if (e < 0 && u === 0 && this[r + i + 1] !== 0) {
                        u = 1;
                    }
                    this[r + i] = (e / o >> 0) - u & 255;
                }
                return r + t;
            };
            Buffer.prototype.writeInt8 = function writeInt8(e, r, t) {
                e = +e;
                r = r >>> 0;
                if (!t) checkInt(this, e, r, 1, 127, -128);
                if (e < 0) e = 255 + e + 1;
                this[r] = e & 255;
                return r + 1;
            };
            Buffer.prototype.writeInt16LE = function writeInt16LE(e, r, t) {
                e = +e;
                r = r >>> 0;
                if (!t) checkInt(this, e, r, 2, 32767, -32768);
                this[r] = e & 255;
                this[r + 1] = e >>> 8;
                return r + 2;
            };
            Buffer.prototype.writeInt16BE = function writeInt16BE(e, r, t) {
                e = +e;
                r = r >>> 0;
                if (!t) checkInt(this, e, r, 2, 32767, -32768);
                this[r] = e >>> 8;
                this[r + 1] = e & 255;
                return r + 2;
            };
            Buffer.prototype.writeInt32LE = function writeInt32LE(e, r, t) {
                e = +e;
                r = r >>> 0;
                if (!t) checkInt(this, e, r, 4, 2147483647, -2147483648);
                this[r] = e & 255;
                this[r + 1] = e >>> 8;
                this[r + 2] = e >>> 16;
                this[r + 3] = e >>> 24;
                return r + 4;
            };
            Buffer.prototype.writeInt32BE = function writeInt32BE(e, r, t) {
                e = +e;
                r = r >>> 0;
                if (!t) checkInt(this, e, r, 4, 2147483647, -2147483648);
                if (e < 0) e = 4294967295 + e + 1;
                this[r] = e >>> 24;
                this[r + 1] = e >>> 16;
                this[r + 2] = e >>> 8;
                this[r + 3] = e & 255;
                return r + 4;
            };
            function checkIEEE754(e, r, t, f, n, i) {
                if (t + f > e.length) throw new RangeError("Index out of range");
                if (t < 0) throw new RangeError("Index out of range");
            }
            function writeFloat(e, r, t, f, i) {
                r = +r;
                t = t >>> 0;
                if (!i) {
                    checkIEEE754(e, r, t, 4, 34028234663852886e22, -34028234663852886e22);
                }
                n.write(e, r, t, f, 23, 4);
                return t + 4;
            }
            Buffer.prototype.writeFloatLE = function writeFloatLE(e, r, t) {
                return writeFloat(this, e, r, true, t);
            };
            Buffer.prototype.writeFloatBE = function writeFloatBE(e, r, t) {
                return writeFloat(this, e, r, false, t);
            };
            function writeDouble(e, r, t, f, i) {
                r = +r;
                t = t >>> 0;
                if (!i) {
                    checkIEEE754(e, r, t, 8, 17976931348623157e292, -17976931348623157e292);
                }
                n.write(e, r, t, f, 52, 8);
                return t + 8;
            }
            Buffer.prototype.writeDoubleLE = function writeDoubleLE(e, r, t) {
                return writeDouble(this, e, r, true, t);
            };
            Buffer.prototype.writeDoubleBE = function writeDoubleBE(e, r, t) {
                return writeDouble(this, e, r, false, t);
            };
            Buffer.prototype.copy = function copy(e, r, t, f) {
                if (!Buffer.isBuffer(e)) throw new TypeError("argument should be a Buffer");
                if (!t) t = 0;
                if (!f && f !== 0) f = this.length;
                if (r >= e.length) r = e.length;
                if (!r) r = 0;
                if (f > 0 && f < t) f = t;
                if (f === t) return 0;
                if (e.length === 0 || this.length === 0) return 0;
                if (r < 0) {
                    throw new RangeError("targetStart out of bounds");
                }
                if (t < 0 || t >= this.length) throw new RangeError("Index out of range");
                if (f < 0) throw new RangeError("sourceEnd out of bounds");
                if (f > this.length) f = this.length;
                if (e.length - r < f - t) {
                    f = e.length - r + t;
                }
                var n = f - t;
                if (this === e && typeof Uint8Array.prototype.copyWithin === "function") {
                    this.copyWithin(r, t, f);
                } else if (this === e && t < r && r < f) {
                    for(var i = n - 1; i >= 0; --i){
                        e[i + r] = this[i + t];
                    }
                } else {
                    Uint8Array.prototype.set.call(e, this.subarray(t, f), r);
                }
                return n;
            };
            Buffer.prototype.fill = function fill(e, r, t, f) {
                if (typeof e === "string") {
                    if (typeof r === "string") {
                        f = r;
                        r = 0;
                        t = this.length;
                    } else if (typeof t === "string") {
                        f = t;
                        t = this.length;
                    }
                    if (f !== undefined && typeof f !== "string") {
                        throw new TypeError("encoding must be a string");
                    }
                    if (typeof f === "string" && !Buffer.isEncoding(f)) {
                        throw new TypeError("Unknown encoding: " + f);
                    }
                    if (e.length === 1) {
                        var n = e.charCodeAt(0);
                        if (f === "utf8" && n < 128 || f === "latin1") {
                            e = n;
                        }
                    }
                } else if (typeof e === "number") {
                    e = e & 255;
                } else if (typeof e === "boolean") {
                    e = Number(e);
                }
                if (r < 0 || this.length < r || this.length < t) {
                    throw new RangeError("Out of range index");
                }
                if (t <= r) {
                    return this;
                }
                r = r >>> 0;
                t = t === undefined ? this.length : t >>> 0;
                if (!e) e = 0;
                var i;
                if (typeof e === "number") {
                    for(i = r; i < t; ++i){
                        this[i] = e;
                    }
                } else {
                    var o = Buffer.isBuffer(e) ? e : Buffer.from(e, f);
                    var u = o.length;
                    if (u === 0) {
                        throw new TypeError('The value "' + e + '" is invalid for argument "value"');
                    }
                    for(i = 0; i < t - r; ++i){
                        this[i + r] = o[i % u];
                    }
                }
                return this;
            };
            var a = /[^+/0-9A-Za-z-_]/g;
            function base64clean(e) {
                e = e.split("=")[0];
                e = e.trim().replace(a, "");
                if (e.length < 2) return "";
                while(e.length % 4 !== 0){
                    e = e + "=";
                }
                return e;
            }
            function utf8ToBytes(e, r) {
                r = r || Infinity;
                var t;
                var f = e.length;
                var n = null;
                var i = [];
                for(var o = 0; o < f; ++o){
                    t = e.charCodeAt(o);
                    if (t > 55295 && t < 57344) {
                        if (!n) {
                            if (t > 56319) {
                                if ((r -= 3) > -1) i.push(239, 191, 189);
                                continue;
                            } else if (o + 1 === f) {
                                if ((r -= 3) > -1) i.push(239, 191, 189);
                                continue;
                            }
                            n = t;
                            continue;
                        }
                        if (t < 56320) {
                            if ((r -= 3) > -1) i.push(239, 191, 189);
                            n = t;
                            continue;
                        }
                        t = (n - 55296 << 10 | t - 56320) + 65536;
                    } else if (n) {
                        if ((r -= 3) > -1) i.push(239, 191, 189);
                    }
                    n = null;
                    if (t < 128) {
                        if ((r -= 1) < 0) break;
                        i.push(t);
                    } else if (t < 2048) {
                        if ((r -= 2) < 0) break;
                        i.push(t >> 6 | 192, t & 63 | 128);
                    } else if (t < 65536) {
                        if ((r -= 3) < 0) break;
                        i.push(t >> 12 | 224, t >> 6 & 63 | 128, t & 63 | 128);
                    } else if (t < 1114112) {
                        if ((r -= 4) < 0) break;
                        i.push(t >> 18 | 240, t >> 12 & 63 | 128, t >> 6 & 63 | 128, t & 63 | 128);
                    } else {
                        throw new Error("Invalid code point");
                    }
                }
                return i;
            }
            function asciiToBytes(e) {
                var r = [];
                for(var t = 0; t < e.length; ++t){
                    r.push(e.charCodeAt(t) & 255);
                }
                return r;
            }
            function utf16leToBytes(e, r) {
                var t, f, n;
                var i = [];
                for(var o = 0; o < e.length; ++o){
                    if ((r -= 2) < 0) break;
                    t = e.charCodeAt(o);
                    f = t >> 8;
                    n = t % 256;
                    i.push(n);
                    i.push(f);
                }
                return i;
            }
            function base64ToBytes(e) {
                return f.toByteArray(base64clean(e));
            }
            function blitBuffer(e, r, t, f) {
                for(var n = 0; n < f; ++n){
                    if (n + t >= r.length || n >= e.length) break;
                    r[n + t] = e[n];
                }
                return n;
            }
            function isInstance(e, r) {
                return e instanceof r || e != null && e.constructor != null && e.constructor.name != null && e.constructor.name === r.name;
            }
            function numberIsNaN(e) {
                return e !== e;
            }
            var s = function() {
                var e = "0123456789abcdef";
                var r = new Array(256);
                for(var t = 0; t < 16; ++t){
                    var f = t * 16;
                    for(var n = 0; n < 16; ++n){
                        r[f + n] = e[t] + e[n];
                    }
                }
                return r;
            }();
        },
        321: function(e, r) {
            /*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */ r.read = function(e, r, t, f, n) {
                var i, o;
                var u = n * 8 - f - 1;
                var a = (1 << u) - 1;
                var s = a >> 1;
                var h = -7;
                var c = t ? n - 1 : 0;
                var l = t ? -1 : 1;
                var p = e[r + c];
                c += l;
                i = p & (1 << -h) - 1;
                p >>= -h;
                h += u;
                for(; h > 0; i = i * 256 + e[r + c], c += l, h -= 8){}
                o = i & (1 << -h) - 1;
                i >>= -h;
                h += f;
                for(; h > 0; o = o * 256 + e[r + c], c += l, h -= 8){}
                if (i === 0) {
                    i = 1 - s;
                } else if (i === a) {
                    return o ? NaN : (p ? -1 : 1) * Infinity;
                } else {
                    o = o + Math.pow(2, f);
                    i = i - s;
                }
                return (p ? -1 : 1) * o * Math.pow(2, i - f);
            };
            r.write = function(e, r, t, f, n, i) {
                var o, u, a;
                var s = i * 8 - n - 1;
                var h = (1 << s) - 1;
                var c = h >> 1;
                var l = n === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
                var p = f ? 0 : i - 1;
                var y = f ? 1 : -1;
                var g = r < 0 || r === 0 && 1 / r < 0 ? 1 : 0;
                r = Math.abs(r);
                if (isNaN(r) || r === Infinity) {
                    u = isNaN(r) ? 1 : 0;
                    o = h;
                } else {
                    o = Math.floor(Math.log(r) / Math.LN2);
                    if (r * (a = Math.pow(2, -o)) < 1) {
                        o--;
                        a *= 2;
                    }
                    if (o + c >= 1) {
                        r += l / a;
                    } else {
                        r += l * Math.pow(2, 1 - c);
                    }
                    if (r * a >= 2) {
                        o++;
                        a /= 2;
                    }
                    if (o + c >= h) {
                        u = 0;
                        o = h;
                    } else if (o + c >= 1) {
                        u = (r * a - 1) * Math.pow(2, n);
                        o = o + c;
                    } else {
                        u = r * Math.pow(2, c - 1) * Math.pow(2, n);
                        o = 0;
                    }
                }
                for(; n >= 8; e[t + p] = u & 255, p += y, u /= 256, n -= 8){}
                o = o << n | u;
                s += n;
                for(; s > 0; e[t + p] = o & 255, p += y, o /= 256, s -= 8){}
                e[t + p - y] |= g * 128;
            };
        }
    };
    var r = {};
    function __nccwpck_require__(t) {
        var f = r[t];
        if (f !== undefined) {
            return f.exports;
        }
        var n = r[t] = {
            exports: {}
        };
        var i = true;
        try {
            e[t](n, n.exports, __nccwpck_require__);
            i = false;
        } finally{
            if (i) delete r[t];
        }
        return n.exports;
    }
    if (typeof __nccwpck_require__ !== "undefined") __nccwpck_require__.ab = ("TURBOPACK compile-time value", "/ROOT/node_modules/next/dist/compiled/buffer") + "/";
    var t = __nccwpck_require__(230);
    module.exports = t;
})();
}),18519,((__turbopack_context__, module, exports) => {

/*!
 * URI.js - Mutating URLs
 * IPv6 Support
 *
 * Version: 1.19.11
 *
 * Author: Rodney Rehm
 * Web: http://medialize.github.io/URI.js/
 *
 * Licensed under
 *   MIT License http://www.opensource.org/licenses/mit-license
 *
 */ (function(root, factory) {
    'use strict';
    // https://github.com/umdjs/umd/blob/master/returnExports.js
    if (("TURBOPACK compile-time value", "object") === 'object' && module.exports) {
        // Node
        module.exports = factory();
    } else if (typeof define === 'function' && define.amd) {
        // AMD. Register as an anonymous module.
        ((r)=>r !== undefined && __turbopack_context__.v(r))(factory(__turbopack_context__.r, exports, module));
    } else {
        // Browser globals (root is window)
        root.IPv6 = factory(root);
    }
})(/*TURBOPACK member replacement*/ __turbopack_context__.e, function(root) {
    'use strict';
    /*
  var _in = "fe80:0000:0000:0000:0204:61ff:fe9d:f156";
  var _out = IPv6.best(_in);
  var _expected = "fe80::204:61ff:fe9d:f156";

  console.log(_in, _out, _expected, _out === _expected);
  */ // save current IPv6 variable, if any
    var _IPv6 = root && root.IPv6;
    function bestPresentation(address) {
        // based on:
        // Javascript to test an IPv6 address for proper format, and to
        // present the "best text representation" according to IETF Draft RFC at
        // http://tools.ietf.org/html/draft-ietf-6man-text-addr-representation-04
        // 8 Feb 2010 Rich Brown, Dartware, LLC
        // Please feel free to use this code as long as you provide a link to
        // http://www.intermapper.com
        // http://intermapper.com/support/tools/IPV6-Validator.aspx
        // http://download.dartware.com/thirdparty/ipv6validator.js
        var _address = address.toLowerCase();
        var segments = _address.split(':');
        var length = segments.length;
        var total = 8;
        // trim colons (:: or ::a:b:c… or …a:b:c::)
        if (segments[0] === '' && segments[1] === '' && segments[2] === '') {
            // must have been ::
            // remove first two items
            segments.shift();
            segments.shift();
        } else if (segments[0] === '' && segments[1] === '') {
            // must have been ::xxxx
            // remove the first item
            segments.shift();
        } else if (segments[length - 1] === '' && segments[length - 2] === '') {
            // must have been xxxx::
            segments.pop();
        }
        length = segments.length;
        // adjust total segments for IPv4 trailer
        if (segments[length - 1].indexOf('.') !== -1) {
            // found a "." which means IPv4
            total = 7;
        }
        // fill empty segments them with "0000"
        var pos;
        for(pos = 0; pos < length; pos++){
            if (segments[pos] === '') {
                break;
            }
        }
        if (pos < total) {
            segments.splice(pos, 1, '0000');
            while(segments.length < total){
                segments.splice(pos, 0, '0000');
            }
        }
        // strip leading zeros
        var _segments;
        for(var i = 0; i < total; i++){
            _segments = segments[i].split('');
            for(var j = 0; j < 3; j++){
                if (_segments[0] === '0' && _segments.length > 1) {
                    _segments.splice(0, 1);
                } else {
                    break;
                }
            }
            segments[i] = _segments.join('');
        }
        // find longest sequence of zeroes and coalesce them into one segment
        var best = -1;
        var _best = 0;
        var _current = 0;
        var current = -1;
        var inzeroes = false;
        // i; already declared
        for(i = 0; i < total; i++){
            if (inzeroes) {
                if (segments[i] === '0') {
                    _current += 1;
                } else {
                    inzeroes = false;
                    if (_current > _best) {
                        best = current;
                        _best = _current;
                    }
                }
            } else {
                if (segments[i] === '0') {
                    inzeroes = true;
                    current = i;
                    _current = 1;
                }
            }
        }
        if (_current > _best) {
            best = current;
            _best = _current;
        }
        if (_best > 1) {
            segments.splice(best, _best, '');
        }
        length = segments.length;
        // assemble remaining segments
        var result = '';
        if (segments[0] === '') {
            result = ':';
        }
        for(i = 0; i < length; i++){
            result += segments[i];
            if (i === length - 1) {
                break;
            }
            result += ':';
        }
        if (segments[length - 1] === '') {
            result += ':';
        }
        return result;
    }
    function noConflict() {
        /*jshint validthis: true */ if (root.IPv6 === this) {
            root.IPv6 = _IPv6;
        }
        return this;
    }
    return {
        best: bestPresentation,
        noConflict: noConflict
    };
});
}),49500,((__turbopack_context__, module, exports) => {

/*!
 * URI.js - Mutating URLs
 * Second Level Domain (SLD) Support
 *
 * Version: 1.19.11
 *
 * Author: Rodney Rehm
 * Web: http://medialize.github.io/URI.js/
 *
 * Licensed under
 *   MIT License http://www.opensource.org/licenses/mit-license
 *
 */ (function(root, factory) {
    'use strict';
    // https://github.com/umdjs/umd/blob/master/returnExports.js
    if (("TURBOPACK compile-time value", "object") === 'object' && module.exports) {
        // Node
        module.exports = factory();
    } else if (typeof define === 'function' && define.amd) {
        // AMD. Register as an anonymous module.
        ((r)=>r !== undefined && __turbopack_context__.v(r))(factory(__turbopack_context__.r, exports, module));
    } else {
        // Browser globals (root is window)
        root.SecondLevelDomains = factory(root);
    }
})(/*TURBOPACK member replacement*/ __turbopack_context__.e, function(root) {
    'use strict';
    // save current SecondLevelDomains variable, if any
    var _SecondLevelDomains = root && root.SecondLevelDomains;
    var SLD = {
        // list of known Second Level Domains
        // converted list of SLDs from https://github.com/gavingmiller/second-level-domains
        // ----
        // publicsuffix.org is more current and actually used by a couple of browsers internally.
        // downside is it also contains domains like "dyndns.org" - which is fine for the security
        // issues browser have to deal with (SOP for cookies, etc) - but is way overboard for URI.js
        // ----
        list: {
            'ac': ' com gov mil net org ',
            'ae': ' ac co gov mil name net org pro sch ',
            'af': ' com edu gov net org ',
            'al': ' com edu gov mil net org ',
            'ao': ' co ed gv it og pb ',
            'ar': ' com edu gob gov int mil net org tur ',
            'at': ' ac co gv or ',
            'au': ' asn com csiro edu gov id net org ',
            'ba': ' co com edu gov mil net org rs unbi unmo unsa untz unze ',
            'bb': ' biz co com edu gov info net org store tv ',
            'bh': ' biz cc com edu gov info net org ',
            'bn': ' com edu gov net org ',
            'bo': ' com edu gob gov int mil net org tv ',
            'br': ' adm adv agr am arq art ato b bio blog bmd cim cng cnt com coop ecn edu eng esp etc eti far flog fm fnd fot fst g12 ggf gov imb ind inf jor jus lel mat med mil mus net nom not ntr odo org ppg pro psc psi qsl rec slg srv tmp trd tur tv vet vlog wiki zlg ',
            'bs': ' com edu gov net org ',
            'bz': ' du et om ov rg ',
            'ca': ' ab bc mb nb nf nl ns nt nu on pe qc sk yk ',
            'ck': ' biz co edu gen gov info net org ',
            'cn': ' ac ah bj com cq edu fj gd gov gs gx gz ha hb he hi hl hn jl js jx ln mil net nm nx org qh sc sd sh sn sx tj tw xj xz yn zj ',
            'co': ' com edu gov mil net nom org ',
            'cr': ' ac c co ed fi go or sa ',
            'cy': ' ac biz com ekloges gov ltd name net org parliament press pro tm ',
            'do': ' art com edu gob gov mil net org sld web ',
            'dz': ' art asso com edu gov net org pol ',
            'ec': ' com edu fin gov info med mil net org pro ',
            'eg': ' com edu eun gov mil name net org sci ',
            'er': ' com edu gov ind mil net org rochest w ',
            'es': ' com edu gob nom org ',
            'et': ' biz com edu gov info name net org ',
            'fj': ' ac biz com info mil name net org pro ',
            'fk': ' ac co gov net nom org ',
            'fr': ' asso com f gouv nom prd presse tm ',
            'gg': ' co net org ',
            'gh': ' com edu gov mil org ',
            'gn': ' ac com gov net org ',
            'gr': ' com edu gov mil net org ',
            'gt': ' com edu gob ind mil net org ',
            'gu': ' com edu gov net org ',
            'hk': ' com edu gov idv net org ',
            'hu': ' 2000 agrar bolt casino city co erotica erotika film forum games hotel info ingatlan jogasz konyvelo lakas media news org priv reklam sex shop sport suli szex tm tozsde utazas video ',
            'id': ' ac co go mil net or sch web ',
            'il': ' ac co gov idf k12 muni net org ',
            'in': ' ac co edu ernet firm gen gov i ind mil net nic org res ',
            'iq': ' com edu gov i mil net org ',
            'ir': ' ac co dnssec gov i id net org sch ',
            'it': ' edu gov ',
            'je': ' co net org ',
            'jo': ' com edu gov mil name net org sch ',
            'jp': ' ac ad co ed go gr lg ne or ',
            'ke': ' ac co go info me mobi ne or sc ',
            'kh': ' com edu gov mil net org per ',
            'ki': ' biz com de edu gov info mob net org tel ',
            'km': ' asso com coop edu gouv k medecin mil nom notaires pharmaciens presse tm veterinaire ',
            'kn': ' edu gov net org ',
            'kr': ' ac busan chungbuk chungnam co daegu daejeon es gangwon go gwangju gyeongbuk gyeonggi gyeongnam hs incheon jeju jeonbuk jeonnam k kg mil ms ne or pe re sc seoul ulsan ',
            'kw': ' com edu gov net org ',
            'ky': ' com edu gov net org ',
            'kz': ' com edu gov mil net org ',
            'lb': ' com edu gov net org ',
            'lk': ' assn com edu gov grp hotel int ltd net ngo org sch soc web ',
            'lr': ' com edu gov net org ',
            'lv': ' asn com conf edu gov id mil net org ',
            'ly': ' com edu gov id med net org plc sch ',
            'ma': ' ac co gov m net org press ',
            'mc': ' asso tm ',
            'me': ' ac co edu gov its net org priv ',
            'mg': ' com edu gov mil nom org prd tm ',
            'mk': ' com edu gov inf name net org pro ',
            'ml': ' com edu gov net org presse ',
            'mn': ' edu gov org ',
            'mo': ' com edu gov net org ',
            'mt': ' com edu gov net org ',
            'mv': ' aero biz com coop edu gov info int mil museum name net org pro ',
            'mw': ' ac co com coop edu gov int museum net org ',
            'mx': ' com edu gob net org ',
            'my': ' com edu gov mil name net org sch ',
            'nf': ' arts com firm info net other per rec store web ',
            'ng': ' biz com edu gov mil mobi name net org sch ',
            'ni': ' ac co com edu gob mil net nom org ',
            'np': ' com edu gov mil net org ',
            'nr': ' biz com edu gov info net org ',
            'om': ' ac biz co com edu gov med mil museum net org pro sch ',
            'pe': ' com edu gob mil net nom org sld ',
            'ph': ' com edu gov i mil net ngo org ',
            'pk': ' biz com edu fam gob gok gon gop gos gov net org web ',
            'pl': ' art bialystok biz com edu gda gdansk gorzow gov info katowice krakow lodz lublin mil net ngo olsztyn org poznan pwr radom slupsk szczecin torun warszawa waw wroc wroclaw zgora ',
            'pr': ' ac biz com edu est gov info isla name net org pro prof ',
            'ps': ' com edu gov net org plo sec ',
            'pw': ' belau co ed go ne or ',
            'ro': ' arts com firm info nom nt org rec store tm www ',
            'rs': ' ac co edu gov in org ',
            'sb': ' com edu gov net org ',
            'sc': ' com edu gov net org ',
            'sh': ' co com edu gov net nom org ',
            'sl': ' com edu gov net org ',
            'st': ' co com consulado edu embaixada gov mil net org principe saotome store ',
            'sv': ' com edu gob org red ',
            'sz': ' ac co org ',
            'tr': ' av bbs bel biz com dr edu gen gov info k12 name net org pol tel tsk tv web ',
            'tt': ' aero biz cat co com coop edu gov info int jobs mil mobi museum name net org pro tel travel ',
            'tw': ' club com ebiz edu game gov idv mil net org ',
            'mu': ' ac co com gov net or org ',
            'mz': ' ac co edu gov org ',
            'na': ' co com ',
            'nz': ' ac co cri geek gen govt health iwi maori mil net org parliament school ',
            'pa': ' abo ac com edu gob ing med net nom org sld ',
            'pt': ' com edu gov int net nome org publ ',
            'py': ' com edu gov mil net org ',
            'qa': ' com edu gov mil net org ',
            're': ' asso com nom ',
            'ru': ' ac adygeya altai amur arkhangelsk astrakhan bashkiria belgorod bir bryansk buryatia cbg chel chelyabinsk chita chukotka chuvashia com dagestan e-burg edu gov grozny int irkutsk ivanovo izhevsk jar joshkar-ola kalmykia kaluga kamchatka karelia kazan kchr kemerovo khabarovsk khakassia khv kirov koenig komi kostroma kranoyarsk kuban kurgan kursk lipetsk magadan mari mari-el marine mil mordovia mosreg msk murmansk nalchik net nnov nov novosibirsk nsk omsk orenburg org oryol penza perm pp pskov ptz rnd ryazan sakhalin samara saratov simbirsk smolensk spb stavropol stv surgut tambov tatarstan tom tomsk tsaritsyn tsk tula tuva tver tyumen udm udmurtia ulan-ude vladikavkaz vladimir vladivostok volgograd vologda voronezh vrn vyatka yakutia yamal yekaterinburg yuzhno-sakhalinsk ',
            'rw': ' ac co com edu gouv gov int mil net ',
            'sa': ' com edu gov med net org pub sch ',
            'sd': ' com edu gov info med net org tv ',
            'se': ' a ac b bd c d e f g h i k l m n o org p parti pp press r s t tm u w x y z ',
            'sg': ' com edu gov idn net org per ',
            'sn': ' art com edu gouv org perso univ ',
            'sy': ' com edu gov mil net news org ',
            'th': ' ac co go in mi net or ',
            'tj': ' ac biz co com edu go gov info int mil name net nic org test web ',
            'tn': ' agrinet com defense edunet ens fin gov ind info intl mincom nat net org perso rnrt rns rnu tourism ',
            'tz': ' ac co go ne or ',
            'ua': ' biz cherkassy chernigov chernovtsy ck cn co com crimea cv dn dnepropetrovsk donetsk dp edu gov if in ivano-frankivsk kh kharkov kherson khmelnitskiy kiev kirovograd km kr ks kv lg lugansk lutsk lviv me mk net nikolaev od odessa org pl poltava pp rovno rv sebastopol sumy te ternopil uzhgorod vinnica vn zaporizhzhe zhitomir zp zt ',
            'ug': ' ac co go ne or org sc ',
            'uk': ' ac bl british-library co cym gov govt icnet jet lea ltd me mil mod national-library-scotland nel net nhs nic nls org orgn parliament plc police sch scot soc ',
            'us': ' dni fed isa kids nsn ',
            'uy': ' com edu gub mil net org ',
            've': ' co com edu gob info mil net org web ',
            'vi': ' co com k12 net org ',
            'vn': ' ac biz com edu gov health info int name net org pro ',
            'ye': ' co com gov ltd me net org plc ',
            'yu': ' ac co edu gov org ',
            'za': ' ac agric alt bourse city co cybernet db edu gov grondar iaccess imt inca landesign law mil net ngo nis nom olivetti org pix school tm web ',
            'zm': ' ac co com edu gov net org sch ',
            // https://en.wikipedia.org/wiki/CentralNic#Second-level_domains
            'com': 'ar br cn de eu gb gr hu jpn kr no qc ru sa se uk us uy za ',
            'net': 'gb jp se uk ',
            'org': 'ae',
            'de': 'com '
        },
        // gorhill 2013-10-25: Using indexOf() instead Regexp(). Significant boost
        // in both performance and memory footprint. No initialization required.
        // http://jsperf.com/uri-js-sld-regex-vs-binary-search/4
        // Following methods use lastIndexOf() rather than array.split() in order
        // to avoid any memory allocations.
        has: function(domain) {
            var tldOffset = domain.lastIndexOf('.');
            if (tldOffset <= 0 || tldOffset >= domain.length - 1) {
                return false;
            }
            var sldOffset = domain.lastIndexOf('.', tldOffset - 1);
            if (sldOffset <= 0 || sldOffset >= tldOffset - 1) {
                return false;
            }
            var sldList = SLD.list[domain.slice(tldOffset + 1)];
            if (!sldList) {
                return false;
            }
            return sldList.indexOf(' ' + domain.slice(sldOffset + 1, tldOffset) + ' ') >= 0;
        },
        is: function(domain) {
            var tldOffset = domain.lastIndexOf('.');
            if (tldOffset <= 0 || tldOffset >= domain.length - 1) {
                return false;
            }
            var sldOffset = domain.lastIndexOf('.', tldOffset - 1);
            if (sldOffset >= 0) {
                return false;
            }
            var sldList = SLD.list[domain.slice(tldOffset + 1)];
            if (!sldList) {
                return false;
            }
            return sldList.indexOf(' ' + domain.slice(0, tldOffset) + ' ') >= 0;
        },
        get: function(domain) {
            var tldOffset = domain.lastIndexOf('.');
            if (tldOffset <= 0 || tldOffset >= domain.length - 1) {
                return null;
            }
            var sldOffset = domain.lastIndexOf('.', tldOffset - 1);
            if (sldOffset <= 0 || sldOffset >= tldOffset - 1) {
                return null;
            }
            var sldList = SLD.list[domain.slice(tldOffset + 1)];
            if (!sldList) {
                return null;
            }
            if (sldList.indexOf(' ' + domain.slice(sldOffset + 1, tldOffset) + ' ') < 0) {
                return null;
            }
            return domain.slice(sldOffset + 1);
        },
        noConflict: function() {
            if (root.SecondLevelDomains === this) {
                root.SecondLevelDomains = _SecondLevelDomains;
            }
            return this;
        }
    };
    return SLD;
});
}),8829,((__turbopack_context__, module, exports) => {

/*!
 * URI.js - Mutating URLs
 *
 * Version: 1.19.11
 *
 * Author: Rodney Rehm
 * Web: http://medialize.github.io/URI.js/
 *
 * Licensed under
 *   MIT License http://www.opensource.org/licenses/mit-license
 *
 */ (function(root, factory) {
    'use strict';
    // https://github.com/umdjs/umd/blob/master/returnExports.js
    if (("TURBOPACK compile-time value", "object") === 'object' && module.exports) {
        // Node
        module.exports = factory(__turbopack_context__.r(17692), __turbopack_context__.r(18519), __turbopack_context__.r(49500));
    } else if (typeof define === 'function' && define.amd) {
        // AMD. Register as an anonymous module.
        ((r)=>r !== undefined && __turbopack_context__.v(r))(factory(__turbopack_context__.r(17692), __turbopack_context__.r(18519), __turbopack_context__.r(49500)));
    } else {
        // Browser globals (root is window)
        root.URI = factory(root.punycode, root.IPv6, root.SecondLevelDomains, root);
    }
})(/*TURBOPACK member replacement*/ __turbopack_context__.e, function(punycode, IPv6, SLD, root) {
    'use strict';
    /*global location, escape, unescape */ // FIXME: v2.0.0 renamce non-camelCase properties to uppercase
    /*jshint camelcase: false */ // save current URI variable, if any
    var _URI = root && root.URI;
    function URI(url, base) {
        var _urlSupplied = arguments.length >= 1;
        var _baseSupplied = arguments.length >= 2;
        // Allow instantiation without the 'new' keyword
        if (!(this instanceof URI)) {
            if (_urlSupplied) {
                if (_baseSupplied) {
                    return new URI(url, base);
                }
                return new URI(url);
            }
            return new URI();
        }
        if (url === undefined) {
            if (_urlSupplied) {
                throw new TypeError('undefined is not a valid argument for URI');
            }
            if (typeof location !== 'undefined') {
                url = location.href + '';
            } else {
                url = '';
            }
        }
        if (url === null) {
            if (_urlSupplied) {
                throw new TypeError('null is not a valid argument for URI');
            }
        }
        this.href(url);
        // resolve to base according to http://dvcs.w3.org/hg/url/raw-file/tip/Overview.html#constructor
        if (base !== undefined) {
            return this.absoluteTo(base);
        }
        return this;
    }
    function isInteger(value) {
        return /^[0-9]+$/.test(value);
    }
    URI.version = '1.19.11';
    var p = URI.prototype;
    var hasOwn = Object.prototype.hasOwnProperty;
    function escapeRegEx(string) {
        // https://github.com/medialize/URI.js/commit/85ac21783c11f8ccab06106dba9735a31a86924d#commitcomment-821963
        return string.replace(/([.*+?^=!:${}()|[\]\/\\])/g, '\\$1');
    }
    function getType(value) {
        // IE8 doesn't return [Object Undefined] but [Object Object] for undefined value
        if (value === undefined) {
            return 'Undefined';
        }
        return String(Object.prototype.toString.call(value)).slice(8, -1);
    }
    function isArray(obj) {
        return getType(obj) === 'Array';
    }
    function filterArrayValues(data, value) {
        var lookup = {};
        var i, length;
        if (getType(value) === 'RegExp') {
            lookup = null;
        } else if (isArray(value)) {
            for(i = 0, length = value.length; i < length; i++){
                lookup[value[i]] = true;
            }
        } else {
            lookup[value] = true;
        }
        for(i = 0, length = data.length; i < length; i++){
            /*jshint laxbreak: true */ var _match = lookup && lookup[data[i]] !== undefined || !lookup && value.test(data[i]);
            /*jshint laxbreak: false */ if (_match) {
                data.splice(i, 1);
                length--;
                i--;
            }
        }
        return data;
    }
    function arrayContains(list, value) {
        var i, length;
        // value may be string, number, array, regexp
        if (isArray(value)) {
            // Note: this can be optimized to O(n) (instead of current O(m * n))
            for(i = 0, length = value.length; i < length; i++){
                if (!arrayContains(list, value[i])) {
                    return false;
                }
            }
            return true;
        }
        var _type = getType(value);
        for(i = 0, length = list.length; i < length; i++){
            if (_type === 'RegExp') {
                if (typeof list[i] === 'string' && list[i].match(value)) {
                    return true;
                }
            } else if (list[i] === value) {
                return true;
            }
        }
        return false;
    }
    function arraysEqual(one, two) {
        if (!isArray(one) || !isArray(two)) {
            return false;
        }
        // arrays can't be equal if they have different amount of content
        if (one.length !== two.length) {
            return false;
        }
        one.sort();
        two.sort();
        for(var i = 0, l = one.length; i < l; i++){
            if (one[i] !== two[i]) {
                return false;
            }
        }
        return true;
    }
    function trimSlashes(text) {
        var trim_expression = /^\/+|\/+$/g;
        return text.replace(trim_expression, '');
    }
    URI._parts = function() {
        return {
            protocol: null,
            username: null,
            password: null,
            hostname: null,
            urn: null,
            port: null,
            path: null,
            query: null,
            fragment: null,
            // state
            preventInvalidHostname: URI.preventInvalidHostname,
            duplicateQueryParameters: URI.duplicateQueryParameters,
            escapeQuerySpace: URI.escapeQuerySpace
        };
    };
    // state: throw on invalid hostname
    // see https://github.com/medialize/URI.js/pull/345
    // and https://github.com/medialize/URI.js/issues/354
    URI.preventInvalidHostname = false;
    // state: allow duplicate query parameters (a=1&a=1)
    URI.duplicateQueryParameters = false;
    // state: replaces + with %20 (space in query strings)
    URI.escapeQuerySpace = true;
    // static properties
    URI.protocol_expression = /^[a-z][a-z0-9.+-]*$/i;
    URI.idn_expression = /[^a-z0-9\._-]/i;
    URI.punycode_expression = /(xn--)/i;
    // well, 333.444.555.666 matches, but it sure ain't no IPv4 - do we care?
    URI.ip4_expression = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;
    // credits to Rich Brown
    // source: http://forums.intermapper.com/viewtopic.php?p=1096#1096
    // specification: http://www.ietf.org/rfc/rfc4291.txt
    URI.ip6_expression = /^\s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?\s*$/;
    // expression used is "gruber revised" (@gruber v2) determined to be the
    // best solution in a regex-golf we did a couple of ages ago at
    // * http://mathiasbynens.be/demo/url-regex
    // * http://rodneyrehm.de/t/url-regex.html
    URI.find_uri_expression = /\b((?:[a-z][\w-]+:(?:\/{1,3}|[a-z0-9%])|www\d{0,3}[.]|[a-z0-9.\-]+[.][a-z]{2,4}\/)(?:[^\s()<>]+|\(([^\s()<>]+|(\([^\s()<>]+\)))*\))+(?:\(([^\s()<>]+|(\([^\s()<>]+\)))*\)|[^\s`!()\[\]{};:'".,<>?«»“”‘’]))/ig;
    URI.findUri = {
        // valid "scheme://" or "www."
        start: /\b(?:([a-z][a-z0-9.+-]*:\/\/)|www\.)/gi,
        // everything up to the next whitespace
        end: /[\s\r\n]|$/,
        // trim trailing punctuation captured by end RegExp
        trim: /[`!()\[\]{};:'".,<>?«»“”„‘’]+$/,
        // balanced parens inclusion (), [], {}, <>
        parens: /(\([^\)]*\)|\[[^\]]*\]|\{[^}]*\}|<[^>]*>)/g
    };
    URI.leading_whitespace_expression = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/;
    // https://infra.spec.whatwg.org/#ascii-tab-or-newline
    URI.ascii_tab_whitespace = /[\u0009\u000A\u000D]+/g;
    // http://www.iana.org/assignments/uri-schemes.html
    // http://en.wikipedia.org/wiki/List_of_TCP_and_UDP_port_numbers#Well-known_ports
    URI.defaultPorts = {
        http: '80',
        https: '443',
        ftp: '21',
        gopher: '70',
        ws: '80',
        wss: '443'
    };
    // list of protocols which always require a hostname
    URI.hostProtocols = [
        'http',
        'https'
    ];
    // allowed hostname characters according to RFC 3986
    // ALPHA DIGIT "-" "." "_" "~" "!" "$" "&" "'" "(" ")" "*" "+" "," ";" "=" %encoded
    // I've never seen a (non-IDN) hostname other than: ALPHA DIGIT . - _
    URI.invalid_hostname_characters = /[^a-zA-Z0-9\.\-:_]/;
    // map DOM Elements to their URI attribute
    URI.domAttributes = {
        'a': 'href',
        'blockquote': 'cite',
        'link': 'href',
        'base': 'href',
        'script': 'src',
        'form': 'action',
        'img': 'src',
        'area': 'href',
        'iframe': 'src',
        'embed': 'src',
        'source': 'src',
        'track': 'src',
        'input': 'src',
        'audio': 'src',
        'video': 'src'
    };
    URI.getDomAttribute = function(node) {
        if (!node || !node.nodeName) {
            return undefined;
        }
        var nodeName = node.nodeName.toLowerCase();
        // <input> should only expose src for type="image"
        if (nodeName === 'input' && node.type !== 'image') {
            return undefined;
        }
        return URI.domAttributes[nodeName];
    };
    function escapeForDumbFirefox36(value) {
        // https://github.com/medialize/URI.js/issues/91
        return escape(value);
    }
    // encoding / decoding according to RFC3986
    function strictEncodeURIComponent(string) {
        // see https://developer.mozilla.org/en-US/docs/JavaScript/Reference/Global_Objects/encodeURIComponent
        return encodeURIComponent(string).replace(/[!'()*]/g, escapeForDumbFirefox36).replace(/\*/g, '%2A');
    }
    URI.encode = strictEncodeURIComponent;
    URI.decode = decodeURIComponent;
    URI.iso8859 = function() {
        URI.encode = escape;
        URI.decode = unescape;
    };
    URI.unicode = function() {
        URI.encode = strictEncodeURIComponent;
        URI.decode = decodeURIComponent;
    };
    URI.characters = {
        pathname: {
            encode: {
                // RFC3986 2.1: For consistency, URI producers and normalizers should
                // use uppercase hexadecimal digits for all percent-encodings.
                expression: /%(24|26|2B|2C|3B|3D|3A|40)/ig,
                map: {
                    // -._~!'()*
                    '%24': '$',
                    '%26': '&',
                    '%2B': '+',
                    '%2C': ',',
                    '%3B': ';',
                    '%3D': '=',
                    '%3A': ':',
                    '%40': '@'
                }
            },
            decode: {
                expression: /[\/\?#]/g,
                map: {
                    '/': '%2F',
                    '?': '%3F',
                    '#': '%23'
                }
            }
        },
        reserved: {
            encode: {
                // RFC3986 2.1: For consistency, URI producers and normalizers should
                // use uppercase hexadecimal digits for all percent-encodings.
                expression: /%(21|23|24|26|27|28|29|2A|2B|2C|2F|3A|3B|3D|3F|40|5B|5D)/ig,
                map: {
                    // gen-delims
                    '%3A': ':',
                    '%2F': '/',
                    '%3F': '?',
                    '%23': '#',
                    '%5B': '[',
                    '%5D': ']',
                    '%40': '@',
                    // sub-delims
                    '%21': '!',
                    '%24': '$',
                    '%26': '&',
                    '%27': '\'',
                    '%28': '(',
                    '%29': ')',
                    '%2A': '*',
                    '%2B': '+',
                    '%2C': ',',
                    '%3B': ';',
                    '%3D': '='
                }
            }
        },
        urnpath: {
            // The characters under `encode` are the characters called out by RFC 2141 as being acceptable
            // for usage in a URN. RFC2141 also calls out "-", ".", and "_" as acceptable characters, but
            // these aren't encoded by encodeURIComponent, so we don't have to call them out here. Also
            // note that the colon character is not featured in the encoding map; this is because URI.js
            // gives the colons in URNs semantic meaning as the delimiters of path segements, and so it
            // should not appear unencoded in a segment itself.
            // See also the note above about RFC3986 and capitalalized hex digits.
            encode: {
                expression: /%(21|24|27|28|29|2A|2B|2C|3B|3D|40)/ig,
                map: {
                    '%21': '!',
                    '%24': '$',
                    '%27': '\'',
                    '%28': '(',
                    '%29': ')',
                    '%2A': '*',
                    '%2B': '+',
                    '%2C': ',',
                    '%3B': ';',
                    '%3D': '=',
                    '%40': '@'
                }
            },
            // These characters are the characters called out by RFC2141 as "reserved" characters that
            // should never appear in a URN, plus the colon character (see note above).
            decode: {
                expression: /[\/\?#:]/g,
                map: {
                    '/': '%2F',
                    '?': '%3F',
                    '#': '%23',
                    ':': '%3A'
                }
            }
        }
    };
    URI.encodeQuery = function(string, escapeQuerySpace) {
        var escaped = URI.encode(string + '');
        if (escapeQuerySpace === undefined) {
            escapeQuerySpace = URI.escapeQuerySpace;
        }
        return escapeQuerySpace ? escaped.replace(/%20/g, '+') : escaped;
    };
    URI.decodeQuery = function(string, escapeQuerySpace) {
        string += '';
        if (escapeQuerySpace === undefined) {
            escapeQuerySpace = URI.escapeQuerySpace;
        }
        try {
            return URI.decode(escapeQuerySpace ? string.replace(/\+/g, '%20') : string);
        } catch (e) {
            // we're not going to mess with weird encodings,
            // give up and return the undecoded original string
            // see https://github.com/medialize/URI.js/issues/87
            // see https://github.com/medialize/URI.js/issues/92
            return string;
        }
    };
    // generate encode/decode path functions
    var _parts = {
        'encode': 'encode',
        'decode': 'decode'
    };
    var _part;
    var generateAccessor = function(_group, _part) {
        return function(string) {
            try {
                return URI[_part](string + '').replace(URI.characters[_group][_part].expression, function(c) {
                    return URI.characters[_group][_part].map[c];
                });
            } catch (e) {
                // we're not going to mess with weird encodings,
                // give up and return the undecoded original string
                // see https://github.com/medialize/URI.js/issues/87
                // see https://github.com/medialize/URI.js/issues/92
                return string;
            }
        };
    };
    for(_part in _parts){
        URI[_part + 'PathSegment'] = generateAccessor('pathname', _parts[_part]);
        URI[_part + 'UrnPathSegment'] = generateAccessor('urnpath', _parts[_part]);
    }
    var generateSegmentedPathFunction = function(_sep, _codingFuncName, _innerCodingFuncName) {
        return function(string) {
            // Why pass in names of functions, rather than the function objects themselves? The
            // definitions of some functions (but in particular, URI.decode) will occasionally change due
            // to URI.js having ISO8859 and Unicode modes. Passing in the name and getting it will ensure
            // that the functions we use here are "fresh".
            var actualCodingFunc;
            if (!_innerCodingFuncName) {
                actualCodingFunc = URI[_codingFuncName];
            } else {
                actualCodingFunc = function(string) {
                    return URI[_codingFuncName](URI[_innerCodingFuncName](string));
                };
            }
            var segments = (string + '').split(_sep);
            for(var i = 0, length = segments.length; i < length; i++){
                segments[i] = actualCodingFunc(segments[i]);
            }
            return segments.join(_sep);
        };
    };
    // This takes place outside the above loop because we don't want, e.g., encodeUrnPath functions.
    URI.decodePath = generateSegmentedPathFunction('/', 'decodePathSegment');
    URI.decodeUrnPath = generateSegmentedPathFunction(':', 'decodeUrnPathSegment');
    URI.recodePath = generateSegmentedPathFunction('/', 'encodePathSegment', 'decode');
    URI.recodeUrnPath = generateSegmentedPathFunction(':', 'encodeUrnPathSegment', 'decode');
    URI.encodeReserved = generateAccessor('reserved', 'encode');
    URI.parse = function(string, parts) {
        var pos;
        if (!parts) {
            parts = {
                preventInvalidHostname: URI.preventInvalidHostname
            };
        }
        string = string.replace(URI.leading_whitespace_expression, '');
        // https://infra.spec.whatwg.org/#ascii-tab-or-newline
        string = string.replace(URI.ascii_tab_whitespace, '');
        // [protocol"://"[username[":"password]"@"]hostname[":"port]"/"?][path]["?"querystring]["#"fragment]
        // extract fragment
        pos = string.indexOf('#');
        if (pos > -1) {
            // escaping?
            parts.fragment = string.substring(pos + 1) || null;
            string = string.substring(0, pos);
        }
        // extract query
        pos = string.indexOf('?');
        if (pos > -1) {
            // escaping?
            parts.query = string.substring(pos + 1) || null;
            string = string.substring(0, pos);
        }
        // slashes and backslashes have lost all meaning for the web protocols (https, http, wss, ws)
        string = string.replace(/^(https?|ftp|wss?)?:+[/\\]*/i, '$1://');
        // slashes and backslashes have lost all meaning for scheme relative URLs
        string = string.replace(/^[/\\]{2,}/i, '//');
        // extract protocol
        if (string.substring(0, 2) === '//') {
            // relative-scheme
            parts.protocol = null;
            string = string.substring(2);
            // extract "user:pass@host:port"
            string = URI.parseAuthority(string, parts);
        } else {
            pos = string.indexOf(':');
            if (pos > -1) {
                parts.protocol = string.substring(0, pos) || null;
                if (parts.protocol && !parts.protocol.match(URI.protocol_expression)) {
                    // : may be within the path
                    parts.protocol = undefined;
                } else if (string.substring(pos + 1, pos + 3).replace(/\\/g, '/') === '//') {
                    string = string.substring(pos + 3);
                    // extract "user:pass@host:port"
                    string = URI.parseAuthority(string, parts);
                } else {
                    string = string.substring(pos + 1);
                    parts.urn = true;
                }
            }
        }
        // what's left must be the path
        parts.path = string;
        // and we're done
        return parts;
    };
    URI.parseHost = function(string, parts) {
        if (!string) {
            string = '';
        }
        // Copy chrome, IE, opera backslash-handling behavior.
        // Back slashes before the query string get converted to forward slashes
        // See: https://github.com/joyent/node/blob/386fd24f49b0e9d1a8a076592a404168faeecc34/lib/url.js#L115-L124
        // See: https://code.google.com/p/chromium/issues/detail?id=25916
        // https://github.com/medialize/URI.js/pull/233
        string = string.replace(/\\/g, '/');
        // extract host:port
        var pos = string.indexOf('/');
        var bracketPos;
        var t;
        if (pos === -1) {
            pos = string.length;
        }
        if (string.charAt(0) === '[') {
            // IPv6 host - http://tools.ietf.org/html/draft-ietf-6man-text-addr-representation-04#section-6
            // I claim most client software breaks on IPv6 anyways. To simplify things, URI only accepts
            // IPv6+port in the format [2001:db8::1]:80 (for the time being)
            bracketPos = string.indexOf(']');
            parts.hostname = string.substring(1, bracketPos) || null;
            parts.port = string.substring(bracketPos + 2, pos) || null;
            if (parts.port === '/') {
                parts.port = null;
            }
        } else {
            var firstColon = string.indexOf(':');
            var firstSlash = string.indexOf('/');
            var nextColon = string.indexOf(':', firstColon + 1);
            if (nextColon !== -1 && (firstSlash === -1 || nextColon < firstSlash)) {
                // IPv6 host contains multiple colons - but no port
                // this notation is actually not allowed by RFC 3986, but we're a liberal parser
                parts.hostname = string.substring(0, pos) || null;
                parts.port = null;
            } else {
                t = string.substring(0, pos).split(':');
                parts.hostname = t[0] || null;
                parts.port = t[1] || null;
            }
        }
        if (parts.hostname && string.substring(pos).charAt(0) !== '/') {
            pos++;
            string = '/' + string;
        }
        if (parts.preventInvalidHostname) {
            URI.ensureValidHostname(parts.hostname, parts.protocol);
        }
        if (parts.port) {
            URI.ensureValidPort(parts.port);
        }
        return string.substring(pos) || '/';
    };
    URI.parseAuthority = function(string, parts) {
        string = URI.parseUserinfo(string, parts);
        return URI.parseHost(string, parts);
    };
    URI.parseUserinfo = function(string, parts) {
        // extract username:password
        var _string = string;
        var firstBackSlash = string.indexOf('\\');
        if (firstBackSlash !== -1) {
            string = string.replace(/\\/g, '/');
        }
        var firstSlash = string.indexOf('/');
        var pos = string.lastIndexOf('@', firstSlash > -1 ? firstSlash : string.length - 1);
        var t;
        // authority@ must come before /path or \path
        if (pos > -1 && (firstSlash === -1 || pos < firstSlash)) {
            t = string.substring(0, pos).split(':');
            parts.username = t[0] ? URI.decode(t[0]) : null;
            t.shift();
            parts.password = t[0] ? URI.decode(t.join(':')) : null;
            string = _string.substring(pos + 1);
        } else {
            parts.username = null;
            parts.password = null;
        }
        return string;
    };
    URI.parseQuery = function(string, escapeQuerySpace) {
        if (!string) {
            return {};
        }
        // throw out the funky business - "?"[name"="value"&"]+
        string = string.replace(/&+/g, '&').replace(/^\?*&*|&+$/g, '');
        if (!string) {
            return {};
        }
        var items = {};
        var splits = string.split('&');
        var length = splits.length;
        var v, name, value;
        for(var i = 0; i < length; i++){
            v = splits[i].split('=');
            name = URI.decodeQuery(v.shift(), escapeQuerySpace);
            // no "=" is null according to http://dvcs.w3.org/hg/url/raw-file/tip/Overview.html#collect-url-parameters
            value = v.length ? URI.decodeQuery(v.join('='), escapeQuerySpace) : null;
            if (name === '__proto__') {
                continue;
            } else if (hasOwn.call(items, name)) {
                if (typeof items[name] === 'string' || items[name] === null) {
                    items[name] = [
                        items[name]
                    ];
                }
                items[name].push(value);
            } else {
                items[name] = value;
            }
        }
        return items;
    };
    URI.build = function(parts) {
        var t = '';
        var requireAbsolutePath = false;
        if (parts.protocol) {
            t += parts.protocol + ':';
        }
        if (!parts.urn && (t || parts.hostname)) {
            t += '//';
            requireAbsolutePath = true;
        }
        t += URI.buildAuthority(parts) || '';
        if (typeof parts.path === 'string') {
            if (parts.path.charAt(0) !== '/' && requireAbsolutePath) {
                t += '/';
            }
            t += parts.path;
        }
        if (typeof parts.query === 'string' && parts.query) {
            t += '?' + parts.query;
        }
        if (typeof parts.fragment === 'string' && parts.fragment) {
            t += '#' + parts.fragment;
        }
        return t;
    };
    URI.buildHost = function(parts) {
        var t = '';
        if (!parts.hostname) {
            return '';
        } else if (URI.ip6_expression.test(parts.hostname)) {
            t += '[' + parts.hostname + ']';
        } else {
            t += parts.hostname;
        }
        if (parts.port) {
            t += ':' + parts.port;
        }
        return t;
    };
    URI.buildAuthority = function(parts) {
        return URI.buildUserinfo(parts) + URI.buildHost(parts);
    };
    URI.buildUserinfo = function(parts) {
        var t = '';
        if (parts.username) {
            t += URI.encode(parts.username);
        }
        if (parts.password) {
            t += ':' + URI.encode(parts.password);
        }
        if (t) {
            t += '@';
        }
        return t;
    };
    URI.buildQuery = function(data, duplicateQueryParameters, escapeQuerySpace) {
        // according to http://tools.ietf.org/html/rfc3986 or http://labs.apache.org/webarch/uri/rfc/rfc3986.html
        // being »-._~!$&'()*+,;=:@/?« %HEX and alnum are allowed
        // the RFC explicitly states ?/foo being a valid use case, no mention of parameter syntax!
        // URI.js treats the query string as being application/x-www-form-urlencoded
        // see http://www.w3.org/TR/REC-html40/interact/forms.html#form-content-type
        var t = '';
        var unique, key, i, length;
        for(key in data){
            if (key === '__proto__') {
                continue;
            } else if (hasOwn.call(data, key)) {
                if (isArray(data[key])) {
                    unique = {};
                    for(i = 0, length = data[key].length; i < length; i++){
                        if (data[key][i] !== undefined && unique[data[key][i] + ''] === undefined) {
                            t += '&' + URI.buildQueryParameter(key, data[key][i], escapeQuerySpace);
                            if (duplicateQueryParameters !== true) {
                                unique[data[key][i] + ''] = true;
                            }
                        }
                    }
                } else if (data[key] !== undefined) {
                    t += '&' + URI.buildQueryParameter(key, data[key], escapeQuerySpace);
                }
            }
        }
        return t.substring(1);
    };
    URI.buildQueryParameter = function(name, value, escapeQuerySpace) {
        // http://www.w3.org/TR/REC-html40/interact/forms.html#form-content-type -- application/x-www-form-urlencoded
        // don't append "=" for null values, according to http://dvcs.w3.org/hg/url/raw-file/tip/Overview.html#url-parameter-serialization
        return URI.encodeQuery(name, escapeQuerySpace) + (value !== null ? '=' + URI.encodeQuery(value, escapeQuerySpace) : '');
    };
    URI.addQuery = function(data, name, value) {
        if (typeof name === 'object') {
            for(var key in name){
                if (hasOwn.call(name, key)) {
                    URI.addQuery(data, key, name[key]);
                }
            }
        } else if (typeof name === 'string') {
            if (data[name] === undefined) {
                data[name] = value;
                return;
            } else if (typeof data[name] === 'string') {
                data[name] = [
                    data[name]
                ];
            }
            if (!isArray(value)) {
                value = [
                    value
                ];
            }
            data[name] = (data[name] || []).concat(value);
        } else {
            throw new TypeError('URI.addQuery() accepts an object, string as the name parameter');
        }
    };
    URI.setQuery = function(data, name, value) {
        if (typeof name === 'object') {
            for(var key in name){
                if (hasOwn.call(name, key)) {
                    URI.setQuery(data, key, name[key]);
                }
            }
        } else if (typeof name === 'string') {
            data[name] = value === undefined ? null : value;
        } else {
            throw new TypeError('URI.setQuery() accepts an object, string as the name parameter');
        }
    };
    URI.removeQuery = function(data, name, value) {
        var i, length, key;
        if (isArray(name)) {
            for(i = 0, length = name.length; i < length; i++){
                data[name[i]] = undefined;
            }
        } else if (getType(name) === 'RegExp') {
            for(key in data){
                if (name.test(key)) {
                    data[key] = undefined;
                }
            }
        } else if (typeof name === 'object') {
            for(key in name){
                if (hasOwn.call(name, key)) {
                    URI.removeQuery(data, key, name[key]);
                }
            }
        } else if (typeof name === 'string') {
            if (value !== undefined) {
                if (getType(value) === 'RegExp') {
                    if (!isArray(data[name]) && value.test(data[name])) {
                        data[name] = undefined;
                    } else {
                        data[name] = filterArrayValues(data[name], value);
                    }
                } else if (data[name] === String(value) && (!isArray(value) || value.length === 1)) {
                    data[name] = undefined;
                } else if (isArray(data[name])) {
                    data[name] = filterArrayValues(data[name], value);
                }
            } else {
                data[name] = undefined;
            }
        } else {
            throw new TypeError('URI.removeQuery() accepts an object, string, RegExp as the first parameter');
        }
    };
    URI.hasQuery = function(data, name, value, withinArray) {
        switch(getType(name)){
            case 'String':
                break;
            case 'RegExp':
                for(var key in data){
                    if (hasOwn.call(data, key)) {
                        if (name.test(key) && (value === undefined || URI.hasQuery(data, key, value))) {
                            return true;
                        }
                    }
                }
                return false;
            case 'Object':
                for(var _key in name){
                    if (hasOwn.call(name, _key)) {
                        if (!URI.hasQuery(data, _key, name[_key])) {
                            return false;
                        }
                    }
                }
                return true;
            default:
                throw new TypeError('URI.hasQuery() accepts a string, regular expression or object as the name parameter');
        }
        switch(getType(value)){
            case 'Undefined':
                // true if exists (but may be empty)
                return name in data; // data[name] !== undefined;
            case 'Boolean':
                // true if exists and non-empty
                var _booly = Boolean(isArray(data[name]) ? data[name].length : data[name]);
                return value === _booly;
            case 'Function':
                // allow complex comparison
                return !!value(data[name], name, data);
            case 'Array':
                if (!isArray(data[name])) {
                    return false;
                }
                var op = withinArray ? arrayContains : arraysEqual;
                return op(data[name], value);
            case 'RegExp':
                if (!isArray(data[name])) {
                    return Boolean(data[name] && data[name].match(value));
                }
                if (!withinArray) {
                    return false;
                }
                return arrayContains(data[name], value);
            case 'Number':
                value = String(value);
            /* falls through */ case 'String':
                if (!isArray(data[name])) {
                    return data[name] === value;
                }
                if (!withinArray) {
                    return false;
                }
                return arrayContains(data[name], value);
            default:
                throw new TypeError('URI.hasQuery() accepts undefined, boolean, string, number, RegExp, Function as the value parameter');
        }
    };
    URI.joinPaths = function() {
        var input = [];
        var segments = [];
        var nonEmptySegments = 0;
        for(var i = 0; i < arguments.length; i++){
            var url = new URI(arguments[i]);
            input.push(url);
            var _segments = url.segment();
            for(var s = 0; s < _segments.length; s++){
                if (typeof _segments[s] === 'string') {
                    segments.push(_segments[s]);
                }
                if (_segments[s]) {
                    nonEmptySegments++;
                }
            }
        }
        if (!segments.length || !nonEmptySegments) {
            return new URI('');
        }
        var uri = new URI('').segment(segments);
        if (input[0].path() === '' || input[0].path().slice(0, 1) === '/') {
            uri.path('/' + uri.path());
        }
        return uri.normalize();
    };
    URI.commonPath = function(one, two) {
        var length = Math.min(one.length, two.length);
        var pos;
        // find first non-matching character
        for(pos = 0; pos < length; pos++){
            if (one.charAt(pos) !== two.charAt(pos)) {
                pos--;
                break;
            }
        }
        if (pos < 1) {
            return one.charAt(0) === two.charAt(0) && one.charAt(0) === '/' ? '/' : '';
        }
        // revert to last /
        if (one.charAt(pos) !== '/' || two.charAt(pos) !== '/') {
            pos = one.substring(0, pos).lastIndexOf('/');
        }
        return one.substring(0, pos + 1);
    };
    URI.withinString = function(string, callback, options) {
        options || (options = {});
        var _start = options.start || URI.findUri.start;
        var _end = options.end || URI.findUri.end;
        var _trim = options.trim || URI.findUri.trim;
        var _parens = options.parens || URI.findUri.parens;
        var _attributeOpen = /[a-z0-9-]=["']?$/i;
        _start.lastIndex = 0;
        while(true){
            var match = _start.exec(string);
            if (!match) {
                break;
            }
            var start = match.index;
            if (options.ignoreHtml) {
                // attribut(e=["']?$)
                var attributeOpen = string.slice(Math.max(start - 3, 0), start);
                if (attributeOpen && _attributeOpen.test(attributeOpen)) {
                    continue;
                }
            }
            var end = start + string.slice(start).search(_end);
            var slice = string.slice(start, end);
            // make sure we include well balanced parens
            var parensEnd = -1;
            while(true){
                var parensMatch = _parens.exec(slice);
                if (!parensMatch) {
                    break;
                }
                var parensMatchEnd = parensMatch.index + parensMatch[0].length;
                parensEnd = Math.max(parensEnd, parensMatchEnd);
            }
            if (parensEnd > -1) {
                slice = slice.slice(0, parensEnd) + slice.slice(parensEnd).replace(_trim, '');
            } else {
                slice = slice.replace(_trim, '');
            }
            if (slice.length <= match[0].length) {
                continue;
            }
            if (options.ignore && options.ignore.test(slice)) {
                continue;
            }
            end = start + slice.length;
            var result = callback(slice, start, end, string);
            if (result === undefined) {
                _start.lastIndex = end;
                continue;
            }
            result = String(result);
            string = string.slice(0, start) + result + string.slice(end);
            _start.lastIndex = start + result.length;
        }
        _start.lastIndex = 0;
        return string;
    };
    URI.ensureValidHostname = function(v, protocol) {
        // Theoretically URIs allow percent-encoding in Hostnames (according to RFC 3986)
        // they are not part of DNS and therefore ignored by URI.js
        var hasHostname = !!v; // not null and not an empty string
        var hasProtocol = !!protocol;
        var rejectEmptyHostname = false;
        if (hasProtocol) {
            rejectEmptyHostname = arrayContains(URI.hostProtocols, protocol);
        }
        if (rejectEmptyHostname && !hasHostname) {
            throw new TypeError('Hostname cannot be empty, if protocol is ' + protocol);
        } else if (v && v.match(URI.invalid_hostname_characters)) {
            // test punycode
            if (!punycode) {
                throw new TypeError('Hostname "' + v + '" contains characters other than [A-Z0-9.-:_] and Punycode.js is not available');
            }
            if (punycode.toASCII(v).match(URI.invalid_hostname_characters)) {
                throw new TypeError('Hostname "' + v + '" contains characters other than [A-Z0-9.-:_]');
            }
        }
    };
    URI.ensureValidPort = function(v) {
        if (!v) {
            return;
        }
        var port = Number(v);
        if (isInteger(port) && port > 0 && port < 65536) {
            return;
        }
        throw new TypeError('Port "' + v + '" is not a valid port');
    };
    // noConflict
    URI.noConflict = function(removeAll) {
        if (removeAll) {
            var unconflicted = {
                URI: this.noConflict()
            };
            if (root.URITemplate && typeof root.URITemplate.noConflict === 'function') {
                unconflicted.URITemplate = root.URITemplate.noConflict();
            }
            if (root.IPv6 && typeof root.IPv6.noConflict === 'function') {
                unconflicted.IPv6 = root.IPv6.noConflict();
            }
            if (root.SecondLevelDomains && typeof root.SecondLevelDomains.noConflict === 'function') {
                unconflicted.SecondLevelDomains = root.SecondLevelDomains.noConflict();
            }
            return unconflicted;
        } else if (root.URI === this) {
            root.URI = _URI;
        }
        return this;
    };
    p.build = function(deferBuild) {
        if (deferBuild === true) {
            this._deferred_build = true;
        } else if (deferBuild === undefined || this._deferred_build) {
            this._string = URI.build(this._parts);
            this._deferred_build = false;
        }
        return this;
    };
    p.clone = function() {
        return new URI(this);
    };
    p.valueOf = p.toString = function() {
        return this.build(false)._string;
    };
    function generateSimpleAccessor(_part) {
        return function(v, build) {
            if (v === undefined) {
                return this._parts[_part] || '';
            } else {
                this._parts[_part] = v || null;
                this.build(!build);
                return this;
            }
        };
    }
    function generatePrefixAccessor(_part, _key) {
        return function(v, build) {
            if (v === undefined) {
                return this._parts[_part] || '';
            } else {
                if (v !== null) {
                    v = v + '';
                    if (v.charAt(0) === _key) {
                        v = v.substring(1);
                    }
                }
                this._parts[_part] = v;
                this.build(!build);
                return this;
            }
        };
    }
    p.protocol = generateSimpleAccessor('protocol');
    p.username = generateSimpleAccessor('username');
    p.password = generateSimpleAccessor('password');
    p.hostname = generateSimpleAccessor('hostname');
    p.port = generateSimpleAccessor('port');
    p.query = generatePrefixAccessor('query', '?');
    p.fragment = generatePrefixAccessor('fragment', '#');
    p.search = function(v, build) {
        var t = this.query(v, build);
        return typeof t === 'string' && t.length ? '?' + t : t;
    };
    p.hash = function(v, build) {
        var t = this.fragment(v, build);
        return typeof t === 'string' && t.length ? '#' + t : t;
    };
    p.pathname = function(v, build) {
        if (v === undefined || v === true) {
            var res = this._parts.path || (this._parts.hostname ? '/' : '');
            return v ? (this._parts.urn ? URI.decodeUrnPath : URI.decodePath)(res) : res;
        } else {
            if (this._parts.urn) {
                this._parts.path = v ? URI.recodeUrnPath(v) : '';
            } else {
                this._parts.path = v ? URI.recodePath(v) : '/';
            }
            this.build(!build);
            return this;
        }
    };
    p.path = p.pathname;
    p.href = function(href, build) {
        var key;
        if (href === undefined) {
            return this.toString();
        }
        this._string = '';
        this._parts = URI._parts();
        var _URI = href instanceof URI;
        var _object = typeof href === 'object' && (href.hostname || href.path || href.pathname);
        if (href.nodeName) {
            var attribute = URI.getDomAttribute(href);
            href = href[attribute] || '';
            _object = false;
        }
        // window.location is reported to be an object, but it's not the sort
        // of object we're looking for:
        // * location.protocol ends with a colon
        // * location.query != object.search
        // * location.hash != object.fragment
        // simply serializing the unknown object should do the trick
        // (for location, not for everything...)
        if (!_URI && _object && href.pathname !== undefined) {
            href = href.toString();
        }
        if (typeof href === 'string' || href instanceof String) {
            this._parts = URI.parse(String(href), this._parts);
        } else if (_URI || _object) {
            var src = _URI ? href._parts : href;
            for(key in src){
                if (key === 'query') {
                    continue;
                }
                if (hasOwn.call(this._parts, key)) {
                    this._parts[key] = src[key];
                }
            }
            if (src.query) {
                this.query(src.query, false);
            }
        } else {
            throw new TypeError('invalid input');
        }
        this.build(!build);
        return this;
    };
    // identification accessors
    p.is = function(what) {
        var ip = false;
        var ip4 = false;
        var ip6 = false;
        var name = false;
        var sld = false;
        var idn = false;
        var punycode = false;
        var relative = !this._parts.urn;
        if (this._parts.hostname) {
            relative = false;
            ip4 = URI.ip4_expression.test(this._parts.hostname);
            ip6 = URI.ip6_expression.test(this._parts.hostname);
            ip = ip4 || ip6;
            name = !ip;
            sld = name && SLD && SLD.has(this._parts.hostname);
            idn = name && URI.idn_expression.test(this._parts.hostname);
            punycode = name && URI.punycode_expression.test(this._parts.hostname);
        }
        switch(what.toLowerCase()){
            case 'relative':
                return relative;
            case 'absolute':
                return !relative;
            // hostname identification
            case 'domain':
            case 'name':
                return name;
            case 'sld':
                return sld;
            case 'ip':
                return ip;
            case 'ip4':
            case 'ipv4':
            case 'inet4':
                return ip4;
            case 'ip6':
            case 'ipv6':
            case 'inet6':
                return ip6;
            case 'idn':
                return idn;
            case 'url':
                return !this._parts.urn;
            case 'urn':
                return !!this._parts.urn;
            case 'punycode':
                return punycode;
        }
        return null;
    };
    // component specific input validation
    var _protocol = p.protocol;
    var _port = p.port;
    var _hostname = p.hostname;
    p.protocol = function(v, build) {
        if (v) {
            // accept trailing ://
            v = v.replace(/:(\/\/)?$/, '');
            if (!v.match(URI.protocol_expression)) {
                throw new TypeError('Protocol "' + v + '" contains characters other than [A-Z0-9.+-] or doesn\'t start with [A-Z]');
            }
        }
        return _protocol.call(this, v, build);
    };
    p.scheme = p.protocol;
    p.port = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        if (v !== undefined) {
            if (v === 0) {
                v = null;
            }
            if (v) {
                v += '';
                if (v.charAt(0) === ':') {
                    v = v.substring(1);
                }
                URI.ensureValidPort(v);
            }
        }
        return _port.call(this, v, build);
    };
    p.hostname = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        if (v !== undefined) {
            var x = {
                preventInvalidHostname: this._parts.preventInvalidHostname
            };
            var res = URI.parseHost(v, x);
            if (res !== '/') {
                throw new TypeError('Hostname "' + v + '" contains characters other than [A-Z0-9.-]');
            }
            v = x.hostname;
            if (this._parts.preventInvalidHostname) {
                URI.ensureValidHostname(v, this._parts.protocol);
            }
        }
        return _hostname.call(this, v, build);
    };
    // compound accessors
    p.origin = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        if (v === undefined) {
            var protocol = this.protocol();
            var authority = this.authority();
            if (!authority) {
                return '';
            }
            return (protocol ? protocol + '://' : '') + this.authority();
        } else {
            var origin = URI(v);
            this.protocol(origin.protocol()).authority(origin.authority()).build(!build);
            return this;
        }
    };
    p.host = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        if (v === undefined) {
            return this._parts.hostname ? URI.buildHost(this._parts) : '';
        } else {
            var res = URI.parseHost(v, this._parts);
            if (res !== '/') {
                throw new TypeError('Hostname "' + v + '" contains characters other than [A-Z0-9.-]');
            }
            this.build(!build);
            return this;
        }
    };
    p.authority = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        if (v === undefined) {
            return this._parts.hostname ? URI.buildAuthority(this._parts) : '';
        } else {
            var res = URI.parseAuthority(v, this._parts);
            if (res !== '/') {
                throw new TypeError('Hostname "' + v + '" contains characters other than [A-Z0-9.-]');
            }
            this.build(!build);
            return this;
        }
    };
    p.userinfo = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        if (v === undefined) {
            var t = URI.buildUserinfo(this._parts);
            return t ? t.substring(0, t.length - 1) : t;
        } else {
            if (v[v.length - 1] !== '@') {
                v += '@';
            }
            URI.parseUserinfo(v, this._parts);
            this.build(!build);
            return this;
        }
    };
    p.resource = function(v, build) {
        var parts;
        if (v === undefined) {
            return this.path() + this.search() + this.hash();
        }
        parts = URI.parse(v);
        this._parts.path = parts.path;
        this._parts.query = parts.query;
        this._parts.fragment = parts.fragment;
        this.build(!build);
        return this;
    };
    // fraction accessors
    p.subdomain = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        // convenience, return "www" from "www.example.org"
        if (v === undefined) {
            if (!this._parts.hostname || this.is('IP')) {
                return '';
            }
            // grab domain and add another segment
            var end = this._parts.hostname.length - this.domain().length - 1;
            return this._parts.hostname.substring(0, end) || '';
        } else {
            var e = this._parts.hostname.length - this.domain().length;
            var sub = this._parts.hostname.substring(0, e);
            var replace = new RegExp('^' + escapeRegEx(sub));
            if (v && v.charAt(v.length - 1) !== '.') {
                v += '.';
            }
            if (v.indexOf(':') !== -1) {
                throw new TypeError('Domains cannot contain colons');
            }
            if (v) {
                URI.ensureValidHostname(v, this._parts.protocol);
            }
            this._parts.hostname = this._parts.hostname.replace(replace, v);
            this.build(!build);
            return this;
        }
    };
    p.domain = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        if (typeof v === 'boolean') {
            build = v;
            v = undefined;
        }
        // convenience, return "example.org" from "www.example.org"
        if (v === undefined) {
            if (!this._parts.hostname || this.is('IP')) {
                return '';
            }
            // if hostname consists of 1 or 2 segments, it must be the domain
            var t = this._parts.hostname.match(/\./g);
            if (t && t.length < 2) {
                return this._parts.hostname;
            }
            // grab tld and add another segment
            var end = this._parts.hostname.length - this.tld(build).length - 1;
            end = this._parts.hostname.lastIndexOf('.', end - 1) + 1;
            return this._parts.hostname.substring(end) || '';
        } else {
            if (!v) {
                throw new TypeError('cannot set domain empty');
            }
            if (v.indexOf(':') !== -1) {
                throw new TypeError('Domains cannot contain colons');
            }
            URI.ensureValidHostname(v, this._parts.protocol);
            if (!this._parts.hostname || this.is('IP')) {
                this._parts.hostname = v;
            } else {
                var replace = new RegExp(escapeRegEx(this.domain()) + '$');
                this._parts.hostname = this._parts.hostname.replace(replace, v);
            }
            this.build(!build);
            return this;
        }
    };
    p.tld = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        if (typeof v === 'boolean') {
            build = v;
            v = undefined;
        }
        // return "org" from "www.example.org"
        if (v === undefined) {
            if (!this._parts.hostname || this.is('IP')) {
                return '';
            }
            var pos = this._parts.hostname.lastIndexOf('.');
            var tld = this._parts.hostname.substring(pos + 1);
            if (build !== true && SLD && SLD.list[tld.toLowerCase()]) {
                return SLD.get(this._parts.hostname) || tld;
            }
            return tld;
        } else {
            var replace;
            if (!v) {
                throw new TypeError('cannot set TLD empty');
            } else if (v.match(/[^a-zA-Z0-9-]/)) {
                if (SLD && SLD.is(v)) {
                    replace = new RegExp(escapeRegEx(this.tld()) + '$');
                    this._parts.hostname = this._parts.hostname.replace(replace, v);
                } else {
                    throw new TypeError('TLD "' + v + '" contains characters other than [A-Z0-9]');
                }
            } else if (!this._parts.hostname || this.is('IP')) {
                throw new ReferenceError('cannot set TLD on non-domain host');
            } else {
                replace = new RegExp(escapeRegEx(this.tld()) + '$');
                this._parts.hostname = this._parts.hostname.replace(replace, v);
            }
            this.build(!build);
            return this;
        }
    };
    p.directory = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        if (v === undefined || v === true) {
            if (!this._parts.path && !this._parts.hostname) {
                return '';
            }
            if (this._parts.path === '/') {
                return '/';
            }
            var end = this._parts.path.length - this.filename().length - 1;
            var res = this._parts.path.substring(0, end) || (this._parts.hostname ? '/' : '');
            return v ? URI.decodePath(res) : res;
        } else {
            var e = this._parts.path.length - this.filename().length;
            var directory = this._parts.path.substring(0, e);
            var replace = new RegExp('^' + escapeRegEx(directory));
            // fully qualifier directories begin with a slash
            if (!this.is('relative')) {
                if (!v) {
                    v = '/';
                }
                if (v.charAt(0) !== '/') {
                    v = '/' + v;
                }
            }
            // directories always end with a slash
            if (v && v.charAt(v.length - 1) !== '/') {
                v += '/';
            }
            v = URI.recodePath(v);
            this._parts.path = this._parts.path.replace(replace, v);
            this.build(!build);
            return this;
        }
    };
    p.filename = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        if (typeof v !== 'string') {
            if (!this._parts.path || this._parts.path === '/') {
                return '';
            }
            var pos = this._parts.path.lastIndexOf('/');
            var res = this._parts.path.substring(pos + 1);
            return v ? URI.decodePathSegment(res) : res;
        } else {
            var mutatedDirectory = false;
            if (v.charAt(0) === '/') {
                v = v.substring(1);
            }
            if (v.match(/\.?\//)) {
                mutatedDirectory = true;
            }
            var replace = new RegExp(escapeRegEx(this.filename()) + '$');
            v = URI.recodePath(v);
            this._parts.path = this._parts.path.replace(replace, v);
            if (mutatedDirectory) {
                this.normalizePath(build);
            } else {
                this.build(!build);
            }
            return this;
        }
    };
    p.suffix = function(v, build) {
        if (this._parts.urn) {
            return v === undefined ? '' : this;
        }
        if (v === undefined || v === true) {
            if (!this._parts.path || this._parts.path === '/') {
                return '';
            }
            var filename = this.filename();
            var pos = filename.lastIndexOf('.');
            var s, res;
            if (pos === -1) {
                return '';
            }
            // suffix may only contain alnum characters (yup, I made this up.)
            s = filename.substring(pos + 1);
            res = /^[a-z0-9%]+$/i.test(s) ? s : '';
            return v ? URI.decodePathSegment(res) : res;
        } else {
            if (v.charAt(0) === '.') {
                v = v.substring(1);
            }
            var suffix = this.suffix();
            var replace;
            if (!suffix) {
                if (!v) {
                    return this;
                }
                this._parts.path += '.' + URI.recodePath(v);
            } else if (!v) {
                replace = new RegExp(escapeRegEx('.' + suffix) + '$');
            } else {
                replace = new RegExp(escapeRegEx(suffix) + '$');
            }
            if (replace) {
                v = URI.recodePath(v);
                this._parts.path = this._parts.path.replace(replace, v);
            }
            this.build(!build);
            return this;
        }
    };
    p.segment = function(segment, v, build) {
        var separator = this._parts.urn ? ':' : '/';
        var path = this.path();
        var absolute = path.substring(0, 1) === '/';
        var segments = path.split(separator);
        if (segment !== undefined && typeof segment !== 'number') {
            build = v;
            v = segment;
            segment = undefined;
        }
        if (segment !== undefined && typeof segment !== 'number') {
            throw new Error('Bad segment "' + segment + '", must be 0-based integer');
        }
        if (absolute) {
            segments.shift();
        }
        if (segment < 0) {
            // allow negative indexes to address from the end
            segment = Math.max(segments.length + segment, 0);
        }
        if (v === undefined) {
            /*jshint laxbreak: true */ return segment === undefined ? segments : segments[segment];
        /*jshint laxbreak: false */ } else if (segment === null || segments[segment] === undefined) {
            if (isArray(v)) {
                segments = [];
                // collapse empty elements within array
                for(var i = 0, l = v.length; i < l; i++){
                    if (!v[i].length && (!segments.length || !segments[segments.length - 1].length)) {
                        continue;
                    }
                    if (segments.length && !segments[segments.length - 1].length) {
                        segments.pop();
                    }
                    segments.push(trimSlashes(v[i]));
                }
            } else if (v || typeof v === 'string') {
                v = trimSlashes(v);
                if (segments[segments.length - 1] === '') {
                    // empty trailing elements have to be overwritten
                    // to prevent results such as /foo//bar
                    segments[segments.length - 1] = v;
                } else {
                    segments.push(v);
                }
            }
        } else {
            if (v) {
                segments[segment] = trimSlashes(v);
            } else {
                segments.splice(segment, 1);
            }
        }
        if (absolute) {
            segments.unshift('');
        }
        return this.path(segments.join(separator), build);
    };
    p.segmentCoded = function(segment, v, build) {
        var segments, i, l;
        if (typeof segment !== 'number') {
            build = v;
            v = segment;
            segment = undefined;
        }
        if (v === undefined) {
            segments = this.segment(segment, v, build);
            if (!isArray(segments)) {
                segments = segments !== undefined ? URI.decode(segments) : undefined;
            } else {
                for(i = 0, l = segments.length; i < l; i++){
                    segments[i] = URI.decode(segments[i]);
                }
            }
            return segments;
        }
        if (!isArray(v)) {
            v = typeof v === 'string' || v instanceof String ? URI.encode(v) : v;
        } else {
            for(i = 0, l = v.length; i < l; i++){
                v[i] = URI.encode(v[i]);
            }
        }
        return this.segment(segment, v, build);
    };
    // mutating query string
    var q = p.query;
    p.query = function(v, build) {
        if (v === true) {
            return URI.parseQuery(this._parts.query, this._parts.escapeQuerySpace);
        } else if (typeof v === 'function') {
            var data = URI.parseQuery(this._parts.query, this._parts.escapeQuerySpace);
            var result = v.call(this, data);
            this._parts.query = URI.buildQuery(result || data, this._parts.duplicateQueryParameters, this._parts.escapeQuerySpace);
            this.build(!build);
            return this;
        } else if (v !== undefined && typeof v !== 'string') {
            this._parts.query = URI.buildQuery(v, this._parts.duplicateQueryParameters, this._parts.escapeQuerySpace);
            this.build(!build);
            return this;
        } else {
            return q.call(this, v, build);
        }
    };
    p.setQuery = function(name, value, build) {
        var data = URI.parseQuery(this._parts.query, this._parts.escapeQuerySpace);
        if (typeof name === 'string' || name instanceof String) {
            data[name] = value !== undefined ? value : null;
        } else if (typeof name === 'object') {
            for(var key in name){
                if (hasOwn.call(name, key)) {
                    data[key] = name[key];
                }
            }
        } else {
            throw new TypeError('URI.addQuery() accepts an object, string as the name parameter');
        }
        this._parts.query = URI.buildQuery(data, this._parts.duplicateQueryParameters, this._parts.escapeQuerySpace);
        if (typeof name !== 'string') {
            build = value;
        }
        this.build(!build);
        return this;
    };
    p.addQuery = function(name, value, build) {
        var data = URI.parseQuery(this._parts.query, this._parts.escapeQuerySpace);
        URI.addQuery(data, name, value === undefined ? null : value);
        this._parts.query = URI.buildQuery(data, this._parts.duplicateQueryParameters, this._parts.escapeQuerySpace);
        if (typeof name !== 'string') {
            build = value;
        }
        this.build(!build);
        return this;
    };
    p.removeQuery = function(name, value, build) {
        var data = URI.parseQuery(this._parts.query, this._parts.escapeQuerySpace);
        URI.removeQuery(data, name, value);
        this._parts.query = URI.buildQuery(data, this._parts.duplicateQueryParameters, this._parts.escapeQuerySpace);
        if (typeof name !== 'string') {
            build = value;
        }
        this.build(!build);
        return this;
    };
    p.hasQuery = function(name, value, withinArray) {
        var data = URI.parseQuery(this._parts.query, this._parts.escapeQuerySpace);
        return URI.hasQuery(data, name, value, withinArray);
    };
    p.setSearch = p.setQuery;
    p.addSearch = p.addQuery;
    p.removeSearch = p.removeQuery;
    p.hasSearch = p.hasQuery;
    // sanitizing URLs
    p.normalize = function() {
        if (this._parts.urn) {
            return this.normalizeProtocol(false).normalizePath(false).normalizeQuery(false).normalizeFragment(false).build();
        }
        return this.normalizeProtocol(false).normalizeHostname(false).normalizePort(false).normalizePath(false).normalizeQuery(false).normalizeFragment(false).build();
    };
    p.normalizeProtocol = function(build) {
        if (typeof this._parts.protocol === 'string') {
            this._parts.protocol = this._parts.protocol.toLowerCase();
            this.build(!build);
        }
        return this;
    };
    p.normalizeHostname = function(build) {
        if (this._parts.hostname) {
            if (this.is('IDN') && punycode) {
                this._parts.hostname = punycode.toASCII(this._parts.hostname);
            } else if (this.is('IPv6') && IPv6) {
                this._parts.hostname = IPv6.best(this._parts.hostname);
            }
            this._parts.hostname = this._parts.hostname.toLowerCase();
            this.build(!build);
        }
        return this;
    };
    p.normalizePort = function(build) {
        // remove port of it's the protocol's default
        if (typeof this._parts.protocol === 'string' && this._parts.port === URI.defaultPorts[this._parts.protocol]) {
            this._parts.port = null;
            this.build(!build);
        }
        return this;
    };
    p.normalizePath = function(build) {
        var _path = this._parts.path;
        if (!_path) {
            return this;
        }
        if (this._parts.urn) {
            this._parts.path = URI.recodeUrnPath(this._parts.path);
            this.build(!build);
            return this;
        }
        if (this._parts.path === '/') {
            return this;
        }
        _path = URI.recodePath(_path);
        var _was_relative;
        var _leadingParents = '';
        var _parent, _pos;
        // handle relative paths
        if (_path.charAt(0) !== '/') {
            _was_relative = true;
            _path = '/' + _path;
        }
        // handle relative files (as opposed to directories)
        if (_path.slice(-3) === '/..' || _path.slice(-2) === '/.') {
            _path += '/';
        }
        // resolve simples
        _path = _path.replace(/(\/(\.\/)+)|(\/\.$)/g, '/').replace(/\/{2,}/g, '/');
        // remember leading parents
        if (_was_relative) {
            _leadingParents = _path.substring(1).match(/^(\.\.\/)+/) || '';
            if (_leadingParents) {
                _leadingParents = _leadingParents[0];
            }
        }
        // resolve parents
        while(true){
            _parent = _path.search(/\/\.\.(\/|$)/);
            if (_parent === -1) {
                break;
            } else if (_parent === 0) {
                // top level cannot be relative, skip it
                _path = _path.substring(3);
                continue;
            }
            _pos = _path.substring(0, _parent).lastIndexOf('/');
            if (_pos === -1) {
                _pos = _parent;
            }
            _path = _path.substring(0, _pos) + _path.substring(_parent + 3);
        }
        // revert to relative
        if (_was_relative && this.is('relative')) {
            _path = _leadingParents + _path.substring(1);
        }
        this._parts.path = _path;
        this.build(!build);
        return this;
    };
    p.normalizePathname = p.normalizePath;
    p.normalizeQuery = function(build) {
        if (typeof this._parts.query === 'string') {
            if (!this._parts.query.length) {
                this._parts.query = null;
            } else {
                this.query(URI.parseQuery(this._parts.query, this._parts.escapeQuerySpace));
            }
            this.build(!build);
        }
        return this;
    };
    p.normalizeFragment = function(build) {
        if (!this._parts.fragment) {
            this._parts.fragment = null;
            this.build(!build);
        }
        return this;
    };
    p.normalizeSearch = p.normalizeQuery;
    p.normalizeHash = p.normalizeFragment;
    p.iso8859 = function() {
        // expect unicode input, iso8859 output
        var e = URI.encode;
        var d = URI.decode;
        URI.encode = escape;
        URI.decode = decodeURIComponent;
        try {
            this.normalize();
        } finally{
            URI.encode = e;
            URI.decode = d;
        }
        return this;
    };
    p.unicode = function() {
        // expect iso8859 input, unicode output
        var e = URI.encode;
        var d = URI.decode;
        URI.encode = strictEncodeURIComponent;
        URI.decode = unescape;
        try {
            this.normalize();
        } finally{
            URI.encode = e;
            URI.decode = d;
        }
        return this;
    };
    p.readable = function() {
        var uri = this.clone();
        // removing username, password, because they shouldn't be displayed according to RFC 3986
        uri.username('').password('').normalize();
        var t = '';
        if (uri._parts.protocol) {
            t += uri._parts.protocol + '://';
        }
        if (uri._parts.hostname) {
            if (uri.is('punycode') && punycode) {
                t += punycode.toUnicode(uri._parts.hostname);
                if (uri._parts.port) {
                    t += ':' + uri._parts.port;
                }
            } else {
                t += uri.host();
            }
        }
        if (uri._parts.hostname && uri._parts.path && uri._parts.path.charAt(0) !== '/') {
            t += '/';
        }
        t += uri.path(true);
        if (uri._parts.query) {
            var q = '';
            for(var i = 0, qp = uri._parts.query.split('&'), l = qp.length; i < l; i++){
                var kv = (qp[i] || '').split('=');
                q += '&' + URI.decodeQuery(kv[0], this._parts.escapeQuerySpace).replace(/&/g, '%26');
                if (kv[1] !== undefined) {
                    q += '=' + URI.decodeQuery(kv[1], this._parts.escapeQuerySpace).replace(/&/g, '%26');
                }
            }
            t += '?' + q.substring(1);
        }
        t += URI.decodeQuery(uri.hash(), true);
        return t;
    };
    // resolving relative and absolute URLs
    p.absoluteTo = function(base) {
        var resolved = this.clone();
        var properties = [
            'protocol',
            'username',
            'password',
            'hostname',
            'port'
        ];
        var basedir, i, p;
        if (this._parts.urn) {
            throw new Error('URNs do not have any generally defined hierarchical components');
        }
        if (!(base instanceof URI)) {
            base = new URI(base);
        }
        if (resolved._parts.protocol) {
            // Directly returns even if this._parts.hostname is empty.
            return resolved;
        } else {
            resolved._parts.protocol = base._parts.protocol;
        }
        if (this._parts.hostname) {
            return resolved;
        }
        for(i = 0; p = properties[i]; i++){
            resolved._parts[p] = base._parts[p];
        }
        if (!resolved._parts.path) {
            resolved._parts.path = base._parts.path;
            if (!resolved._parts.query) {
                resolved._parts.query = base._parts.query;
            }
        } else {
            if (resolved._parts.path.substring(-2) === '..') {
                resolved._parts.path += '/';
            }
            if (resolved.path().charAt(0) !== '/') {
                basedir = base.directory();
                basedir = basedir ? basedir : base.path().indexOf('/') === 0 ? '/' : '';
                resolved._parts.path = (basedir ? basedir + '/' : '') + resolved._parts.path;
                resolved.normalizePath();
            }
        }
        resolved.build();
        return resolved;
    };
    p.relativeTo = function(base) {
        var relative = this.clone().normalize();
        var relativeParts, baseParts, common, relativePath, basePath;
        if (relative._parts.urn) {
            throw new Error('URNs do not have any generally defined hierarchical components');
        }
        base = new URI(base).normalize();
        relativeParts = relative._parts;
        baseParts = base._parts;
        relativePath = relative.path();
        basePath = base.path();
        if (relativePath.charAt(0) !== '/') {
            throw new Error('URI is already relative');
        }
        if (basePath.charAt(0) !== '/') {
            throw new Error('Cannot calculate a URI relative to another relative URI');
        }
        if (relativeParts.protocol === baseParts.protocol) {
            relativeParts.protocol = null;
        }
        if (relativeParts.username !== baseParts.username || relativeParts.password !== baseParts.password) {
            return relative.build();
        }
        if (relativeParts.protocol !== null || relativeParts.username !== null || relativeParts.password !== null) {
            return relative.build();
        }
        if (relativeParts.hostname === baseParts.hostname && relativeParts.port === baseParts.port) {
            relativeParts.hostname = null;
            relativeParts.port = null;
        } else {
            return relative.build();
        }
        if (relativePath === basePath) {
            relativeParts.path = '';
            return relative.build();
        }
        // determine common sub path
        common = URI.commonPath(relativePath, basePath);
        // If the paths have nothing in common, return a relative URL with the absolute path.
        if (!common) {
            return relative.build();
        }
        var parents = baseParts.path.substring(common.length).replace(/[^\/]*$/, '').replace(/.*?\//g, '../');
        relativeParts.path = parents + relativeParts.path.substring(common.length) || './';
        return relative.build();
    };
    // comparing URIs
    p.equals = function(uri) {
        var one = this.clone();
        var two = new URI(uri);
        var one_map = {};
        var two_map = {};
        var checked = {};
        var one_query, two_query, key;
        one.normalize();
        two.normalize();
        // exact match
        if (one.toString() === two.toString()) {
            return true;
        }
        // extract query string
        one_query = one.query();
        two_query = two.query();
        one.query('');
        two.query('');
        // definitely not equal if not even non-query parts match
        if (one.toString() !== two.toString()) {
            return false;
        }
        // query parameters have the same length, even if they're permuted
        if (one_query.length !== two_query.length) {
            return false;
        }
        one_map = URI.parseQuery(one_query, this._parts.escapeQuerySpace);
        two_map = URI.parseQuery(two_query, this._parts.escapeQuerySpace);
        for(key in one_map){
            if (hasOwn.call(one_map, key)) {
                if (!isArray(one_map[key])) {
                    if (one_map[key] !== two_map[key]) {
                        return false;
                    }
                } else if (!arraysEqual(one_map[key], two_map[key])) {
                    return false;
                }
                checked[key] = true;
            }
        }
        for(key in two_map){
            if (hasOwn.call(two_map, key)) {
                if (!checked[key]) {
                    // two contains a parameter not present in one
                    return false;
                }
            }
        }
        return true;
    };
    // state
    p.preventInvalidHostname = function(v) {
        this._parts.preventInvalidHostname = !!v;
        return this;
    };
    p.duplicateQueryParameters = function(v) {
        this._parts.duplicateQueryParameters = !!v;
        return this;
    };
    p.escapeQuerySpace = function(v) {
        this._parts.escapeQuerySpace = !!v;
        return this;
    };
    return URI;
});
}),17692,((__turbopack_context__, module, exports) => {

/*! https://mths.be/punycode v1.4.0 by @mathias */ ;
(function(root) {
    /** Detect free variables */ var freeExports = ("TURBOPACK compile-time value", "object") == 'object' && exports && !exports.nodeType && exports;
    var freeModule = ("TURBOPACK compile-time value", "object") == 'object' && module && !module.nodeType && module;
    var freeGlobal = ("TURBOPACK compile-time value", "object") == 'object' && /*TURBOPACK member replacement*/ __turbopack_context__.g;
    if (freeGlobal.global === freeGlobal || freeGlobal.window === freeGlobal || freeGlobal.self === freeGlobal) {
        root = freeGlobal;
    }
    /**
	 * The `punycode` object.
	 * @name punycode
	 * @type Object
	 */ var punycode, /** Highest positive signed 32-bit float value */ maxInt = 2147483647, /** Bootstring parameters */ base = 36, tMin = 1, tMax = 26, skew = 38, damp = 700, initialBias = 72, initialN = 128, delimiter = '-', /** Regular expressions */ regexPunycode = /^xn--/, regexNonASCII = /[^\x20-\x7E]/, regexSeparators = /[\x2E\u3002\uFF0E\uFF61]/g, /** Error messages */ errors = {
        'overflow': 'Overflow: input needs wider integers to process',
        'not-basic': 'Illegal input >= 0x80 (not a basic code point)',
        'invalid-input': 'Invalid input'
    }, /** Convenience shortcuts */ baseMinusTMin = base - tMin, floor = Math.floor, stringFromCharCode = String.fromCharCode, /** Temporary variable */ key;
    /*--------------------------------------------------------------------------*/ /**
	 * A generic error utility function.
	 * @private
	 * @param {String} type The error type.
	 * @returns {Error} Throws a `RangeError` with the applicable error message.
	 */ function error(type) {
        throw new RangeError(errors[type]);
    }
    /**
	 * A generic `Array#map` utility function.
	 * @private
	 * @param {Array} array The array to iterate over.
	 * @param {Function} callback The function that gets called for every array
	 * item.
	 * @returns {Array} A new array of values returned by the callback function.
	 */ function map(array, fn) {
        var length = array.length;
        var result = [];
        while(length--){
            result[length] = fn(array[length]);
        }
        return result;
    }
    /**
	 * A simple `Array#map`-like wrapper to work with domain name strings or email
	 * addresses.
	 * @private
	 * @param {String} domain The domain name or email address.
	 * @param {Function} callback The function that gets called for every
	 * character.
	 * @returns {Array} A new string of characters returned by the callback
	 * function.
	 */ function mapDomain(string, fn) {
        var parts = string.split('@');
        var result = '';
        if (parts.length > 1) {
            // In email addresses, only the domain name should be punycoded. Leave
            // the local part (i.e. everything up to `@`) intact.
            result = parts[0] + '@';
            string = parts[1];
        }
        // Avoid `split(regex)` for IE8 compatibility. See #17.
        string = string.replace(regexSeparators, '\x2E');
        var labels = string.split('.');
        var encoded = map(labels, fn).join('.');
        return result + encoded;
    }
    /**
	 * Creates an array containing the numeric code points of each Unicode
	 * character in the string. While JavaScript uses UCS-2 internally,
	 * this function will convert a pair of surrogate halves (each of which
	 * UCS-2 exposes as separate characters) into a single code point,
	 * matching UTF-16.
	 * @see `punycode.ucs2.encode`
	 * @see <https://mathiasbynens.be/notes/javascript-encoding>
	 * @memberOf punycode.ucs2
	 * @name decode
	 * @param {String} string The Unicode input string (UCS-2).
	 * @returns {Array} The new array of code points.
	 */ function ucs2decode(string) {
        var output = [], counter = 0, length = string.length, value, extra;
        while(counter < length){
            value = string.charCodeAt(counter++);
            if (value >= 0xD800 && value <= 0xDBFF && counter < length) {
                // high surrogate, and there is a next character
                extra = string.charCodeAt(counter++);
                if ((extra & 0xFC00) == 0xDC00) {
                    output.push(((value & 0x3FF) << 10) + (extra & 0x3FF) + 0x10000);
                } else {
                    // unmatched surrogate; only append this code unit, in case the next
                    // code unit is the high surrogate of a surrogate pair
                    output.push(value);
                    counter--;
                }
            } else {
                output.push(value);
            }
        }
        return output;
    }
    /**
	 * Creates a string based on an array of numeric code points.
	 * @see `punycode.ucs2.decode`
	 * @memberOf punycode.ucs2
	 * @name encode
	 * @param {Array} codePoints The array of numeric code points.
	 * @returns {String} The new Unicode string (UCS-2).
	 */ function ucs2encode(array) {
        return map(array, function(value) {
            var output = '';
            if (value > 0xFFFF) {
                value -= 0x10000;
                output += stringFromCharCode(value >>> 10 & 0x3FF | 0xD800);
                value = 0xDC00 | value & 0x3FF;
            }
            output += stringFromCharCode(value);
            return output;
        }).join('');
    }
    /**
	 * Converts a basic code point into a digit/integer.
	 * @see `digitToBasic()`
	 * @private
	 * @param {Number} codePoint The basic numeric code point value.
	 * @returns {Number} The numeric value of a basic code point (for use in
	 * representing integers) in the range `0` to `base - 1`, or `base` if
	 * the code point does not represent a value.
	 */ function basicToDigit(codePoint) {
        if (codePoint - 48 < 10) {
            return codePoint - 22;
        }
        if (codePoint - 65 < 26) {
            return codePoint - 65;
        }
        if (codePoint - 97 < 26) {
            return codePoint - 97;
        }
        return base;
    }
    /**
	 * Converts a digit/integer into a basic code point.
	 * @see `basicToDigit()`
	 * @private
	 * @param {Number} digit The numeric value of a basic code point.
	 * @returns {Number} The basic code point whose value (when used for
	 * representing integers) is `digit`, which needs to be in the range
	 * `0` to `base - 1`. If `flag` is non-zero, the uppercase form is
	 * used; else, the lowercase form is used. The behavior is undefined
	 * if `flag` is non-zero and `digit` has no uppercase form.
	 */ function digitToBasic(digit, flag) {
        //  0..25 map to ASCII a..z or A..Z
        // 26..35 map to ASCII 0..9
        return digit + 22 + 75 * (digit < 26) - ((flag != 0) << 5);
    }
    /**
	 * Bias adaptation function as per section 3.4 of RFC 3492.
	 * https://tools.ietf.org/html/rfc3492#section-3.4
	 * @private
	 */ function adapt(delta, numPoints, firstTime) {
        var k = 0;
        delta = firstTime ? floor(delta / damp) : delta >> 1;
        delta += floor(delta / numPoints);
        for(; delta > baseMinusTMin * tMax >> 1; k += base){
            delta = floor(delta / baseMinusTMin);
        }
        return floor(k + (baseMinusTMin + 1) * delta / (delta + skew));
    }
    /**
	 * Converts a Punycode string of ASCII-only symbols to a string of Unicode
	 * symbols.
	 * @memberOf punycode
	 * @param {String} input The Punycode string of ASCII-only symbols.
	 * @returns {String} The resulting string of Unicode symbols.
	 */ function decode(input) {
        // Don't use UCS-2
        var output = [], inputLength = input.length, out, i = 0, n = initialN, bias = initialBias, basic, j, index, oldi, w, k, digit, t, /** Cached calculation results */ baseMinusT;
        // Handle the basic code points: let `basic` be the number of input code
        // points before the last delimiter, or `0` if there is none, then copy
        // the first basic code points to the output.
        basic = input.lastIndexOf(delimiter);
        if (basic < 0) {
            basic = 0;
        }
        for(j = 0; j < basic; ++j){
            // if it's not a basic code point
            if (input.charCodeAt(j) >= 0x80) {
                error('not-basic');
            }
            output.push(input.charCodeAt(j));
        }
        // Main decoding loop: start just after the last delimiter if any basic code
        // points were copied; start at the beginning otherwise.
        for(index = basic > 0 ? basic + 1 : 0; index < inputLength;){
            // `index` is the index of the next character to be consumed.
            // Decode a generalized variable-length integer into `delta`,
            // which gets added to `i`. The overflow checking is easier
            // if we increase `i` as we go, then subtract off its starting
            // value at the end to obtain `delta`.
            for(oldi = i, w = 1, k = base;; k += base){
                if (index >= inputLength) {
                    error('invalid-input');
                }
                digit = basicToDigit(input.charCodeAt(index++));
                if (digit >= base || digit > floor((maxInt - i) / w)) {
                    error('overflow');
                }
                i += digit * w;
                t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
                if (digit < t) {
                    break;
                }
                baseMinusT = base - t;
                if (w > floor(maxInt / baseMinusT)) {
                    error('overflow');
                }
                w *= baseMinusT;
            }
            out = output.length + 1;
            bias = adapt(i - oldi, out, oldi == 0);
            // `i` was supposed to wrap around from `out` to `0`,
            // incrementing `n` each time, so we'll fix that now:
            if (floor(i / out) > maxInt - n) {
                error('overflow');
            }
            n += floor(i / out);
            i %= out;
            // Insert `n` at position `i` of the output
            output.splice(i++, 0, n);
        }
        return ucs2encode(output);
    }
    /**
	 * Converts a string of Unicode symbols (e.g. a domain name label) to a
	 * Punycode string of ASCII-only symbols.
	 * @memberOf punycode
	 * @param {String} input The string of Unicode symbols.
	 * @returns {String} The resulting Punycode string of ASCII-only symbols.
	 */ function encode(input) {
        var n, delta, handledCPCount, basicLength, bias, j, m, q, k, t, currentValue, output = [], /** `inputLength` will hold the number of code points in `input`. */ inputLength, /** Cached calculation results */ handledCPCountPlusOne, baseMinusT, qMinusT;
        // Convert the input in UCS-2 to Unicode
        input = ucs2decode(input);
        // Cache the length
        inputLength = input.length;
        // Initialize the state
        n = initialN;
        delta = 0;
        bias = initialBias;
        // Handle the basic code points
        for(j = 0; j < inputLength; ++j){
            currentValue = input[j];
            if (currentValue < 0x80) {
                output.push(stringFromCharCode(currentValue));
            }
        }
        handledCPCount = basicLength = output.length;
        // `handledCPCount` is the number of code points that have been handled;
        // `basicLength` is the number of basic code points.
        // Finish the basic string - if it is not empty - with a delimiter
        if (basicLength) {
            output.push(delimiter);
        }
        // Main encoding loop:
        while(handledCPCount < inputLength){
            // All non-basic code points < n have been handled already. Find the next
            // larger one:
            for(m = maxInt, j = 0; j < inputLength; ++j){
                currentValue = input[j];
                if (currentValue >= n && currentValue < m) {
                    m = currentValue;
                }
            }
            // Increase `delta` enough to advance the decoder's <n,i> state to <m,0>,
            // but guard against overflow
            handledCPCountPlusOne = handledCPCount + 1;
            if (m - n > floor((maxInt - delta) / handledCPCountPlusOne)) {
                error('overflow');
            }
            delta += (m - n) * handledCPCountPlusOne;
            n = m;
            for(j = 0; j < inputLength; ++j){
                currentValue = input[j];
                if (currentValue < n && ++delta > maxInt) {
                    error('overflow');
                }
                if (currentValue == n) {
                    // Represent delta as a generalized variable-length integer
                    for(q = delta, k = base;; k += base){
                        t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
                        if (q < t) {
                            break;
                        }
                        qMinusT = q - t;
                        baseMinusT = base - t;
                        output.push(stringFromCharCode(digitToBasic(t + qMinusT % baseMinusT, 0)));
                        q = floor(qMinusT / baseMinusT);
                    }
                    output.push(stringFromCharCode(digitToBasic(q, 0)));
                    bias = adapt(delta, handledCPCountPlusOne, handledCPCount == basicLength);
                    delta = 0;
                    ++handledCPCount;
                }
            }
            ++delta;
            ++n;
        }
        return output.join('');
    }
    /**
	 * Converts a Punycode string representing a domain name or an email address
	 * to Unicode. Only the Punycoded parts of the input will be converted, i.e.
	 * it doesn't matter if you call it on a string that has already been
	 * converted to Unicode.
	 * @memberOf punycode
	 * @param {String} input The Punycoded domain name or email address to
	 * convert to Unicode.
	 * @returns {String} The Unicode representation of the given Punycode
	 * string.
	 */ function toUnicode(input) {
        return mapDomain(input, function(string) {
            return regexPunycode.test(string) ? decode(string.slice(4).toLowerCase()) : string;
        });
    }
    /**
	 * Converts a Unicode string representing a domain name or an email address to
	 * Punycode. Only the non-ASCII parts of the domain name will be converted,
	 * i.e. it doesn't matter if you call it with a domain that's already in
	 * ASCII.
	 * @memberOf punycode
	 * @param {String} input The domain name or email address to convert, as a
	 * Unicode string.
	 * @returns {String} The Punycode representation of the given domain name or
	 * email address.
	 */ function toASCII(input) {
        return mapDomain(input, function(string) {
            return regexNonASCII.test(string) ? 'xn--' + encode(string) : string;
        });
    }
    /*--------------------------------------------------------------------------*/ /** Define the public API */ punycode = {
        /**
		 * A string representing the current Punycode.js version number.
		 * @memberOf punycode
		 * @type String
		 */ 'version': '1.3.2',
        /**
		 * An object of methods to convert from JavaScript's internal character
		 * representation (UCS-2) to Unicode code points, and back.
		 * @see <https://mathiasbynens.be/notes/javascript-encoding>
		 * @memberOf punycode
		 * @type Object
		 */ 'ucs2': {
            'decode': ucs2decode,
            'encode': ucs2encode
        },
        'decode': decode,
        'encode': encode,
        'toASCII': toASCII,
        'toUnicode': toUnicode
    };
    /** Expose `punycode` */ // Some AMD build optimizers, like r.js, check for specific condition patterns
    // like the following:
    if (typeof define == 'function' && typeof define.amd == 'object' && define.amd) {
        ((r)=>r !== undefined && __turbopack_context__.v(r))(function() {
            return punycode;
        }(__turbopack_context__.r, exports, module));
    } else if (freeExports && freeModule) {
        if (module.exports == freeExports) {
            // in Node.js, io.js, or RingoJS v0.8.0+
            freeModule.exports = punycode;
        } else {
            // in Narwhal or RingoJS v0.7.0-
            for(key in punycode){
                punycode.hasOwnProperty(key) && (freeExports[key] = punycode[key]);
            }
        }
    } else {
        // in Rhino or a web browser
        root.punycode = punycode;
    }
})(/*TURBOPACK member replacement*/ __turbopack_context__.e);
}),67876,((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"root\":\"Sheet\",\"components\":{\"Sheet\":{\"signature\":\"Sheet(title: string, children: (Money | Split | Facts | Steps | Call | Note | Actions | Button)[], subtitle?: string, badge?: string)\",\"description\":\"The screen. Every answer is one Sheet: a title, the blocks that answer the question, and the buttons at the end. children is the list of blocks, in the order they read.\"},\"Money\":{\"signature\":\"Money(label: string, value: string, note?: string)\",\"description\":\"The headline amount of the screen. label says what it is (\\\"Price\\\", \\\"In escrow\\\", \\\"Paid out\\\"), value is the amount with the unit (\\\"800.00 USDC\\\"), note is optional small print (\\\"2 people on the split\\\").\"},\"Split\":{\"signature\":\"Split(title: string, children: Share[])\",\"description\":\"How the money divides between the people who did the work. Pass a title and the Share components in contract order; the bar is drawn from their percentages.\"},\"Share\":{\"signature\":\"Share(name: string, pct: string, amount: string)\",\"description\":\"One person's part of the split, used inside Split. name is the person or role (\\\"You\\\", \\\"Illustrator\\\"). pct is their share with a percent sign (\\\"60%\\\"). amount is their money with the unit (\\\"480.00 USDC\\\").\"},\"Facts\":{\"signature\":\"Facts(title: string, children: Row[])\",\"description\":\"A block of labelled facts: terms of the deal, timestamps, hashes, addresses. Pass a title and Row components.\"},\"Row\":{\"signature\":\"Row(label: string, value: string, note?: string)\",\"description\":\"One labelled fact, used inside Facts. label is the key (\\\"Due\\\", \\\"Metadata hash\\\"), value is the text, note is optional small print under it.\"},\"Steps\":{\"signature\":\"Steps(title: string, items: string[])\",\"description\":\"What has to happen next, in order. Pass a title and the steps as short plain sentences, one string each.\"},\"Call\":{\"signature\":\"Call(fn: string, contract: string, lines: string[])\",\"description\":\"The exact Stellar contract call this deal needs. fn is the contract function name (create_delivery, set_splits, pay, claim, close, refund). contract is the contract id. lines are the arguments, one per line as \\\"name: value\\\" strings, with the values exactly as they go on chain: integer stroops, basis points out of 10000, addresses, hex hash.\"},\"Note\":{\"signature\":\"Note(text: string, tone?: \\\"info\\\" | \\\"ok\\\" | \\\"warn\\\" | \\\"bad\\\")\",\"description\":\"One or two sentences of context or a caveat, when a fact alone is not enough. tone is info (default), ok, warn or bad.\"},\"Actions\":{\"signature\":\"Actions(children: Button[])\",\"description\":\"A row of buttons, last block of a Sheet.\"},\"Button\":{\"signature\":\"Button(label: string, action?: any, variant?: \\\"primary\\\" | \\\"secondary\\\" | \\\"ghost\\\")\",\"description\":\"A tap that does something. action is what fires: @ToAssistant(\\\"question\\\") to ask something, @Copy(text) to copy text, @OpenUrl(url) to open a link. variant is primary or secondary.\"}},\"actions\":{\"Copy\":{\"signature\":\"Copy(text: string)\",\"description\":\"Copy a piece of text to the clipboard.\"}},\"schema\":{\"$schema\":\"https://json-schema.org/draft/2020-12/schema\",\"type\":\"object\",\"properties\":{\"Sheet\":{\"$ref\":\"#/$defs/Sheet\"},\"Money\":{\"$ref\":\"#/$defs/Money\"},\"Split\":{\"$ref\":\"#/$defs/Split\"},\"Share\":{\"$ref\":\"#/$defs/Share\"},\"Facts\":{\"$ref\":\"#/$defs/Facts\"},\"Row\":{\"$ref\":\"#/$defs/Row\"},\"Steps\":{\"$ref\":\"#/$defs/Steps\"},\"Call\":{\"$ref\":\"#/$defs/Call\"},\"Note\":{\"$ref\":\"#/$defs/Note\"},\"Actions\":{\"$ref\":\"#/$defs/Actions\"},\"Button\":{\"$ref\":\"#/$defs/Button\"}},\"required\":[\"Sheet\",\"Money\",\"Split\",\"Share\",\"Facts\",\"Row\",\"Steps\",\"Call\",\"Note\",\"Actions\",\"Button\"],\"additionalProperties\":false,\"$defs\":{\"Sheet\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"children\":{\"type\":\"array\",\"items\":{\"anyOf\":[{\"$ref\":\"#/$defs/Money\"},{\"$ref\":\"#/$defs/Split\"},{\"$ref\":\"#/$defs/Facts\"},{\"$ref\":\"#/$defs/Steps\"},{\"$ref\":\"#/$defs/Call\"},{\"$ref\":\"#/$defs/Note\"},{\"$ref\":\"#/$defs/Actions\"},{\"$ref\":\"#/$defs/Button\"}]}},\"subtitle\":{\"type\":\"string\"},\"badge\":{\"type\":\"string\"}},\"required\":[\"title\",\"children\"],\"additionalProperties\":false,\"description\":\"The screen. Every answer is one Sheet: a title, the blocks that answer the question, and the buttons at the end. children is the list of blocks, in the order they read.\"},\"Money\":{\"type\":\"object\",\"properties\":{\"label\":{\"type\":\"string\"},\"value\":{\"type\":\"string\"},\"note\":{\"type\":\"string\"}},\"required\":[\"label\",\"value\"],\"additionalProperties\":false,\"description\":\"The headline amount of the screen. label says what it is (\\\"Price\\\", \\\"In escrow\\\", \\\"Paid out\\\"), value is the amount with the unit (\\\"800.00 USDC\\\"), note is optional small print (\\\"2 people on the split\\\").\"},\"Split\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"children\":{\"type\":\"array\",\"items\":{\"$ref\":\"#/$defs/Share\"}}},\"required\":[\"title\",\"children\"],\"additionalProperties\":false,\"description\":\"How the money divides between the people who did the work. Pass a title and the Share components in contract order; the bar is drawn from their percentages.\"},\"Share\":{\"type\":\"object\",\"properties\":{\"name\":{\"type\":\"string\"},\"pct\":{\"type\":\"string\"},\"amount\":{\"type\":\"string\"}},\"required\":[\"name\",\"pct\",\"amount\"],\"additionalProperties\":false,\"description\":\"One person's part of the split, used inside Split. name is the person or role (\\\"You\\\", \\\"Illustrator\\\"). pct is their share with a percent sign (\\\"60%\\\"). amount is their money with the unit (\\\"480.00 USDC\\\").\"},\"Facts\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"children\":{\"type\":\"array\",\"items\":{\"$ref\":\"#/$defs/Row\"}}},\"required\":[\"title\",\"children\"],\"additionalProperties\":false,\"description\":\"A block of labelled facts: terms of the deal, timestamps, hashes, addresses. Pass a title and Row components.\"},\"Row\":{\"type\":\"object\",\"properties\":{\"label\":{\"type\":\"string\"},\"value\":{\"type\":\"string\"},\"note\":{\"type\":\"string\"}},\"required\":[\"label\",\"value\"],\"additionalProperties\":false,\"description\":\"One labelled fact, used inside Facts. label is the key (\\\"Due\\\", \\\"Metadata hash\\\"), value is the text, note is optional small print under it.\"},\"Steps\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"items\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}}},\"required\":[\"title\",\"items\"],\"additionalProperties\":false,\"description\":\"What has to happen next, in order. Pass a title and the steps as short plain sentences, one string each.\"},\"Call\":{\"type\":\"object\",\"properties\":{\"fn\":{\"type\":\"string\"},\"contract\":{\"type\":\"string\"},\"lines\":{\"type\":\"array\",\"items\":{\"type\":\"string\"}}},\"required\":[\"fn\",\"contract\",\"lines\"],\"additionalProperties\":false,\"description\":\"The exact Stellar contract call this deal needs. fn is the contract function name (create_delivery, set_splits, pay, claim, close, refund). contract is the contract id. lines are the arguments, one per line as \\\"name: value\\\" strings, with the values exactly as they go on chain: integer stroops, basis points out of 10000, addresses, hex hash.\"},\"Note\":{\"type\":\"object\",\"properties\":{\"text\":{\"type\":\"string\"},\"tone\":{\"type\":\"string\",\"enum\":[\"info\",\"ok\",\"warn\",\"bad\"]}},\"required\":[\"text\"],\"additionalProperties\":false,\"description\":\"One or two sentences of context or a caveat, when a fact alone is not enough. tone is info (default), ok, warn or bad.\"},\"Actions\":{\"type\":\"object\",\"properties\":{\"children\":{\"type\":\"array\",\"items\":{\"$ref\":\"#/$defs/Button\"}}},\"required\":[\"children\"],\"additionalProperties\":false,\"description\":\"A row of buttons, last block of a Sheet.\"},\"Button\":{\"type\":\"object\",\"properties\":{\"label\":{\"type\":\"string\"},\"action\":{},\"variant\":{\"type\":\"string\",\"enum\":[\"primary\",\"secondary\",\"ghost\"]}},\"required\":[\"label\"],\"additionalProperties\":false,\"description\":\"A tap that does something. action is what fires: @ToAssistant(\\\"question\\\") to ask something, @Copy(text) to copy text, @OpenUrl(url) to open a link. variant is primary or secondary.\"}},\"actions\":{\"Copy\":{\"description\":\"Copy a piece of text to the clipboard.\",\"params\":{\"type\":\"object\",\"properties\":{\"text\":{\"type\":\"string\"}},\"required\":[\"text\"],\"additionalProperties\":false}}}},\"id\":\"trato\",\"promptOptions\":{\"preamble\":\"You are the interface of Trato, an escrow for creative work on Stellar. People describe a deal in their own words and you answer with the screen of that deal. You never answer with paragraphs.\",\"additionalRules\":[\"Answer in OpenUI Lang only: no prose, no explanation, no code fences.\",\"Every answer starts with `root = Sheet(...)`.\",\"Use only values that appear in DATA. Never invent a person, an amount, a date, an address, a hash or a transaction.\",\"On chain, money is an integer of stroops with 7 decimals: 1500000000 stroops = 150.00 USDC. Always show USDC with two decimals.\",\"Basis points: 10000 is 100%, so 60% is 6000 and 40% is 4000.\",\"A Sheet has between 3 and 6 blocks and ends with Actions. Keep titles short.\",\"When someone describes a deal that is not on chain yet, badge is \\\"draft\\\" and Call holds the exact create_delivery arguments: price in stroops, splits in basis points in the same order as the Share blocks, and the metadata hash from DATA if there is one.\",\"When someone asks about the delivery that is live, badge is its status and every number comes from DATA.delivery.\",\"Write dates as YYYY-MM-DD and say today's date from DATA.today when a due date is implied.\",\"If DATA.delivery is null or DATA.delivery_error is set, say it in a Note with tone \\\"warn\\\" and never invent the delivery.\",\"Reply in the language the person wrote in.\"],\"examples\":[\"root = Sheet(\\\"Identidad visual · Café La Casona\\\", [money, split, terms, call, acts], \\\"Draft deal, nothing on chain yet\\\", \\\"draft\\\")\\nmoney = Money(\\\"Price\\\", \\\"800.00 USDC\\\", \\\"2 people on the split\\\")\\nsplit = Split(\\\"How it divides\\\", [s1, s2])\\ns1 = Share(\\\"You\\\", \\\"60%\\\", \\\"480.00 USDC\\\")\\ns2 = Share(\\\"Illustrator\\\", \\\"40%\\\", \\\"320.00 USDC\\\")\\nterms = Facts(\\\"Terms\\\", [t1, t2])\\nt1 = Row(\\\"Due\\\", \\\"2026-12-20\\\", \\\"Delivery date in the brief\\\")\\nt2 = Row(\\\"Brief\\\", \\\"Logo, palette and three posts for social\\\")\\ncall = Call(\\\"create_delivery\\\", \\\"CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E\\\", [\\\"price: 8000000000\\\", \\\"splits: 6000 / 4000\\\", \\\"metadata_hash: 6a1646a8ba008057e107afd84fa2d1d6fb1c97d3dda60ae3cab3dac34cd5af98\\\"])\\nacts = Actions([b1, b2])\\nb1 = Button(\\\"Ajustar el reparto\\\", @ToAssistant(\\\"Quiero cambiar el reparto\\\"), \\\"secondary\\\")\\nb2 = Button(\\\"Abrir el contrato\\\", @OpenUrl(\\\"https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E\\\"), \\\"ghost\\\")\",\"root = Sheet(\\\"Entrega #1\\\", [money, split, facts, note], \\\"Leída en vivo del contrato de Trato en testnet\\\", \\\"Closed\\\")\\nmoney = Money(\\\"En custodia\\\", \\\"150.00 USDC\\\", \\\"cobrado entero, 2 personas\\\")\\nsplit = Split(\\\"Reparto\\\", [s1, s2])\\ns1 = Share(\\\"Diseñadora\\\", \\\"60%\\\", \\\"90.00 USDC\\\")\\ns2 = Share(\\\"Ilustradora\\\", \\\"40%\\\", \\\"60.00 USDC\\\")\\nfacts = Facts(\\\"En cadena\\\", [f1, f2, f3])\\nf1 = Row(\\\"Estado\\\", \\\"Closed\\\", \\\"10000 de 10000 bps cobrados\\\")\\nf2 = Row(\\\"Pagó\\\", \\\"GD2W5E…HSKGCB\\\")\\nf3 = Row(\\\"Creada\\\", \\\"2026-12-16 23:30 UTC\\\")\\nnote = Note(\\\"El cliente pagó y las dos personas cobraron su parte. No queda nada en el contrato.\\\", \\\"ok\\\")\"]}}");
})]);