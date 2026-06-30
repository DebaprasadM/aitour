// PRELOADER
window.addEventListener('load', () => {
    document.getElementById('preloader').classList.add('hide');
});

// NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// MOBILE MENU
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// HERO SLIDER
(function initSlider() {
    const slider = document.getElementById('heroSlider');
    if (!slider) return;
    const slides = slider.querySelectorAll('.slide');
    const dotsContainer = document.getElementById('sliderDots');
    let current = 0;
    let interval;

    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
    });
    const dots = dotsContainer.querySelectorAll('.dot');

    function goTo(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    document.querySelector('.next-slide').addEventListener('click', function() { goTo(current + 1); resetInterval(); });
    document.querySelector('.prev-slide').addEventListener('click', function() { goTo(current - 1); resetInterval(); });

    function resetInterval() {
        clearInterval(interval);
        interval = setInterval(() => goTo(current + 1), 5000);
    }
    interval = setInterval(() => goTo(current + 1), 5000);
})();

// PARTICLES
(function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.width = (Math.random() * 3 + 1) + 'px';
        p.style.height = p.style.width;
        p.style.animationDuration = (Math.random() * 8 + 6) + 's';
        p.style.animationDelay = Math.random() * 8 + 's';
        container.appendChild(p);
    }
})();

// SCROLL REVEAL
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// COUNTER ANIMATION
const counters = document.querySelectorAll('.count');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target);
            const duration = 2000;
            const start = performance.now();

            function update(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(eased * target) + (target >= 1000 ? '+' : '+');
                if (progress < 1) requestAnimationFrame(update);
                else el.textContent = target + '+';
            }
            requestAnimationFrame(update);
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));

// CONTACT FORM
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input[type="text"]').value.trim();
    const phone = this.querySelector('input[type="tel"]').value.trim();
    const service = this.querySelector('select').value;
    const message = this.querySelector('textarea').value.trim();
    const text = `New Enquiry from Mahakal Website:%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Service:* ${service}%0A*Message:* ${message || 'N/A'}`;
    window.open(`https://wa.me/918001454303?text=${text}`, '_blank');
});

// SMOOTH ANCHOR
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// PACKAGE MODAL
const packageData = {
    'shimla-manali': {
        title: 'Shimla & Manali Tour',
        badge: 'Best Seller',
        days: '5 Nights / 6 Days',
        price: '₹8,499 per person',
        img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
        desc: 'Experience the ultimate Himalayan getaway covering Shimla\'s colonial charm and Manali\'s adventure hubs. This package is perfect for families and couples seeking a mix of relaxation and adventure amidst snow-capped peaks, pine forests, and vibrant local culture.',
        itinerary: [
            'Day 1: Delhi – Shimla (350 km). Arrival & evening walk on Mall Road.',
            'Day 2: Shimla – Kufri – Shimla. Visit Kufri, Jakhoo Temple, and The Ridge.',
            'Day 3: Shimla – Manali (250 km). Scenic drive via Kullu Valley.',
            'Day 4: Manali – Solang Valley. Snow sports, ropeway & sightseeing.',
            'Day 5: Manali – Rohtang Pass (if open) or local sightseeing.',
            'Day 6: Manali – Delhi. Departure with beautiful memories.'
        ],
        inclusions: [
            'Hotel accommodation on twin sharing basis',
            'Breakfast & Dinner included',
            'All transfers & sightseeing by private vehicle',
            'Driver allowance, toll tax & parking',
            'GST included'
        ]
    },
    'dharamshala-dalhousie': {
        title: 'Dharamshala & Dalhousie',
        badge: 'Popular',
        days: '4 Nights / 5 Days',
        price: '₹6,999 per person',
        img: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=600&q=80',
        desc: 'Spiritual serenity meets colonial elegance. Explore McLeod Ganj, Khajjiar (Mini Switzerland), and the pine-clad hills of Dalhousie. A perfect retreat for nature lovers and peace seekers.',
        itinerary: [
            'Day 1: Delhi – Dharamshala. Arrival & Bhagsunag waterfall visit.',
            'Day 2: Dharamshala – Dalhousie. Visit Dalai Lama Temple & Norbulingka.',
            'Day 3: Dalhousie – Khajjiar. Visit Mini Switzerland & Panjipula.',
            'Day 4: Dalhousie – Kalatop – Dalhousie. Nature walk & sunset point.',
            'Day 5: Dalhousie – Delhi. Departure.'
        ],
        inclusions: [
            'Comfortable hotel stay with meals',
            'Private cab for all transfers',
            'Professional driver cum guide',
            'All applicable taxes'
        ]
    },
    'spiti-valley': {
        title: 'Kinnaur & Spiti Valley',
        badge: 'Epic Journey',
        days: '9 Nights / 10 Days',
        price: '₹18,999 per person',
        img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80',
        desc: 'The ultimate Himalayan expedition through rugged terrains, ancient monasteries, and raw natural beauty. Experience the cold desert mountain landscape, pristine rivers, and warm local hospitality.',
        itinerary: [
            'Day 1: Shimla – Kalpa (230 km). River rafting & Sangla Valley.',
            'Day 2: Kalpa – Chitkul – Kalpa. Last village of India.',
            'Day 3: Kalpa – Nako – Tabo. Ancient monasteries & fossil park.',
            'Day 4: Tabo – Dhankar – Kaza. High altitude villages.',
            'Day 5: Kaza – Hikkim – Komic – Kaza. World\'s highest post office.',
            'Day 6: Kaza – Chandratal – Manali. Moon Lake visit.',
            'Day 7: Manali local sightseeing.',
            'Day 8: Manali – Delhi. Departure.'
        ],
        inclusions: [
            'Tented accommodation in Spiti, hotels in Shimla & Manali',
            'All meals included (breakfast, lunch, dinner)',
            'SUV for entire journey',
            'Inner line permits & camping gear',
            'Expert driver with high-altitude experience'
        ]
    },
    'leh-ladakh': {
        title: 'Leh Ladakh Expedition',
        badge: 'Bucket List',
        days: '7 Nights / 8 Days',
        price: '₹21,499 per person',
        img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80',
        desc: 'An adventure through high-altitude passes, breathtaking blue lakes, and dramatic landscapes. Conquer Khardung La, witness Pangong Tso, and soak in the unique Ladakhi culture.',
        itinerary: [
            'Day 1: Leh arrival. Acclimatization & local market walk.',
            'Day 2: Leh – Sham Valley. Monasteries & magnetic hill.',
            'Day 3: Leh – Khardung La – Nubra Valley. Highest motorable pass.',
            'Day 4: Nubra – Pangong Tso. Overnight at the iconic lake.',
            'Day 5: Pangong – Leh. Return via Chang La pass.',
            'Day 6: Leh – Tsomoriri Lake. Bird watching & stargazing.',
            'Day 7: Tsomoriri – Leh. Farewell dinner.',
            'Day 8: Leh departure.'
        ],
        inclusions: [
            'Hotel & camp accommodation',
            'All meals during the trip',
            'Inner line permits for Nubra & Pangong',
            'Oxygen cylinders & medical kit',
            'Tempo Traveller / SUV for group transport'
        ]
    },
    'golden-triangle': {
        title: 'Delhi Agra Jaipur',
        badge: 'Heritage',
        days: '5 Nights / 6 Days',
        price: '₹7,499 per person',
        img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80',
        desc: 'Immerse in rich Indian heritage with the Taj Mahal, historic Delhi monuments, and imperial Jaipur palaces. This classic circuit offers the best of India\'s royal past and vibrant culture.',
        itinerary: [
            'Day 1: Delhi arrival. Visit Red Fort, India Gate & Qutub Minar.',
            'Day 2: Delhi – Agra (230 km). Taj Mahal sunset & Agra Fort.',
            'Day 3: Agra – Jaipur (240 km). Fatehpur Sikri en route.',
            'Day 4: Jaipur. Amber Fort, Hawa Mahal & City Palace.',
            'Day 5: Jaipur – Delhi. Pushkar visit (optional).',
            'Day 6: Delhi departure.'
        ],
        inclusions: [
            'Heritage hotel accommodation',
            'Daily breakfast',
            'Private air-conditioned vehicle',
            'Professional guide at monuments',
            'Toll tax, parking & driver allowance'
        ]
    },
    'amritsar-dharamshala': {
        title: 'Amritsar to Dharamshala',
        badge: 'Spiritual',
        days: '5 Nights / 6 Days',
        price: '₹9,499 per person',
        img: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80',
        desc: 'A perfect blend of spiritual serenity and mountain bliss. From the Golden City to the tranquil hills of Dharamshala, experience the best of Punjab and Himachal in one journey.',
        itinerary: [
            'Day 1: Delhi – Amritsar (450 km). Wagah Border ceremony.',
            'Day 2: Amritsar. Golden Temple, Jallianwala Bagh & local market.',
            'Day 3: Amritsar – Dharamshala (210 km). Scenic drive.',
            'Day 4: Dharamshala – McLeod Ganj. Dalai Lama Temple & Bhagsu.',
            'Day 5: Dharamshala – Delhi. Departure.',
            'Day 6: Delhi arrival & drop.'
        ],
        inclusions: [
            'Hotel accommodation with breakfast & dinner',
            'All transfers & sightseeing by private car',
            'Driver allowance & fuel charges',
            'GST included'
        ]
    }
};

const modal = document.getElementById('packageModal');
const modalTitle = document.getElementById('modalTitle');
const modalBadge = document.getElementById('modalBadge');
const modalDays = document.getElementById('modalDays');
const modalPrice = document.getElementById('modalPrice');
const modalDesc = document.getElementById('modalDesc');
const modalItinerary = document.getElementById('modalItinerary');
const modalInclusions = document.getElementById('modalInclusions');

function openModal(key) {
    const data = packageData[key];
    if (!data) return;
    modalTitle.textContent = data.title;
    modalBadge.textContent = data.badge;
    modalDays.textContent = data.days;
    modalPrice.textContent = data.price;
    modalDesc.textContent = data.desc;
    modalItinerary.innerHTML = data.itinerary.map(i => '<li>' + i + '</li>').join('');
    modalInclusions.innerHTML = data.inclusions.map(i => '<li>' + i + '</li>').join('');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

document.querySelectorAll('.details-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        openModal(this.dataset.package);
    });
});

document.querySelector('.modal-close').addEventListener('click', function() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    sharePopup.classList.remove('active');
});

modal.addEventListener('click', function(e) {
    if (e.target === this) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        document.getElementById('sharePopup').classList.remove('active');
    }
});

// SHARE FUNCTIONALITY
let currentShareKey = null;
const sharePopup = document.getElementById('sharePopup');
const shareBtn = document.getElementById('modalShareBtn');

document.querySelectorAll('.details-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        currentShareKey = this.dataset.package;
        sharePopup.classList.remove('active');
    });
});

shareBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    sharePopup.classList.toggle('active');
});

document.addEventListener('click', function(e) {
    if (!sharePopup.contains(e.target) && e.target !== shareBtn) {
        sharePopup.classList.remove('active');
    }
});

sharePopup.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', function() {
        const data = packageData[currentShareKey];
        if (!data) return;
        const raw = `*${data.title}* - Mahakal Tour & Travels\n\n📅 ${data.days}\n💰 ${data.price}\n📝 ${data.desc}\n\n🗺️ *Itinerary:*\n${data.itinerary.map(d => '• ' + d).join('\n')}\n\n📞 Call us: +918001454303\n🔗 ${data.img}`;

        switch (this.dataset.share) {
            case 'whatsapp':
                window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(raw)}`, '_blank');
                break;
            case 'facebook':
                window.open(`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(raw)}&u=${encodeURIComponent(window.location.href)}`, '_blank');
                break;
            case 'copy':
                navigator.clipboard.writeText(raw.replace(/\*/g, '')).then(() => {
                    const orig = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i> Copied!';
                    setTimeout(() => this.innerHTML = orig, 2000);
                });
                break;
        }
        sharePopup.classList.remove('active');
    });
});

// CHATBOT — GROQ AI Powered
(function() {
    const CONFIG = typeof AI_CONFIG !== 'undefined' ? AI_CONFIG : { API_KEY: '', MODEL: 'llama-3.1-8b-instant', API_URL: 'https://api.groq.com/openai/v1/chat/completions' };

    const toggleBtn = document.getElementById('chatbot-toggle');
    const panel = document.getElementById('chatbot-panel');
    const closeBtn = document.getElementById('chatbot-close');
    const body = document.getElementById('chatbot-body');
    const input = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');

    const SYSTEM_CONTEXT = `You are Mahakal Assistant — an AI chatbot for Mahakal Tour & Travels website. Answer ONLY based on the context below. Be concise (2-4 sentences). Use HTML formatting. Always include phone +91 80014 54303 for booking.

COMPANY: Mahakal Tour And Travels, Amb (Himachal Pradesh). Trusted since 2018. Premium taxi & tour services across Himachal Pradesh and North India.

SERVICES: Taxi Services (local/outstation), Tour Packages (custom Himachal tours), Hotel Booking, Airport Transfers, Railway Pickup, Outstation Trips, Adventure Tours. 24/7 support.

FLEET: Hatchback (city/budget), Sedan (3-4 pax), SUV (hills/family), Tempo Traveller (groups), Outstation Taxi, One Way Drop (pay one side only).

PACKAGES:
- Shimla & Manali: 5N/6D, ₹8,499/head. Best Seller. Shimla (Mall Road,Kufri), Manali (Solang,Rohtang). Includes hotel, meals, private vehicle.
- Dharamshala & Dalhousie: 4N/5D, ₹6,999/head. McLeod Ganj, Khajjiar (Mini Switzerland). Popular.
- Kinnaur & Spiti Valley: 9N/10D, ₹18,999/head. Sangla, Chitkul, Tabo, Kaza, Chandratal. Epic Journey.
- Leh Ladakh: 7N/8D, ₹21,499/head. Khardung La, Nubra, Pangong Tso. Bucket List.
- Delhi Agra Jaipur: 5N/6D, ₹7,499/head. Red Fort, Taj Mahal, Amber Fort. Heritage.
- Amritsar to Dharamshala: 5N/6D, ₹9,499/head. Golden Temple, Wagah, Dharamshala. Spiritual.

DESTINATIONS: Shimla (colonial charm), Manali (snow/adventure), Dharamshala (monasteries), Dalhousie (pine forests), Spiti Valley (cold desert/monasteries), McLeod Ganj (Tibetan culture), Kullu (Valley of Gods), Kasauli (British-era charm).

WHY US: Safe & Reliable, On-Time Service, Affordable Pricing (no hidden charges), 24/7 Support, Local Expertise, Premium Experience. ⭐⭐⭐⭐⭐ rated.

CONTACT: Call +91 80014 54303, Email info@mahakaltourtravel.in, Office: Andoura, Railway Station Road, Near Sharma Travels, Amb, HP 177203. Open 24/7.`;

    const fallbackAnswers = [
        { k: ['hello','hi','hey'], a: 'Hello! 👋 Welcome to <b>Mahakal Tour & Travels</b>. Ask me about services, packages, fleet, or destinations!' },
        { k: ['contact','call','phone'], a: '📞 Call us: <a href="tel:+918001454303"><b>+91 80014 54303</b></a><br>📧 Email: <a href="mailto:info@mahakaltourtravel.in">info@mahakaltourtravel.in</a><br>📍 Amb, Himachal Pradesh' },
        { k: ['service','offer'], a: '🚖 Taxi Services, 🗺️ Tour Packages, 🏨 Hotel Booking, ✈️ Airport Transfers, 🛣️ Outstation Trips, ⛰️ Adventure Tours. Call <a href="tel:+918001454303"><b>+91 80014 54303</b></a>!' },
        { k: ['package','tour'], a: '🌟 <b>Shimla & Manali</b> ₹8,499, <b>Dharamshala & Dalhousie</b> ₹6,999, <b>Spiti</b> ₹18,999, <b>Leh Ladakh</b> ₹21,499, <b>Golden Triangle</b> ₹7,499, <b>Amritsar-Dharamshala</b> ₹9,499. Call to book!' },
        { k: ['fleet','car','vehicle'], a: '🚗 Hatchback, 🚘 Sedan, 🚙 SUV, 🚐 Tempo Traveller, 🛻 Outstation Taxi, 🚕 One Way Drop. Call <a href="tel:+918001454303"><b>+91 80014 54303</b></a>!' },
        { k: ['price','cost','rate','fare'], a: 'Packages start at ₹6,999/person. Transparent pricing, no hidden charges. Call <a href="tel:+918001454303"><b>+91 80014 54303</b></a> for route-specific fares.' },
        { k: ['book','booking','reserve'], a: 'Call <a href="tel:+918001454303"><b>+91 80014 54303</b></a> or use the enquiry form on our website! 24/7 available.' },
        { k: ['address','office','located'], a: '📍 Andoura, Railway Station Road, Near Sharma Travels, Amb, Himachal Pradesh 177203' },
        { k: ['thank','thanks'], a: 'You\'re welcome! 😊 Happy travels with <b>Mahakal Tour & Travels</b>! 🚗✨' },
    ];

    async function askGROQ(query) {
        try {
            const res = await fetch(CONFIG.API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + CONFIG.API_KEY
                },
                body: JSON.stringify({
                    model: CONFIG.MODEL,
                    messages: [
                        { role: 'system', content: SYSTEM_CONTEXT },
                        { role: 'user', content: query + '\n\nAnswer as HTML (use <b>, <br>, <a> tags). Keep 2-4 sentences. Include phone for booking.' }
                    ],
                    temperature: 0.3,
                    max_tokens: 250,
                    top_p: 0.8
                })
            });

            const data = await res.json();
            if (data.error) {
                console.log('GROQ error:', data.error);
                return null;
            }
            const text = data?.choices?.[0]?.message?.content;
            if (text) return text;
        } catch (e) {}
        return null;
    }

    function findFallback(query) {
        const q = query.toLowerCase();
        for (const fb of fallbackAnswers) {
            for (const kw of fb.k) {
                if (q.includes(kw)) return fb.a;
            }
        }
        return null;
    }

    function addMessage(text, isBot) {
        const div = document.createElement('div');
        div.className = 'chatbot-msg ' + (isBot ? 'bot' : 'user');
        div.innerHTML = '<div class="msg-content">' + text.replace(/\n/g, '<br>') + '</div>';
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
    }

    function showTyping() {
        const div = document.createElement('div');
        div.className = 'typing-indicator';
        div.id = 'typingIndicator';
        div.innerHTML = '<span></span><span></span><span></span>';
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
    }

    function hideTyping() {
        const el = document.getElementById('typingIndicator');
        if (el) el.remove();
    }

    async function handleQuery(query) {
        if (!query.trim()) return;
        addMessage(query, false);
        input.value = '';
        showTyping();

        const aiAnswer = await askGROQ(query);
        hideTyping();

        if (aiAnswer && aiAnswer.length > 5) {
            addMessage(aiAnswer, true);
        } else {
            const fallback = findFallback(query);
            if (fallback) {
                addMessage(fallback, true);
            } else {
                addMessage('Call us at <a href="tel:+918001454303"><b>+91 80014 54303</b></a> for any query! Or ask about services, packages, fleet, destinations. 🚗', true);
            }
        }
    }

    function toggleChat(open) {
        const isOpen = panel.classList.contains('open');
        if (open === undefined) open = !isOpen;
        panel.classList.toggle('open', open);
        toggleBtn.classList.toggle('active', open);
        if (open) input.focus();
    }

    // Toggle label text animation
    const labelEl = document.getElementById('toggleLabel');
    let showAI = false;
    setInterval(() => {
        if (!panel.classList.contains('open')) {
            labelEl.className = 'fade-out';
            setTimeout(() => {
                labelEl.textContent = showAI ? 'Ask Me' : 'AI';
                labelEl.className = 'fade-in';
                showAI = !showAI;
            }, 500);
        }
    }, 2800);

    toggleBtn.addEventListener('click', () => toggleChat(true));
    closeBtn.addEventListener('click', () => toggleChat(false));
    sendBtn.addEventListener('click', () => handleQuery(input.value));
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleQuery(input.value); });
})();

console.log('%c Mahakal Tour & Travels ', 'background:#0f2b4a;color:#e8c46a;font-size:18px;font-weight:bold;padding:12px 24px;border-radius:8px');
console.log('%c Premium Demo ', 'color:#c8952e;font-size:13px');
