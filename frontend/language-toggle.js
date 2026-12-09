(() => {
    const STORAGE_KEY = "site-lang";
    const HINDI = /[\u0900-\u097f]/;
    const HINDI_RUN = /[\u0900-\u097f\u200c\u200d\u0964\u0965]+/g;
    const TRIM_SEPARATORS = /^[\s•·|\-–—,.:;&/()?!।]+|[\s•·|\-–—,.:;&/()?!।]+$/g;
    const OBSERVED_ATTRIBUTES = ["placeholder", "title", "aria-label", "alt"];
    const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "TEXTAREA", "INPUT"]);
    const ATTRIBUTE_SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG"]);
    const textOriginals = new WeakMap();
    const lastTextValues = new WeakMap();
    const attributeOriginals = new WeakMap();
    const lastAttributeValues = new WeakMap();
    let current = localStorage.getItem(STORAGE_KEY) === "hi" ? "hi" : "en";

    function englishText(value) {
        if (value === "On-Grid (बिना battery)") return "On-Grid (without battery)";
        if (!HINDI.test(value)) return value;
        const parenthetical = /\(([^()]*)\)\s*$/.exec(value);
        if (parenthetical && /[A-Za-z]/.test(parenthetical[1]) && !HINDI.test(parenthetical[1])) {
            value = parenthetical[1];
        } else if (/[|/]/.test(value)) {
            const requiredMarker = /\s*(\*)\s*$/.exec(value)?.[1] || "";
            const englishPart = value.split(/[|/]/).map((part) => part.trim()).find((part) => part && !HINDI.test(part));
            if (englishPart) {
                const openParentheses = (englishPart.match(/\(/g) || []).length;
                const closeParentheses = (englishPart.match(/\)/g) || []).length;
                const missingClosers = ")".repeat(Math.max(0, openParentheses - closeParentheses));
                value = `${englishPart}${missingClosers}${requiredMarker ? ` ${requiredMarker}` : ""}`;
            }
        }
        return value
            .replace(/([A-Za-z0-9)])\s*[|/]\s*(?=[\u0900-\u097f])/g, "$1 ")
            .replace(HINDI_RUN, " ")
            .replace(/\s*[|/]\s*(?=[*!?.,;:]?\s*$)/g, " ")
            .replace(/\s{2,}/g, " ")
            .replace(TRIM_SEPARATORS, "");
    }

    function shouldSkip(element) {
        return SKIP.has(element.tagName) || Boolean(element.closest("#lang-toggle"));
    }

    function shouldSkipAttributes(element) {
        return ATTRIBUTE_SKIP.has(element.tagName) || Boolean(element.closest("#lang-toggle"));
    }

    function textNodes(root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const parent = node.parentElement;
                return !parent || shouldSkip(parent) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
            }
        });
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        return nodes;
    }

    function writeText(node, value) {
        if (node.nodeValue !== value) {
            node.nodeValue = value;
        }
        lastTextValues.set(node, value);
    }

    function writeAttribute(element, name, value) {
        if (element.getAttribute(name) !== value) {
            element.setAttribute(name, value);
        }
        let lastValues = lastAttributeValues.get(element);
        if (!lastValues) {
            lastValues = new Map();
            lastAttributeValues.set(element, lastValues);
        }
        lastValues.set(name, value);
    }

    function processTextNode(node) {
        if (!textOriginals.has(node)) textOriginals.set(node, node.nodeValue);
        const original = textOriginals.get(node);
        const hasCompanion = HINDI.test(original) && node.parentElement?.querySelector(".page-english");
        const displayed = current === "en" ? (hasCompanion ? "" : englishText(original)) : original;
        writeText(node, displayed);
        const parent = node.parentElement;
        if (!parent) return;
        if (current === "en" && !displayed.trim() && parent.childElementCount === 0 && !parent.textContent.trim()) {
            parent.classList.add("lang-empty");
        } else {
            parent.classList.remove("lang-empty");
        }
    }

    function processAttributes(element) {
        if (shouldSkipAttributes(element)) return;
        let originals = attributeOriginals.get(element);
        if (!originals) {
            originals = new Map();
            attributeOriginals.set(element, originals);
        }
        for (const name of OBSERVED_ATTRIBUTES) {
            if (!element.hasAttribute(name)) continue;
            if (!originals.has(name)) originals.set(name, element.getAttribute(name));
            const original = originals.get(name);
            writeAttribute(element, name, current === "en" ? englishText(original) : original);
        }
    }

    function processSubtree(root) {
        if (root.nodeType === Node.TEXT_NODE) {
            processTextNode(root);
            return;
        }
        if (root.nodeType !== Node.ELEMENT_NODE) return;
        processAttributes(root);
        root.querySelectorAll("[placeholder], [title], [aria-label], [alt]").forEach(processAttributes);
        textNodes(root).forEach(processTextNode);
    }

    function processPage() {
        processAttributes(document.body);
        document.querySelectorAll("[placeholder], [title], [aria-label], [alt]").forEach(processAttributes);
        textNodes(document.body).forEach(processTextNode);
    }

    function updateButton() {
        const button = document.getElementById("lang-toggle");
        if (!button) return;
        const targetLanguage = current === "en" ? "Hindi" : "English";
        button.textContent = targetLanguage;
        button.setAttribute("aria-label", `Switch language to ${targetLanguage}`);
        button.title = `Switch language to ${targetLanguage}`;
    }

    function addButton() {
        const actions = document.querySelector(".site-header .header-actions");
        if (!actions || document.getElementById("lang-toggle")) return;
        const button = document.createElement("button");
        button.id = "lang-toggle";
        button.type = "button";
        button.className = "lang-toggle";
        button.addEventListener("click", () => {
            current = current === "en" ? "hi" : "en";
            localStorage.setItem(STORAGE_KEY, current);
            applyLanguage();
        });
        actions.insertBefore(button, actions.firstChild);
        updateButton();
    }

    function applyLanguage() {
        document.documentElement.lang = current;
        document.documentElement.dataset.lang = current;
        processPage();
        updateButton();
    }

    function boot() {
        addButton();
        applyLanguage();
        const observer = new MutationObserver((records) => {
            for (const record of records) {
                if (record.type === "characterData") {
                    if (record.target.nodeValue === lastTextValues.get(record.target)) continue;
                    textOriginals.set(record.target, record.target.nodeValue);
                    processTextNode(record.target);
                } else if (record.type === "attributes") {
                    const element = record.target;
                    if (shouldSkipAttributes(element)) continue;
                    let originals = attributeOriginals.get(element);
                    if (!originals) {
                        originals = new Map();
                        attributeOriginals.set(element, originals);
                    }
                    let lastValues = lastAttributeValues.get(element);
                    if (lastValues && element.getAttribute(record.attributeName) === lastValues.get(record.attributeName)) continue;
                    if (element.hasAttribute(record.attributeName)) {
                        originals.set(record.attributeName, element.getAttribute(record.attributeName));
                    } else {
                        originals.delete(record.attributeName);
                    }
                    processAttributes(element);
                } else {
                    record.addedNodes.forEach(processSubtree);
                }
            }
        });
        observer.observe(document.body, {
            attributes: true,
            attributeFilter: OBSERVED_ATTRIBUTES,
            characterData: true,
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot, { once: true });
    } else {
        boot();
    }
})();
