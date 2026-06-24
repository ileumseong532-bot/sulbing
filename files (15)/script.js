document.addEventListener('DOMContentLoaded', function () {
  // ===================== 페이지 전환 (SPA 방식) =====================
  var pages = document.querySelectorAll('.page');
  var navLinks = document.querySelectorAll('[data-page]');

  function goToPage(pageName) {
    pages.forEach(function (page) {
      page.classList.remove('active');
    });
    var target = document.getElementById('page-' + pageName);
    if (target) {
      target.classList.add('active');
    }

    // 상단 메뉴(gnb) 활성화 표시
    document.querySelectorAll('.gnb-link').forEach(function (link) {
      link.classList.toggle('on', link.getAttribute('data-page') === pageName);
    });

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      var pageName = link.getAttribute('data-page');
      goToPage(pageName);
    });
  });

  // ===================== 메뉴 페이지 필터 탭 =====================
  var menuFilterSpans = document.querySelectorAll('.menu-filter span');
  menuFilterSpans.forEach(function (span) {
    span.addEventListener('click', function () {
      menuFilterSpans.forEach(function (s) {
        s.classList.remove('on');
      });
      span.classList.add('on');
    });
  });

  // ===================== 이벤트 페이지 탭 =====================
  var eventTabSpans = document.querySelectorAll('.event-tabs span');
  eventTabSpans.forEach(function (span) {
    span.addEventListener('click', function () {
      eventTabSpans.forEach(function (s) {
        s.classList.remove('on');
      });
      span.classList.add('on');
    });
  });

  // ===================== E-Coupon 페이지 탭 =====================
  var ecouponTabSpans = document.querySelectorAll('.ecoupon-filter-tabs span');
  ecouponTabSpans.forEach(function (span) {
    span.addEventListener('click', function () {
      ecouponTabSpans.forEach(function (s) {
        s.classList.remove('on');
      });
      span.classList.add('on');
    });
  });

  // ===================== 이벤트 페이지 페이지네이션 =====================
  var paginationBtns = document.querySelectorAll('.pagination button.current, .pagination button:not(.current)');
  document.querySelectorAll('.pagination button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.textContent === '‹' || btn.textContent === '›') return;
      document.querySelectorAll('.pagination button').forEach(function (b) {
        b.classList.remove('current');
      });
      btn.classList.add('current');
    });
  });

  // ===================== 이미지 캐러셀(슬라이더) 공통 기능 =====================
  function initCarousel(rootSelector, opts) {
    var root = document.querySelector(rootSelector);
    if (!root) return;

    var settings = opts || {};
    var slideSelector = settings.slideSelector || '.carousel-slide';
    var dotSelector = settings.dotSelector || '.carousel-dot';
    var prevSelector = settings.prevSelector;
    var nextSelector = settings.nextSelector;
    var interval = settings.interval || 5000;

    var slides = root.querySelectorAll(slideSelector);
    var dots = root.parentElement.querySelectorAll(dotSelector);
    if (!slides.length) return;

    var current = 0;
    var timer = null;

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('active', i === current);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === current);
      });
    }

    function next() { show(current + 1); }
    function prev() { show(current - 1); }

    function startAuto() {
      stopAuto();
      timer = setInterval(next, interval);
    }
    function stopAuto() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        show(i);
        startAuto();
      });
    });

    if (prevSelector) {
      var prevBtn = root.parentElement.querySelector(prevSelector);
      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          prev();
          startAuto();
        });
      }
    }

    if (nextSelector) {
      var nextBtn = root.parentElement.querySelector(nextSelector);
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          next();
          startAuto();
        });
      }
    }

    // 마우스를 올리면 자동 전환 일시정지
    root.addEventListener('mouseenter', stopAuto);
    root.addEventListener('mouseleave', startAuto);

    show(0);
    startAuto();
  }

  // 메인 상단 히어로 배너 캐러셀
  initCarousel('#heroSlider', {
    slideSelector: '.hero-slide',
    dotSelector: '.hero-dot',
    prevSelector: '.hero-arrow-prev',
    nextSelector: '.hero-arrow-next',
    interval: 5500
  });

  // "가장 한국적인 것이 세계적인 것이다" 한옥 이미지 캐러셀
  initCarousel('#koreanSlider', {
    slideSelector: '.korean-slide',
    dotSelector: '.korean-dot',
    prevSelector: '.korean-arrow-prev',
    nextSelector: '.korean-arrow-next',
    interval: 4500
  });
});
