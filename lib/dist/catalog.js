"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
exports.getPortfolioItem = exports.getPortfolioItems = exports.getCollectionBySlug = exports.getCollections = exports.getProductBySlug = exports.getFeaturedProducts = exports.getProductParts = exports.getProducts = exports.getCategories = void 0;
var server_1 = require("next/server");
var db_1 = require("./db");
var json_list_1 = require("./json-list");
var productInclude = { category: true, type: true };
var collectionInclude = {
    category: true,
    items: { orderBy: { sort: "asc" } }
};
function toProduct(p) {
    var _a, _b, _c, _d, _e;
    var images = json_list_1.parseList(p.images);
    var specs = json_list_1.parseSpecs(p.specs);
    var colors = json_list_1.parseColors(p.colors);
    return {
        id: p.id,
        slug: p.slug,
        title: p.title,
        price: p.price,
        image: p.image,
        images: images.length
            ? __spreadArrays([p.image], images.filter(function (x) { return x !== p.image; })) : undefined,
        category: p.category.slug,
        type: (_b = (_a = p.type) === null || _a === void 0 ? void 0 : _a.slug) !== null && _b !== void 0 ? _b : "",
        description: p.description,
        features: json_list_1.parseList(p.features),
        code: (_c = p.code) !== null && _c !== void 0 ? _c : undefined,
        oldPrice: (_d = p.oldPrice) !== null && _d !== void 0 ? _d : undefined,
        shortDescription: p.shortDescription || undefined,
        specs: specs.length ? specs : undefined,
        colors: colors.length ? colors : undefined,
        featured: p.featured,
        parentId: (_e = p.parentId) !== null && _e !== void 0 ? _e : undefined
    };
}
function toCollection(c) {
    var _a;
    var partImages = {};
    for (var _i = 0, _b = c.items; _i < _b.length; _i++) {
        var it = _b[_i];
        if (it.image) {
            partImages[it.productId] = it.image;
        }
    }
    return {
        slug: c.slug,
        title: c.title,
        category: c.category.slug,
        image: c.image,
        banner: (_a = c.banner) !== null && _a !== void 0 ? _a : undefined,
        description: c.description,
        itemIds: c.items.map(function (i) { return i.productId; }),
        partImages: Object.keys(partImages).length
            ? partImages
            : undefined
    };
}
function parseImageDescriptions(value) {
    try {
        var parsed = JSON.parse(value || "[]");
        if (!Array.isArray(parsed)) {
            return [];
        }
        return parsed.map(function (item) {
            return typeof item === "string" ? item : "";
        });
    }
    catch (_a) {
        return [];
    }
}
// دسته‌بندی‌ها
function getCategories() {
    return __awaiter(this, void 0, Promise, function () {
        var rows;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, server_1.connection()];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, db_1.db.category.findMany({
                            orderBy: [{ sort: "asc" }, { id: "asc" }],
                            include: {
                                types: { orderBy: { id: "asc" } }
                            }
                        })];
                case 2:
                    rows = _a.sent();
                    return [2 /*return*/, rows.map(function (c) { return ({
                            title: c.title,
                            slug: c.slug,
                            description: c.description,
                            image: c.image,
                            items: c.types.map(function (t) { return ({
                                title: t.title,
                                slug: t.slug
                            }); })
                        }); })];
            }
        });
    });
}
exports.getCategories = getCategories;
// محصولات اصلی
function getProducts() {
    return __awaiter(this, void 0, Promise, function () {
        var rows;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, server_1.connection()];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, db_1.db.product.findMany({
                            where: {
                                active: true,
                                parentId: null
                            },
                            include: productInclude,
                            orderBy: [{ sort: "asc" }, { id: "asc" }]
                        })];
                case 2:
                    rows = _a.sent();
                    return [2 /*return*/, rows.map(toProduct)];
            }
        });
    });
}
exports.getProducts = getProducts;
// اجزای هر محصول اصلی؛ شامل اجزای قدیمی و اجزای دستی
function getProductParts(parentId) {
    return __awaiter(this, void 0, Promise, function () {
        var _a, legacyLinks, customParts, legacyParts, rows, byId_1, manualParts;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, server_1.connection()];
                case 1:
                    _b.sent();
                    return [4 /*yield*/, Promise.all([
                            db_1.db.productPart.findMany({
                                where: { parentId: parentId },
                                orderBy: [{ sort: "asc" }, { id: "asc" }]
                            }),
                            db_1.db.customProductPart.findMany({
                                where: { parentId: parentId },
                                orderBy: [{ sort: "asc" }, { id: "asc" }]
                            }),
                        ])];
                case 2:
                    _a = _b.sent(), legacyLinks = _a[0], customParts = _a[1];
                    legacyParts = [];
                    if (!legacyLinks.length) return [3 /*break*/, 4];
                    return [4 /*yield*/, db_1.db.product.findMany({
                            where: {
                                id: {
                                    "in": legacyLinks.map(function (link) { return link.partId; })
                                },
                                active: true
                            },
                            include: productInclude
                        })];
                case 3:
                    rows = _b.sent();
                    byId_1 = new Map(rows.map(function (row) { return [row.id, row]; }));
                    legacyParts = legacyLinks.flatMap(function (link) {
                        var _a, _b;
                        var product = byId_1.get(link.partId);
                        if (!product) {
                            return [];
                        }
                        var ownImages = json_list_1.parseList(link.images);
                        var images = ownImages.length
                            ? ownImages
                            : link.image
                                ? [link.image]
                                : [product.image];
                        return [
                            {
                                kind: "legacy",
                                id: product.id,
                                slug: product.slug,
                                title: product.title,
                                price: product.price,
                                oldPrice: (_a = product.oldPrice) !== null && _a !== void 0 ? _a : undefined,
                                image: (_b = images[0]) !== null && _b !== void 0 ? _b : product.image,
                                images: images,
                                imageDescriptions: parseImageDescriptions(link.imageDescriptions),
                                description: product.description,
                                features: json_list_1.parseList(product.features)
                            },
                        ];
                    });
                    _b.label = 4;
                case 4:
                    manualParts = customParts.map(function (part) {
                        var _a, _b;
                        var images = json_list_1.parseList(part.images);
                        return {
                            kind: "custom",
                            id: part.id,
                            title: part.title,
                            price: part.price,
                            oldPrice: (_a = part.oldPrice) !== null && _a !== void 0 ? _a : undefined,
                            image: (_b = images[0]) !== null && _b !== void 0 ? _b : "",
                            images: images,
                            imageDescriptions: parseImageDescriptions(part.imageDescriptions),
                            description: "",
                            features: []
                        };
                    });
                    return [2 /*return*/, __spreadArrays(legacyParts, manualParts)];
            }
        });
    });
}
exports.getProductParts = getProductParts;
// محصولات ویژه
function getFeaturedProducts(limit) {
    if (limit === void 0) { limit = 8; }
    return __awaiter(this, void 0, Promise, function () {
        var rows;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, server_1.connection()];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, db_1.db.product.findMany({
                            where: {
                                active: true,
                                featured: true,
                                parentId: null
                            },
                            include: productInclude,
                            orderBy: { id: "desc" },
                            take: limit
                        })];
                case 2:
                    rows = _a.sent();
                    return [2 /*return*/, rows.map(toProduct)];
            }
        });
    });
}
exports.getFeaturedProducts = getFeaturedProducts;
// دریافت محصول با اسلاگ
function getProductBySlug(slug) {
    return __awaiter(this, void 0, Promise, function () {
        var row;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, server_1.connection()];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, db_1.db.product.findFirst({
                            where: {
                                slug: slug,
                                active: true
                            },
                            include: productInclude
                        })];
                case 2:
                    row = _a.sent();
                    return [2 /*return*/, row ? toProduct(row) : null];
            }
        });
    });
}
exports.getProductBySlug = getProductBySlug;
// مجموعه‌ها
function getCollections() {
    return __awaiter(this, void 0, Promise, function () {
        var rows;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, server_1.connection()];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, db_1.db.collection.findMany({
                            where: { active: true },
                            include: collectionInclude,
                            orderBy: [{ sort: "asc" }, { id: "asc" }]
                        })];
                case 2:
                    rows = _a.sent();
                    return [2 /*return*/, rows.map(toCollection)];
            }
        });
    });
}
exports.getCollections = getCollections;
// دریافت مجموعه با اسلاگ
function getCollectionBySlug(slug) {
    return __awaiter(this, void 0, Promise, function () {
        var row;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, server_1.connection()];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, db_1.db.collection.findFirst({
                            where: {
                                slug: slug,
                                active: true
                            },
                            include: collectionInclude
                        })];
                case 2:
                    row = _a.sent();
                    return [2 /*return*/, row ? toCollection(row) : null];
            }
        });
    });
}
exports.getCollectionBySlug = getCollectionBySlug;
// دریافت نمونه‌کارها
function getPortfolioItems(limit) {
    return __awaiter(this, void 0, Promise, function () {
        var rows;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, server_1.connection()];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, db_1.db.portfolio.findMany({
                            where: { active: true },
                            orderBy: [{ sort: "asc" }, { id: "desc" }],
                            take: limit
                        })];
                case 2:
                    rows = _a.sent();
                    return [2 /*return*/, rows.map(function (r) { return (__assign(__assign({}, r), { images: json_list_1.parseList(r.images) })); })];
            }
        });
    });
}
exports.getPortfolioItems = getPortfolioItems;
// دریافت یک نمونه‌کار
function getPortfolioItem(id) {
    return __awaiter(this, void 0, Promise, function () {
        var r;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, server_1.connection()];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, db_1.db.portfolio.findFirst({
                            where: {
                                id: id,
                                active: true
                            }
                        })];
                case 2:
                    r = _a.sent();
                    return [2 /*return*/, r
                            ? __assign(__assign({}, r), { images: json_list_1.parseList(r.images) }) : null];
            }
        });
    });
}
exports.getPortfolioItem = getPortfolioItem;
