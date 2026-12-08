// ─── Mouse Glow ───
const glow = document.getElementById('mouse-glow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

// ─── Particles ───
(function() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - .5) * .6;
      this.vy = (Math.random() - .5) * .6;
      this.r = Math.random() * 1.5 + .5;
      this.alpha = Math.random() * .5 + .2;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > w) this.vx *= -1;
      if (this.y < 0 || this.y > h) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(6, 182, 212, ${this.alpha})`;
      ctx.fill();
    }
  }

  const count = Math.min(80, Math.floor(w * h / 12000));
  for (let i = 0; i < count; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(6, 182, 212, ${.12 * (1 - dist / 140)})`;
          ctx.lineWidth = .6;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
})();

// ─── Typing Effect ───
(function() {
  const el = document.getElementById('typing-line');
  const phrases = [
    'DevOps & SRE Engineer',
    'Cloud Infrastructure • CI/CD',
    'Linux • Docker • Kubernetes',
    'Automation • IaC • Monitoring'
  ];
  let phraseIdx = 0, charIdx = 0, isDeleting = false;
  function type() {
    const current = phrases[phraseIdx];
    if (!isDeleting) {
      el.innerHTML = current.slice(0, charIdx + 1) + '<span class="cursor"></span>';
      charIdx++;
      if (charIdx === current.length) {
        isDeleting = true;
        setTimeout(type, 2000);
        return;
      }
      setTimeout(type, 40 + Math.random() * 40);
    } else {
      el.innerHTML = current.slice(0, charIdx - 1) + '<span class="cursor"></span>';
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(type, 300);
        return;
      }
      setTimeout(type, 20);
    }
  }
  type();
})();

// ─── Count Up ───
(function() {
  const nums = document.querySelectorAll('.hero-stat .num[data-count]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseInt(el.dataset.count);
        let current = 0;
        const step = Math.ceil(target / 30);
        const interval = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(interval); }
          el.textContent = current + (target >= 10 ? '+' : '+');
        }, 40);
        obs.unobserve(el);
      }
    });
  }, { threshold: .5 });
  nums.forEach(n => obs.observe(n));
})();

// ─── Nav Hide on Scroll ───
let lastScroll = 0;
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  const cur = window.scrollY;
  nav.classList.toggle('hidden', cur > lastScroll && cur > 120);
  nav.classList.toggle('scrolled', cur > 20);
  lastScroll = cur;
});

// ─── Scroll Reveal ───
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: .1, rootMargin: '0px 0px -50px 0px' });
reveals.forEach(r => observer.observe(r));

// ─── Marquee Speed Control ───
const track = document.getElementById('badgesTrack');
if (track) {
  let pause = false;
  track.addEventListener('mouseenter', () => { track.style.animationPlayState = 'paused'; });
  track.addEventListener('mouseleave', () => { track.style.animationPlayState = 'running'; });
}

// ─── Contact via Mail ───
function sendViaMail(form) {
  const name = encodeURIComponent(form.name.value.trim());
  const email = encodeURIComponent(form.email.value.trim());
  const subject = encodeURIComponent(form.subject.value.trim() || 'Portfolio Inquiry');
  const message = encodeURIComponent(form.message.value.trim());
  const body = encodeURIComponent(
    `Name: ${form.name.value.trim()}\n` +
    `Email: ${form.email.value.trim()}\n\n` +
    `${form.message.value.trim()}`
  );
  window.location.href = `mailto:nhriyaad@gmail.com?subject=${subject}&body=${body}`;
  return false;
}

// ─── WhatsApp Button ───
document.getElementById('whatsappBtn').addEventListener('click', function() {
  const form = document.getElementById('contactForm');
  const name = form.name.value.trim() || 'there';
  const msg = form.message.value.trim();
  const text = encodeURIComponent(
    `Hi Nahid, I'm ${name}.${msg ? '\n\n' + msg : ''}`
  );
  window.open(`https://wa.me/8801840422522?text=${text}`, '_blank');
});
