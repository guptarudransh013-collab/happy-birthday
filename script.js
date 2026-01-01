/* Global Sakura Effect */
function createSakura() {
    const sakuraContainer = document.getElementById('sakura-container');
    const petal = document.createElement('div');
    petal.classList.add('petal');

    const startLeft = Math.random() * 100;
    const size = Math.random() * 10 + 10;
    const duration = Math.random() * 5 + 5;

    petal.style.left = startLeft + 'vw';
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';
    petal.style.animationDuration = duration + 's';

    sakuraContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, duration * 1000);
}
setInterval(createSakura, 300);

/* Interaction Logic */
document.addEventListener('DOMContentLoaded', () => {

    // --- Music Player ---
    const bgm = document.getElementById('bgm');
    const playBtn = document.getElementById('play-pause-btn');
    let isPlaying = false;

    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgm.pause();
            playBtn.innerText = '🎵 Play Music';
        } else {
            bgm.play().catch(console.error);
            playBtn.innerText = '⏸ Pause Music';
        }
        isPlaying = !isPlaying;
    });

    // --- Sections ---
    const startSection = document.getElementById('intro-start');
    const skySection = document.getElementById('intro-sky');
    const ceremonySection = document.getElementById('ceremony');
    const gachaSection = document.getElementById('gacha');
    const noteSection = document.getElementById('note');

    // --- Buttons ---
    const startBtn = document.getElementById('start-btn');
    const nextToCakeBtn = document.getElementById('next-to-cake');
    const wishBtn = document.getElementById('wish-btn');
    const cutBtn = document.getElementById('cut-btn');
    const nextToGachaBtn = document.getElementById('next-to-gacha');
    const nextToNoteBtn = document.getElementById('next-to-note');
    const flames = document.querySelectorAll('.flame');
    const enjoyMsg = document.getElementById('enjoy-msg');

    // 1. Start -> Sky
    startBtn.addEventListener('click', () => {
        startSection.style.opacity = '0';
        setTimeout(() => {
            startSection.classList.add('hidden');
            skySection.classList.remove('hidden');
            // Try to auto-play music immediately on user interaction
            if (!isPlaying) {
                bgm.play().then(() => {
                    isPlaying = true;
                    playBtn.innerText = '⏸ Pause Music';
                }).catch(e => console.log("Audio autoplay restricted"));
            }
        }, 1000);
    });

    // 2. Sky -> Cake
    nextToCakeBtn.addEventListener('click', () => {
        skySection.style.transition = 'opacity 1s ease';
        skySection.style.opacity = '0';
        setTimeout(() => {
            skySection.classList.add('hidden');
            ceremonySection.classList.remove('hidden');
            ceremonySection.style.opacity = '1';
        }, 1000);
    });

    // 3. Make a Wish
    wishBtn.addEventListener('click', () => {
        flames.forEach(flame => {
            flame.style.transition = 'opacity 1s ease';
            flame.style.opacity = '0';
        });

        setTimeout(() => {
            wishBtn.classList.add('hidden');
            cutBtn.classList.remove('hidden');
            cutBtn.classList.add('bounce-in');
        }, 1000);
    });

    // 4. Cut Cake
    cutBtn.addEventListener('click', () => {
        confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#FFC1CC', '#E0F7FA', '#FFFDD0', '#FFD700']
        });

        setTimeout(() => {
            cutBtn.classList.add('hidden'); // Hide button
            enjoyMsg.classList.remove('hidden'); // Show "Enjoy Your Day"
        }, 500);
    });

    // 5. Cake -> Gacha
    nextToGachaBtn.addEventListener('click', () => {
        ceremonySection.style.opacity = '0';
        setTimeout(() => {
            ceremonySection.classList.add('hidden');
            gachaSection.classList.remove('hidden');
            gachaSection.style.opacity = '1';
        }, 1000);
    });

    // 6. Gacha -> Note
    nextToNoteBtn.addEventListener('click', () => {
        gachaSection.style.opacity = '0';
        setTimeout(() => {
            gachaSection.classList.add('hidden');
            noteSection.classList.remove('hidden');
            noteSection.style.opacity = '1';
        }, 1000);
    });

});

// Global Flip
window.flipCard = function (cardElement) {
    if (!cardElement.classList.contains('flipped')) {
        cardElement.classList.add('flipped');

        // Small confetti
        const rect = cardElement.getBoundingClientRect();
        const x = (rect.left + rect.width / 2) / window.innerWidth;
        const y = (rect.top + rect.height / 2) / window.innerHeight;

        confetti({
            particleCount: 40,
            spread: 60,
            origin: { x, y },
            colors: ['#FFC1CC', '#ffffff'],
            disableForReducedMotion: true
        });
    }
}
