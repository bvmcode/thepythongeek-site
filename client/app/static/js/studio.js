(() => {
    const video = document.getElementById('studio');
    const button = document.querySelector('.studio-toggle');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = motion.matches;
    let pausedByUser = false;
    let visible = !('IntersectionObserver' in window);

    function showPoster() {
        button.hidden = true;
        video.replaceWith(video.querySelector('img'));
    }

    if (video.error || !video.canPlayType?.('video/mp4')) {
        showPoster();
        return;
    }

    function updateButton() {
        button.setAttribute('aria-label', video.paused ? 'Play studio animation' : 'Pause studio animation');
        button.querySelector('i').className = video.paused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
    }

    function syncPlayback() {
        if (!visible || document.hidden || reduced || pausedByUser) {
            video.pause();
        } else if (video.paused && !video.error) {
            video.play().catch(updateButton);
        }
    }

    video.addEventListener('error', showPoster, { once: true });
    video.addEventListener('play', updateButton);
    video.addEventListener('pause', updateButton);
    button.addEventListener('click', () => {
        pausedByUser = !video.paused;
        reduced = false;
        syncPlayback();
    });
    button.hidden = false;

    motion.addEventListener('change', (event) => {
        reduced = event.matches;
        syncPlayback();
    });
    document.addEventListener('visibilitychange', syncPlayback);
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            syncPlayback();
        }).observe(video);
    } else {
        syncPlayback();
    }
})();
