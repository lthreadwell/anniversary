console.log('site loaded');

function goToGallery() {
  window.location.href = "gallery.html";
}
// Floating hearts generator
setInterval(() => {
    const heartsContainer = document.querySelector('.hearts');
    const heart = document.createElement('span');
    heart.textContent = ['💖', '💕', '💓', '💗', '💘'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heartsContainer.appendChild(heart);

    // Remove the heart after animation ends to keep DOM clean
    setTimeout(() => heart.remove(), 7000);
}, 800);
function createHeart() {
    const heart = document.createElement("span");
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    heart.style.animationDuration = (Math.random() * 4 + 3) + "s";
    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// spawn a new heart every 500ms
setInterval(createHeart, 500);
