/* ==========================================================================
   Sri Lankan Traditional Kandyan Wedding Invitation JavaScript Engine
   Theme Palette: Dusty Rose (#C88A75), Rosebud (#9E4F63), Medium Lavender (#8B729E), & Gold (#D4AF37)
   Features: Direct Music Playback, Royal Envelope Opening, Sparkle Burst,
   Wall of Love Guestbook (Clean with no sample data), Google Calendar / iCal Generators, & Particle Physics.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const envelopeWrapper = document.getElementById('envelopeWrapper');
  const waxSealBtn = document.getElementById('waxSealBtn');
  const invitationMain = document.getElementById('invitationMain');
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const replayEnvelopeBtn = document.getElementById('replayEnvelopeBtn');
  const toastMsg = document.getElementById('toastMsg');
  const wishesBoard = document.getElementById('wishesBoard');
  const wishForm = document.getElementById('wishForm');
  const downloadIcalBtn = document.getElementById('downloadIcalBtn');

  // State Variables
  let isAudioPlaying = false;
  let bgAudio = null;
  let isPetalsRunning = false;

  // Initialize Background Traditional Audio Player using assets/Traditional song.MP3
  try {
    bgAudio = new Audio('assets/Traditional song.MP3');
    bgAudio.loop = true;
    bgAudio.volume = 0.85;
  } catch (e) {
    console.log('Audio init notice:', e);
  }


  // Play music automatically after 3 seconds
  setTimeout(() => {
    playMusic();
  }, 3000);

  // Target Date: January 28, 2027 09:30:00 AM (Sri Lanka Time, UTC+05:30)
  const weddingDate = new Date('2027-01-28T09:30:00+05:30').getTime();

  /* ==========================================================================
     1. Sparkle & Floating Heart Burst Effect (Centered Between Hanging Couple)
     ========================================================================== */
  function drawTinyHeart(ctx, size) {
    ctx.beginPath();
    ctx.moveTo(0, size * 0.35);
    ctx.bezierCurveTo(-size, -size * 0.45, -size * 0.55, -size * 1.15, 0, -size * 0.45);
    ctx.bezierCurveTo(size * 0.55, -size * 1.15, size, -size * 0.45, 0, size * 0.35);
    ctx.closePath();
    ctx.fill();
  }

  function triggerSealSparkleBurst() {
    const canvas = document.getElementById('seal-burst-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = envelopeWrapper.clientWidth;
    canvas.height = envelopeWrapper.clientHeight;

    // Anchor burst right at the glowing heart between the hanging couple
    const heartOrb = document.getElementById('centerHeartOrb');
    let centerX = canvas.width / 2;
    let centerY = canvas.height * 0.34;
    if (heartOrb) {
      const wrapRect = envelopeWrapper.getBoundingClientRect();
      const heartRect = heartOrb.getBoundingClientRect();
      centerX = heartRect.left - wrapRect.left + heartRect.width / 2;
      centerY = heartRect.top - wrapRect.top + heartRect.height / 2;
    }

    const particles = [];
    const colors = ['#D4AF37', '#C88A75', '#9E4F63', '#8B729E', '#F7E49A', '#E8A2B0'];

    for (let i = 0; i < 62; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 7.5 + 2.5;
      const isHeart = i % 4 === 0;
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isHeart ? 2.4 : 1.2),
        size: isHeart ? (Math.random() * 6 + 5) : (Math.random() * 4.5 + 2),
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        isHeart,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.12
      });
    }

    function animateBurst() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particles.forEach(p => {
        if (p.alpha > 0.02) {
          alive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.985;
          p.vy += p.isHeart ? 0.06 : 0.13;
          p.rotation += p.spin;
          p.alpha *= p.isHeart ? 0.96 : 0.945;

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          if (p.isHeart) {
            drawTinyHeart(ctx, p.size);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      });

      if (alive) {
        requestAnimationFrame(animateBurst);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    animateBurst();
  }

  /* ==========================================================================
     2. Modern Hanging Couple Opening & Silk Curtain Reveal + Music Trigger
     ========================================================================== */
  function openEnvelope() {
    if (envelopeWrapper.classList.contains('animating') || envelopeWrapper.classList.contains('opened')) return;

    // Phase 1: Couple swings together around the blooming heart + sparkle/heart burst
    envelopeWrapper.classList.add('animating');
    triggerSealSparkleBurst();

    // Direct Music Playback (unlocked cleanly on user tap)
    playMusic();

    // Phase 2: Silk curtains part smoothly left & right as main invitation prepares
    setTimeout(() => {
      envelopeWrapper.classList.add('curtain-open');
      invitationMain.classList.add('visible');
      startFallingRosePetalsCanvas();
    }, 680);

    // Phase 3: Overlay hides completely & shows welcome toast
    setTimeout(() => {
      envelopeWrapper.classList.add('opened');
      showToast('🌸 Welcome to Bhanuka & Pramoda\'s Traditional Wedding Invitation!');
    }, 1520);
  }

  if (waxSealBtn) {
    waxSealBtn.addEventListener('click', openEnvelope);
  }

  // Allow tapping either hanging couple portrait to open the invitation as well
  const openTriggers = document.querySelectorAll('[data-open-trigger]');
  openTriggers.forEach(trigger => {
    trigger.addEventListener('click', openEnvelope);
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope();
      }
    });
  });

  if (replayEnvelopeBtn) {
    replayEnvelopeBtn.addEventListener('click', () => {
      invitationMain.classList.remove('visible');
      envelopeWrapper.classList.remove('opened', 'animating', 'curtain-open');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     3. Background Music Player Control
     ========================================================================== */
  function playMusic() {
    if (!bgAudio) return;
    
    bgAudio.play().then(() => {
      isAudioPlaying = true;
      if (musicToggleBtn) {
        musicToggleBtn.classList.add('playing');
        musicToggleBtn.setAttribute('title', 'Pause Music');
      }
    }).catch(err => {
      console.log('Autoplay restriction, user interaction required:', err);
    });
  }

  function toggleMusic() {
    if (!bgAudio) return;

    if (isAudioPlaying) {
      bgAudio.pause();
      isAudioPlaying = false;
      if (musicToggleBtn) {
        musicToggleBtn.classList.remove('playing');
        musicToggleBtn.setAttribute('title', 'Play Music');
      }
      showToast('🎵 Music paused');
    } else {
      bgAudio.play().then(() => {
        isAudioPlaying = true;
        if (musicToggleBtn) {
          musicToggleBtn.classList.add('playing');
          musicToggleBtn.setAttribute('title', 'Pause Music');
        }
        showToast('🎵 Playing Traditional Wedding Music');
      }).catch(err => {
        showToast('🎵 Tap screen to play music');
      });
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMusic);
  }

  /* ==========================================================================
     4. Real-Time Countdown Timer
     ========================================================================== */
  function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
      document.getElementById('days').innerText = '00';
      document.getElementById('hours').innerText = '00';
      document.getElementById('minutes').innerText = '00';
      document.getElementById('seconds').innerText = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
  }

  setInterval(updateCountdown, 1000);
  updateCountdown();

  /* ==========================================================================
     5. Wall of Love (Guestbook with Sample Data Removed)
     ========================================================================== */
  // Sample data removed completely per request
  const defaultWishes = [];

  function loadWishes() {
    if (!wishesBoard) return;
    let saved = localStorage.getItem('wedding_wishes_bp');
    let wishes = saved ? JSON.parse(saved) : defaultWishes;

    wishesBoard.innerHTML = '';

    if (wishes.length === 0) {
      wishesBoard.innerHTML = `
        <p style="text-align: center; color: var(--text-muted); font-size: 0.85rem; padding: 14px 10px; font-style: italic;">
          Be the first to leave your warm blessings for Bhanuka & Pramoda! 🌸
        </p>
      `;
      return;
    }

    wishes.forEach((w, index) => {
      const card = document.createElement('div');
      card.className = 'wish-card';
      card.innerHTML = `
        <div class="wish-card-header">
          <span class="wish-author">${escapeHtml(w.name)}</span>
          <div class="wish-card-actions">
            <span class="wish-time"><i class="fas fa-heart" style="color: #9E4F63;"></i> Wish</span>
            <button type="button" class="btn-delete-wish" data-index="${index}" title="Delete blessing" aria-label="Delete blessing">
              <i class="fas fa-trash-alt"></i>
            </button>
          </div>
        </div>
        <div class="wish-text">${escapeHtml(w.message)}</div>
      `;
      wishesBoard.appendChild(card);
    });
  }

  if (wishesBoard) {
    wishesBoard.addEventListener('click', (e) => {
      const deleteBtn = e.target.closest('.btn-delete-wish');
      if (deleteBtn) {
        const index = parseInt(deleteBtn.getAttribute('data-index'), 10);
        let saved = localStorage.getItem('wedding_wishes_bp');
        let wishes = saved ? JSON.parse(saved) : [];
        if (!isNaN(index) && index >= 0 && index < wishes.length) {
          wishes.splice(index, 1);
          localStorage.setItem('wedding_wishes_bp', JSON.stringify(wishes));
          loadWishes();
          showToast('🗑️ Blessing deleted successfully');
        }
      }
    });
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
  }

  if (wishForm) {
    wishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('wishName').value.trim();
      const message = document.getElementById('wishMessage').value.trim();

      if (!name || !message) return;

      let saved = localStorage.getItem('wedding_wishes_bp');
      let wishes = saved ? JSON.parse(saved) : [];

      wishes.unshift({ name, message });
      localStorage.setItem('wedding_wishes_bp', JSON.stringify(wishes));

      loadWishes();
      wishForm.reset();
      showToast('💌 Thank you for leaving your wish on our Wall of Love!');
    });
  }

  loadWishes();

  /* ==========================================================================
     6. Calendar & Share Actions
     ========================================================================== */
  const addToCalendarBtn = document.getElementById('addToCalendarBtn');
  if (addToCalendarBtn) {
    addToCalendarBtn.addEventListener('click', () => {
      const gCalUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
        "&text=" + encodeURIComponent("Bhanuka & Pramoda's Traditional Kandyan Wedding") +
        "&dates=20270128T040000Z/20270128T103000Z" +
        "&details=" + encodeURIComponent("Traditional Kandyan Wedding of Bhanuka & Pramoda - Start: 9:30 AM | Poruwa Ceremony: 10:27 AM | Event Hours: 9:30 AM - 4:00 PM. Location: Ganga Addara Hotel (https://maps.app.goo.gl/apytDDhSfkgciUp36)") +
        "&location=" + encodeURIComponent("Ganga Addara Hotel (https://maps.app.goo.gl/apytDDhSfkgciUp36)");
      window.open(gCalUrl, '_blank');
    });
  }

  if (downloadIcalBtn) {
    downloadIcalBtn.addEventListener('click', () => {
      const icsContent = 
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Bhanuka & Pramoda Traditional Wedding Invitation//EN
BEGIN:VEVENT
SUMMARY:Bhanuka & Pramoda Traditional Kandyan Wedding (Poruwa Ceremony)
DESCRIPTION:Traditional Kandyan Wedding of Bhanuka & Pramoda - Start: 9:30 AM, Poruwa Ceremony at 10:27 AM, Event Hours: 9:30 AM - 4:00 PM. Venue: Ganga Addara Hotel.
LOCATION:Ganga Addara Hotel (https://maps.app.goo.gl/apytDDhSfkgciUp36)
DTSTART:20270128T040000Z
DTEND:20270128T103000Z
END:VEVENT
END:VCALENDAR`;

      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.setAttribute('download', 'Bhanuka_Pramoda_Traditional_Wedding.ics');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('📅 Apple Calendar (.ics) downloaded!');
    });
  }

  const shareWhatsappBtn = document.getElementById('shareWhatsappBtn');
  if (shareWhatsappBtn) {
    shareWhatsappBtn.addEventListener('click', () => {
      const shareText = encodeURIComponent("💌 You are cordially invited to celebrate the Traditional Kandyan Wedding of Bhanuka & Pramoda!\n\n📅 Date: Thursday, January 28, 2027\n⏰ Event Hours: 9:30 AM - 4:00 PM\n⏰ Poruwa Ceremony (Nekatha): 10:27 AM\n📍 Location: Ganga Addara Hotel (https://maps.app.goo.gl/apytDDhSfkgciUp36)\n📝 Confirm RSVP Google Form: https://forms.gle/gp4Sy8fvSaZmYNTp6\n📞 Contact: Bhanuka (076 731 9061) / Pramoda (070 666 6456)");
      window.open("https://api.whatsapp.com/send?text=" + shareText, '_blank');
    });
  }

  /* ==========================================================================
     7. Falling Wind-Blown Rose Petals Canvas Particle Engine 🌹💨
     ========================================================================== */
  function startFallingRosePetalsCanvas() {
    if (isPetalsRunning) return;
    isPetalsRunning = true;
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const petals = [];
    const petalCount = 42;
    const colors = [
      '#9E4F63', // Rosebud
      '#C88A75', // Dusty Rose
      '#C4798D', // Soft Rose
      '#D4AF37', // Gold Dust Petal
      '#8B263E', // Velvet Red
      '#F7E49A'  // Pale Gold Shimmer
    ];

    for (let i = 0; i < petalCount; i++) {
      petals.push({
        x: Math.random() * (canvas.width + 200) - 100,
        y: Math.random() * canvas.height - canvas.height,
        size: Math.random() * 8 + 6, // 6px to 14px size
        speedY: Math.random() * 1.2 + 0.8, // Downward velocity
        speedX: Math.random() * 1.5 + 0.6, // Wind drift to the right
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() * 0.04 - 0.02),
        windPhase: Math.random() * Math.PI * 2,
        windFrequency: Math.random() * 0.03 + 0.015,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.55 + 0.4,
        paperRatio: Math.random() * 0.5 + 0.5 // 3D flipping aspect ratio
      });
    }

    function drawRosePetal(ctx, p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      
      // Simulate 3D tumbling in the wind using sin wave
      const flipScale = Math.sin(p.windPhase) * p.paperRatio;
      ctx.scale(1, flipScale === 0 ? 0.05 : flipScale);
      ctx.globalAlpha = p.alpha;

      // Draw organic curved rose petal path
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.8, p.size * 1.1, p.size * 0.4, 0, p.size);
      ctx.bezierCurveTo(-p.size * 1.1, p.size * 0.4, -p.size * 0.8, -p.size * 0.8, 0, -p.size);
      ctx.closePath();
      ctx.fill();

      // Delicate petal vein highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.7);
      ctx.quadraticCurveTo(p.size * 0.1, 0, 0, p.size * 0.7);
      ctx.stroke();

      ctx.restore();
    }

    function animateRosePetals() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      petals.forEach((p) => {
        p.windPhase += p.windFrequency;
        p.angle += p.spin;
        
        // Wind drift calculations
        const windDrift = Math.sin(p.windPhase) * 1.2 + p.speedX;
        p.y += p.speedY + Math.cos(p.windPhase) * 0.3;
        p.x += windDrift;

        // Wrap around canvas boundaries organically
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * (canvas.width + 200) - 100;
        }

        if (p.x > canvas.width + 100) {
          p.x = -50;
        }

        drawRosePetal(ctx, p);
      });

      requestAnimationFrame(animateRosePetals);
    }

    animateRosePetals();
  }

  /* ==========================================================================
     8. Lightbox Image Gallery Modal Preview
     ========================================================================== */
  const imageModalOverlay = document.getElementById('imageModalOverlay');
  const imageModalImg = document.getElementById('imageModalImg');
  const imageModalClose = document.getElementById('imageModalClose');

  function openImagePreview(src, alt) {
    if (!imageModalOverlay || !imageModalImg) return;
    imageModalImg.src = src;
    imageModalImg.alt = alt || 'Photo Preview';
    imageModalOverlay.classList.add('active');
  }

  function closeImagePreview() {
    if (imageModalOverlay) {
      imageModalOverlay.classList.remove('active');
    }
  }

  document.addEventListener('click', (e) => {
    const galleryImg = e.target.closest('.gallery-item img, .story-photo-box img');
    if (galleryImg) {
      openImagePreview(galleryImg.src, galleryImg.alt);
    }
  });

  if (imageModalClose) {
    imageModalClose.addEventListener('click', closeImagePreview);
  }

  if (imageModalOverlay) {
    imageModalOverlay.addEventListener('click', (e) => {
      if (e.target === imageModalOverlay) {
        closeImagePreview();
      }
    });
  }

  /* ==========================================================================
     9. Toast Notification Utility
     ========================================================================== */
  function showToast(message) {
    if (!toastMsg) return;
    toastMsg.innerText = message;
    toastMsg.classList.add('show');

    setTimeout(() => {
      toastMsg.classList.remove('show');
    }, 3200);
  }
});
