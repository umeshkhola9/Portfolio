(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const closeMenu = () => {
    nav?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open navigation');
  };

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav?.classList.toggle('open', open);
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', event => {
    if (nav?.classList.contains('open') && !nav.contains(event.target) && !toggle?.contains(event.target)) closeMenu();
  });
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Rotate hero phrases without changing the heading or surrounding layout.
  const typingText = document.getElementById('typing-text');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typingText) {
    const phrases = [
      'Future in tech.',
      'Always learning.',
      'Ready to grow.',
      'Building my skills.'
    ];

    // Measure the longest phrase once per viewport size and reserve its space.
    // This prevents wrapping and stops the hero content from jumping as text changes.
    const fitTypingLine = () => {
      typingText.style.width = 'auto';
      typingText.style.fontSize = '';
      const computed = getComputedStyle(typingText);
      const measure = document.createElement('span');
      measure.textContent = phrases.reduce((a, b) => a.length >= b.length ? a : b);
      Object.assign(measure.style, {
        position: 'absolute', visibility: 'hidden', whiteSpace: 'nowrap',
        font: computed.font, letterSpacing: computed.letterSpacing,
        width: 'max-content'
      });
      document.body.appendChild(measure);
      const naturalWidth = measure.getBoundingClientRect().width + 8;
      measure.remove();
      const available = typingText.parentElement.clientWidth;
      const scale = Math.min(1, available / naturalWidth);
      if (scale < 1) typingText.style.fontSize = `${parseFloat(computed.fontSize) * scale}px`;
      typingText.style.width = `${Math.min(naturalWidth, available)}px`;
    };
    fitTypingLine();
    window.addEventListener('resize', fitTypingLine, { passive: true });

    if (!reduceMotion) {
      let phraseIndex = 0;
      let characterIndex = phrases[0].length;
      let deleting = false;
      const typeNextPhrase = () => {
        const phrase = phrases[phraseIndex];
        if (!deleting) {
          characterIndex += 1;
          typingText.textContent = phrase.slice(0, characterIndex);
          if (characterIndex >= phrase.length) {
            deleting = true;
            window.setTimeout(typeNextPhrase, 1550);
            return;
          }
        } else {
          characterIndex -= 1;
          typingText.textContent = phrase.slice(0, characterIndex);
          if (characterIndex <= 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
          }
        }
        window.setTimeout(typeNextPhrase, deleting ? 42 : 78);
      };
      window.setTimeout(typeNextPhrase, 1550);
    }
  }
})();
