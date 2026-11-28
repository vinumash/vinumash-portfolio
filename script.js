
(() => {
  const home = document.getElementById('home');
  const chapterView = document.getElementById('chapter-view');
  const chapterContent = document.getElementById('chapter-content');
  const chapterCount = document.getElementById('chapter-count');
  const book = document.getElementById('book');
  const backHome = document.getElementById('back-home');
  const previous = document.getElementById('previous-chapter');
  const next = document.getElementById('next-chapter');
  const motionToggle = document.getElementById('motion-toggle');
  const motionLabel = document.getElementById('motion-label');

  const chapters = [
    ['my-world', 'My World'],
    ['visual-imagination', 'Visual Imagination'],
    ['moving-images', 'Moving Images'],
    ['digital-creations', 'Digital Creations'],
    ['experiments', 'Experiments'],
    ['words-stories', 'Words & Stories'],
    ['connect', 'Connect']
  ];

  let active = -1;

  function openChapter(index) {
    active = (index + chapters.length) % chapters.length;

    const [id] = chapters[active];
    const template = document.getElementById(`template-${id}`);

    if (!template) {
      console.error(`Chapter template not found: template-${id}`);
      return;
    }

    chapterContent.replaceChildren(template.content.cloneNode(true));

    chapterCount.textContent =
      `CHAPTER ${String(active + 1).padStart(2, '0')} / 07`;

    home.hidden = true;
    chapterView.hidden = false;

    previous.disabled = active === 0;
    next.disabled = false;

    previous.style.opacity = previous.disabled ? '.35' : '1';
    next.style.opacity = '1';

    window.scrollTo({
      top: 0,
      behavior: document.body.classList.contains('motion-off')
        ? 'auto'
        : 'smooth'
    });

    document.title = `${chapters[active][1]} — VINUMASH`;
  }

  function showHome() {
    chapterView.hidden = true;
    home.hidden = false;
    active = -1;

    document.title = 'VINUMASH — A World Inside a Book';

    window.scrollTo({
      top: 0,
      behavior: document.body.classList.contains('motion-off')
        ? 'auto'
        : 'smooth'
    });
  }

  document.querySelectorAll('.page[data-chapter]').forEach((page) => {
    page.addEventListener('click', () => {
      const index = chapters.findIndex(
        ([id]) => id === page.dataset.chapter
      );

      if (index >= 0) openChapter(index);
    });
  });

  backHome.addEventListener('click', showHome);

  document.getElementById('home-mark').addEventListener('click', (event) => {
    event.preventDefault();
    showHome();
  });

  previous.addEventListener('click', () => {
    if (active > 0) {
      openChapter(active - 1);
    }
  });

  // Circular navigation: Chapter 07 returns to Chapter 01.
  next.addEventListener('click', () => {
    if (active >= 0) {
      openChapter((active + 1) % chapters.length);
    }
  });

  motionToggle.addEventListener('click', () => {
    const isOff = document.body.classList.toggle('motion-off');

    motionToggle.setAttribute('aria-pressed', String(isOff));
    motionLabel.textContent = isOff ? 'Motion off' : 'Motion on';

    motionToggle.querySelector('.toggle-dot').style.background =
      isOff ? '#b7a9c8' : '#8ef0c7';
  });

  // Small pointer parallax on larger screens.
  // Disabled for touch and reduced-motion users.
  const reduceMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const finePointer =
    window.matchMedia('(pointer: fine)').matches;

  if (!reduceMotion && finePointer) {
    const stage = document.getElementById('book-stage');

    stage.addEventListener('pointermove', (event) => {
      if (window.innerWidth < 850 || home.hidden) return;

      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;

      book.style.setProperty('--pointer-x', `${x * 5}deg`);
      book.style.setProperty('--pointer-y', `${-y * 4}deg`);

      book.style.transform =
        `rotateX(${56 - y * 5}deg) rotateZ(${-13 + x * 5}deg)`;
    });

    stage.addEventListener('pointerleave', () => {
      book.style.transform = '';
    });
  }
})();
