let menuIcon = document.querySelectorAll('menu-icon');
let navbar = document.querySelector('navbar');

menuIcon.oneclick = () => {
    menuIcon.classList.toggle('bx-x')
    navbar.classList.toggle('active');
}
(function () {
    var pct = document.getElementById('pct'), fill = document.getElementById('fill'), l = document.getElementById('loader');
    var duration = 5000, fadeDuration = 600, activeDuration = duration - fadeDuration, startedAt = Date.now();
    function finish() {
        pct.firstChild.nodeValue = 100;
        fill.style.width = '100%';
        l.classList.add('done');
    }
    function updateProgress() {
        var progress = Math.min((Date.now() - startedAt) / activeDuration, 1);
        var percent = Math.floor(progress * 100);
        pct.firstChild.nodeValue = percent;
        fill.style.width = percent + '%';
        if (progress < 1) requestAnimationFrame(updateProgress);
    }
    requestAnimationFrame(updateProgress);
    window.setTimeout(finish, activeDuration);
})();

(function () {
    var words = ['React & Three.js Enthusiast', 'Web Developer', 'UI Designer'], i = 0, j = 0, del = false, el = document.getElementById('typed');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = words[0]; return }
    (function tick() {
        var w = words[i];
        el.textContent = w.slice(0, j);
        if (!del && j < w.length) { j++; return setTimeout(tick, 80) }
        if (!del) { del = true; return setTimeout(tick, 1400) }
        if (j > 0) { j--; return setTimeout(tick, 40) }
        del = false; i = (i + 1) % words.length; setTimeout(tick, 300);
    })();
})();

(function () {
    var card = document.querySelector('.lanyard .card');
    if (!card || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        var horizontalPosition = (event.clientX - rect.left) / rect.width - 0.5;
        card.style.setProperty('--card-tilt', (horizontalPosition * 10).toFixed(2) + 'deg');
    });

    card.addEventListener('pointerleave', function () {
        card.style.removeProperty('--card-tilt');
    });
})();

(function () {
    var c = document.getElementById('stars'), x = c.getContext('2d'), s = [], shootingStars = [];
    var reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size() {
        c.width = innerWidth; c.height = innerHeight; s = [];
        for (var k = 0; k < 110; k++)s.push({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 1.4 + .2, v: Math.random() * .15 + .03 });
    }
    function scheduleShootingStar() {
        setTimeout(function () {
            shootingStars.push({
                x: Math.random() * c.width, y: Math.random() * c.height * .5,
                length: 70 + Math.random() * 90, speed: 7 + Math.random() * 5, opacity: 1, angle: 2.4
            });
            scheduleShootingStar();
        }, 1400 + Math.random() * 2600);
    }
    function draw() {
        x.clearRect(0, 0, c.width, c.height); x.fillStyle = '#fff';
        s.forEach(function (a) {
            x.globalAlpha = .35 + a.r / 2.2; x.beginPath(); x.arc(a.x, a.y, a.r, 0, Math.PI * 2); x.fill();
            if (!reducedMotion) { a.y -= a.v; if (a.y < 0) a.y = c.height }
        });
        for (var i = shootingStars.length - 1; i >= 0; i--) {
            var star = shootingStars[i], tailX = star.x - Math.cos(star.angle) * star.length, tailY = star.y - Math.sin(star.angle) * star.length;
            var trail = x.createLinearGradient(tailX, tailY, star.x, star.y);
            trail.addColorStop(0, 'rgba(255,255,255,0)'); trail.addColorStop(.75, 'rgba(255,255,255,' + star.opacity * .7 + ')'); trail.addColorStop(1, 'rgba(255,255,255,' + star.opacity + ')');
            x.globalAlpha = 1; x.strokeStyle = trail; x.lineWidth = 2; x.beginPath(); x.moveTo(tailX, tailY); x.lineTo(star.x, star.y); x.stroke();
            star.x += Math.cos(star.angle) * star.speed; star.y += Math.sin(star.angle) * star.speed; star.opacity -= .012;
            if (star.opacity <= 0 || star.x < 0 || star.y > c.height) shootingStars.splice(i, 1);
        }
        if (!reducedMotion) requestAnimationFrame(draw);
    }
    size(); draw();
    if (!reducedMotion) scheduleShootingStar();
    addEventListener('resize', function () { size(); if (reducedMotion) draw() });
})();
var playlistAudio = document.getElementById('playlist-audio');
var currentTrack = document.getElementById('current-track');
var currentArtist = document.getElementById('current-artist');
var playlistItems = document.querySelectorAll('.playlist-item');
var backgroundMusic = document.getElementById('background-music');
var musicToggle = document.getElementById('music-toggle');

playlistItems.forEach(function (item) {
    item.addEventListener('click', function () {
        playlistAudio.src = item.dataset.src;
        currentTrack.textContent = item.dataset.title;
        currentArtist.textContent = item.dataset.artist;

        playlistItems.forEach(function (track) {
            track.classList.remove('active');
        });
        item.classList.add('active');

        playlistAudio.play().catch(function (error) {
            console.error('Playlist audio failed to play:', error);
        });
    });
});
playlistAudio.addEventListener('play', function () {
    backgroundMusic.pause();
    musicToggle.textContent = 'Play music';
    musicToggle.setAttribute('aria-pressed', 'false');
});

document.querySelectorAll('#service .services__button').forEach(function (button) {
    button.addEventListener('click', function () {
        var currentCard = button.closest('.services__card');
        var shouldOpen = !currentCard.classList.contains('services-open');

        document.querySelectorAll('#service .services__card').forEach(function (card) {
            var isOpen = card === currentCard && shouldOpen;
            card.classList.toggle('services-open', isOpen);
            card.querySelector('.services__button').setAttribute('aria-expanded', String(isOpen));
            card.querySelector('.services__data').setAttribute('aria-hidden', String(!isOpen));
        });
    });
});


document.querySelectorAll('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
        document.querySelectorAll('.tabs button').forEach(function (o) { o.setAttribute('aria-selected', o === b) });
        document.querySelectorAll('.pane').forEach(function (p) { p.classList.toggle('show', p.id === b.dataset.t) });
    });
});


var navMenu = document.querySelector('.nav');
var navToggle = navMenu.querySelector('.nav__toggle');
var links = document.querySelectorAll('.nav a');
function closeNavMenu() {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
}
navToggle.addEventListener('click', function () {
    var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navMenu.classList.toggle('is-open', !isOpen);
});
document.addEventListener('click', function (event) {
    if (!navMenu.contains(event.target)) closeNavMenu();
});
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeNavMenu();
});
var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id) }) });
}, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });
document.querySelectorAll('main section').forEach(function (s) { io.observe(s) });

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('main > section').forEach(function (section) {
        section.classList.add('scroll-reveal');
        revealObserver.observe(section);
    });
}

var navScrollFrame = 0;
document.querySelector('.nav').addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;

    var target = document.getElementById(link.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    closeNavMenu();
    if (navScrollFrame) cancelAnimationFrame(navScrollFrame);

    var startY = window.scrollY;
    var endY = startY + target.getBoundingClientRect().top;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(endY - startY) < 1) {
        window.scrollTo(0, endY);
    } else {
        var startTime;
        function scrollToTarget(timestamp) {
            if (startTime === undefined) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / 300, 1);
            var easedProgress = progress * progress * (3 - 2 * progress);
            window.scrollTo(0, startY + (endY - startY) * easedProgress);

            if (progress < 1) {
                navScrollFrame = requestAnimationFrame(scrollToTarget);
            } else {
                navScrollFrame = 0;
            }
        }
        navScrollFrame = requestAnimationFrame(scrollToTarget);
    }

    if (window.location.hash !== link.hash) history.pushState(null, '', link.hash);
});

var messageForm = document.getElementById('msgForm');
var messageStatus = document.getElementById('msgFormStatus');
var messageSending = false;
messageForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (messageSending) return;

    messageSending = true;
    var submitButton = messageForm.querySelector('button[type="submit"]');
    var buttonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    messageStatus.dataset.state = 'sending';
    messageStatus.textContent = 'Sending your message...';

    fetch(messageForm.action, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(Object.fromEntries(new FormData(messageForm)))
    })
        .then(function (response) {
            return response.json().then(function (result) {
                if (!response.ok) throw new Error(result.message || 'The message service returned an error.');
                return result;
            });
        })
        .then(function (result) {
            if (result.success !== true && result.success !== 'true') {
                throw new Error(result.message || 'The message service did not accept the message.');
            }
            messageForm.reset();
            messageStatus.dataset.state = 'success';
            messageStatus.textContent = result.message || 'Your message was sent successfully.';
        })
        .catch(function (error) {
            console.error('Unable to send the portfolio message.', error);
            messageStatus.dataset.state = 'error';
            messageStatus.textContent = 'Could not send your message: ' + error.message;
        })
        .finally(function () {
            messageSending = false;
            submitButton.disabled = false;
            submitButton.textContent = buttonText;
        });
});

musicToggle.addEventListener('click', function () {
    if (backgroundMusic.paused) {
        playlistAudio.pause();
        backgroundMusic.play().then(function () {
            musicToggle.textContent = 'Pause music';
            musicToggle.setAttribute('aria-pressed', 'true');
        }).catch(function (error) {
            musicToggle.textContent = 'Unable to play music';
            musicToggle.disabled = true;
            console.error('Background music could not be played.', error);
        });
    } else {
        backgroundMusic.pause();
        musicToggle.textContent = 'Play music';
        musicToggle.setAttribute('aria-pressed', 'false');
    }
});
backgroundMusic.addEventListener('error', function () {
    musicToggle.textContent = 'Music unavailable';
    musicToggle.disabled = true;
});