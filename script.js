/// --- Theme Toggle ---
const themeBtns = document.querySelectorAll('.theme-toggle');
const html = document.documentElement;

// Check local storage or default to dark
if(localStorage.getItem('theme') === 'light') {
    html.classList.remove('dark');
}

themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        html.classList.toggle('dark');
        const isDark = html.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
});

// --- Mobile Menu ---
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});
mobileLinks.forEach(link => {
    // Closes mobile menu after link click
    link.addEventListener('click', () => mobileMenu.classList.remove('active'));
});

// --- WebGL-Inspired Mouse Glow ---
document.addEventListener('mousemove', (e) => {
    html.style.setProperty('--mouse-x', `${e.clientX}px`);
    html.style.setProperty('--mouse-y', `${e.clientY}px`);
});

// --- 3D Tilt Cards ---
document.querySelectorAll('.tilt-wrapper').forEach(wrapper => {
    const card = wrapper.querySelector('.tilt-card');
    
    wrapper.addEventListener('mousemove', (e) => {
        const rect = wrapper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -8; // Max 8deg rotation
        const rotateY = ((x - centerX) / centerX) * 8;
        
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        card.classList.remove('resetting');
    });
    
    wrapper.addEventListener('mouseleave', () => {
        card.style.transform = `rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        card.classList.add('resetting');
    });
});

// --- Scroll Reveals (GSAP style) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // observer.unobserve(entry.target); // Optional: uncomment to reveal only once
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// --- Typing Sequencer Logic ---
let isScrolled = false;
window.addEventListener('scroll', () => {
    isScrolled = window.scrollY > 200;
});

// UPDATED: Hero Sequencer strictly tailored for 2 exact lines
const heroData = {
    t1: 'Building Systems.', t2: 'Automating Intelligence.',
    i1: 0, i2: 0, phase: 0,
    el1: document.getElementById('hero-line1'),
    el2: document.getElementById('hero-line2'),
    c1: document.getElementById('cursor1'),
    c2: document.getElementById('cursor2'),
};

function typeHero() {
    if (isScrolled) return setTimeout(typeHero, 200);

    const { t1, t2 } = heroData;
    let speed = 60;

    if (heroData.phase === 0) {
        heroData.c1.classList.remove('hidden'); heroData.c2.classList.add('hidden');
        if (heroData.i1 < t1.length) {
            heroData.el1.textContent += t1.charAt(heroData.i1);
            heroData.i1++;
        } else {
            heroData.phase = 1; speed = 200;
        }
    } else if (heroData.phase === 1) {
        heroData.c1.classList.add('hidden'); heroData.c2.classList.remove('hidden');
        if (heroData.i2 < t2.length) {
            heroData.el2.textContent += t2.charAt(heroData.i2);
            heroData.i2++;
        } else {
            heroData.phase = 2; speed = 4000; // Pause at end
        }
    } else if (heroData.phase === 2) {
        // Reset
        heroData.el1.textContent = ''; heroData.el2.textContent = '';
        heroData.i1 = 0; heroData.i2 = 0;
        heroData.phase = 0; speed = 50;
    }
    setTimeout(typeHero, speed);
}

// --- Terminal Sequencer ---
const sequences = [
    {
        t1: './initialize_builder_mode.sh',
        t2: 'Execute: ~ Quatidian ~ Quatidian project initialized.',
        t3: 'Loading Agent NewsRoom module... [OK]',
        t4: 'Connecting orchestration nodes... [SUCCESS]'
    },
    {
        t1: './deploy_agents.sh --target=production',
        t2: 'Packaging workflow artifacts... [DONE]',
        t3: 'Deploying to distributed network...',
        t4: 'System online. Agents are now active.'
    },
    {
        t1: 'ping -c 3 agent-newsroom.local',
        t2: 'PING agent-newsroom: 56 data bytes',
        t3: '64 bytes from 127.0.0.1: time=0.042 ms',
        t4: '3 packets transmitted, 0.0% packet loss'
    }
];

let currentSeqIndex = 0;

const termData = {
    i1: 0, i2: 0, i3: 0, i4: 0, phase: 0,
    el1: document.getElementById('term-l1'), el2: document.getElementById('term-l2'),
    el3: document.getElementById('term-l3'), el4: document.getElementById('term-l4'),
    row2: document.getElementById('term-row2'), row3: document.getElementById('term-row3'),
    row4: document.getElementById('term-row4'), row5: document.getElementById('term-row5'),
    c1: document.getElementById('term-c1'), c2: document.getElementById('term-c2'),
    c3: document.getElementById('term-c3'), c4: document.getElementById('term-c4')
};

function typeTerm() {
    if (isScrolled) return setTimeout(typeTerm, 200);

    const currentSeq = sequences[currentSeqIndex];
    let speed = 40;

    if (termData.phase === 0) {
        termData.phase = 1; speed = 500;
    } else if (termData.phase === 1) { // Line 1
        if(termData.i1 < currentSeq.t1.length) {
            termData.el1.textContent += currentSeq.t1.charAt(termData.i1); termData.i1++;
        } else {
            termData.c1.style.display = 'none';
            termData.row2.style.display = 'block';
            termData.phase = 2; speed = 600;
        }
    } else if (termData.phase === 2) { // Line 2
        if(termData.i2 < currentSeq.t2.length) {
            termData.el2.textContent += currentSeq.t2.charAt(termData.i2); termData.i2++; speed = 30;
        } else {
            termData.c2.style.display = 'none';
            termData.row3.style.display = 'block';
            termData.phase = 3; speed = 400;
        }
    } else if (termData.phase === 3) { // Line 3
        if(termData.i3 < currentSeq.t3.length) {
            termData.el3.textContent += currentSeq.t3.charAt(termData.i3); termData.i3++; speed = 30;
        } else {
            termData.c3.style.display = 'none';
            termData.row4.style.display = 'block';
            termData.phase = 4; speed = 400;
        }
    } else if (termData.phase === 4) { // Line 4
        if(termData.i4 < currentSeq.t4.length) {
            termData.el4.textContent += currentSeq.t4.charAt(termData.i4); termData.i4++; speed = 30;
        } else {
            termData.c4.style.display = 'none';
            termData.row5.style.display = 'block';
            termData.phase = 5; speed = 4000; // Wait 4 seconds before clearing screen
        }
    } else if (termData.phase === 5) {
        // Clear the terminal screen
        termData.el1.textContent = ''; termData.el2.textContent = '';
        termData.el3.textContent = ''; termData.el4.textContent = '';

        termData.row2.style.display = 'none'; termData.row3.style.display = 'none';
        termData.row4.style.display = 'none'; termData.row5.style.display = 'none';

        termData.c1.style.display = 'inline-block'; termData.c2.style.display = 'inline-block';
        termData.c3.style.display = 'inline-block'; termData.c4.style.display = 'inline-block';

        termData.i1 = 0; termData.i2 = 0; termData.i3 = 0; termData.i4 = 0; 
        termData.phase = 0;
        
        // Move to the next sequence in the array
        currentSeqIndex = (currentSeqIndex + 1) % sequences.length;
    }

    setTimeout(typeTerm, speed);
}

// Start animations
setTimeout(typeHero, 300);
setTimeout(typeTerm, 800);