/**
 * Portfolio - Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', function () {
  initNavigation();
  initSmoothScroll();
  initContactForm();
  initHeaderScroll();
  initScrollReveal();
});

/**
 * 모바일 네비게이션 토글
 */
function initNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');

  if (!navToggle || !navList) return;

  navToggle.addEventListener('click', function () {
    navToggle.classList.toggle('active');
    navList.classList.toggle('active');
    document.body.style.overflow = navList.classList.contains('active') ? 'hidden' : '';
  });

  // 네비 링크 클릭 시 모바일 메뉴 닫기
  navList.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navToggle.classList.remove('active');
      navList.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/**
 * 부드러운 스크롤 (앵커 링크)
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/**
 * 연락처 폼 처리
 */
function initContactForm() {
  const form = document.getElementById('contactForm');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();

    // 간단한 유효성 검사
    if (!name || !email || !message) {
      showFormMessage('모든 필드를 입력해주세요.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showFormMessage('올바른 이메일 주소를 입력해주세요.', 'error');
      return;
    }

    // 실제 서버 연동 시 fetch/XMLHttpRequest 사용
    // 여기서는 데모용으로 시뮬레이션
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '전송 중...';
    submitBtn.disabled = true;

    setTimeout(function () {
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      showFormMessage('메시지가 성공적으로 전송되었습니다! 곧 연락드리겠습니다.', 'success');
    }, 1000);
  });
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showFormMessage(text, type) {
  // 기존 메시지 제거
  const existing = document.querySelector('.form-message');
  if (existing) existing.remove();

  const message = document.createElement('div');
  message.className = 'form-message form-message--' + type;
  message.textContent = text;
  message.style.cssText = `
    margin-top: 1rem;
    padding: 1rem 1.25rem;
    border-radius: 12px;
    font-size: 0.95rem;
    font-weight: 500;
    text-align: center;
    animation: fadeIn 0.3s ease;
  `;

  if (type === 'success') {
    message.style.background = 'rgba(34, 197, 94, 0.15)';
    message.style.color = '#4ade80';
    message.style.border = '1px solid rgba(34, 197, 94, 0.3)';
  } else {
    message.style.background = 'rgba(239, 68, 68, 0.15)';
    message.style.color = '#f87171';
    message.style.border = '1px solid rgba(239, 68, 68, 0.3)';
  }

  const form = document.getElementById('contactForm');
  form.appendChild(message);

  setTimeout(function () {
    message.style.opacity = '0';
    message.style.transition = 'opacity 0.3s ease';
    setTimeout(function () {
      message.remove();
    }, 300);
  }, 4000);
}

/**
 * 스크롤 시 헤더 스타일 변경
 */
function initHeaderScroll() {
  const header = document.querySelector('.header');

  if (!header) return;

  window.addEventListener('scroll', function () {
    if (window.pageYOffset > 80) {
      header.style.borderBottomColor = 'rgba(255, 255, 255, 0.08)';
    }
  });
}

/**
 * 스크롤 시 요소 페이드인 (Intersection Observer)
 */
function initScrollReveal() {
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // 프로젝트 카드와 폼에 애니메이션 적용
  document.querySelectorAll('.project-card, .contact-form').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}
