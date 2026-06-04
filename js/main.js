/* ===== 导航栏滚动效果 ===== */
(function() {
  const header = document.getElementById('header');
  const nav = document.getElementById('siteNav');
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = nav.querySelectorAll('a');

  /* 滚动时给 header 加阴影 */
  function onScroll() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  /* 滚动高亮当前区域 */
  function highlightNav() {
    const sections = document.querySelectorAll('section[id]');
    let currentId = '';

    sections.forEach(function(section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentId) {
        link.classList.add('active');
      }
    });
  }

  /* 移动端菜单切换 */
  menuBtn.addEventListener('click', function() {
    menuBtn.classList.toggle('open');
    nav.classList.toggle('open');
  });

  /* 点击导航链接关闭移动端菜单 */
  navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      menuBtn.classList.remove('open');
      nav.classList.remove('open');
    });
  });

  /* 点击页面其他地方关闭菜单 */
  document.addEventListener('click', function(e) {
    if (!header.contains(e.target)) {
      menuBtn.classList.remove('open');
      nav.classList.remove('open');
    }
  });

  window.addEventListener('scroll', function() {
    onScroll();
    highlightNav();
  });

  onScroll();
  highlightNav();
})();

/* ===== 表单提交 ===== */
(function() {
  var form = document.getElementById('contactForm');
  if (!form) return;

  /* 移除旧反馈 */
  var oldFeedback = form.querySelector('.form-feedback');
  if (oldFeedback) oldFeedback.remove();

  var feedback = document.createElement('div');
  feedback.className = 'form-feedback';
  form.appendChild(feedback);

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      feedback.className = 'form-feedback error';
      feedback.textContent = '请填写所有必填字段';
      return;
    }

    /* 模拟提交 — 实际使用时替换为后端接口 */
    feedback.className = 'form-feedback success';
    feedback.textContent = '留言已发送，我会尽快回复你。感谢你的信任。';

    form.reset();

    /* 成功后 5 秒自动隐藏 */
    setTimeout(function() {
      feedback.className = 'form-feedback';
    }, 5000);
  });
})();

/* ===== FAQ 手风琴：关闭其他项 ===== */
(function() {
  var details = document.querySelectorAll('.faq-item');

  details.forEach(function(detail) {
    detail.addEventListener('toggle', function() {
      if (!this.open) return;
      details.forEach(function(other) {
        if (other !== detail && other.open) {
          other.open = false;
        }
      });
    });
  });
})();

/* ===== 外链点击追踪（可选） ===== */
(function() {
  var externalLinks = document.querySelectorAll('a[target="_blank"]');

  externalLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      /* 可以接入统计代码，这里仅做占位 */
      /* console.log('External link clicked: ' + link.href); */
    });
  });
})();
