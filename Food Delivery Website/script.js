// ─── Sticky Header ───────────────────────────────────────────────────────────
const header = document.querySelector('header');

// ─── Mobile Menu ─────────────────────────────────────────────────────────────
const menuIcon = document.querySelector('#menu-icon');
const navlinks = document.querySelector('.navlinks');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navlinks.classList.toggle('open');
};

// ─── Scroll: sticky header + close mobile menu ───────────────────────────────
window.addEventListener('scroll', () => {
    header.classList.toggle('sticky', window.scrollY > 80);
    menuIcon.classList.remove('bx-x');
    navlinks.classList.remove('open');
});

// ─── Close menu on nav link click ────────────────────────────────────────────
document.querySelectorAll('.navlinks a').forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navlinks.classList.remove('open');
    });
});

// ─── Active nav link on scroll ───────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.navlinks a');

const observerOptions = { rootMargin: '-40% 0px -55% 0px' };
const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navAnchors.forEach(a => a.classList.remove('active'));
            const active = document.querySelector(`.navlinks a[href="#${entry.target.id}"]`);
            if (active) active.classList.add('active');
        }
    });
}, observerOptions);
sections.forEach(s => sectionObserver.observe(s));

// ─── Scroll Progress Bar ─────────────────────────────────────────────────────
const progressBar = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrolled / total * 100) + '%';
});

// ─── Scroll Reveal ────────────────────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
        setTimeout(() => el.classList.add('revealed'), delay);
        revealObserver.unobserve(el);
    });
}, { threshold: 0.12 });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// ─── 3D Card Tilt ────────────────────────────────────────────────────────────
document.querySelectorAll('.box').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotX = ((y - cy) / cy) * -12;
        const rotY = ((x - cx) / cx) * 12;
        card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(10px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    });
});

// ─── Floating Particles ──────────────────────────────────────────────────────
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function createParticle() {
    return {
        x: Math.random() * canvas.width,
        y: canvas.height + 10,
        r: Math.random() * 4 + 2,
        speed: Math.random() * 0.8 + 0.3,
        opacity: Math.random() * 0.5 + 0.2,
        drift: (Math.random() - 0.5) * 0.4
    };
}

for (let i = 0; i < 60; i++) {
    const p = createParticle();
    p.y = Math.random() * canvas.height;
    particles.push(p);
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(120, 185, 124, ${p.opacity})`;
        ctx.fill();
        p.y -= p.speed;
        p.x += p.drift;
        if (p.y < -10) particles[i] = createParticle();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ─── Counter Animation ───────────────────────────────────────────────────────
const countEl = document.querySelector('.count');
if (countEl) {
    const target = parseInt(countEl.dataset.target || '80');
    let count = 0;
    const step = Math.ceil(target / 60);
    const countObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            const interval = setInterval(() => {
                count = Math.min(count + step, target);
                countEl.textContent = count + '+';
                if (count >= target) clearInterval(interval);
            }, 30);
            countObserver.unobserve(countEl);
        }
    }, { threshold: 0.5 });
    countObserver.observe(countEl);
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        const btn = contactForm.querySelector('.form-btn');
        btn.textContent = '✓ Message Sent!';
        btn.classList.add('sent');
        setTimeout(() => {
            btn.textContent = 'Send Message';
            btn.classList.remove('sent');
            contactForm.reset();
        }, 3000);
    });
}

// ─── Cursor Glow ─────────────────────────────────────────────────────────────
const glow = document.createElement('div');
glow.className = 'cursor-glow';
document.body.appendChild(glow);
document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});
