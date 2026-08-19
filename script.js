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