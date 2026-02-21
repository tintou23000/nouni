// ===== Birthday Website Script for Nouni =====

document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader ---
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        startConfettiBurst();
    }, 2500);

    // --- Particles ---
    createParticles();

    // --- Scroll Animations (AOS replacement) ---
    initScrollAnimations();

    // --- Message Card Flip ---
    initMessageCard();

    // --- Blow Candles ---
    initBlowCandles();

    // --- Counter Animation ---
    initCounters();

    // --- Music ---
    initMusic();
});

// ===== Confetti =====
function startConfettiBurst() {
    const colors = ['#ff6b9d', '#c44dff', '#f59e0b', '#6366f1', '#ec4899', '#10b981', '#3b82f6', '#f43f5e'];
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            createConfettiPiece(colors);
        }, i * 30);
    }
}

function createConfettiPiece(colors) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = Math.random() * 10 + 5 + 'px';
    piece.style.height = Math.random() * 10 + 5 + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.animationDuration = Math.random() * 3 + 2 + 's';
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 6000);
}

// ===== Particles =====
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleColors = ['rgba(168,85,247,0.3)', 'rgba(236,72,153,0.3)', 'rgba(245,158,11,0.3)', 'rgba(99,102,241,0.3)'];

    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.width = Math.random() * 6 + 2 + 'px';
        p.style.height = p.style.width;
        p.style.background = particleColors[Math.floor(Math.random() * particleColors.length)];
        p.style.animationDuration = Math.random() * 15 + 10 + 's';
        p.style.animationDelay = Math.random() * 10 + 's';
        container.appendChild(p);
    }
}

// ===== Scroll Animations =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));

    // Timeline items
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.timeline-item').forEach(el => timelineObserver.observe(el));
}

// ===== Message Card =====
function initMessageCard() {
    const card = document.querySelector('.message-card');
    if (card) {
        card.addEventListener('click', () => {
            card.classList.toggle('opened');
        });
    }
}

// ===== Blow Candles =====
function initBlowCandles() {
    const btn = document.getElementById('blowCandles');
    const glow = document.querySelector('.candle-glow');
    const wishReveal = document.getElementById('wishReveal');
    const cake = document.querySelector('.css-cake');

    if (btn) {
        btn.addEventListener('click', () => {
            // Extinguish flames
            if (cake) cake.classList.add('flames-out');
            // Hide candle glow
            if (glow) glow.style.display = 'none';
            // Show wish
            wishReveal.classList.remove('hidden');
            btn.style.display = 'none';
            // Another confetti burst
            const colors = ['#ff6b9d', '#c44dff', '#f59e0b', '#ec4899', '#10b981'];
            for (let i = 0; i < 60; i++) {
                setTimeout(() => createConfettiPiece(colors), i * 40);
            }
        });
    }
}

// ===== Counters =====
function initCounters() {
    const counters = document.querySelectorAll('.counter-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = current.toLocaleString();
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target === 999 ? '∞' : target.toLocaleString();
        }
    }

    requestAnimationFrame(update);
}

// ===== Music (simple birthday song using Web Audio API) =====
function initMusic() {
    const btn = document.getElementById('music-toggle');
    let isPlaying = false;
    let audioCtx = null;

    btn.addEventListener('click', () => {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }

        if (isPlaying) {
            audioCtx.suspend();
            btn.classList.remove('playing');
            isPlaying = false;
        } else {
            audioCtx.resume();
            playBirthdaySong(audioCtx);
            btn.classList.add('playing');
            isPlaying = true;
        }
    });
}

function playBirthdaySong(ctx) {
    // Happy Birthday melody notes (simplified)
    const notes = [
        { freq: 262, dur: 0.3 }, { freq: 262, dur: 0.3 }, { freq: 294, dur: 0.6 },
        { freq: 262, dur: 0.6 }, { freq: 349, dur: 0.6 }, { freq: 330, dur: 1.0 },

        { freq: 262, dur: 0.3 }, { freq: 262, dur: 0.3 }, { freq: 294, dur: 0.6 },
        { freq: 262, dur: 0.6 }, { freq: 392, dur: 0.6 }, { freq: 349, dur: 1.0 },

        { freq: 262, dur: 0.3 }, { freq: 262, dur: 0.3 }, { freq: 523, dur: 0.6 },
        { freq: 440, dur: 0.6 }, { freq: 349, dur: 0.6 }, { freq: 330, dur: 0.6 }, { freq: 294, dur: 0.8 },

        { freq: 466, dur: 0.3 }, { freq: 466, dur: 0.3 }, { freq: 440, dur: 0.6 },
        { freq: 349, dur: 0.6 }, { freq: 392, dur: 0.6 }, { freq: 349, dur: 1.0 },
    ];

    let time = ctx.currentTime + 0.1;

    notes.forEach(note => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.value = note.freq;
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.15, time + 0.05);
        gain.gain.linearRampToValueAtTime(0.1, time + note.dur * 0.7);
        gain.gain.linearRampToValueAtTime(0, time + note.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + note.dur + 0.05);

        time += note.dur + 0.05;
    });
}
