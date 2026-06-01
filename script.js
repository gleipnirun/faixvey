// Mengambil elemen HTML berdasarkan ID
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

// Fungsi Klik Hamburger Menu
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Menutup menu otomatis ketika salah satu link navigasi diklik (mode HP)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});


// Logika Pengiriman Form Kontak Email
const emailForm = document.getElementById('emailForm');

if (emailForm) {
    emailForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Mencegah halaman refresh otomatis
        
        // Mengambil data dari inputan form
        const name = document.getElementById('name').value;
        const userEmail = document.getElementById('user-email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // ALAMAT EMAIL TUJUAN (Ganti dengan alamat email bisnismu yang aktif)
        const targetEmail = "faixvey.business@domain.com"; 
        
        // Menyusun Subjek Email otomatis
        const mailtoSubject = encodeURIComponent(`[Inquiry Jasa] ${subject} - ${name}`);
        
        // Menyusun struktur template Body/Isi Email agar rapi saat dibaca
        const mailtoBody = encodeURIComponent(
            `Halo Faixvey,\n\n` +
            `Saya tertarik untuk bekerja sama dengan Anda untuk keperluan: ${subject}.\n\n` +
            `Berikut adalah detail project/event kami:\n` +
            `--------------------------------------------------\n` +
            `"${message}"\n` +
            `--------------------------------------------------\n\n` +
            `Silakan hubungi saya kembali melalui email: ${userEmail}\n\n` +
            `Terima kasih,\n` +
            `${name}`
        );
        
        // Memicu browser untuk membuka Mail Client default pengguna
        window.location.href = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
    });
}

// Mengambil elemen tombol dan menu cabang
const careerBtn = document.getElementById('careerBtn');
const careerMenu = document.getElementById('careerMenu');

// Efek pas dipencet
careerBtn.addEventListener('click', function(e) {
    e.preventDefault(); // Mencegah halaman lompat ke atas karena href="#"
    careerMenu.classList.toggle('show'); // Memunculkan / menyembunyikan kelas .show di CSS
});

// Fitur Pintar: Klik di mana saja di luar menu untuk menutup cabang otomatis
window.addEventListener('click', function(e) {
    if (!careerBtn.contains(e.target) && !careerMenu.contains(e.target)) {
        careerMenu.classList.remove('show');
    }
});

// ==========================================
// LOGIKA TYPING ANIMATION (INDEX.HTML H1)
// ==========================================
// Cari baris ini di bagian paling bawah script.js kamu, lalu sesuaikan isinya:
const words = ["Cosplayer.", "Talent.", "Influencer."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLine() {
    const targetSpan = document.querySelector(".typing-text");
    if (!targetSpan) return; // Mencegah error jika bukan di halaman index.html

    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        // Efek Menghapus Huruf
        targetSpan.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Efek Mengetik Huruf
        targetSpan.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    // Pengaturan Kecepatan Durasi Ketik (Lebih cepat pas menghapus)
    let typeSpeed = isDeleting ? 50 : 100;

    // Jika Kata Sudah Selesai Diketik Sempurna
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Jeda diam selama 2 detik sebelum mulai dihapus
        isDeleting = true;
    } 
    // Jika Kata Sudah Habis Terhapus Semua
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length; // Pindah ke kata berikutnya di array
        typeSpeed = 500; // Jeda diam sebentar sebelum mengetik kata baru
    }

    setTimeout(typeLine, typeSpeed);
}

// Jalankan Animasi Otomatis Saat Halaman Selesai Dimuat
document.addEventListener("DOMContentLoaded", () => {
    if (document.querySelector(".typing-text")) {
        setTimeout(typeLine, 1000); // Tunggu 1 detik pertama saat web dibuka baru mulai ngetik
    }
});

// ==========================================
// LOGIKA PRELOADER (100% REAL-TIME JARINGAN)
// ==========================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Langsung eksekusi fade-out tepat di milidetik saat internet selesai memuat semua aset
        preloader.classList.add('fade-out');
    }
});