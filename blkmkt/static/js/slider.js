    const slides = document.querySelectorAll('.slide');
    const indicatorGroup = document.getElementById('indicatorGroup');
    const pauseBtn = document.getElementById('pauseBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let currentIndex = 0;
    let isPaused = false;
    let slideInterval;
    let startTime;
    let elapsedTime = 0;
    const duration = 6000; // 6 seconds per slide

    // 1. Build out the navigation architecture dynamically based on slide count
    function createIndicators() {
        indicatorGroup.innerHTML = '';
        slides.forEach((_, index) => {
            if (index === currentIndex) {
                const capsule = document.createElement('div');
                capsule.className = 'progress-capsule';
                const fill = document.createElement('div');
                fill.className = 'progress-fill';
                fill.id = 'progressBar';
                capsule.appendChild(fill);
                indicatorGroup.appendChild(capsule);
            } else {
                const dot = document.createElement('div');
                dot.className = 'dot';
                dot.addEventListener('click', () => goToSlide(index));
                indicatorGroup.appendChild(dot);
            }
        });
    }

    // 2. Control slide rendering updates
    function updateSlides() {
        slides.forEach((slide, index) => {
            if (index === currentIndex) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
        createIndicators();
        resetAndStartTimer();
    }

    // 3. Main JS Timer Loop Logic (Replaced standard CSS keyframes for control tracking)
    function tick() {
        if (!isPaused) {
            elapsedTime = Date.now() - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            const progressBar = document.getElementById('progressBar');
            if (progressBar) {
                progressBar.style.transform = `scaleX(${progress})`;
            }

            if (elapsedTime >= duration) {
                nextSlide();
            } else {
                slideInterval = requestAnimationFrame(tick);
            }
        }
    }

    function resetAndStartTimer() {
        cancelAnimationFrame(slideInterval);
        elapsedTime = 0;
        startTime = Date.now();
        if (!isPaused) {
            slideInterval = requestAnimationFrame(tick);
        }
    }

    // 4. Navigation Action Hook APIs
    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlides();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlides();
    }

    function goToSlide(index) {
        currentIndex = index;
        updateSlides();
    }

    // 5. Event Listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    pauseBtn.addEventListener('click', () => {
        isPaused = !isPaused;
        if (isPaused) {
            cancelAnimationFrame(slideInterval);
            pauseBtn.innerHTML = '<svg width="12" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>';
            pauseBtn.setAttribute('aria-label', 'Play slideshow');
        } else {
            startTime = Date.now() - elapsedTime; // Resume exactly where it was paused
            slideInterval = requestAnimationFrame(tick);
            pauseBtn.innerHTML = '<svg width="12" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="4" height="16"></rect><rect x="16" y="4" width="4" height="16"></rect></svg>';
            pauseBtn.setAttribute('aria-label', 'Pause slideshow');
        }
    });

    // Fire off initialization
    updateSlides();