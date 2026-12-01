/* Shared mobile-first interactive behavior for My Solar Services */
(() => {
    const whatsappNumber = '919628687130';
    const defaultWhatsAppMessage = 'Namaste! Mujhe aapki services ke baare mein jaankari chahiye.\nनमस्ते! मुझे आपकी सेवाओं के बारे में जानकारी चाहिए। कृपया details भेजिए।';
    const serviceWhatsAppMessage = 'Namaste! Mujhe aapki service ke baare mein jaankari chahiye.\nनमस्ते! मुझे आपकी service के बारे में जानकारी चाहिए।';
    const emergencyWhatsAppMessage = 'Hello! I need your emergency service.\nनमस्ते! मुझे आपकी emergency service की जरूरत है। कृपया मेरी मदद करें।';

    function getWhatsAppUrl(message, phoneNumber = whatsappNumber) {
        const url = new URL('https://wa.me/' + phoneNumber);
        if (message) url.searchParams.set('text', message);
        return url.toString();
    }

    // Highlight active page in header pill strip & slide-out drawer
    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.header-nav a, .slide-nav a').forEach((link) => {
        const href = (link.getAttribute('href') || '').split('#')[0].toLowerCase();
        if (href && href === currentFile) {
            link.setAttribute('aria-current', 'page');
        }
    });

    const activePill = document.querySelector('.header-nav a[aria-current="page"]');
    const headerNav = document.querySelector('.header-nav');
    if (activePill && headerNav && headerNav.scrollWidth > headerNav.clientWidth) {
        const targetLeft = activePill.offsetLeft - (headerNav.clientWidth - activePill.offsetWidth) / 2;
        headerNav.scrollLeft = Math.max(0, targetLeft);
    }

    // Accessible Slide-Out Navigation Drawer
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const slideMenu = document.getElementById('slideMenu');
    const navOverlay = document.getElementById('navOverlay');
    const slideClose = document.getElementById('slideClose');

    if (hamburgerBtn && slideMenu && navOverlay) {
        const openDrawer = () => {
            slideMenu.classList.add('open');
            navOverlay.classList.add('open');
            hamburgerBtn.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
            if (slideClose) slideClose.focus();
        };

        const closeDrawer = (restoreFocus = false) => {
            slideMenu.classList.remove('open');
            navOverlay.classList.remove('open');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            if (restoreFocus) hamburgerBtn.focus();
        };

        hamburgerBtn.addEventListener('click', openDrawer);
        if (slideClose) slideClose.addEventListener('click', () => closeDrawer(true));
        navOverlay.addEventListener('click', () => closeDrawer(false));

        slideMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => closeDrawer(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && slideMenu.classList.contains('open')) {
                closeDrawer(true);
            }
        });
    }

    // Normalize WhatsApp links
    document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
        if (link.id !== 'calculatorContact') {
            const message = link.classList.contains('services-action-secondary')
                ? serviceWhatsAppMessage
                : link.href.includes('919129860339')
                    ? emergencyWhatsAppMessage
                    : defaultWhatsAppMessage;
            const linkUrl = new URL(link.href);
            link.href = getWhatsAppUrl(message, linkUrl.pathname.slice(1));
        }
    });

    // Partner hiring Google Form URL
    const HIRING_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSexHAn4SiyeyeeM4Tjez5HUetkAKimJHvg0jbgMcLYvUt5hyw/viewform?usp=publish-editor';
    const hiringFormLink = document.getElementById('hiringFormLink');
    if (hiringFormLink) hiringFormLink.href = HIRING_FORM_URL;

    // Footer copyright year
    const footerYearEl = document.getElementById('footer-year');
    if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());

    // Live header clock (runs only when visible on desktop)
    const headerDateTime = document.getElementById('headerDateTime');
    if (headerDateTime) {
        const dateFormatter = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
        const timeFormatter = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true });
        const updateHeaderDateTime = () => {
            if (headerDateTime.offsetParent === null) return;
            const now = new Date();
            headerDateTime.textContent = `${dateFormatter.format(now)} · ${timeFormatter.format(now)}`;
            headerDateTime.dateTime = now.toISOString();
        };
        updateHeaderDateTime();
        window.setInterval(updateHeaderDateTime, 1000);
    }

    // Visitor statistics
    const visitorTotalEl = document.getElementById('visitor-total');
    const visitorOnlineEl = document.getElementById('visitor-online');
    const visitorLiveDot = document.getElementById('visitor-live-dot');

    function createVisitorUuid() {
        if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
        const bytes = window.crypto.getRandomValues(new Uint8Array(16));
        bytes[6] = (bytes[6] & 0x0f) | 0x40;
        bytes[8] = (bytes[8] & 0x3f) | 0x80;
        const hex = Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('');
        return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    }

    function getOrCreateVisitorId(storage, key) {
        try {
            let id = storage.getItem(key);
            if (!id) {
                id = createVisitorUuid();
                storage.setItem(key, id);
            }
            return id;
        } catch {
            return createVisitorUuid();
        }
    }

    if (visitorTotalEl && visitorOnlineEl && visitorLiveDot) {
        const visitorId = getOrCreateVisitorId(window.localStorage, 'solar-visitor-id');
        const sessionId = getOrCreateVisitorId(window.sessionStorage, 'solar-visit-session-id');
        let countVisit = true;
        try { countVisit = window.sessionStorage.getItem('solar-visit-counted-v1') !== '1'; } catch {}
        let visitorRequestInFlight = false;

        async function updateVisitorStats() {
            if (visitorRequestInFlight || document.visibilityState === 'hidden') return;
            visitorRequestInFlight = true;
            try {
                const response = await fetch('/api/visitors', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'same-origin',
                    cache: 'no-store',
                    body: JSON.stringify({ visitorId, sessionId, countVisit })
                });
                if (!response.ok) throw new Error('Visitor stats unavailable');
                const counts = await response.json();
                visitorTotalEl.textContent = Number(counts.totalVisits).toLocaleString();
                visitorOnlineEl.textContent = Number(counts.onlineNow).toLocaleString();
                visitorLiveDot.classList.add('is-live');
                if (countVisit) {
                    countVisit = false;
                    try { window.sessionStorage.setItem('solar-visit-counted-v1', '1'); } catch {}
                }
            } catch {
                visitorLiveDot.classList.remove('is-live');
            } finally {
                visitorRequestInFlight = false;
            }
        }

        updateVisitorStats();
        window.setInterval(updateVisitorStats, 30000);
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') updateVisitorStats();
        });
    }

    // Hero service carousel with touch swipe support
    const carousel = document.querySelector('.carousel');
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.nav-dot');
    if (carousel && slides.length) {
        let currentSlide = 0;

        slides.forEach((slide) => {
            const content = slide.querySelector('.slide-content');
            if (!content || content.querySelector('.slide-actions')) return;
            const actions = document.createElement('div');
            actions.className = 'slide-actions';
            actions.innerHTML = '<a class="slide-action" href="enquiry.html"><svg class="icon inline-icon" aria-hidden="true"><use href="#icon-quote"></use></svg>Get a Quote</a>'
                + '<a class="slide-action slide-action-secondary" href="tel:9628687130"><svg class="icon inline-icon" aria-hidden="true"><use href="#icon-phone"></use></svg>Call Now</a>';
            content.appendChild(actions);
        });

        const showSlide = (index) => {
            slides.forEach(s => s.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));
            slides[index].classList.add('active');
            if (dots[index]) dots[index].classList.add('active');
        };

        const slideChange = (direction) => {
            currentSlide = (currentSlide + direction + slides.length) % slides.length;
            showSlide(currentSlide);
        };

        const goToSlide = (index) => {
            currentSlide = index;
            showSlide(currentSlide);
        };

        window.slideChange = slideChange;
        window.goToSlide = goToSlide;

        let touchStartX = 0;
        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].clientX;
        }, { passive: true });
        carousel.addEventListener('touchend', (e) => {
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(deltaX) > 40) {
                slideChange(deltaX < 0 ? 1 : -1);
            }
        }, { passive: true });

        window.setInterval(() => {
            if (document.visibilityState === 'visible') slideChange(1);
        }, 4500);
    }

    // Solar Size Calculator
    const solarCalculatorForm = document.getElementById('solarCalculatorForm');
    const solarCalculatorResults = document.getElementById('calculatorResults');
    const calculatorDetailsToggle = document.getElementById('calculatorDetailsToggle');
    if (solarCalculatorForm && solarCalculatorResults && calculatorDetailsToggle) {
        let calculatorHideTimer;

        const hideCalculatorDetails = () => {
            solarCalculatorResults.classList.remove('is-visible');
            calculatorDetailsToggle.classList.add('is-visible');
            calculatorDetailsToggle.setAttribute('aria-expanded', 'false');
        };

        const showCalculatorDetails = (shouldScroll = false) => {
            clearTimeout(calculatorHideTimer);
            solarCalculatorResults.classList.add('is-visible');
            calculatorDetailsToggle.classList.remove('is-visible');
            calculatorDetailsToggle.setAttribute('aria-expanded', 'true');
            if (shouldScroll) {
                solarCalculatorResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
            calculatorHideTimer = setTimeout(hideCalculatorDetails, 30000);
        };

        solarCalculatorForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const loadKva = Number(document.getElementById('loadKva').value);
            const usageHours = Number(document.getElementById('usageHours').value);
            const systemType = document.getElementById('systemType').value || 'hybrid';
            const backupHours = Number(document.getElementById('backupHours').value) || 0;
            const loadKw = loadKva * 0.8;
            const dailyKwh = loadKw * usageHours;
            const solarKw = Math.max(dailyKwh / 3.6, loadKw * 1.15);
            const panelCount = Math.ceil((solarKw * 1000) / 550);
            const inverterKva = Math.ceil(loadKva * 1.25 * 2) / 2;
            const batteryCount = systemType === 'ongrid' ? 0 : Math.ceil((loadKw * backupHours) / (2.56 * 0.8));
            const systemName = systemType === 'ongrid' ? 'On-Grid' : systemType === 'offgrid' ? 'Off-Grid' : 'Hybrid';
            const priceRates = {
                ongrid: { minPerKw: 60000, maxPerKw: 80000, batteryMin: 0, batteryMax: 0 },
                hybrid: { minPerKw: 80000, maxPerKw: 110000, batteryMin: 25000, batteryMax: 40000 },
                offgrid: { minPerKw: 90000, maxPerKw: 120000, batteryMin: 25000, batteryMax: 40000 }
            };
            const priceRate = priceRates[systemType] || priceRates.hybrid;
            const estimatedPriceMin = Math.round(solarKw * priceRate.minPerKw + batteryCount * priceRate.batteryMin);
            const estimatedPriceMax = Math.round(solarKw * priceRate.maxPerKw + batteryCount * priceRate.batteryMax);
            const formatRupees = amount => `₹${amount.toLocaleString('en-IN')}`;
            const priceRange = `${formatRupees(estimatedPriceMin)} – ${formatRupees(estimatedPriceMax)}`;

            document.getElementById('resultLoadKw').textContent = loadKw.toFixed(1);
            document.getElementById('resultDailyKwh').textContent = dailyKwh.toFixed(1);
            document.getElementById('resultSolarKw').textContent = solarKw.toFixed(1);
            document.getElementById('resultPanels').textContent = String(panelCount);
            document.getElementById('resultInverter').textContent = inverterKva.toFixed(1);
            document.getElementById('resultBattery').textContent = systemType === 'ongrid' ? 'N/A' : String(batteryCount);
            document.getElementById('resultPrice').textContent = priceRange;
            document.getElementById('calculatorNote').textContent = systemType === 'ongrid'
                ? 'On-Grid system में battery की जरूरत नहीं होती। Final design छत की जगह, धूप, appliances और site survey के बाद confirm होगा।'
                : 'Battery quantity अनुमानित है और backup hours पर आधारित है। Final design छत की जगह, धूप, appliances और site survey के बाद confirm होगा।';

            const whatsappText =
                'नमस्ते! मुझे Solar System का detailed quote चाहिए।\n' +
                'Namaste! Please provide a detailed solar quote.\n\n' +
                'कुल लोड / Total Load: ' + loadKva + ' KVA\n' +
                'रोज उपयोग / Daily Usage: ' + usageHours + ' hours\n' +
                'सिस्टम / System Type: ' + systemName + '\n' +
                'बैटरी बैकअप / Backup Required: ' + backupHours + ' hours\n\n' +
                'अनुमानित लोड / Estimated Load: ' + loadKw.toFixed(1) + ' kW\n' +
                'दैनिक ऊर्जा / Daily Energy: ' + dailyKwh.toFixed(1) + ' kWh\n' +
                'सुझाया Solar / Recommended Solar: ' + solarKw.toFixed(1) + ' kW\n' +
                '550W पैनल / Panels: ' + panelCount + ' nos\n' +
                'इन्वर्टर / Inverter: ' + inverterKva.toFixed(1) + ' kVA\n' +
                '2.56 kWh बैटरी / Batteries: ' + (systemType === 'ongrid' ? 'Not required / जरूरत नहीं' : batteryCount + ' nos') + '\n' +
                'अनुमानित कीमत / Indicative price: ' + priceRange + '\n' +
                'Indicative only; final quote after site survey.';

            document.getElementById('calculatorContact').href = getWhatsAppUrl(whatsappText);
            showCalculatorDetails(true);
        });

        calculatorDetailsToggle.addEventListener('click', () => showCalculatorDetails(true));
    }

    // Enquiry Form pre-selection and submission
    const serviceForm = document.getElementById('serviceForm');
    if (serviceForm) {
        const requestedService = new URLSearchParams(window.location.search).get('service');
        const serviceSelect = document.getElementById('serviceType');
        if (
            requestedService &&
            serviceSelect &&
            Array.from(serviceSelect.options).some(opt => opt.value === requestedService || opt.textContent.trim() === requestedService)
        ) {
            serviceSelect.value = requestedService;
        }

        const enquiryStatus = document.getElementById('enquiryStatus');
        serviceForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const name = document.getElementById('customerName').value.trim();
            const phone = document.getElementById('customerPhone').value.trim();
            const service = document.getElementById('serviceType').value.trim();
            const location = document.getElementById('customerLocation').value.trim();
            const message = document.getElementById('customerMessage').value.trim();

            if (enquiryStatus) {
                enquiryStatus.textContent = 'Enquiry सेव हो रही है — WhatsApp खुल रहा है... / Saving enquiry & opening WhatsApp...';
                enquiryStatus.classList.add('is-visible');
            }

            const whatsappMessage =
                'Namaste! I would like to enquire about your services.\n' +
                'नमस्ते! मुझे आपकी सेवाओं के बारे में enquiry करनी है।\n\n' +
                'Name / नाम: ' + name + '\n' +
                'Mobile / मोबाइल: ' + phone + '\n' +
                'Service / सेवा: ' + service + '\n' +
                'Location / स्थान: ' + (location || 'Not provided / नहीं दिया गया') + '\n' +
                'Requirement / जरूरत: ' + (message || 'Not provided / नहीं दिया गया');

            if (window.SolarApi && typeof window.SolarApi.submitEnquiry === 'function') {
                await Promise.race([
                    window.SolarApi.submitEnquiry({ name, phone, service, location, message }).catch(error => {
                        console.warn('Backend unavailable; continuing with WhatsApp enquiry.', error);
                    }),
                    new Promise(resolve => setTimeout(resolve, 600))
                ]);
            }

            window.location.href = getWhatsAppUrl(whatsappMessage);
        });
    }

    // Callback Form
    const callbackForm = document.getElementById('callbackForm');
    if (callbackForm) {
        callbackForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = document.getElementById('callbackName').value.trim();
            const phone = document.getElementById('callbackPhone').value.trim();
            const message =
                'Namaste! Please call me back about your services.\n' +
                'नमस्ते! कृपया आपकी services के बारे में मुझे call back करें।\n\n' +
                'Name / नाम: ' + name + '\n' +
                'Mobile / मोबाइल: ' + phone;
            window.location.href = getWhatsAppUrl(message);
        });
    }

    // Optional Three.js Solar Scene (only on pages with #solarScene)
    (() => {
        const visual = document.querySelector('.hero-visual');
        const canvas = document.getElementById('solarScene');
        if (!visual || !canvas || !window.THREE) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const saveData = navigator.connection && navigator.connection.saveData;
        if (saveData) return;

        const isPhone = window.matchMedia('(max-width: 760px)').matches;
        let renderer;
        let frameId = 0;
        let isInView = true;

        try {
            const THREE = window.THREE;
            renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isPhone, powerPreference: 'low-power' });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isPhone ? 1.25 : 2));
            renderer.setClearColor(0x000000, 0);
            renderer.outputEncoding = THREE.sRGBEncoding;

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
            camera.position.set(0, 3.25, 8.4);
            camera.lookAt(0, 0.15, 0);

            scene.add(new THREE.HemisphereLight(0xc9c5ff, 0x141420, 1.4));
            const keyLight = new THREE.PointLight(0xffdf68, 2.3, 14);
            keyLight.position.set(2.2, 3.2, 2.5);
            scene.add(keyLight);
            const violetLight = new THREE.PointLight(0x765cff, 1.6, 12);
            violetLight.position.set(-3, 1.5, -2);
            scene.add(violetLight);

            const panelCanvas = document.createElement('canvas');
            panelCanvas.width = 512;
            panelCanvas.height = 320;
            const ctx = panelCanvas.getContext('2d');
            ctx.fillStyle = '#101b46';
            ctx.fillRect(0, 0, panelCanvas.width, panelCanvas.height);
            const columns = 6;
            const rows = 4;
            const cellW = panelCanvas.width / columns;
            const cellH = panelCanvas.height / rows;
            for (let r = 0; r < rows; r += 1) {
                for (let c = 0; c < columns; c += 1) {
                    const shade = 23 + ((r + c) % 3) * 6;
                    ctx.fillStyle = `rgb(${shade}, ${shade + 8}, ${shade + 37})`;
                    ctx.fillRect(c * cellW + 2, r * cellH + 2, cellW - 4, cellH - 4);
                }
            }
            ctx.strokeStyle = 'rgba(177, 190, 255, 0.68)';
            ctx.lineWidth = 3;
            for (let c = 1; c < columns; c += 1) {
                ctx.beginPath();
                ctx.moveTo(c * cellW, 0);
                ctx.lineTo(c * cellW, panelCanvas.height);
                ctx.stroke();
            }
            for (let r = 1; r < rows; r += 1) {
                ctx.beginPath();
                ctx.moveTo(0, r * cellH);
                ctx.lineTo(panelCanvas.width, r * cellH);
                ctx.stroke();
            }
            const panelTexture = new THREE.CanvasTexture(panelCanvas);
            panelTexture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);

            const sceneGroup = new THREE.Group();
            scene.add(sceneGroup);
            const panelArray = new THREE.Group();
            panelArray.position.y = -0.55;
            sceneGroup.add(panelArray);
            const panelMaterial = new THREE.MeshStandardMaterial({
                map: panelTexture,
                color: 0xa2b4ff,
                metalness: 0.24,
                roughness: 0.3,
                emissive: 0x111a47,
                emissiveIntensity: 0.24,
                side: THREE.DoubleSide
            });
            for (let r = 0; r < 2; r += 1) {
                for (let c = 0; c < 3; c += 1) {
                    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 1.02), panelMaterial);
                    panel.rotation.x = -1.22;
                    panel.position.set((c - 1) * 1.48, 0, (r - 0.5) * 1.13);
                    panelArray.add(panel);

                    const frame = new THREE.LineSegments(
                        new THREE.EdgesGeometry(new THREE.PlaneGeometry(1.4, 1.04)),
                        new THREE.LineBasicMaterial({ color: 0xb9baff, transparent: true, opacity: 0.78 })
                    );
                    frame.rotation.copy(panel.rotation);
                    frame.position.copy(panel.position);
                    panelArray.add(frame);
                }
            }

            const supportMaterial = new THREE.MeshStandardMaterial({ color: 0x8e88ce, metalness: 0.68, roughness: 0.38 });
            [-1, 1].forEach(side => {
                const support = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.64, 0.07), supportMaterial);
                support.position.set(side * 1.85, -0.9, 0);
                panelArray.add(support);
            });
            const crossbar = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.07, 0.08), supportMaterial);
            crossbar.position.set(0, -0.82, 0);
            panelArray.add(crossbar);

            const sunGroup = new THREE.Group();
            sunGroup.position.set(2.15, 1.9, -1.15);
            sceneGroup.add(sunGroup);
            sunGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.38, 32, 24), new THREE.MeshBasicMaterial({ color: 0xffe26b })));
            sunGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.54, 28, 20), new THREE.MeshBasicMaterial({ color: 0xffbd55, transparent: true, opacity: 0.15, side: THREE.BackSide })));
            const sunRing = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.018, 8, 64), new THREE.MeshBasicMaterial({ color: 0xffde74, transparent: true, opacity: 0.84 }));
            sunRing.rotation.set(0.82, 0.15, -0.32);
            sunGroup.add(sunRing);

            const boltShape = new THREE.Shape();
            boltShape.moveTo(0.12, 0.9);
            boltShape.lineTo(-0.42, 0.12);
            boltShape.lineTo(-0.04, 0.12);
            boltShape.lineTo(-0.2, -0.78);
            boltShape.lineTo(0.5, 0.08);
            boltShape.lineTo(0.1, 0.08);
            boltShape.closePath();
            const bolt = new THREE.Mesh(
                new THREE.ExtrudeGeometry(boltShape, { depth: 0.16, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.06, bevelThickness: 0.06 }),
                new THREE.MeshStandardMaterial({ color: 0xffe14a, emissive: 0x8b6400, emissiveIntensity: 0.5, metalness: 0.35, roughness: 0.24 })
            );
            bolt.position.set(-2.2, 0.85, 0.55);
            bolt.rotation.set(0.18, -0.42, -0.12);
            sceneGroup.add(bolt);

            const particleCount = isPhone ? 40 : 140;
            const particlePositions = new Float32Array(particleCount * 3);
            for (let i = 0; i < particlePositions.length; i += 3) {
                particlePositions[i] = (Math.random() - 0.5) * 8;
                particlePositions[i + 1] = (Math.random() - 0.5) * 4.5;
                particlePositions[i + 2] = (Math.random() - 0.5) * 5;
            }
            const particleGeometry = new THREE.BufferGeometry();
            particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
            sceneGroup.add(new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0xc3b9ff, size: 0.025, transparent: true, opacity: 0.78, sizeAttenuation: true })));

            const target = { x: 0, y: 0, scroll: 0 };
            const current = { x: 0, y: 0, scroll: 0 };
            const sceneBox = canvas.parentElement || visual;

            const resizeScene = () => {
                const width = Math.max(1, sceneBox.clientWidth);
                const height = Math.max(1, sceneBox.clientHeight);
                renderer.setSize(width, height, false);
                camera.aspect = width / height;
                camera.updateProjectionMatrix();
                if (reducedMotion) renderer.render(scene, camera);
            };

            const drawScene = (time) => {
                frameId = 0;
                if (document.visibilityState === 'hidden' || !isInView) return;
                const seconds = time * 0.001;
                current.x += (target.x - current.x) * 0.045;
                current.y += (target.y - current.y) * 0.045;
                current.scroll += (target.scroll - current.scroll) * 0.04;
                sceneGroup.rotation.y = current.x * 0.2 + Math.sin(seconds * 0.28) * 0.025;
                sceneGroup.rotation.x = current.y * 0.07 + current.scroll * 0.08;
                bolt.rotation.y = -0.42 + Math.sin(seconds * 0.8) * 0.12 + current.x * 0.12;
                sunRing.rotation.z = -0.32 + Math.sin(seconds * 0.42) * 0.12;
                renderer.render(scene, camera);
                frameId = window.requestAnimationFrame(drawScene);
            };

            const startScene = () => {
                if (!reducedMotion && !frameId && document.visibilityState === 'visible' && isInView) {
                    frameId = window.requestAnimationFrame(drawScene);
                }
            };

            const stopScene = () => {
                if (frameId) {
                    window.cancelAnimationFrame(frameId);
                    frameId = 0;
                }
            };

            resizeScene();
            renderer.render(scene, camera);
            visual.classList.add('has-webgl');
            if (!reducedMotion) startScene();

            if (window.ResizeObserver) new ResizeObserver(resizeScene).observe(sceneBox);
            else window.addEventListener('resize', resizeScene);

            if (window.IntersectionObserver && !reducedMotion) {
                new IntersectionObserver((entries) => {
                    isInView = entries[0]?.isIntersecting ?? true;
                    if (isInView) startScene();
                    else stopScene();
                }, { threshold: 0.05 }).observe(sceneBox);
            }

            if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                visual.addEventListener('pointermove', (event) => {
                    const bounds = visual.getBoundingClientRect();
                    target.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
                    target.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
                });
                visual.addEventListener('pointerleave', () => { target.x = 0; target.y = 0; });
            }

            if (!reducedMotion) {
                window.addEventListener('scroll', () => {
                    const bounds = visual.getBoundingClientRect();
                    target.scroll = Math.max(-1, Math.min(1, (window.innerHeight * 0.5 - bounds.top) / (window.innerHeight + bounds.height)));
                }, { passive: true });
                document.addEventListener('visibilitychange', () => {
                    if (document.visibilityState === 'hidden') stopScene();
                    else startScene();
                });
            }
        } catch (error) {
            if (renderer) renderer.dispose();
            visual.classList.remove('has-webgl');
            console.warn('3D solar scene unavailable; using the static visual fallback.', error);
        }
    })();

    // Report document height for Blogger iframe embed compatibility
    const sendHeight = () => window.parent.postMessage({ type: 'solar-height', height: document.documentElement.scrollHeight }, '*');
    window.addEventListener('load', sendHeight);
    window.addEventListener('resize', sendHeight);
    if (window.ResizeObserver) new ResizeObserver(sendHeight).observe(document.documentElement);
})();
