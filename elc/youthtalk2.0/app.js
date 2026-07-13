// ===== MODERN YOUTHTALK 2.0 JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', () => {

  // ===== INTRO SPLASH ANIMATION =====
  const introSplash = document.getElementById('intro-splash');
  const mainContainer = document.getElementById('main-container');

  // Remove intro after 3 seconds
  setTimeout(() => {
    introSplash.style.display = 'none';
    document.body.style.overflow = 'auto';
  }, 3200);

  // Keep body overflow hidden during intro
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    document.body.style.overflow = 'auto';
  }, 3200);

  // ===== PARTICLE ANIMATION =====
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particlesArray = [];
  const numberOfParticles = 100;

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = Math.random() * 0.5 - 0.25;
      this.speedY = Math.random() * 0.5 - 0.25;
      this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x > canvas.width) this.x = 0;
      if (this.x < 0) this.x = canvas.width;
      if (this.y > canvas.height) this.y = 0;
      if (this.y < 0) this.y = canvas.height;
    }

    draw() {
      ctx.fillStyle = `rgba(255, 215, 0, ${this.opacity})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
      
      // Connect nearby particles
      for (let j = i; j < particlesArray.length; j++) {
        const dx = particlesArray[i].x - particlesArray[j].x;
        const dy = particlesArray[i].y - particlesArray[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {
          ctx.strokeStyle = `rgba(255, 215, 0, ${0.1 - distance / 1000})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
          ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animateParticles);
  }

  initParticles();
  animateParticles();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  // ===== TYPING EFFECT =====
  const typedTextElement = document.getElementById('typed-text');
  const texts = ['Speak. Inspire. Empower.', 'English Literary Club', 'Mailam Engineering College'];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeText() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
      typedTextElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedTextElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typeSpeed = 500;
    }

    setTimeout(typeText, typeSpeed);
  }

  typeText();

  // ===== AOS-LIKE ANIMATION ON SCROLL =====
  function animateOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');
    const sections = document.querySelectorAll('.section');
    
    // Activate sections on scroll
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (window.pageYOffset >= sectionTop - window.innerHeight / 2 && 
          window.pageYOffset < sectionTop + sectionHeight - window.innerHeight / 2) {
        section.classList.add('active');
      }
    });
    
    elements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (elementTop < windowHeight * 0.8) {
        element.classList.add('aos-animate');
      }
    });
  }

  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll();

  // ===== PDF DOWNLOAD FUNCTIONALITY =====
  const downloadBtn = document.getElementById('download-btn');
  
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const originalContent = downloadBtn.innerHTML;
      downloadBtn.innerHTML = '<span class="btn-icon">⏳</span><span>Generating...</span>';
      downloadBtn.disabled = true;

      const pdfContainer = document.getElementById('pdf-container');
      const pdfContent = document.getElementById('pdf-content');

      pdfContainer.style.display = 'block';

      const options = {
        margin: 0,
        filename: 'YouthTalk_2.0_Topics.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
      };

      html2pdf()
        .set(options)
        .from(pdfContent)
        .save()
        .then(() => {
          pdfContainer.style.display = 'none';
          downloadBtn.innerHTML = originalContent;
          downloadBtn.disabled = false;
        })
        .catch((error) => {
          console.error('PDF generation failed:', error);
          pdfContainer.style.display = 'none';
          downloadBtn.innerHTML = originalContent;
          downloadBtn.disabled = false;
        });
    });
  }

  // ===== TOPIC CARDS INTERACTION =====
  const topicCards = document.querySelectorAll('.topic-card');
  
  topicCards.forEach(card => {
    card.addEventListener('click', () => {
      card.style.transform = 'scale(0.95)';
      setTimeout(() => {
        card.style.transform = '';
      }, 200);
    });
  });

});
