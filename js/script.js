// --- FITUR 1: AUDIO & TOGGLE CONTROL ---
const audio = document.getElementById('wedding-audio');
const musicBtn = document.getElementById('music-btn');

function toggleMusic() {
    if (audio.paused) {
        audio.play();
        musicBtn.innerHTML = "🎵";
        musicBtn.style.animation = "spin 4s linear infinite";
    } else {
        audio.pause();
        musicBtn.innerHTML = "🔇";
        musicBtn.style.animation = "none";
    }
}

// Terpicu ketika pengunjung menekan tombol 'Buka Undangan'
function startBridesmaidFeatures() {
    if (audio.paused) {
        audio.play().catch(err => console.log("Autoplay blocked"));
    }
}


// --- FITUR 2: COUNTDOWN TIMER (1 JUNI 2026) ---
const targetDate = new Date("June 1, 2026 08:00:00").getTime();

const intervalY = setInterval(function() {
    const current = new Date().getTime();
    const diff = targetDate - current;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = d < 10 ? "0" + d : d;
    document.getElementById("hours").innerText = h < 10 ? "0" + h : h;
    document.getElementById("minutes").innerText = m < 10 ? "0" + m : m;
    document.getElementById("seconds").innerText = s < 10 ? "0" + s : s;

    if (diff < 0) {
        clearInterval(intervalY);
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
    }
}, 1000);


// --- FITUR 3: COPY ACCOUNT NUMBER ---
function copyAccountNumber(idElement) {
    const textStr = document.getElementById(idElement).innerText;
    navigator.clipboard.writeText(textStr).then(() => {
        alert("Nomor rekening berhasil disalin: " + textStr);
    }).catch(err => {
        console.error("Gagal menyalin", err);
    });
}


// --- FITUR 4: RSVP LIVE FEED SIMULATION ---
let countHadir = 1;
let countAbsen = 0;

function submitRSVP(event) {
    event.preventDefault();

    const nama = document.getElementById('input-nama').value;
    const ucapan = document.getElementById('input-ucapan').value;
    const kehadiran = document.querySelector('input[name="kehadiran-opt"]:checked').value;

    // Tambah Nilai Counter Kehadiran
    if (kehadiran === "Hadir") {
        countHadir++;
        document.getElementById('count-hadir-val').innerText = countHadir;
    } else {
        countAbsen++;
        document.getElementById('count-absen-val').innerText = countAbsen;
    }

    // Buat elemen baru untuk ditumpuk ke Guest Book Feed
    const feedBox = document.getElementById('ucapan-box');
    const newItem = document.createElement('div');
    newItem.className = 'feed-item';
    
    const statusClass = kehadiran === "Hadir" ? 'badge-status-attend' : 'badge-status-attend'; 
    // Anda bisa custom warna merah untuk ketidakhadiran jika diinginkan

    newItem.innerHTML = `
        <div class="feed-head">
            <strong>${nama}</strong>
            <span class="badge-status-attend" style="${kehadiran !== 'Hadir' ? 'background:#fce8e6; color:#a83232;' : ''}">${kehadiran}</span>
        </div>
        <p class="feed-text">${ucapan}</p>
    `;

    // Taruh di susunan paling atas
    feedBox.insertBefore(newItem, feedBox.firstChild);

    // Reset isi Form
    document.getElementById('form-pernikahan').reset();
    alert(`Terima kasih ${nama}, pesan konformasi Anda telah terkirim.`);
}


// --- FITUR 5: SMOOTH SCROLL REVEAL ANIMATION ---
function revealSections() {
    const reveals = document.querySelectorAll(".reveal");
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100; // Trigger jarak elemen muncul

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", revealSections);
// Jalankan fungsi sekali saat web dibuka agar elemen atas yang terjangkau langsung tampil
window.addEventListener("load", revealSections);