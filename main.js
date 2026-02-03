document.addEventListener('DOMContentLoaded', () => {
    // 1. Music Toggle Logic
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    let isPlaying = false;

    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.querySelector('.music-icon').textContent = '🔇';
        } else {
            bgMusic.play().catch(e => console.log("Audio play deferred until user interaction"));
            musicToggle.querySelector('.music-icon').textContent = '🎵';
        }
        isPlaying = !isPlaying;
    });

    // 2. Floating Particles (Hearts, Butterflies, Sparkles)
    const particlesContainer = document.getElementById('particles-container');
    const particleTypes = ['❤️', '💖', '✨', '🦋', '🌸'];

    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = particleTypes[Math.floor(Math.random() * particleTypes.length)];

        const size = Math.random() * 20 + 10 + 'px';
        particle.style.fontSize = size;
        particle.style.left = Math.random() * 100 + 'vw';

        const duration = Math.random() * 10 + 10 + 's';
        particle.style.animationDuration = duration;

        particlesContainer.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, parseFloat(duration) * 1000);
    }

    setInterval(createParticle, 500);

    // 3. Heart Trail on Mouse Move & Touch
    function createTrailHeart(x, y) {
        const trail = document.createElement('div');
        trail.className = 'trail-heart';
        const heartIcons = ['❤️', '💖', '💗', '💓', '✨', '🌸'];
        trail.textContent = heartIcons[Math.floor(Math.random() * heartIcons.length)];
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';

        // Random scale for variety
        const scale = Math.random() * 0.5 + 0.8;
        trail.style.transform = `translate(-50%, -50%) scale(${scale})`;

        document.body.appendChild(trail);

        setTimeout(() => {
            trail.remove();
        }, 1000);
    }

    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.2) return;
        createTrailHeart(e.pageX, e.pageY);
    });

    document.addEventListener('touchmove', (e) => {
        if (Math.random() > 0.1) return;
        createTrailHeart(e.touches[0].pageX, e.touches[0].pageY);
    }, { passive: true });

    document.addEventListener('touchstart', (e) => {
        // Create a small burst of hearts on touch
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                const offsetX = (Math.random() - 0.5) * 100;
                const offsetY = (Math.random() - 0.5) * 100;
                createTrailHeart(e.touches[0].pageX + offsetX, e.touches[0].pageY + offsetY);
            }, i * 30);
        }
    }, { passive: true });

    // 4. Fade-in Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // 5. Slideshow Logic
    let slideIndex = 1;
    showSlides(slideIndex);

    window.changeSlide = function (n) {
        showSlides(slideIndex += n);
    };

    function showSlides(n) {
        let slides = document.getElementsByClassName("slide");
        if (n > slides.length) { slideIndex = 1 }
        if (n < 1) { slideIndex = slides.length }
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slides[slideIndex - 1].style.display = "block";
    }

    // Auto slideshow
    setInterval(() => {
        changeSlide(1);
    }, 5000);

    // 6. Heart Beat Interaction
    const mainHeart = document.getElementById('main-heart');
    const hiddenMessage = document.getElementById('hidden-message');

    mainHeart.addEventListener('click', () => {
        hiddenMessage.classList.toggle('show');
        if (hiddenMessage.classList.contains('show')) {
            mainHeart.style.animation = 'none';
            setTimeout(() => { mainHeart.style.animation = 'heartbeat 1.2s infinite'; }, 50);
        }
    });

    // 7. Virtual Gift Logic
    const modal = document.getElementById('gift-modal');
    const closeBtn = document.querySelector('.close-modal');
    const modalImg = document.getElementById('modal-image');
    const modalText = document.getElementById('modal-text');

    const giftMessages = {
        rose: {
            icon: '🌹',
            text: "A bouquet of virtual roses to match your beauty. I wish I could give you these in person today!"
        },
        teddy: {
            icon: '🧸',
            text: "A soft virtual hug from me. Whenever you feel lonely, remember I'm always thinking of you."
        },
        necklace: {
            icon: '💎',
            text: "You shine brighter than any diamond. You deserve all the sparkly things in the world."
        },
        letter: {
            icon: '💌',
            text: "If I could, I'd give you the whole world. But for now, here is my heart wrapped in a letter."
        }
    };

    window.openGift = function (type) {
        const gift = giftMessages[type];
        modalImg.textContent = gift.icon;
        modalText.textContent = gift.text;
        modal.style.display = 'block';
    };

    closeBtn.onclick = () => {
        modal.style.display = 'none';
    };

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };

    // 8. Countdown Logic
    // Set your start date here (YYYY-MM-DD)
    const startDate = new Date('2025-06-01'); // Example date
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const daysEl = document.getElementById('days-count');
    if (daysEl) {
        // Animate counting up
        let count = 0;
        const target = diffDays;
        const speed = 2000 / target; // Adjust duration (2s)

        const updateCount = () => {
            if (count < target) {
                count++;
                daysEl.textContent = count;
                setTimeout(updateCount, speed);
            } else {
                daysEl.textContent = target;
            }
        };

        // Start counting when in view
        const countdownObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCount();
                countdownObserver.disconnect();
            }
        });
        countdownObserver.observe(daysEl);
    }
});
