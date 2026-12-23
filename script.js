// ===== 导航栏：滚动背景 =====
const navbar = document.getElementById('navbar');

function toggleNavBg() {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// ===== 导航栏：移动端汉堡菜单 =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navMenu.classList.toggle('open');
  const open = navMenu.classList.contains('open');
  navToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
});

// 点击任意导航链接后收起移动端菜单
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

// ===== 导航栏：滚动高亮当前区块 =====
const sections = document.querySelectorAll('section[id]');

function highlightNav() {
  const scrollPos = window.scrollY + 100;
  let currentId = 'home';

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop) {
      currentId = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentId) {
      link.classList.add('active');
    }
  });
}

// 滚动时统一处理：背景 + 高亮
window.addEventListener('scroll', () => {
  toggleNavBg();
  highlightNav();
});
window.addEventListener('load', () => {
  toggleNavBg();
  highlightNav();
});

// ===== 滚动渐入动画 =====
const reveals = document.querySelectorAll('.reveal');
function checkReveal() {
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      el.classList.add('active');
    }
  });
}
window.addEventListener('scroll', checkReveal);
window.addEventListener('load', checkReveal);

// ===== 数字滚动计数 =====
const statNums = document.querySelectorAll('.stat-num');
let counted = false;
function countUp() {
  if (counted) return;
  const statsSection = document.querySelector('.stats');
  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.85) {
    counted = true;
    statNums.forEach(item => {
      const target = Number(item.dataset.target);
      let current = 0;
      const speed = 40;
      const timer = setInterval(() => {
        current++;
        item.textContent = current;
        if (current >= target) clearInterval(timer);
      }, speed);
    });
  }
}
window.addEventListener('scroll', countUp);
window.addEventListener('load', countUp);
