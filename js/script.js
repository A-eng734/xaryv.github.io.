let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const track = document.querySelector('.slider-track');

function showSlide(n) {
    slides.forEach(s => s.classList.remove('active'));
    slides[n].classList.add('active');
    track.style.transform = `translateX(-${n * 100}%)`;
    currentSlide = n;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

document.querySelectorAll('.filter-buttons button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-buttons button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.gallery-img').forEach(img => {
            if (filter === 'all' || img.classList.contains(filter)) {
                img.style.display = 'block';
            } else {
                img.style.display = 'none';
            }
        });
    });
});

function openModal() {
    document.getElementById('modal').classList.add('active');
}
function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    
    alert('Форма входа отправлена!'); 
    
    closeModal(); 
});

document.getElementById('theme-toggle').addEventListener('change', function() {
    if (this.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
});
