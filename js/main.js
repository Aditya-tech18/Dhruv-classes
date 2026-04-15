/* ===== DHRUV CLASSES — MAIN JS ===== */

/* Navbar Scroll Effect */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* Hamburger Menu */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
  }
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ===== HERO SLIDER ===== */
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');
let currentSlide = 0;
let sliderInterval;

// Build dots
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Slide ${i + 1}`);
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

function goToSlide(n) {
  slides[currentSlide].classList.remove('active');
  document.querySelectorAll('.dot')[currentSlide].classList.remove('active');
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  document.querySelectorAll('.dot')[currentSlide].classList.add('active');
}

function nextSlide() { goToSlide(currentSlide + 1); }

sliderInterval = setInterval(nextSlide, 3000);

/* ===== LIGHTBOX ===== */
function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCaption').textContent = caption;
  lb.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').style.display = 'none';
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

/* ===== BLOG ===== */
const defaultBlogs = [
  {
    icon: '⚗️',
    tag: 'IIT-JEE',
    date: 'March 15, 2024',
    title: 'How to Master Physical Chemistry for JEE Advanced',
    excerpt: 'Physical Chemistry can be scoring if approached systematically. Here\'s a topic-by-topic strategy to maximize your score in JEE Advanced Physical Chemistry.',
    author: 'Dr. Anil Kumar, Faculty – Chemistry'
  },
  {
    icon: '🧬',
    tag: 'NEET',
    date: 'February 28, 2024',
    title: 'NCERT is the Bible for NEET Biology – Here\'s Why',
    excerpt: 'Many students neglect NCERT Biology in favour of thick reference books. This article explains why mastering NCERT cover to cover can get you 340+ in Biology alone.',
    author: 'Ms. Priya Singh, Faculty – Biology'
  },
  {
    icon: '📊',
    tag: 'Strategy',
    date: 'January 10, 2024',
    title: 'Time Management: The Secret Weapon of Toppers',
    excerpt: 'Every JEE and NEET topper has one thing in common – they manage their time ruthlessly. Discover the techniques used by AIR rankers to make every hour count.',
    author: 'Mr. Rajesh Verma, Director'
  },
  {
    icon: '📝',
    tag: 'SSC',
    date: 'December 5, 2023',
    title: 'Vocabulary Tricks to Score 45+ in SSC English',
    excerpt: 'English is often the deciding section in SSC CGL. Learn the smart vocabulary-building techniques that help our students consistently score above 45 marks.',
    author: 'Ms. Kavita Sharma, Faculty – English'
  },
  {
    icon: '🏦',
    tag: 'Bank PO',
    date: 'November 20, 2023',
    title: 'Cracking Bank PO Reasoning in 30 Days',
    excerpt: 'Reasoning can be mastered with consistent daily practice. This structured 30-day plan has helped hundreds of our students clear the IBPS and SBI PO prelims.',
    author: 'Mr. Suresh Yadav, Faculty – Reasoning'
  },
  {
    icon: '🔢',
    tag: 'Maths',
    date: 'October 18, 2023',
    title: 'Calculus Shortcuts That IIT Toppers Don\'t Tell You',
    excerpt: 'Calculus is 40% of JEE Maths. These shortcuts and patterns, distilled from years of teaching IIT aspirants, can cut your solving time in half.',
    author: 'Prof. Deepak Mishra, Faculty – Maths'
  }
];

let blogs = JSON.parse(localStorage.getItem('dhruvBlogs') || 'null') || defaultBlogs;

function renderBlogs() {
  const grid = document.getElementById('blogGrid');
  grid.innerHTML = blogs.map(b => `
    <div class="blog-card">
      <div class="blog-card-img">${b.icon || '📖'}</div>
      <div class="blog-body">
        <div class="blog-meta">
          <span class="blog-tag">${b.tag || b.subject || 'General'}</span>
          <span class="blog-date">${b.date}</span>
        </div>
        <h4>${b.title}</h4>
        <p>${b.excerpt || b.content?.substring(0, 160) + '...'}</p>
        <div class="blog-author">✍️ ${b.author}</div>
      </div>
    </div>
  `).join('');
}

renderBlogs();

function submitBlog() {
  const author = document.getElementById('blogAuthor').value.trim();
  const subject = document.getElementById('blogSubject').value.trim();
  const title = document.getElementById('blogTitle').value.trim();
  const content = document.getElementById('blogContent').value.trim();

  if (!author || !title || !content) {
    alert('Please fill in Author, Title and Content.');
    return;
  }

  const icons = { physics: '⚡', chemistry: '⚗️', biology: '🧬', maths: '🔢', english: '📝', strategy: '🎯', general: '📖' };
  const iconKey = Object.keys(icons).find(k => subject.toLowerCase().includes(k)) || 'general';

  const newBlog = {
    icon: icons[iconKey],
    tag: subject || 'General',
    date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
    title,
    excerpt: content.substring(0, 200) + (content.length > 200 ? '...' : ''),
    author
  };

  blogs.unshift(newBlog);
  localStorage.setItem('dhruvBlogs', JSON.stringify(blogs));
  renderBlogs();

  // Reset form
  ['blogAuthor','blogSubject','blogTitle','blogContent'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('blogModal').style.display = 'none';
  alert('✅ Blog post published successfully!');
}

/* ===== ENQUIRY FORM ===== */
function submitEnquiry() {
  const name = document.getElementById('cName').value.trim();
  const phone = document.getElementById('cPhone').value.trim();
  const course = document.getElementById('cCourse').value;
  const msg = document.getElementById('cMsg').value.trim();

  if (!name || !phone) {
    alert('Please enter your name and phone number.');
    return;
  }

  const waMsg = `Hello Dhruv Classes!%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ACourse Interest: ${encodeURIComponent(course || 'Not specified')}%0AMessage: ${encodeURIComponent(msg || 'No message')}`;
  window.open(`https://wa.me/919718177906?text=${waMsg}`, '_blank');

  ['cName','cPhone','cMsg'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('cCourse').value = '';
  alert('✅ Thank you! Redirecting to WhatsApp to send your enquiry.');
}

/* ===== SCROLL REVEAL ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.course-card, .fee-card, .gallery-item, .blog-card, .contact-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(el);
});
