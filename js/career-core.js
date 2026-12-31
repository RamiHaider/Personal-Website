// The career drawn as a drill core: a marker follows the scroll, and each layer appears when it is reached.
(function () {
    'use strict';
    var core = document.querySelector('.core');
    if (!core) return;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    if ('IntersectionObserver' in window && !still) {
        document.body.classList.add('moves');
        var watch = new IntersectionObserver(function (list) {
            list.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('seen'); watch.unobserve(e.target); }
            });
        }, { rootMargin: '0px 0px -8% 0px' });
        document.querySelectorAll('.layer, .try').forEach(function (el) { watch.observe(el); });
    }

    var bit = core.querySelector('.bit'), waiting = false;
    function move() {
        waiting = false;
        var r = core.getBoundingClientRect(), y = window.innerHeight * 0.5 - r.top;
        bit.style.transform = 'translateY(' + Math.max(0, Math.min(r.height - 9, y)).toFixed(1) + 'px)';
    }
    function ask() { if (!waiting) { waiting = true; requestAnimationFrame(move); } }
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    move();
})();
