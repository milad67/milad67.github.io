'use strict';
const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const byId = id => document.getElementById(id);
const theme = byId('theme');
theme.value = preference;
theme.addEventListener('change', () => {
  preference = theme.value;
  setTheme(preference);
  try { localStorage.setItem('milad.theme', preference); } catch {}
});
preferred.addEventListener('change', () => setTheme(preference));

const menu = one('.toggle');
const nav = byId('nav');
const anchors = all('#nav a');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
if (byId("paper-list")) {
function updateSection() {
  const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const current = end ? anchors.at(-1) : anchors.filter(link =>
    one(link.hash).getBoundingClientRect().top <= 130).pop() || anchors[0];
  anchors.forEach(link => {
    if (link === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateSection, {passive: true});
window.addEventListener('resize', () => {
  if (innerWidth > 1000) setMenu(false);
  updateSection();
});
updateSection();

const papers = all('.paper');
const filters = all('[data-filter]');
const year = byId('year');
const searchBox = byId('query');
const clean = str => str.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '');
const titles = new Map(papers.map(paper => [paper, clean(paper.querySelector('h4').textContent + ' ' + paper.id.slice(6))]));
const collections = all('.collection');
let kind = 'all';
function filterPapers(nextKind) {
  kind = nextKind;
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === kind)));
  const terms = searchBox.value.split(/\s+/).map(clean).filter(Boolean);
  let count = 0;
  papers.forEach(paper => {
    const matchesYear = !year.value || (paper.dataset.year || 'other') === year.value;
    paper.hidden = !terms.every(word => titles.get(paper).includes(word)) || !matchesYear || (kind !== 'all' && paper.dataset.type !== kind);
    if (!paper.hidden) count++;
  });
  collections.forEach(group => {
    const visible = group.querySelectorAll('.paper:not([hidden])').length;
    group.hidden = visible === 0;
    group.querySelector('h3 span').textContent = visible;
  });
  byId('empty').hidden = count !== 0;
  byId('result').textContent = count + (count === 1 ? ' publication' : ' publications');
  updateSection();
}
function resetFilters() {
  searchBox.value = '';
  year.value = '';
  filterPapers('all');
}
filters.forEach(button => button.addEventListener('click', () => filterPapers(button.dataset.filter)));
searchBox.addEventListener('input', () => filterPapers(kind));
year.addEventListener('change', () => filterPapers(kind));
byId('clear').addEventListener('click', () => {
  resetFilters();
  filters[0].focus();
});
function revealPaper(hash) {
  const paper = byId(hash.slice(1));
  if (paper?.matches('.paper[hidden]')) {
    resetFilters();
    paper.scrollIntoView();
  }
}
all('a[href^="#paper-"]').forEach(link => link.addEventListener('click', () => revealPaper(link.hash)));
window.addEventListener('hashchange', () => revealPaper(location.hash));
window.addEventListener('pageshow', () => { filterPapers(kind); revealPaper(location.hash); });
}
all('.read').forEach(button => button.addEventListener('click', () => {
  const panel = byId(button.getAttribute('aria-controls'));
  panel.hidden = !panel.hidden;
  button.setAttribute('aria-expanded', String(!panel.hidden));
}));

all('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
      dialog.close();
  });
});
const citation = byId('citation');
const code = one('#citation code');
const feedback = one('#copy span');
all('[data-cite]').forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.cite;
  code.textContent = byId(key).content.textContent.trim();
  byId('save-bib').href = 'assets/citations/' + key.slice(4) + '.bib';
  feedback.textContent = 'Copy BibTeX';
  citation.showModal();
}));
byId('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(code.textContent);
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(code);
    if (!document.execCommand('copy')) {
      feedback.textContent = 'Select and copy';
      return;
    }
    selection.removeAllRanges();
  }
  feedback.textContent = 'Copied!';
});
const preview = byId('preview');
const stage = one('.stage');
const figure = one('.stage img');
const zoom = byId('zoom');
function setZoom(isZoomed) {
  stage.classList.toggle('zoom', isZoomed);
  zoom.textContent = isZoomed ? 'Zoom out' : 'Zoom in';
  stage.scrollLeft = stage.scrollTop = 0;
}
all('[data-figure]').forEach(button => button.addEventListener('click', () => {
  const isGraphic=button.classList.contains('art-zoom');
  stage.classList.toggle('graphic',isGraphic);
  if(isGraphic){
    const graphic=button.closest('.highlight').querySelector('.art').cloneNode(true);
    stage.replaceChildren(graphic);
    graphic.addEventListener('click',()=>setZoom(!stage.classList.contains('zoom')));
  } else {
    stage.replaceChildren(figure);
    figure.src = button.dataset.figure;
  }
  figure.alt = button.dataset.caption;
  one('#preview .caption p').textContent = button.dataset.caption;
  setZoom(false);
  preview.showModal();
}));
[zoom,figure].forEach(button => button.addEventListener('click', () => setZoom(!stage.classList.contains('zoom'))));

const scrollTopLink = one('.to-top');
function topVisibility(){
 scrollTopLink.hidden = window.scrollY < 550 || one('footer').getBoundingClientRect().top < innerHeight;
}
topVisibility();
window.addEventListener('scroll',topVisibility,{passive:true});
window.addEventListener('resize',topVisibility);
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer=new IntersectionObserver(entries=>{
   for (const entry of entries) if(entry.isIntersecting){
     if(entry.boundingClientRect.top > 100)entry.target.classList.add('arrive');
     observer.unobserve(entry.target);
   }
 },{threshold:0.04});
 all('.focus-row, .news, .collection, .timeline,.project,.gallery figure').forEach(el=>{
  if(el.getBoundingClientRect().top>innerHeight)observer.observe(el);
 });
}

// Private, aggregate portfolio statistics. The public endpoint accepts counts only.
(() => {
  const endpoint = 'https://milad67.goatcounter.com/count';
  const pages = new Set(['/', '/pmtm.html', '/tg-bwsa.html', '/beyond-average-dice.html']);
  const path = location.pathname === '/index.html' ? '/' : location.pathname;
  if (location.origin !== 'https://milad67.github.io' || !pages.has(path) || window.self !== window.top) return;

  const key = 'milad.analytics.disabled';
  const blocked = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  let disabled = blocked;
  try { disabled ||= localStorage.getItem(key) === '1'; } catch { disabled = true; }

  const footer = document.querySelector('footer .ending');
  if (footer) {
    const box = document.createElement('details');
    box.style.cssText = 'color:#c6d6ec;font-size:13px;margin:0 0 16px;line-height:1.6';
    box.innerHTML = '<summary style="cursor:pointer;width:fit-content">Visitor privacy</summary>' +
      '<p style="margin:10px 0;max-width:70ch">This site uses <a style="text-decoration:underline" href="https://www.goatcounter.com/help/privacy" rel="noreferrer">GoatCounter</a> to count page views and selected link clicks. Reports include approximate country, browser and referral source. GoatCounter processes IP addresses without storing them and uses no analytics cookies.</p>';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.style.cssText = 'color:inherit;text-decoration:underline;font:inherit';
    function label() {
      toggle.textContent = blocked ? 'Analytics disabled by your browser' :
        (disabled ? 'Enable analytics on this browser' : 'Disable analytics on this browser');
    }
    toggle.disabled = blocked;
    toggle.addEventListener('click', () => {
      if (blocked) return;
      disabled = !disabled;
      try {
        if (disabled) localStorage.setItem(key, '1');
        else localStorage.removeItem(key);
      } catch {
        disabled = true;
        toggle.disabled = true;
        toggle.textContent = 'Analytics disabled for this page';
        return;
      }
      label();
    });
    label();
    box.append(toggle);
    footer.before(box);
  }

  // Group referral sources without transmitting paths, search terms or private hosts.
  function source() {
    if (!document.referrer) return '';
    try {
      const ref = new URL(document.referrer);
      if (ref.origin === location.origin || !/^https?:$/.test(ref.protocol)) return '';
      for (const host of ['scholar.google.com','google.com','linkedin.com','github.com',
                          'orcid.org','researchgate.net','arxiv.org','bing.com','duckduckgo.com',
                          'ieee.org','nature.com','springer.com','x.com','t.co']) {
        if (ref.hostname === host || ref.hostname.endsWith('.' + host)) return 'https://' + host + '/';
      }
      return 'Other external';
    } catch { return ''; }
  }
  function count(eventName) {
    if (disabled) return;
    try { if (localStorage.getItem(key) === '1') return; } catch { return; }
    const url = new URL(endpoint);
    url.searchParams.set('p', eventName || path);
    if (eventName) url.searchParams.set('e','1');
    url.searchParams.set('r', eventName ? '' : source());
    fetch(url, { method: 'GET', mode: 'no-cors', keepalive: true, credentials: 'omit',
      cache: 'no-store', referrerPolicy: 'origin', redirect: 'error' }).catch(() => {});
  }

  let viewed = false;
  function view() {
    if (viewed || document.visibilityState !== 'visible' || document.prerendering) return;
    viewed = true;
    count();
  }
  view();
  document.addEventListener('visibilitychange', view);
  document.addEventListener('prerenderingchange', view);
  const links = new Map([
    ['scholar.google.com','scholar-click'], ['www.linkedin.com','linkedin-click'],
    ['github.com','github-click'], ['orcid.org','orcid-click'],
    ['arxiv.org','arxiv-click'], ['doi.org','doi-click']
  ]);
  function follow(e) {
    if (disabled || !e.isTrusted || (e.type === 'auxclick' && e.button !== 1)) return;
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (link.origin === location.origin && link.pathname === '/assets/cv/Milad_Rostamian_Research_CV.pdf') {
      count('cv-download-click');
    } else if (link.protocol === 'mailto:') count('email-click');
    else if (link.protocol === 'https:' && links.has(link.hostname)) count(links.get(link.hostname));
  }
  document.addEventListener('click', follow, true);
  document.addEventListener('auxclick', follow, true);
})();
