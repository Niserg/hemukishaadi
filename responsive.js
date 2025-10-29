// 🌟 Smart Responsive Scaling (Global)
function autoScaleElements() {
  const screenWidth = window.innerWidth;

  // Scale lotus + couple name block (Home only)
  const lotusPair = document.querySelector('.lotus-pair');
  if (lotusPair) {
    if (screenWidth < 380) {
      lotusPair.style.transform = "translateX(-50%) scale(0.78)";
    } else if (screenWidth < 500) {
      lotusPair.style.transform = "translateX(-50%) scale(0.9)";
    } else {
      lotusPair.style.transform = "translateX(-50%) scale(1.2)";
    }
  }

  // Scale Events page title
  const eventsTitle = document.querySelector('.events-title');
  if (eventsTitle) {
    if (screenWidth < 380) {
      eventsTitle.style.fontSize = "52px";
    } else if (screenWidth < 500) {
      eventsTitle.style.fontSize = "62px";
    } else {
      eventsTitle.style.fontSize = "75px";
    }
  }
}

// 🎵 Gold Particles Animation
function initGoldParticles() {
  const canvas = document.getElementById("goldParticles");
  if (!canvas) return;
  
  const ctx = canvas.getContext("2d");
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let particles = [];
  for (let i = 0; i < 180; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2.7 + 0.8,
      speedY: Math.random() * 0.7 + 0.2,
      glow: Math.random() * 8 + 4
    });
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.shadowBlur = p.glow;
      ctx.shadowColor = "rgba(255,215,0,0.9)";
      ctx.fillStyle = "rgba(255,223,100,0.95)";
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      p.y -= p.speedY;
      if (p.y < 0) {
        p.y = canvas.height;
        p.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

// 🔗 Link Navigation with Fade Effect
function initLinkNavigation() {
  document.querySelectorAll('a').forEach(link => {
    if (link.href && !link.href.includes('#')) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.href;
        document.body.classList.add('fade-out');
        setTimeout(() => {
          window.location.href = target;
        }, 500);
      });
    }
  });
}

// 📱 Dropdown Menu Functionality
function initDropdownMenu() {
  const menuIcon = document.getElementById('menu-icon');
  const dropdownMenu = document.getElementById('dropdown-menu');
  
  if (menuIcon && dropdownMenu) {
    menuIcon.addEventListener('click', () => {
      dropdownMenu.classList.toggle('open');
      dropdownMenu.setAttribute('aria-hidden', dropdownMenu.classList.contains('open') ? 'false' : 'true');
    });
  }
}

// 🎵 Music Control System
function initMusicControl() {
  const isHome = document.body.hasAttribute('data-is-home');
  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-btn');
  const menu = document.getElementById('menu-icon');
  const drop = document.getElementById('dropdown-menu');
  
  if (!audio || !btn) return;

  const KEY_POS = 'bgMusic.position';
  const KEY_PLAY = 'bgMusic.playing';
  const KEY_INIT = 'bgMusic.initialized';
  const savedTime = parseFloat(localStorage.getItem(KEY_POS) || '0');
  const savedPlay = localStorage.getItem(KEY_PLAY);
  const wasInit = localStorage.getItem(KEY_INIT) === 'true';

  // Default preference: ON (persist it once)
  if (savedPlay === null) {
    localStorage.setItem(KEY_PLAY, 'true');
  }

  audio.addEventListener('loadedmetadata', () => {
    if (!isNaN(savedTime) && savedTime > 0 && savedTime < audio.duration) {
      audio.currentTime = savedTime;
    }
  });

  const paint = () => {
    const playing = !audio.paused;
    btn.classList.toggle('playing', playing);
    btn.classList.toggle('muted', !playing);
    btn.setAttribute('data-tip', playing ? 'Music On' : 'Music Off');
  };

  function smartAutoplay() {
    if (isHome && !wasInit) {
      // Auto-play on home page
      audio.play().then(() => {
        localStorage.setItem(KEY_PLAY, 'true');
        localStorage.setItem(KEY_INIT, 'true');
        paint();
      }).catch(armFirstInteraction);
    } else if (localStorage.getItem(KEY_PLAY) === 'true') {
      // Play if previously playing or if no saved state (default to on)
      audio.play().catch(armFirstInteraction);
      paint();
    } else {
      audio.pause();
      paint();
    }
  }

  function armFirstInteraction() {
    const kick = () => {
      if (!isNaN(savedTime) && savedTime > 0) {
        audio.currentTime = savedTime;
      }
      localStorage.setItem(KEY_INIT, 'true');
      localStorage.setItem(KEY_PLAY, 'true');
      audio.play().finally(paint);
      document.removeEventListener('pointerdown', kick, { capture: true });
      document.removeEventListener('keydown', kick, { capture: true });
    };
    document.addEventListener('pointerdown', kick, { capture: true, once: true });
    document.addEventListener('keydown', kick, { capture: true, once: true });
  }

  // Toggle music on click
  btn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().then(() => {
        localStorage.setItem(KEY_PLAY, 'true');
        paint();
      });
    } else {
      audio.pause();
      localStorage.setItem(KEY_PLAY, 'false');
      paint();
    }
  });

  // Persist position
  setInterval(() => {
    localStorage.setItem(KEY_POS, audio.currentTime);
  }, 1500);

  // Dropdown
  if (menu && drop) {
    menu.addEventListener('click', () => {
      drop.classList.toggle('open');
      drop.setAttribute('aria-hidden', drop.classList.contains('open') ? 'false' : 'true');
    });
  }

  // Start
  smartAutoplay();

  // Try to resume on tab focus / page show if preference is ON
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && localStorage.getItem(KEY_PLAY) === 'true' && audio.paused) {
      audio.play().catch(() => {});
    }
  });
  window.addEventListener('pageshow', () => {
    if (localStorage.getItem(KEY_PLAY) === 'true' && audio.paused) {
      audio.play().catch(() => {});
    }
  });
}

// 📄 Header Loading
function loadHeader() {
  const mount = document.getElementById('header');
  if (!mount) return;
  
  fetch('header.html')
    .then(r => r.text())
    .then(html => {
      mount.innerHTML = html;
      initMusicControl();
    })
    .catch(err => console.error('Header load failed:', err));
}

// 🎬 Page Load Animation
function initPageLoad() {
  window.onload = function() {
    document.body.classList.add('page-loaded');
  };
}

// 🎵 Audio Loop Fix
function initAudioLoop() {
  const bgAudio = document.getElementById("bg-music");
  if (bgAudio) {
    bgAudio.addEventListener("ended", () => {
      bgAudio.currentTime = 0.01;
      bgAudio.play();
    });
  }
}

// 🚀 Initialize Everything
function init() {
  autoScaleElements();
  initGoldParticles();
  initLinkNavigation();
  initDropdownMenu();
  loadHeader();
  initPageLoad();
  initAudioLoop();
}

// Run script on load + resize
window.addEventListener('load', init);
window.addEventListener('resize', autoScaleElements);

// 🎵 Instant Music Button Response Fix for Mobile
document.addEventListener('touchstart', function() {}, { passive: true });

// Prevent tap delay on music icon
const musicBtnFix = document.getElementById('music-btn');
if (musicBtnFix) {
  musicBtnFix.style.touchAction = "manipulation";
}
