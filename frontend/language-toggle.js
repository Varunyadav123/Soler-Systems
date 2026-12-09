/* Language switch: English (default) hides Hindi text; Hindi shows the bilingual companion lines. */
(() => {
    const STORAGE_KEY = "site-lang";
    const DEVA = /[\u0900-\u097F]/;
    const DEVA_RUN = /[\u0900-\u097F\u200C\u200D][\u0900-\u097F\u200C\u200D\u0964\u0965\s]*/g;
    const PUNCT_ONLY = /^[\s•·|\-–—,.:;&/()?!।]*$/;
    const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "TEXTAREA", "INPUT"]);
    const originals = new WeakMap();
    const hiddenParents = new Set();
    let current = localStorage.getItem(STORAGE_KEY) || "en";

    function textNodes(root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const p = node.parentElement;
                if (!p || SKIP.has(p.tagName) || p.closest("#lang-toggle")) return NodeFilter.FILTER_REJECT;
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        const list = [];
        while (walker.nextNode()) list.push(walker.currentNode);
        return list;
    }

    function stripHindi(node) {
        if (!originals.has(node)) originals.set(node, node.nodeValue);
        const original = originals.get(node);
        if (!DEVA.test(original)) return;
        const cleaned = original
            .replace(DEVA_RUN, "")
            .replace(/\s{2,}/g, " ")
            .replace(/^[\s•·|\-–—,.:;&\/]+|[\s•·|\-–—,.:;&\/]+$/g, "");
        const parent = node.parentElement;
        if (PUNCT_ONLY.test(cleaned) && parent) {
            parent.style.display = "none";
            hiddenParents.add(parent);
            node.nodeValue = "";
        } else if (cleaned.length <= 5 && /^[A-Za-z0-9+%]+$/.test(cleaned)) {
            /* leftover fragment of a Hindi line (e.g. "25+", "1997", "ISI") */
            node.nodeValue = "";
        } else {
            node.nodeValue = cleaned;
        }
    }

    function restoreAll() {
        hiddenParents.forEach(el => { el.style.display = ""; });
        hiddenParents.clear();
    }

    function apply(lang) {
        current = lang;
        document.documentElement.setAttribute("data-lang", lang);
        if (lang === "en") {
            textNodes(document.body).forEach(stripHindi);
        } else {
            restoreAll();
            textNodes(document.body).forEach(node => {
                if (originals.has(node)) node.nodeValue = originals.get(node);
            });
        }
        updateButton();
    }

    function updateButton() {
        const btn = document.getElementById("lang-toggle");
        if (!btn) return;
        btn.textContent = current === "en" ? "हिंदी" : "English";
        btn.setAttribute("aria-label", current === "en" ? "हिंदी भाषा चुनें" : "Select English");
        btn.title = current === "en" ? "हिंदी में देखें" : "View in English";
    }

    function addButton() {
        const actions = document.querySelector(".site-header .header-actions");
        if (!actions || document.getElementById("lang-toggle")) return;
        const btn = document.createElement("button");
        btn.id = "lang-toggle";
        btn.type = "button";
        btn.className = "lang-toggle";
        btn.addEventListener("click", () => {
            const next = current === "en" ? "hi" : "en";
            localStorage.setItem(STORAGE_KEY, next);
            apply(next);
        });
        actions.insertBefore(btn, actions.firstChild);
        updateButton();
    }

    function boot() {
        addButton();
        apply(current);
        const observer = new MutationObserver(() => {
            if (!document.getElementById("lang-toggle")) addButton();
            if (current === "en") {
                observer.disconnect();
                textNodes(document.body).forEach(stripHindi);
                observer.observe(document.body, { childList: true, subtree: true, characterData: true });
            }
        });
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(boot, 0));
    } else {
        setTimeout(boot, 0);
    }
})();
