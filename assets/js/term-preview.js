/* 용어집(/posts/terminology/#...) 링크에 마우스를 올리면 그 항목을 작은 창으로 보여 준다.
   내용은 용어집 글에서 그때그때 가져오므로 용어집만 고치면 된다.
   가져오지 못하면 아무 창도 띄우지 않고, 링크는 평소처럼 동작한다. */
(() => {
  const GLOSSARY = '/posts/terminology/';
  const SHOW_DELAY = 200;
  const HIDE_DELAY = 200;
  const GAP = 8;

  if (!window.matchMedia('(hover: hover)').matches) return;

  const links = [...document.querySelectorAll('.content a[href]')].filter((a) => {
    const url = new URL(a.href);
    return url.origin === location.origin && url.pathname === GLOSSARY && url.hash.length > 1;
  });
  if (links.length === 0) return;

  let glossary;
  let box;
  let current = null;
  let showTimer;
  let hideTimer;

  const loadGlossary = () => {
    glossary ??= fetch(GLOSSARY)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((html) => new DOMParser().parseFromString(html, 'text/html'))
      .catch((err) => {
        glossary = undefined; // 다음에 다시 시도한다
        throw err;
      });
    return glossary;
  };

  /* 제목부터 다음 제목 전까지를 복사한다 */
  const extract = (doc, id) => {
    const heading = doc.getElementById(id);
    if (!heading || !/^H[2-6]$/.test(heading.tagName)) return null;

    const part = document.createDocumentFragment();
    const title = document.createElement('strong');
    title.className = 'term-preview-title';
    title.textContent = heading.textContent.trim();
    part.append(title);

    // 수식은 태그 없이 글자로만 있을 수 있어서 nextElementSibling 대신 nextSibling을 쓴다
    for (let node = heading.nextSibling; node && !/^H[1-6]$/.test(node.nodeName); node = node.nextSibling) {
      part.append(document.importNode(node, true));
    }
    part.querySelectorAll('.shimmer').forEach((el) => el.classList.remove('shimmer'));
    part.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    part.querySelectorAll('img').forEach((el) => el.removeAttribute('loading'));
    return part;
  };

  const place = (link) => {
    const r = link.getClientRects()[0] ?? link.getBoundingClientRect();
    const below = window.innerHeight - r.bottom - GAP * 2;
    const above = r.top - GAP * 2;
    const onTop = box.scrollHeight > below && above > below;

    box.style.maxHeight = `${Math.min(onTop ? above : below, 360)}px`;
    const left = Math.min(r.left, document.documentElement.clientWidth - box.offsetWidth - GAP);
    box.style.left = `${Math.max(GAP, left)}px`;
    box.style.top = `${onTop ? r.top - GAP - box.offsetHeight : r.bottom + GAP}px`;
  };

  const hide = () => {
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    current = null;
    if (box) box.hidden = true;
  };

  const hideSoon = () => {
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hide, HIDE_DELAY);
  };

  const show = async (link) => {
    current = link;
    try {
      const part = extract(await loadGlossary(), decodeURIComponent(new URL(link.href).hash.slice(1)));
      if (current !== link) return;
      if (!part) return hide();

      if (!box) {
        box = document.createElement('div');
        box.id = 'term-preview';
        box.setAttribute('role', 'tooltip');
        box.addEventListener('mouseenter', () => clearTimeout(hideTimer));
        box.addEventListener('mouseleave', hideSoon);
        document.body.append(box);
      }
      window.MathJax?.typesetClear?.([box]);
      box.replaceChildren(part);
      box.scrollTop = 0;
      box.hidden = false;
      place(link);

      await window.MathJax?.typesetPromise?.([box]);
      await Promise.all([...box.querySelectorAll('img')].map((img) => img.decode().catch(() => {})));
      if (current === link) place(link);
    } catch {
      hide();
    }
  };

  const showSoon = (link) => {
    clearTimeout(hideTimer);
    clearTimeout(showTimer);
    if (current === link) return;
    showTimer = setTimeout(() => show(link), SHOW_DELAY);
  };

  links.forEach((link) => {
    link.classList.add('term-link');
    link.addEventListener('mouseenter', () => showSoon(link));
    link.addEventListener('mouseleave', hideSoon);
    link.addEventListener('focus', () => link.matches(':focus-visible') && showSoon(link));
    link.addEventListener('blur', hideSoon);
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && hide());
  window.addEventListener('scroll', hide, { passive: true });
  window.addEventListener('resize', hide);
})();
