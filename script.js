document.addEventListener('DOMContentLoaded', () => {
    // 1. Menghilangkan efek opacity (kode yang sudah ada)
    document.body.style.opacity = '1';

    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-link a');
    const navbar = document.querySelector('.navbar');
    // Ambil tinggi navbar untuk menghitung posisi scroll yang tepat
    const navbarHeight = navbar ? navbar.offsetHeight : 0; 

    // 2. Fungsi untuk Scroll Halus ketika navbar diklik
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.target.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    // Scroll ke posisi section dikurangi tinggi navbar agar konten tidak tertutup
                    top: targetElement.offsetTop - navbarHeight, 
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 3. Fungsi untuk Menandai Link Aktif saat scrolling
    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            
            // Tentukan bagian yang sedang aktif berdasarkan posisi scroll
            if (scrollY >= sectionTop - (navbarHeight + 10)) { // Ditambah 10px sebagai toleransi
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            // Menambahkan class 'active' ke link navbar yang sesuai dengan ID section saat ini
            if (a.getAttribute('href').substring(1) === current) {
                a.classList.add('active');
            }
        });
    });
});