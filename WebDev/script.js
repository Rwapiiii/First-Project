document.addEventListener('DOMContentLoaded', () => {

    // --- FITUR 1: THEME SWITCHER (Tetap sama) ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    themeToggle.addEventListener('change', () => {
        body.classList.toggle('dark-mode');
    });

    // --- FITUR 2: EFEK MENGETIK (BARU) ---
    const typingElement = document.getElementById('typing-effect');
    const textToType = "EZ TO - DO List";
    let index = 0;

    function type() {
        if (index < textToType.length) {
            typingElement.textContent += textToType.charAt(index);
            index++;
            setTimeout(type, 100); // Kecepatan mengetik dalam milidetik
        }
    }
    type(); // Mulai efek mengetik saat halaman dimuat

    // --- FITUR 3: ANIMASI SAAT SCROLL (BARU) ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 // Elemen dianggap terlihat jika 10% areanya masuk viewport
    });

    const elementsToAnimate = document.querySelectorAll('.fade-in');
    elementsToAnimate.forEach(el => observer.observe(el));

    // --- FITUR 4: MODAL PROYEK (BARU) ---
    const modal = document.getElementById('project-modal');
    const closeModalButton = document.querySelector('.close-button');
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            // Ambil data dari atribut data-*
            const title = card.dataset.title;
            const description = card.dataset.description;
            const image = card.dataset.image;

            // Masukkan data ke dalam elemen modal
            document.getElementById('modal-title').textContent = title;
            document.getElementById('modal-description').textContent = description;
            document.getElementById('modal-img').src = image;

            // Tampilkan modal
            modal.classList.add('active');
        });
    });

    // Fungsi untuk menutup modal
    const closeModal = () => {
        modal.classList.remove('active');
    };

    closeModalButton.addEventListener('click', closeModal);
    // Tutup modal juga saat mengklik area di luar kontennya
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
});