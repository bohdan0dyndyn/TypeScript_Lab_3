"use strict";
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
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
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
function fetchJSON(url) {
    return __awaiter(this, void 0, void 0, function () {
        var response;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch(url)];
                case 1:
                    response = _a.sent();
                    if (!response.ok) {
                        throw new Error("HTTP error! status: ".concat(response.status));
                    }
                    return [2 /*return*/, response.json()];
            }
        });
    });
}
function renderCategoryLinks(categories) {
    var nav = document.getElementById("category-nav");
    nav.innerHTML = "";
    categories.forEach(function (cat) {
        var a = document.createElement("a");
        a.href = "#";
        a.className = "category-link";
        a.textContent = cat.name;
        a.dataset["shortname"] = cat.shortname;
        a.addEventListener("click", function (e) {
            e.preventDefault();
            loadCategory(cat.shortname);
        });
        nav.appendChild(a);
    });
    var specials = document.createElement("a");
    specials.href = "#";
    specials.className = "category-link specials";
    specials.textContent = "⭐ Specials";
    specials.addEventListener("click", function (e) {
        e.preventDefault();
        var randomIndex = Math.floor(Math.random() * categories.length);
        var randomCat = categories[randomIndex];
        loadCategory(randomCat.shortname);
    });
    nav.appendChild(specials);
}
function renderProducts(data) {
    var content = document.getElementById("content");
    var heading = document.createElement("h2");
    heading.className = "category-title";
    heading.textContent = data.categoryName;
    var grid = document.createElement("div");
    grid.className = "product-grid";
    data.items.forEach(function (product) {
        var card = document.createElement("div");
        card.className = "product-card";
        var imgSeed = product.shortname;
        var imgUrl = "https://placehold.co/200x200/e8f4f8/336699?text=".concat(encodeURIComponent(product.name.substring(0, 12)));
        card.innerHTML = "\n      <img src=\"".concat(imgUrl, "\" alt=\"").concat(product.name, "\" class=\"product-img\" loading=\"lazy\">\n      <div class=\"product-info\">\n        <h3 class=\"product-name\">").concat(product.name, "</h3>\n        <p class=\"product-desc\">").concat(product.description, "</p>\n        <span class=\"product-price\">").concat(product.price.toLocaleString("uk-UA"), " \u20B4</span>\n      </div>\n    ");
        grid.appendChild(card);
    });
    content.innerHTML = "";
    content.appendChild(heading);
    content.appendChild(grid);
}
function renderHome() {
    var content = document.getElementById("content");
    content.innerHTML = "\n    <div class=\"home-screen\">\n      <h2>\u041B\u0430\u0441\u043A\u0430\u0432\u043E \u043F\u0440\u043E\u0441\u0438\u043C\u043E \u0434\u043E <span>ShopCatalog</span></h2>\n      <p>\u041E\u0431\u0435\u0440\u0456\u0442\u044C \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0456\u044E \u0443 \u043C\u0435\u043D\u044E \u0437\u043B\u0456\u0432\u0430 \u0430\u0431\u043E \u043D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C <strong>\u041A\u0430\u0442\u0430\u043B\u043E\u0433</strong>, \u0449\u043E\u0431 \u043F\u043E\u0431\u0430\u0447\u0438\u0442\u0438 \u0432\u0441\u0456 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0456\u0457.</p>\n      <div class=\"home-illustration\">\uD83D\uDED2</div>\n    </div>\n  ";
}
function loadCatalog() {
    return __awaiter(this, void 0, void 0, function () {
        var content, categories, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    content = document.getElementById("content");
                    content.innerHTML = "<p class=\"loading\">\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F...</p>";
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, fetchJSON("data/categories.json")];
                case 2:
                    categories = _a.sent();
                    renderCategoryLinks(categories);
                    content.innerHTML = "<p class=\"info-msg\">\u041E\u0431\u0435\u0440\u0456\u0442\u044C \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0456\u044E \u0437\u0456 \u0441\u043F\u0438\u0441\u043A\u0443.</p>";
                    return [3 /*break*/, 4];
                case 3:
                    err_1 = _a.sent();
                    content.innerHTML = "<p class=\"error\">\u041F\u043E\u043C\u0438\u043B\u043A\u0430 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0443.</p>";
                    console.error(err_1);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}
function loadCategory(shortname) {
    return __awaiter(this, void 0, void 0, function () {
        var content, data, err_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    content = document.getElementById("content");
                    content.innerHTML = "<p class=\"loading\">\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u0442\u043E\u0432\u0430\u0440\u0456\u0432...</p>";
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, fetchJSON("data/".concat(shortname, ".json"))];
                case 2:
                    data = _a.sent();
                    renderProducts(data);
                    document.querySelectorAll(".category-link").forEach(function (el) {
                        el.classList.toggle("active", el.dataset["shortname"] === shortname);
                    });
                    return [3 /*break*/, 4];
                case 3:
                    err_2 = _a.sent();
                    content.innerHTML = "<p class=\"error\">\u041F\u043E\u043C\u0438\u043B\u043A\u0430 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0456\u0457 \"".concat(shortname, "\".</p>");
                    console.error(err_2);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}
document.addEventListener("DOMContentLoaded", function () {
    var homeBtn = document.getElementById("btn-home");
    var catalogBtn = document.getElementById("btn-catalog");
    homeBtn.addEventListener("click", function (e) {
        e.preventDefault();
        window.location.reload();
    });
    catalogBtn.addEventListener("click", function (e) {
        e.preventDefault();
        loadCatalog();
    });
    loadCatalog().then(function () { return renderHome(); });
});
