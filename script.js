document.getElementById('open-btn').addEventListener('click', function() {
    const music = document.getElementById('bg-music');
    music.play().catch(error => console.log("Lỗi phát nhạc:", error));

    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');

    setInterval(createHeart, 250);
});

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    
    const size = Math.random() * 15 + 12;
    heart.style.fontSize = size + 'px';
    
    const duration = Math.random() * 3 + 3;
    heart.style.animationDuration = duration + 's';
    
    document.getElementById('hearts-container').appendChild(heart);
    
    setTimeout(() => { heart.remove(); }, duration * 1000);
}
// Hiệu ứng trái tim rơi tự động
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's'; // Rơi từ 3s - 5s
    heart.style.fontSize = Math.random() * 15 + 15 + 'px'; // Kích thước ngẫu nhiên
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300); // Mỗi 0.3s tạo 1 trái tim
// Logic điều khiển Slider ảnh
let currentSlide = 0;

function moveSlide(direction) {
    const slides = document.querySelectorAll('.slide-img');
    if (slides.length === 0) return;

    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}