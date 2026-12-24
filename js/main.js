/* ==========================================================================
   NTV PRODUCTION — INTERACTIVE CONTROLLER (REAL YOUTUBE INTEGRATION)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. PROJECT CASE STUDY DATABASE (Real YouTube Channel @NTVPRODUCTION-i5d)
  ------------------------------------------------------------------------ */
  const PROJECTS = {
    'snp-concert-2026': {
      title: 'TỔNG CÔNG TY TÂN CẢNG SÀI GÒN | SNP CONCERT 2026',
      category: 'Quay phim sự kiện · Đại nhạc hội & Concert · 2026',
      service: 'Quay phim sự kiện',
      badge: 'YOUTUBE 08:01 · CONCERT',
      youtubeId: 'ca-lB-30dRo',
      image: 'https://i.ytimg.com/vi/ca-lB-30dRo/hqdefault.jpg',
      summary:
        'Sản xuất video Recap quy mô lớn cho chương trình SNP Concert 2026 của Tổng Công Ty Tân Cảng Sài Gòn. Ghi hình đa góc máy toàn bộ không khí đại nhạc hội, hiệu ứng ánh sáng sân khấu bùng nổ và cảm xúc khán giả với nhịp dựng điện ảnh sống động.',
      specs: [
        { label: 'KHÁCH HÀNG', value: 'Tổng Công Ty Tân Cảng Sài Gòn' },
        { label: 'THỜI LƯỢNG', value: '08:01 · Full HD / 4K' },
        { label: 'HẠNG MỤC', value: 'Quay phim sự kiện · Recap' },
      ],
    },
    'ritavo-kohler-20': {
      title: 'RITAVÕ × KOHLER | 20 NĂM CHUNG TẦM NHÌN – VƯƠN TẦM VÓC',
      category: 'Phim doanh nghiệp & Kỷ niệm · Event Recap · 2026',
      service: 'Quay phim doanh nghiệp',
      badge: 'YOUTUBE 04:10 · GALA 20 NĂM',
      youtubeId: 'qlQxWyop8gI',
      image: 'https://i.ytimg.com/vi/qlQxWyop8gI/hqdefault.jpg',
      summary:
        'Ghi lại dấu mốc lịch sử 20 năm hợp tác bền vững giữa RitaVõ và thương hiệu KOHLER. Tác phẩm kết hợp phỏng vấn, nghi thức vinh danh sang trọng và khoảnh khắc Gala đẳng cấp, tôn vinh tầm vóc thương hiệu.',
      specs: [
        { label: 'KHÁCH HÀNG', value: 'RitaVõ × KOHLER' },
        { label: 'THỜI LƯỢNG', value: '04:10 · Event & Brand Film' },
        { label: 'HẠNG MỤC', value: 'Quay phim doanh nghiệp · Gala' },
      ],
    },
    'elyse-island': {
      title: 'ELYSE ISLAND | ECHOES OF ETHEREAL IN SAIGON',
      category: 'Quay phim sự kiện · Luxury Event Recap · 2026',
      service: 'Quay phim sự kiện',
      badge: 'YOUTUBE 03:27 · LUXURY EVENT',
      youtubeId: 't1Paxoe9l-8',
      image: 'https://i.ytimg.com/vi/t1Paxoe9l-8/hqdefault.jpg',
      summary:
        'Phim Recap sự kiện nghệ thuật & ra mắt đẳng cấp Elyse Island — Echoes of Ethereal tại Sài Gòn. Chú trọng màu sắc tinh tế, chuyển động gimbal mượt mà và âm thanh giàu cảm xúc truyền tải trọn vẹn tinh thần sang trọng của chương trình.',
      specs: [
        { label: 'KHÁCH HÀNG', value: 'Elyse Island' },
        { label: 'THỜI LƯỢNG', value: '03:27 · Cinema Recap' },
        { label: 'ĐỊA ĐIỂM', value: 'TP. Hồ Chí Minh' },
      ],
    },
    'khang-dien-gladia': {
      title: 'KHANG ĐIỀN | KICKOFF GLADIA HEIGHT',
      category: 'Quay phim sự kiện · Lễ ra quân dự án · 2026',
      service: 'Quay phim sự kiện',
      badge: 'YOUTUBE 03:13 · KICKOFF',
      youtubeId: 'x07gE0eNWNc',
      image: 'https://i.ytimg.com/vi/x07gE0eNWNc/hqdefault.jpg',
      summary:
        'Ghi hình lễ Kickoff dự án Gladia Height của chủ đầu tư Khang Điền. Truyền tải trọn vẹn năng lượng bùng nổ của đội ngũ kinh doanh, những màn trình diễn sân khấu ấn tượng và thông điệp ra quân đầy khí thế.',
      specs: [
        { label: 'KHÁCH HÀNG', value: 'Khang Điền' },
        { label: 'THỜI LƯỢNG', value: '03:13 · Highlight Recap' },
        { label: 'HẠNG MỤC', value: 'Quay phim sự kiện Kickoff' },
      ],
    },
    'vinclub-cuchi': {
      title: 'VINCLUB CỦ CHI – BIBPIX | EVENT RECAP',
      category: 'Phim doanh nghiệp & Cộng đồng · Event Recap · 2026',
      service: 'Quay phim doanh nghiệp',
      badge: 'YOUTUBE 03:26 · RECAP',
      youtubeId: 'Nn_Bq3ghDLA',
      image: 'https://i.ytimg.com/vi/Nn_Bq3ghDLA/hqdefault.jpg',
      summary:
        'Video tổng hợp các hoạt động kết nối, trải nghiệm và giao lưu ấn tượng tại sự kiện VinClub Củ Chi – BIBPIX. Góc quay năng động bắt trọn nụ cười và khoảnh khắc gắn kết của cộng đồng thành viên.',
      specs: [
        { label: 'KHÁCH HÀNG', value: 'VinClub Củ Chi – BIBPIX' },
        { label: 'THỜI LƯỢNG', value: '03:26 · Event Film' },
        { label: 'ĐỊA ĐIỂM', value: 'Củ Chi, TP. Hồ Chí Minh' },
      ],
    },
    'palm-river-kickoff': {
      title: 'HƯƠNG VIỆT PROPERTIES | KICKOFF PALM RIVER',
      category: 'Quay phim sự kiện · Lễ Kickoff dự án · 2026',
      service: 'Quay phim sự kiện',
      badge: 'YOUTUBE 03:40 · KICKOFF',
      youtubeId: 'drS-HY1ubj8',
      image: 'https://i.ytimg.com/vi/drS-HY1ubj8/hqdefault.jpg',
      summary:
        'Thực hiện video Highlight Recap lễ Kickoff dự án Palm River do Hương Việt Properties tổ chức. Dựng nhịp hiện đại, kết hợp âm nhạc sôi động và các khung hình cận – trung – toàn sắc nét.',
      specs: [
        { label: 'KHÁCH HÀNG', value: 'Hương Việt Properties' },
        { label: 'THỜI LƯỢNG', value: '03:40 · Kickoff Recap' },
        { label: 'HẠNG MỤC', value: 'Quay phim sự kiện trọn gói' },
      ],
    },
    'nam-mekong-plaza': {
      title: 'NAM MEKONG | KICKOFF GRAND PLAZA BÌNH DƯƠNG',
      category: 'Quay phim sự kiện · Event Recap · 2026',
      service: 'Quay phim sự kiện',
      badge: 'YOUTUBE 04:04 · KICKOFF',
      youtubeId: '2jUb8Whqlu0',
      image: 'https://i.ytimg.com/vi/2jUb8Whqlu0/hqdefault.jpg',
      summary:
        'Đồng hành ghi hình lễ Kickoff dự án Nam Mekong Grand Plaza tại Bình Dương. Ekip NTV Production triển khai đồng bộ góc máy sân khấu, khách mời và hiệu ứng ánh sáng, bàn giao sản phẩm nhanh chóng phục vụ chiến dịch truyền thông.',
      specs: [
        { label: 'KHÁCH HÀNG', value: 'Nam Mekong Grand Plaza' },
        { label: 'THỜI LƯỢNG', value: '04:04 · Highlight 4K' },
        { label: 'ĐỊA ĐIỂM', value: 'Bình Dương' },
      ],
    },
    'imperia-sensa-park': {
      title: 'THE IMPERIA SENSA PARK | LỄ PHÁT ĐỘNG DỰ ÁN',
      category: 'Quay phim sự kiện · Lễ phát động · 2026',
      service: 'Quay phim sự kiện',
      badge: 'YOUTUBE 03:12 · LAUNCH',
      youtubeId: 'xH8fEGXxGRY',
      image: 'https://i.ytimg.com/vi/xH8fEGXxGRY/hqdefault.jpg',
      summary:
        'Video Recap lễ phát động dự án The Imperia Sensa Park với nhịp dựng mạnh mẽ, ghi lại đầy đủ nghi thức phát động, diễn giả chia sẻ và không khí hào hứng của hàng trăm chuyên viên tham dự.',
      specs: [
        { label: 'KHÁCH HÀNG', value: 'The Imperia Sensa Park' },
        { label: 'THỜI LƯỢNG', value: '03:12 · Event Recap' },
        { label: 'HẠNG MỤC', value: 'Quay phim lễ phát động' },
      ],
    },
    'livestream-broadcast': {
      title: 'NTV BROADCAST | LIVESTREAM ĐA NỀN TẢNG 4 GÓC MÁY',
      category: 'Livestream chuyên nghiệp · Multi-Cam · Toàn quốc',
      service: 'Livestream chuyên nghiệp',
      badge: 'MULTI-CAM LIVE 4K',
      image: 'assets/images/service-livestream.jpg?v=2',
      summary:
        'Triển khai hệ thống Livestream 2–6 góc máy chuẩn truyền hình phát đồng thời lên Facebook, YouTube, TikTok và Zoom. Tích hợp đồ họa khung thương hiệu, tên diễn giả (Lower Third), slide thuyết trình và đường truyền mạng dự phòng ổn định 99.9%.',
      specs: [
        { label: 'HỆ THỐNG', value: '2–6 Camera · ATEM / vMix' },
        { label: 'NỀN TẢNG', value: 'Facebook · YouTube · TikTok · Zoom' },
        { label: 'PHẠM VI', value: 'TP. Hồ Chí Minh & Toàn quốc' },
      ],
    },
    'summit-photo': {
      title: 'NTV PHOTOGRAPHY | CHỤP ẢNH SỰ KIỆN & TRẢ ẢNH PR NHANH',
      category: 'Chụp ảnh sự kiện · Phóng sự & VIP · Toàn quốc',
      service: 'Chụp ảnh sự kiện',
      badge: 'EVENT PHOTOGRAPHY',
      image: 'assets/images/service-event-photo.jpg?v=2',
      summary:
        'Chụp ảnh phóng sự chuyên nghiệp cho hội nghị, lễ Kickoff, Gala Dinner và đại nhạc hội. Hỗ trợ chọn lọc & gửi 20–30 ảnh đẹp ngay trong sự kiện để truyền thông đăng tải tức thì, bàn giao toàn bộ ảnh hậu kỳ trong 24 giờ.',
      specs: [
        { label: 'PHẠM VI', value: 'Phóng sự · Check-in · Sân khấu · VIP' },
        { label: 'ẢNH PR NÓNG', value: 'Gửi ngay trong lúc diễn ra sự kiện' },
        { label: 'BÀN GIAO', value: 'Trọn bộ ảnh hậu kỳ trong 24H' },
      ],
    },
  };

  /* ------------------------------------------------------------------------
     2. UPGRADE YOUTUBE THUMBNAILS TO MAXRES WHEN AVAILABLE (WITH SAFE FALLBACK)
  ------------------------------------------------------------------------ */
  document.querySelectorAll('img[data-yt-thumb]').forEach((img) => {
    const id = img.dataset.ytThumb;
    const probe = new Image();
    probe.onload = () => {
      // YouTube returns a 120x90 placeholder if maxresdefault doesn't exist
      if (probe.naturalWidth > 320) {
        img.src = probe.src;
      }
    };
    probe.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  });

  /* ------------------------------------------------------------------------
     3. HEADER SCROLL STATE, FLOATING DOCK & ACTIVE NAV LINK
  ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const floatingDock = document.querySelector('.floating-dock');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const handleScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 36);
    if (floatingDock) {
      floatingDock.classList.toggle('is-visible', y > 320);
    }
    if (backToTopBtn) {
      backToTopBtn.hidden = y < 520;
    }

    const scrollPos = y + 160;
    let activeId = '';
    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) {
        activeId = `#${sec.id}`;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === activeId);
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     4. SLIDE-OVER NAVIGATION DRAWER
  ------------------------------------------------------------------------ */
  const menuOpenBtn = document.getElementById('menuOpenBtn');
  const menuCloseBtn = document.getElementById('menuCloseBtn');
  const navDrawer = document.getElementById('navDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  const openDrawer = () => {
    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => {
      drawerBackdrop.classList.add('is-open');
      navDrawer.classList.add('is-open');
    });
    navDrawer.setAttribute('aria-hidden', 'false');
    menuOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  };

  const closeDrawer = () => {
    drawerBackdrop.classList.remove('is-open');
    navDrawer.classList.remove('is-open');
    navDrawer.setAttribute('aria-hidden', 'true');
    menuOpenBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      if (!navDrawer.classList.contains('is-open')) {
        drawerBackdrop.hidden = true;
      }
    }, 350);
  };

  menuOpenBtn?.addEventListener('click', openDrawer);
  menuCloseBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  document.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', closeDrawer);
  });

  /* ------------------------------------------------------------------------
     5. SCROLL REVEAL (.rv) & IMPACT COUNTER ANIMATION
  ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.rv');
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px 80px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const statsSection = document.getElementById('statsSection');
  if (statsSection) {
    let countersStarted = false;
    const counterObserver = new IntersectionObserver(
      (entries) => {
        if (countersStarted || !entries[0].isIntersecting) return;
        countersStarted = true;
        const counters = statsSection.querySelectorAll('.counter');
        counters.forEach((counter) => {
          const target = Number(counter.dataset.target || 0);
          const decimal = counter.dataset.decimal || '';
          const duration = 1400;
          const startTime = performance.now();

          const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            counter.textContent = progress === 1 ? `${target}${decimal}` : `${current}`;
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        });
        counterObserver.disconnect();
      },
      { threshold: 0.25 }
    );
    counterObserver.observe(statsSection);
  }

  /* ------------------------------------------------------------------------
     6. PORTFOLIO CATEGORY FILTERING
  ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. ACCORDION (Why Choose Us)
  ------------------------------------------------------------------------ */
  const accItems = document.querySelectorAll('#whyAccordion .acc-item');
  accItems.forEach((item) => {
    const trigger = item.querySelector('.acc-trigger');
    trigger?.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      accItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.acc-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. PROJECT DETAIL MODAL (WITH EMBEDDED YOUTUBE PLAYER)
  ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('projectModal');
  const modalVideoFrame = document.getElementById('modalVideoFrame');
  const modalImage = document.getElementById('modalImage');
  const modalBadge = document.getElementById('modalBadge');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalQuoteBtn = document.getElementById('modalQuoteBtn');
  const modalYoutubeLink = document.getElementById('modalYoutubeLink');
  const serviceSelect = document.getElementById('serviceType');
  let activeModalService = '';

  const buildYoutubeEmbed = (videoId) =>
    `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;

  const openProjectModal = (projectId) => {
    const data = PROJECTS[projectId];
    if (!data || !projectModal) return;

    if (data.youtubeId) {
      modalVideoFrame.src = buildYoutubeEmbed(data.youtubeId);
      modalVideoFrame.hidden = false;
      modalImage.hidden = true;
      modalBadge.hidden = true;
      modalYoutubeLink.href = `https://www.youtube.com/watch?v=${data.youtubeId}`;
      modalYoutubeLink.hidden = false;
    } else {
      modalVideoFrame.src = '';
      modalVideoFrame.hidden = true;
      modalImage.src = data.image;
      modalImage.alt = data.title;
      modalImage.hidden = false;
      modalBadge.textContent = data.badge;
      modalBadge.hidden = false;
      modalYoutubeLink.hidden = true;
    }

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    activeModalService = data.service;

    modalSpecs.innerHTML = data.specs
      .map(
        (s) => `
          <div class="spec-box">
            <span>${s.label}</span>
            <strong>${s.value}</strong>
          </div>
        `
      )
      .join('');

    projectModal.hidden = false;
    document.body.classList.add('no-scroll');
  };

  /* ------------------------------------------------------------------------
     9. REAL YOUTUBE SHOWREEL DEMO MODAL
  ------------------------------------------------------------------------ */
  const showreelModal = document.getElementById('showreelModal');
  const openShowreelBtn = document.getElementById('openShowreelBtn');
  const showreelVideoFrame = document.getElementById('showreelVideoFrame');
  const showreelChapterTag = document.getElementById('showreelChapterTag');
  const showreelTitle = document.getElementById('showreelTitle');
  const chapterBtns = document.querySelectorAll('#showreelChapters .chapter-btn');

  const DEMO_CLIPS = [
    {
      tag: 'CLIP DEMO 01 / ĐẠI NHẠC HỘI & SỰ KIỆN LỚN',
      title: 'SNP CONCERT 2026 — TỔNG CÔNG TY TÂN CẢNG SÀI GÒN',
      youtubeId: 'ca-lB-30dRo',
    },
    {
      tag: 'CLIP DEMO 02 / GALA & KỶ NIỆM THƯƠNG HIỆU',
      title: 'RITAVÕ × KOHLER — 20 NĂM CHUNG TẦM NHÌN – VƯƠN TẦM VÓC',
      youtubeId: 'qlQxWyop8gI',
    },
    {
      tag: 'CLIP DEMO 03 / SỰ KIỆN NGHỆ THUẬT & RA MẮT',
      title: 'ELYSE ISLAND — ECHOES OF ETHEREAL IN SAIGON',
      youtubeId: 't1Paxoe9l-8',
    },
    {
      tag: 'CLIP DEMO 04 / LỄ RA QUÂN KICKOFF DỰ ÁN',
      title: 'KHANG ĐIỀN — KICKOFF GLADIA HEIGHT',
      youtubeId: 'x07gE0eNWNc',
    },
  ];

  const loadShowreelClip = (idx) => {
    const clip = DEMO_CLIPS[idx % DEMO_CLIPS.length];
    showreelVideoFrame.src = buildYoutubeEmbed(clip.youtubeId);
    showreelChapterTag.textContent = clip.tag;
    showreelTitle.textContent = clip.title;
    chapterBtns.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === idx);
    });
  };

  const closeAllModals = () => {
    if (projectModal) {
      projectModal.hidden = true;
      modalVideoFrame.src = '';
    }
    if (showreelModal) {
      showreelModal.hidden = true;
      showreelVideoFrame.src = '';
    }
    if (droneLightbox) {
      droneLightbox.hidden = true;
    }
    document.body.classList.remove('no-scroll');
  };

  projectCards.forEach((card) => {
    if (!card.dataset.project) return;
    card.addEventListener('click', () => openProjectModal(card.dataset.project));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(card.dataset.project);
      }
    });
  });

  /* ------------------------------------------------------------------------
     9B. DRONE PHOTOGRAPHY ALBUM LIGHTBOX (10 Aerial Photos)
  ------------------------------------------------------------------------ */
  const DRONE_ALBUM = [
    {
      src: 'assets/images/drone/drone-01.jpg',
      title: 'TỔ QUỐC TRONG TIM — ĐẠI NHẠC HỘI & PHÁO HOA',
      desc: 'Góc chụp trên không toàn cảnh đại nhạc hội hàng chục nghìn khán giả và màn pháo hoa rực sáng bầu trời đêm.',
    },
    {
      src: 'assets/images/drone/drone-03.jpg',
      title: 'SÂN KHẤU ĐẠI NHẠC HỘI — GÓC NHÌN TOP-DOWN 90°',
      desc: 'Góc máy thẳng đứng 90 độ từ trên cao thể hiện trọn vẹn thiết kế sân khấu đối xứng và biển ánh sáng lightstick.',
    },
    {
      src: 'assets/images/drone/drone-02.jpg',
      title: 'ĐẠI NHẠC HỘI THE GLOBAL CITY & PHÁO HOA NGHỆ THUẬT',
      desc: 'Tác nghiệp Drone ban đêm bắt trọn cấu trúc sân khấu LED hoành tráng, khán đài và hiệu ứng pháo hoa tầm cao.',
    },
    {
      src: 'assets/images/drone/drone-04.jpg',
      title: 'LỄ HỘI ÂM NHẠC BÃI BIỂN & PHÁO HOA',
      desc: 'Chụp ảnh bằng drone ngoài trời ven biển ghi lại ánh sáng sân khấu và pháo hoa phản chiếu lung linh trên mặt nước.',
    },
    {
      src: 'assets/images/drone/drone-05.jpg',
      title: 'TRƯỜNG ĐẠI HỌC FPT — SỰ KIỆN ÂM NHẠC LÚC HOÀNG HÔN',
      desc: 'Bối cảnh hoàng hôn vàng cam ấn tượng kết hợp góc chụp tổng thể khuôn viên và sân khấu sự kiện sinh viên quy mô lớn.',
    },
    {
      src: 'assets/images/drone/drone-06.jpg',
      title: 'THE GLOBAL CITY — PHỐ THƯƠNG MẠI SOHO ART AVE',
      desc: 'Ảnh Drone kiến trúc khu đô thị theo bố cục đường dẫn đối xứng vào khung giờ vàng hoàng hôn tại TP. Hồ Chí Minh.',
    },
    {
      src: 'assets/images/drone/drone-07.jpg',
      title: 'QUẢNG TRƯỜNG LÂM VIÊN — LỄ HỘI HỒ XUÂN HƯƠNG ĐÀ LẠT',
      desc: 'Ghi nhận toàn cảnh công trình nụ hoa Dã Quỳ, sân khấu lễ hội và bầu trời chạng vạng rực sắc tại TP. Đà Lạt.',
    },
    {
      src: 'assets/images/drone/drone-08.jpg',
      title: 'BM WINDOWS FAÇADE — KIẾN TRÚC MẶT ĐỨNG LÚC HOÀNG HÔN',
      desc: 'Chụp cận kiến trúc mặt đứng nhôm kính thương hiệu bằng Drone, khai thác ánh phản chiếu hoàng hôn đầy nghệ thuật.',
    },
    {
      src: 'assets/images/drone/drone-09.jpg',
      title: 'CHỢ BẾN THÀNH & CÔNG TRÌNH CAO TẦNG TRUNG TÂM',
      desc: 'Góc chụp Drone ban ngày phục vụ hồ sơ năng lực, theo dõi tiến độ thi công và truyền thông bất động sản trung tâm.',
    },
    {
      src: 'assets/images/drone/drone-10.jpg',
      title: 'CLUBHOUSE & KHU BIỆT THỰ — SỰ KIỆN GIỜ BLUE HOUR',
      desc: 'Toàn cảnh kiến trúc Clubhouse, hồ bơi cảnh quan và tiệc sự kiện khách mời thượng lưu trong ánh sáng chạng vạng.',
    },
  ];

  const droneLightbox = document.getElementById('droneLightbox');
  const droneLightboxImg = document.getElementById('droneLightboxImg');
  const droneLightboxTitle = document.getElementById('droneLightboxTitle');
  const droneLightboxDesc = document.getElementById('droneLightboxDesc');
  const droneCounter = document.getElementById('droneCounter');
  const droneThumbStrip = document.getElementById('droneThumbStrip');
  const dronePrevBtn = document.getElementById('dronePrevBtn');
  const droneNextBtn = document.getElementById('droneNextBtn');
  const droneQuoteBtn = document.getElementById('droneQuoteBtn');
  let droneIndex = 0;

  if (droneThumbStrip) {
    droneThumbStrip.innerHTML = DRONE_ALBUM.map(
      (item, idx) => `
        <button type="button" class="strip-thumb" data-drone-idx="${idx}" aria-label="Xem ảnh ${idx + 1}: ${item.title}">
          <img src="${item.src}" alt="" loading="lazy" />
        </button>
      `
    ).join('');
  }

  const renderDroneSlide = (idx) => {
    droneIndex = (idx + DRONE_ALBUM.length) % DRONE_ALBUM.length;
    const item = DRONE_ALBUM[droneIndex];
    droneLightboxImg.src = item.src;
    droneLightboxImg.alt = item.title;
    droneLightboxTitle.textContent = item.title;
    droneLightboxDesc.textContent = item.desc;
    droneCounter.textContent = `${String(droneIndex + 1).padStart(2, '0')} / ${DRONE_ALBUM.length}`;

    droneThumbStrip?.querySelectorAll('.strip-thumb').forEach((thumb, i) => {
      thumb.classList.toggle('is-active', i === droneIndex);
    });
  };

  const openDroneLightbox = (startIndex = 0) => {
    if (!droneLightbox) return;
    renderDroneSlide(startIndex);
    droneLightbox.hidden = false;
    document.body.classList.add('no-scroll');
  };

  document.querySelectorAll('[data-open-drone-album]').forEach((trigger) => {
    const handler = () => openDroneLightbox(Number(trigger.dataset.openDroneAlbum || 0));
    trigger.addEventListener('click', handler);
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  });

  dronePrevBtn?.addEventListener('click', () => renderDroneSlide(droneIndex - 1));
  droneNextBtn?.addEventListener('click', () => renderDroneSlide(droneIndex + 1));
  droneThumbStrip?.addEventListener('click', (e) => {
    const btn = e.target.closest('.strip-thumb');
    if (btn) renderDroneSlide(Number(btn.dataset.droneIdx || 0));
  });

  droneQuoteBtn?.addEventListener('click', () => {
    closeAllModals();
    if (serviceSelect) serviceSelect.value = 'Chụp ảnh bằng drone';
    document.getElementById('lien-he')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('clientName')?.focus(), 550);
  });

  document.querySelectorAll('[data-project-trigger]').forEach((tile) => {
    tile.addEventListener('click', () => openProjectModal(tile.dataset.projectTrigger));
  });

  modalQuoteBtn?.addEventListener('click', () => {
    closeAllModals();
    if (serviceSelect && activeModalService) {
      serviceSelect.value = activeModalService;
    }
    document.getElementById('lien-he')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('clientName')?.focus(), 550);
  });

  openShowreelBtn?.addEventListener('click', () => {
    loadShowreelClip(0);
    showreelModal.hidden = false;
    document.body.classList.add('no-scroll');
  });

  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      loadShowreelClip(Number(btn.dataset.chapter || 0));
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      if (navDrawer.classList.contains('is-open')) closeDrawer();
    } else if (droneLightbox && !droneLightbox.hidden) {
      if (e.key === 'ArrowRight') renderDroneSlide(droneIndex + 1);
      if (e.key === 'ArrowLeft') renderDroneSlide(droneIndex - 1);
    }
  });

  /* ------------------------------------------------------------------------
     10. SERVICE PRE-SELECTION & QUOTE FORM VALIDATION
  ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-select-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const chosen = link.dataset.selectService;
      if (serviceSelect && chosen) {
        serviceSelect.value = chosen;
      }
    });
  });

  const quoteForm = document.getElementById('quoteForm');
  const formFeedback = document.getElementById('formFeedback');
  const quoteSubmitBtn = document.getElementById('quoteSubmitBtn');
  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/ntvproduction2026@gmail.com';

  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[ch]);

  quoteForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const honey = quoteForm.querySelector('input[name="_honey"]')?.value;
    if (honey) return;

    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const company = document.getElementById('clientCompany').value.trim();
    const service = serviceSelect.value;
    const brief = document.getElementById('projectBrief').value.trim();

    if (!name || !phone || !service) {
      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback is-error';
      formFeedback.textContent =
        'Vui lòng điền đầy đủ Họ tên, Số điện thoại/Zalo và Dịch vụ quan tâm để NTV Production hỗ trợ bạn tốt nhất.';
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback is-error';
      formFeedback.textContent =
        'Số điện thoại / Zalo có vẻ chưa đầy đủ. Vui lòng kiểm tra lại để đội ngũ NTV có thể liên hệ bạn.';
      return;
    }

    const btnText = quoteSubmitBtn?.querySelector('.btn-text');
    const originalText = btnText ? btnText.textContent : 'GỬI YÊU CẦU BÁO GIÁ';
    if (quoteSubmitBtn) quoteSubmitBtn.disabled = true;
    if (btnText) btnText.textContent = 'ĐANG GỬI YÊU CẦU...';
    formFeedback.hidden = true;

    const mailSubject = `[NTV Production] Yêu cầu báo giá: ${service} — ${name}`;
    const mailBody = [
      `Họ và tên: ${name}`,
      `Số điện thoại / Zalo: ${phone}`,
      `Doanh nghiệp / Đơn vị: ${company || 'Không cung cấp'}`,
      `Dịch vụ quan tâm: ${service}`,
      `Thời gian & Mô tả: ${brief || 'Không có ghi chú thêm'}`,
    ].join('\n');
    const mailtoHref = `mailto:ntvproduction2026@gmail.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: mailSubject,
          _template: 'table',
          _captcha: 'false',
          'Họ và tên': name,
          'Số điện thoại / Zalo': phone,
          'Doanh nghiệp / Đơn vị': company || 'Không cung cấp',
          'Dịch vụ quan tâm': service,
          'Thời gian & Mô tả dự án': brief || 'Không có ghi chú thêm',
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || 'Không thể gửi qua FormSubmit');
      }

      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback is-success';
      formFeedback.innerHTML = `
        <div><strong>Đã gửi yêu cầu báo giá thành công!</strong> Cảm ơn <strong>${escapeHtml(name)}</strong> đã liên hệ <strong>NTV Production</strong> về dịch vụ <strong>${escapeHtml(service)}</strong>. Thông tin đã được chuyển đến hộp thư <strong>ntvproduction2026@gmail.com</strong> — chuyên viên sẽ phản hồi qua số <strong>${escapeHtml(phone)}</strong> trong vòng 30 phút.</div>
        <div class="feedback-actions">
          <a href="https://zalo.me/0982673937" target="_blank" rel="noopener noreferrer" class="feedback-link">Nhắn gấp qua Zalo 0982 673 937 ↗</a>
          <a href="tel:0982673937" class="feedback-link">Gọi Hotline ngay ↗</a>
        </div>
      `;
      quoteForm.reset();
    } catch (err) {
      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback is-error';
      formFeedback.innerHTML = `
        <div><strong>Chưa thể gửi tự động lúc này</strong> (có thể do mở file trực tiếp không qua máy chủ web hoặc lỗi mạng). Bạn có thể gửi nhanh qua Email hoặc Zalo bên dưới:</div>
        <div class="feedback-actions">
          <a href="${mailtoHref}" class="feedback-link">Gửi qua Email ntvproduction2026@gmail.com ↗</a>
          <a href="https://zalo.me/0982673937" target="_blank" rel="noopener noreferrer" class="feedback-link">Nhắn Zalo 0982 673 937 ↗</a>
        </div>
      `;
    } finally {
      if (quoteSubmitBtn) quoteSubmitBtn.disabled = false;
      if (btnText) btnText.textContent = originalText;
    }
  });
});
