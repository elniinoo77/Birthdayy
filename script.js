// ==========================================
// 1. SET TANGGAL ULANG TAHUN
// ==========================================
// PENTING: Ganti ke tanggal MASA DEPAN untuk mengetes fitur lock-nya.
// Contoh: Jika sekarang jam 10.00, set ke jam 10.05.
const birthdayDate = new Date("2026-01-09T00:00:00").getTime(); 

const introScreen = document.getElementById('introScreen');
const mainContent = document.getElementById('mainContent');
const flame = document.getElementById('flame');
const bgMusic = document.getElementById('bgMusic');
const countdownEl = document.getElementById('countdown');


// SET VOLUME AWAL (KECIL)
bgMusic.volume = 0.15;

// STATUS KUNCI (Default: Terkunci)
let isUnlockable = false;

// ==========================================
// 2. COUNTDOWN TIMER
// ==========================================
const timer = setInterval(() => {
    const now = new Date().getTime();
    const distance = birthdayDate - now;

    if (distance < 0) {
        // WAKTU HABIS -> BUKA KUNCI
        clearInterval(timer);
        countdownEl.innerHTML = "MAKE A WISH";
        isUnlockable = true; // <--- KUNCI DIBUKA DI SINI
        
        // Opsional: Beri efek visual bahwa sudah bisa diklik
        document.querySelector('.cake-container').style.cursor = "pointer";
    } else {
        // MASIH MENGHITUNG -> TETAP TERKUNCI
        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);
        
        const pad = (n) => n < 10 ? `0${n}` : n;
        countdownEl.innerHTML = `${pad(d)} : ${pad(h)} : ${pad(m)} : ${pad(s)}`;
    }
}, 1000);

// ==========================================
// 3. INTERAKSI TIUP LILIN (DENGAN PENGECEKAN)
// ==========================================
function blowCandle() {
    // CEK: Apakah sudah waktunya?
    if (!isUnlockable) {
        alert("It's not time yet, please be patient babyy...");
        return; // Hentikan fungsi di sini, jangan lanjut ke bawah.
    }

    // JIKA SUDAH WAKTUNYA, LANJUTKAN PROSES:
    
    // 1. Matikan Api
    flame.classList.add('off'); 
    
    // 2. Play Musik
    bgMusic.play().catch(e => console.log("Audio perlu interaksi manual"));

    // 3. Transisi Hapus Intro -> Masuk Konten
    setTimeout(() => {
        introScreen.style.opacity = '0'; 
        
        // Jalankan Partikel Emas
        initParticles(); 
        animateParticles();
        
        // Tampilkan Konten Utama
        mainContent.classList.remove('hidden-content');
        mainContent.classList.add('visible-content');
        
        setTimeout(() => {
            introScreen.style.display = 'none';
        }, 2000);
    }, 1000);
}

// ==========================================
// 4. MUSIC CONTROL
// ==========================================
function toggleMusic() {
    const icon = document.getElementById('musicIcon');
    if (bgMusic.paused) {
        bgMusic.play();
        icon.className = "fas fa-pause";
    } else {
        bgMusic.pause();
        icon.className = "fas fa-play";
    }
}

function changeVolume(amount) {
    bgMusic.volume = amount;
}

// ==========================================
// 5. PARTIKEL EMAS
// ==========================================
const canvas = document.getElementById('goldCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let particles = [];

function initParticles() {
    for (let i = 0; i < 80; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            speedY: Math.random() * 0.5 + 0.2,
            opacity: Math.random()
        });
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#d4af37';
    
    particles.forEach(p => {
        p.y -= p.speedY; 
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        if (p.y < 0) { p.y = canvas.height; p.x = Math.random() * canvas.width; }
    });
    requestAnimationFrame(animateParticles);
}

// Scroll Reveal
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });
document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});