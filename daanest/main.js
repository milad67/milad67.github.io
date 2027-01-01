'use strict';
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const icons = {
  coffee: '<path d="M3 9h13v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM16 10h2a3 3 0 0 1 0 6h-2M6 6V3m4 3V2m4 4V3"/>',
  cake: '<path d="M3 13h18v7H3zM3 13l13-8q5 3 5 8M3 16.5h18"/><circle cx="11" cy="5" r="2"/>',
  cafe: '<path d="M2 10h9v5a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4zM11 11h1a2 2 0 0 1 0 4h-1M5 7V4m3 3V4M14 19h8v-8l-3-4-5 3m3 4h5"/>',
  heart:
    '<path d="M20 4.9a5.55 5.55 0 0 0-7.85 0L12 5.1l-.2-.2a5.55 5.55 0 0 0-7.85 7.85L12 21l8-8.25a5.55 5.55 0 0 0 0-7.85Z"/>',
  bankcard: '<rect x="2" y="4" width="20" height="16" rx="4"/><path d="M2 10h20M6 15h4"/>',
  globe:
    '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
  headphones:
    '<path d="M3 15v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
  android:
    '<path d="m6 7-2-3m14 3 2-3"/><path d="M2 17a10 10 0 1 1 20 0Z" fill="currentColor" stroke="none"/><path d="M8 13h.01M16 13h.01" stroke="var(--eye,#211a44)" stroke-width="2.1"/>',
  book: '<path d="M12 6c-3-2-6-2.8-10-2v15c4-.8 7 0 10 2 3-2 6-2.8 10-2V4c-4-.8-7 0-10 2Zm0 0v15"/>',
  voices:
    '<path d="M14 13a9 9 0 0 0 2-5c0-3.2-3.1-5.5-7-5.5S2 4.8 2 8a5 5 0 0 0 1.7 3.9L3 15.5l4.3-1.9c.6.2 1.2.3 1.7.3 1.9 0 3.6-.3 5-.9Z"/><path d="M9 15c0 3 2.8 5.3 6.5 5.3.8 0 1.6-.1 2.3-.4l3.8 1.6-.6-3.4c.7-.9 1-1.8 1-3.1 0-2.3-1.4-4-3.8-5.1"/><path d="M5.9 8h.01M9 8h.01M12.1 8h.01"/>',
  translate:
    '<path d="M2 5h13M8 2v3m4 0c-.8 5.7-4.8 10.1-10 12.5M5 9c1.1 2.5 3.7 5.2 6 6.3M12 22l5-13 5 13m-8-4h6"/>',
  audio: '<path d="M2 10v4m4-8v12m4-16v20m4-15v10m4-13v16m4-10v4" stroke-width="2.4"/>',
  play: '<path d="M5 5.75Q5 3 7.4 4.4L18 10.65Q20 12 18 13.35L7.4 19.6Q5 21 5 18.25Z" stroke="none" fill="currentColor"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  quiz: '<circle cx="12" cy="12" r="9.5"/><path d="m7.5 12 3 3 6-6"/>',
  bookmark: '<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-5-7 5Z"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  x: '<path d="M5 5l14 14M5 19 19 5"/>',
  replay: '<path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/><path d="M12 8v4l3 2"/>',
  layers: '<path d="m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m3 7 9 6 9-6"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
};
const icon = (name) =>
  '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="none">' +
  icons[name] +
  '</svg>';
$$('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const a = document.createElement('audio');
a.preload = 'none';
const partners = [
  [
    'Bella',
    'بِلّا',
    'زندگی روزمره',
    'Daily life',
    'What would you like to talk about today?',
    'دوست داری امروز دربارۀ چی حرف بزنیم؟',
    'Bella-20',
  ],
  [
    'Jasper',
    'جسپر',
    'سفر',
    'Travel',
    'If you could go anywhere this weekend, where would you go?',
    'اگه این آخر هفته می‌تونستی هر جایی بری، کجا می‌رفتی؟',
    'Jasper-42',
  ],
  [
    'Nora',
    'نورا',
    'کار و تحصیل',
    'Work and study',
    'What are you working on these days?',
    'این روزها روی چی کار می‌کنی؟',
    'Luna-43',
  ],
  [
    'Kai',
    'کای',
    'سرگرمی‌ها',
    'Hobbies',
    'What do you like doing when you have a free afternoon?',
    'وقتی بعدازظهرت آزاده، دوست داری چی کار کنی؟',
    'Bruno-44',
  ],
];
const faq = [
  [
    'برای استفاده از دانست باید پول بدم؟',
    'Do I need to pay to use Daanest?',
    'نه، همۀ درس‌ها، واژه‌ها و مکالمه‌ها رایگان‌اند. حمایت مالی اختیاریه و دسترسی‌ات به امکانات برنامه رو تغییر نمی‌ده.',
    'All lessons, vocabulary and conversations are free. A contribution is optional and does not change which features you can use.',
  ],
  [
    'دانست بدون اینترنت کار می‌کنه؟',
    'Can I practice offline?',
    'درس‌های شنیداری، واژگان و تمرین‌های پایه روی گوشی در دسترس‌اند. برای مکالمۀ آزاد باید یک بار بستۀ مربی رو دانلود کنی. بعد از اون، تشخیص گفتار و تولید جواب روی خود گوشی انجام می‌شن. دریافت محتوای تازه به اینترنت نیاز داره.',
    'Listening lessons, vocabulary and guided practice work on your phone. Free conversation requires a one-time coach download. Your phone can then recognize speech and generate replies offline. New content needs a connection.',
  ],
  [
    'حجم برنامه و مدل‌های اختیاری چقدره؟',
    'How much do I need to download?',
    'فایل نصب بتا حدود ۳۶۶ مگابایته. برای مکالمۀ آزاد می‌تونی یکی از دو مربی رو دانلود کنی. حجم بستۀ سریع حدود ۸۰۶ مگابایت و حجم بستۀ پیشرفته حدود ۴٫۵۹ گیگابایته. بستۀ صدای طبیعی هم اختیاریه و ۱٫۰۷ گیگابایت حجم داره.',
    'The beta installer is about 366 MB. Choose the quick coach (806 MB) or the advanced coach (4.59 GB) for free conversation. An extra natural voice pack is an optional 1.07 GB download.',
  ],
  [
    'چه گوشی‌ای برای بتا مناسبه؟',
    'Which phones can run the beta?',
    'برای نصب بتا به گوشی ARM64 با اندروید ۷ یا بالاتر نیاز داری. مربی سریع حداقل ۴ گیگابایت و مربی پیشرفته حداقل ۱۰ گیگابایت رم کل نیاز داره. سرعت پاسخ به سخت‌افزار و حافظۀ آزاد گوشی بستگی داره.',
    'The beta runs on ARM64 phones with Android 7 or later. The quick coach needs at least 4 GB of RAM. The advanced coach needs at least 10 GB. Response times depend on your hardware and available memory.',
  ],
  [
    'فرق مکالمۀ آزاد و آموزشی چیه؟',
    'How do Free talk and Learning differ?',
    'در حالت آزاد می‌تونی بدون وقفه حرف بزنی و آخر گفت‌وگو اصلاحات رو مرور کنی. در حالت آموزشی می‌تونی نکته‌ها رو موقع صحبت ببینی یا با صدای مربی بشنوی.',
    'In Free talk, you can finish the conversation and review corrections afterward. In Learning, you can see tips or hear the coach explain them as you speak.',
  ],
  [
    'ترجمه به چه زبان‌هایی در دسترسه؟',
    'Which translation languages are included?',
    'دانست برای یادگیری انگلیسیه. برای ترجمه می‌تونی فارسی، عربی، ترکی، اسپانیایی، فرانسوی، آلمانی یا روسی رو انتخاب کنی. برای ترجمۀ آفلاین پیام‌ها و زیرنویس مربی به فارسی، می‌تونی بستۀ اختیاری گوگل رو یک بار در تنظیمات مکالمه دانلود کنی (حدود ۳۲ مگابایت).',
    'Daanest teaches English. You can choose Persian, Arabic, Turkish, Spanish, French, German or Russian for translations in the app. For offline Persian translations of coach messages and subtitles, you can download an optional pack from Google in conversation settings (about 32 MB).',
  ],
  [
    'اگه فایل مربی خراب باشه، چطور درستش کنم؟',
    'How do I fix a damaged coach pack?',
    'دانست بعد از دانلود، فایل رو با نسخۀ اصلی تطبیق می‌ده. اگه بستۀ قبلی خراب باشه، در «مربی آفلاین» روی «ترمیم بسته» بزن و حجم دانلود رو بررسی کن. فایل قبلی تا تأیید فایل جدید روی گوشی می‌مونه.',
    'Daanest checks each download against the original file. If a saved pack is damaged, open Offline coach, tap Repair pack and check the download size. The old file stays in place until the new one passes verification.',
  ],
  [
    'چطور نسخۀ بتا رو بگیرم؟',
    'How do I get the beta?',
    'روی «دانلود APK» بزن. بعد از دانلود، فایل رو روی گوشی اندرویدی باز کن و نصب یا به‌روزرسانی رو انتخاب کن. برای به‌روزرسانی، بتای قبلی رو پاک نکن.',
    'Tap “Download APK” on your Android phone. Open the downloaded file and choose Install or Update. Keep your existing beta installed to retain your data.',
  ],
];
let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 1 : 0;
let index = 0,
  answers = [null, null, null],
  translated = false,
  active = null,
  line = 0,
  toastTimer,
  limit = null;
const t = (fa, en) => (lang ? en : fa);
const controls = $$('[data-en]').map((el) => [el, el.textContent, el.dataset.en]);
const mmss = (s) => Math.floor(s / 60) + ':' + ('0' + Math.floor(s % 60)).slice(-2);
const wave = [
  4, 8, 12, 18, 9, 15, 20, 10, 5, 14, 22, 27, 17, 11, 21, 16, 5, 8, 17, 11, 23, 14, 21, 26, 13,
  7, 18, 9, 13, 19, 10, 5, 8, 15, 23, 15, 10, 16, 19, 9, 6, 12, 5,
];
$('.wave').innerHTML = wave
  .map((h) => '<span style="height:' + Math.round((h / 27) * 100) + '%"></span>')
  .join('');
function menu(open) {
  $('#nav').classList.toggle('open', open);
  $('#toggle').setAttribute('aria-expanded', open);
  $('#toggle i').innerHTML = icon(open ? 'x' : 'menu');
}
$('#toggle').onclick = (e) => {
  const open = !$('#nav').classList.contains('open');
  menu(open);
  if (open && !e.detail) $('#nav a').focus();
};
document.addEventListener('click', (e) => {
  if (!e.composedPath().includes($('#toggle')) && $('#nav').classList.contains('open'))
    menu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#nav').classList.contains('open')) {
    menu(false);
    $('#toggle').focus();
  }
});
function status(msg) {
  clearTimeout(toastTimer);
  $('#toast').hidden = false;
  $('#toast').textContent = msg;
  toastTimer = setTimeout(() => ($('#toast').hidden = true), 4500);
}
function refreshPlay() {
  for (const b of [$('#intro'), ...$$('.person'), $('#lessonPlay')]) {
    const playing = active === b && !a.paused;
    b.classList.toggle('playing', playing);
    const mark = b.querySelector('i');
    const state = playing ? 'pause' : 'play';
    if (mark.dataset.icon !== state || !mark.firstElementChild) {
      mark.dataset.icon = state;
      mark.innerHTML = icon(state);
    }
    b.setAttribute(
      'aria-label',
      (playing ? t('توقف', 'Pause') : t('پخش', 'Play')) + ' ' + b.dataset.title,
    );
  }
}
function reset() {
  a.pause();
  active = null;
  limit = null;
  $$('.wave span').forEach((s) => s.classList.remove('past'));
  refreshPlay();
}
let speed = 1;
function play(btn, id, at, until) {
  const lesson = btn === $('#lessonPlay');
  if (btn === active && !a.paused && at == null) {
    a.pause();
    return;
  }
  if (btn !== active) {
    reset();
    active = btn;
    a.src = 'assets/' + id + '.mp3';
  }
  if (at != null) a.currentTime = at;
  else if (a.ended) a.currentTime = 0;
  limit = until ?? null;
  a.playbackRate = lesson ? speed : 1;
  a.play().catch((e) => {
    if (e.name !== 'AbortError')
      status(t('پخش انجام نشد. دوباره امتحان کن.', 'Audio could not play. Please try again.'));
    refreshPlay();
  });
}
a.onplaying = refreshPlay;
a.onpause = refreshPlay;
a.onended = () => {
  refreshPlay();
  $$('.wave span').forEach((s) => s.classList.remove('past'));
};
function showLine(i) {
  const data = lessons[index].lines[i];
  line = i;
  $('#subtitle').textContent = data[2];
  $('#persian').textContent = data[3];
  $('#persian').hidden = !translated;
  $('#translate').textContent = translated
    ? t('پنهان کردن ترجمه', 'Hide translation')
    : t('نمایش ترجمه', 'Show Persian translation');
}
function updatePlayer(pos) {
  const info = lessons[index];
  const duration =
    active === $('#lessonPlay') && isFinite(a.duration)
      ? a.duration
      : info.lines.at(-1)[1] / 1000 + 0.27;
  $('#seek').max = duration;
  $('#seek').value = pos;
  $('#clock').textContent = mmss(pos) + ' / ' + mmss(duration);
  let i = info.lines.length - 1;
  while (i > 0 && info.lines[i][0] > pos * 1000) i--;
  if (line !== Math.max(0, i)) showLine(Math.max(0, i));
}
a.ontimeupdate = () => {
  if (active === $('#lessonPlay')) {
    if (limit !== null && a.currentTime >= limit) {
      a.pause();
      a.currentTime = limit;
      limit = null;
    }
    updatePlayer(a.currentTime);
  } else if (active === $('#intro')) {
    $$('.wave span').forEach((s, i) =>
      s.classList.toggle('past', !a.ended && i / wave.length < a.currentTime / a.duration),
    );
  }
};
$('#intro').onclick = () => play($('#intro'), partners[0][6]);
$('#lessonPlay').onclick = () =>
  play(
    $('#lessonPlay'),
    lessons[index].id,
    active !== $('#lessonPlay') ? Number($('#seek').value) : undefined,
  );
$('#translate').onclick = () => {
  translated = !translated;
  showLine(line);
};
$('#speed').onclick = () => {
  speed = speed === 1 ? 0.75 : speed === 0.75 ? 1.25 : 1;
  $('#speed').textContent = speed + '×';
  if (active === $('#lessonPlay')) a.playbackRate = speed;
};
$('#seek').oninput = (e) => {
  limit = null;
  const value = Number(e.target.value);
  if (active === $('#lessonPlay')) a.currentTime = value;
  updatePlayer(value);
};
$('#replay').onclick = () => {
  const lesson = lessons[index],
    row = lesson.lines[lesson.quiz.cue];
  showLine(lesson.quiz.cue);
  play($('#lessonPlay'), lesson.id, row[0] / 1000, row[1] / 1000);
};
$('#next').onclick = () => switchLesson((index + 1) % lessons.length, true);
function grade() {
  const q = lessons[index].quiz,
    pick = answers[index];
  $$('#answers button').forEach((el, i) => {
    const correct = pick !== null && i === q.answer;
    const wrong = pick === i && pick !== q.answer;
    el.disabled = pick !== null;
    el.classList.toggle('correct', correct);
    el.classList.toggle('wrong', wrong);
    el.firstChild.textContent = correct ? '✓' : wrong ? '×' : 'ABC'[i];
  });
  const response = $('.result');
  response.replaceChildren();
  if (pick !== null) {
    const tag = document.createElement('strong');
    tag.textContent =
      pick === q.answer
        ? t('درست گفتی!', 'Exactly right!')
        : t('پاسخ درست گزینۀ ', 'The correct answer is ') + 'ABC'[q.answer];
    if (pick !== q.answer) tag.className = 'retry';
    response.append(tag, q.why[lang]);
  }
  $('#next').hidden = pick === null;
  $('#next span').textContent = answers.every((x) => x !== null)
    ? t('تمرین دوباره', 'Try again')
    : t('درس بعدی', 'Next lesson');
}
function switchLesson(i, fromQuiz = false) {
  reset();
  if (fromQuiz && answers.every((x) => x !== null)) {
    answers = [null, null, null];
    i = 0;
  } else if (fromQuiz) {
    while (answers[i] !== null) i = (i + 1) % 3;
  }
  index = i;
  const l = lessons[index];
  $$('#scenes button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('#scene').src = 'assets/tile' + l.scene + '.jpg';
  $('#lessonTitle').textContent = l.title[1];
  $('#prompt').textContent = l.quiz.prompt;
  $('#answers').replaceChildren();
  l.quiz.choices.forEach((s, j) => {
    const btn = document.createElement('button');
    btn.append(document.createElement('b'), s);
    btn.onclick = () => {
      answers[index] = j;
      grade();
      $('#next').focus({ preventScroll: true });
    };
    $('#answers').append(btn);
  });
  grade();
  showLine(0);
  updatePlayer(0);
  if (fromQuiz) {
    $('#lessonPlay').focus({ preventScroll: true });
    $('.exercise').scrollIntoView({ block: 'nearest' });
  }
}
function localize() {
  const code = lang ? 'en' : 'fa';
  document.documentElement.lang = code;
  document.documentElement.dir = lang ? 'ltr' : 'rtl';
  document.title = t(
    'دانست انگلیش | تمرین مکالمه انگلیسی آفلاین',
    'Daanest English | Offline English practice for Android',
  );
  $('meta[name="description"]').content = t(
    'مکالمۀ انگلیسی رو روی گوشی تمرین کن. به صدای هم‌صحبت‌ها گوش بده و سه درس واقعی رو امتحان کن.',
    'Practice English conversations on Android. Hear four AI partners and try three short listening lessons.',
  );
  controls.forEach(([el, fa, en]) => (el.textContent = t(fa, en)));
  $('#lang span').textContent = t('English', 'فارسی');
  $('#lang span').lang = t('en', 'fa');
  $('#toggle').setAttribute('aria-label', t('منو', 'Menu'));
  $('#support .dismiss').setAttribute('aria-label', t('بستن', 'Close'));
  $('#copy').title = t('کپی آدرس ایمیل', 'Copy email address');
  $('#close').setAttribute('aria-label', t('بستن', 'Close'));
  $('#seek').setAttribute('aria-label', t('موقعیت پخش', 'Playback position'));
  $('#speed').setAttribute('aria-label', t('سرعت پخش', 'Playback speed'));
  $('#screen').src = 'assets/app-' + code + '.webp';
  $('#screen').alt = t(
    'صفحۀ معرفی دانست انگلیش روی اندروید',
    'Daanest English home screen on Android',
  );
  $('#intro').dataset.title = t('صدای بِلّا', 'Bella') + ' · ' + partners[0][4];
  $('#lessonPlay').dataset.title = t('گفت‌وگو', 'lesson');
  $('#people').replaceChildren();
  $('#voice-caption').textContent = '';
  partners.forEach(([name, fa, topic, topicEn, prompt, translation, id], i) => {
    const el = document.createElement('button');
    el.className = 'person';
    el.dataset.title = name + ' · ' + prompt;
    el.innerHTML =
      '<span class="portrait"><img loading="lazy" alt="" src="assets/tile' +
      (16 + i) +
      '.jpg"><span class="person-name" dir="ltr">' +
      name +
      '<span class="speaker"><i data-icon="play"></i></span></span></span><span class="topic">' +
      t(topic, topicEn) +
      '</span><span class="question" dir="ltr" lang="en">' +
      prompt +
      '</span>';
    el.onclick = () => {
      play(el, id);
      $('#voice-caption').textContent = t(fa + ' می‌پرسه «' + translation + '»', '');
    };
    $('#people').append(el);
  });
  $('#scenes').replaceChildren();
  lessons.forEach((l, i) => {
    const btn = document.createElement('button');
    btn.innerHTML = '<b dir="ltr">' + l.level + '</b>' + l.title[lang];
    btn.onclick = () => switchLesson(i);
    $('#scenes').append(btn);
  });
  const open = $$('#questions details').map((el) => el.open);
  $('#questions').replaceChildren();
  faq.forEach((item, i) => {
    const el = document.createElement('details'),
      s = document.createElement('summary'),
      p = document.createElement('p');
    s.textContent = item[lang];
    p.textContent = item[lang + 2];
    el.open = !!open[i];
    el.append(s, p);
    $('#questions').append(el);
  });
  switchLesson(index);
}
$('#lang').onclick = () => {
  lang = 1 - lang;
  const url = new URL(location.href);
  url.searchParams.set('lang', lang ? 'en' : 'fa');
  history.replaceState(null, '', url);
  localize();
};
function openDialog(beta) {
  a.pause();
  menu(false);
  $('#copyresult').textContent = '';
  $('#invite').hidden = !beta;
  $('#dialoghead').textContent = beta
    ? t('نصب بتای چهاردهم روی اندروید', 'Install Beta 14 on Android')
    : t('حریم خصوصی', 'Privacy');
  const content = beta
    ? [
        t(
          'برای نصب به گوشی ARM64 با اندروید ۷ یا بالاتر نیاز داری. روی «دانلود APK» بزن و بعد از پایان دانلود، فایل رو از پوشۀ دانلودها باز کن.',
          'Use an ARM64 phone running Android 7 or later. Tap “Download APK”, then open the file from Downloads.',
        ),
        t(
          'اگه قبلاً بتا رو نصب کردی، «به‌روزرسانی» رو انتخاب کن تا داده‌هات حفظ بشن. برای اولین نصب، «نصب» رو بزن. برای مکالمۀ آزاد، بستۀ مربی رو از داخل برنامه بگیر.',
          'Choose Update to keep your existing beta data, or Install on a new phone. For free conversation, download a coach inside the app.',
        ),
      ]
    : [
        t(
          'تمرین‌های این صفحه با صدای از پیش ضبط‌شده پخش می‌شن. سایت به میکروفون دسترسی نمی‌گیره و جواب‌های آزمون رو فقط تا وقتی صفحه بازه در حافظۀ مرورگر نگه می‌داره.',
          'The web demos use prerecorded audio. This site does not request microphone access. Quiz answers are kept in memory only until you reload or close this page.',
        ),
        t(
          'برای آمار سایت، فقط مجموع روزانهٔ بازدیدها و کلیک روی دکمه‌های دانلود رو بر اساس مسیر کلی ورود و جای دکمه نگه می‌داریم. مرورگر نام رویداد و دستهٔ ورود رو به شمارندهٔ جداگانه در Sites می‌فرسته. شمارنده از کوکی یا شناسهٔ کاربر استفاده نمی‌کنه و آدرس صفحه، نشانی IP یا اطلاعات دستگاه رو در آمار ذخیره نمی‌کنه.',
          'We keep daily totals of page views and APK link clicks by broad traffic source and button position. Your browser sends the event label and source category to a separate counter on Sites. The counter uses no cookies or user IDs and stores no URLs, IP addresses or device details in its statistics.',
        ),
        t(
          'در اپ اندروید، مترجم اختیاری گوگل متن و ترجمه رو روی گوشی پردازش می‌کنه. گوگل آمار استفاده و عملکرد مترجم رو دریافت می‌کنه. دانلود و به‌روزرسانی بسته به اینترنت نیاز داره.',
          'In the Android app, Google ML Kit translates on your phone. The original text and translation stay on the device. Google receives usage and performance metrics. Downloading or updating the pack requires an internet connection.',
        ),
        t(
          'برای دانلود فایل نیازی به ارسال ایمیل نیست. اگر با پشتیبانی تماس بگیری، نشانی و متن ایمیل فقط با ارسال خودت به دست ما می‌رسه.',
          'No email is needed to download the APK. Support receives your address and message only if you send an email.',
        ),
        t(
          'مبلغ کارت‌به‌کارت فقط در مرورگرته و با بستن پنجرۀ حمایت پاک می‌شه. برای حمایت بین‌المللی، صفحۀ Revolut جدا باز می‌شه.',
          'Bank transfer amounts stay in your browser and clear when you close the support dialog. Revolut opens separately for international support.',
        ),
      ];
  $('#body').replaceChildren(
    ...content.map((s) => {
      const p = document.createElement('p');
      p.textContent = s;
      return p;
    }),
  );
  const subject = t('راهنمایی برای نصب بتای چهاردهم دانست انگلیش', 'Daanest English Beta 14 installation help');
  const body = t(
    'سلام، برای نصب بتای چهاردهم به راهنمایی نیاز دارم.',
    'Hi, I need help installing Daanest English Beta 14.',
  );
  $('#contact').href =
    'mailto:milad.chessmaster@gmail.com?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(body);
  $('#dialog').showModal();
}
$('#install-help').onclick = () => openDialog(true);
$('#privacy').onclick = () => openDialog(false);
$('#close').onclick = () => $('#dialog').close();
$('#dialog').onclick = (e) => {
  if (e.target === $('#dialog')) e.target.close();
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText('milad.chessmaster@gmail.com');
    $('#copyresult').textContent = t('آدرس ایمیل کپی شد.', 'Email address copied.');
  } catch {
    $('#copyresult').textContent = t(
      'آدرس بالا رو به‌صورت دستی کپی کن.',
      'Please copy the address above.',
    );
  }
};
localize();

function revealCard(visible) {
  $('#reveal-card').setAttribute('aria-expanded', String(visible));
  $('#reveal-card').textContent = visible
    ? t('پنهان کردن شماره کارت', 'Hide card number')
    : t('نمایش شماره کارت', 'Show card number');
  $('#card-details').hidden = !visible;
  $('#card-digits').textContent = visible
    ? projectSupport.cardNumber.match(/.{4}/g).join(' ')
    : '';
  $('#copied').textContent = '';
  $('#fallback-url').hidden = true;
}
// Convert whole tomans to rials using digit strings. Never round or truncate a payment.
function readTomans(raw) {
  if (raw.length > 64) return null;
  const text = raw.trim()
    .replace(/[۰-۹]/g, c => String(c.charCodeAt(0) - 0x6f0))
    .replace(/[٠-٩]/g, c => String(c.charCodeAt(0) - 0x660));
  if (!/^(?:[0-9]+|[0-9]{1,3}(?:[,٬،   ][0-9]{3})+)$/.test(text)) return null;
  const digits = text.replace(/[^0-9]/g, '').replace(/^0+/, '');
  return digits.length > 0 && digits.length <= 12 ? digits : null;
}

const giftInput = $('#gift-input');
function selectedTomans() {
  const gift = $('#gift-picker input:checked')?.value;
  return readTomans(gift === 'custom' ? giftInput.value : gift || '');
}
function showAmount() {
  const custom = $('#gift-picker input:checked')?.value === 'custom';
  const tomans = selectedTomans();
  const invalid = custom && !tomans && giftInput.value !== '';
  $('#custom-gift').hidden = !custom;
  $('#gift-total').hidden = !tomans;
  $('#amount-feedback').textContent = '';
  giftInput.setAttribute('aria-invalid', String(invalid));
  $('#gift-error').textContent = invalid
    ? t('یک عدد صحیح و مثبت با حداکثر ۱۲ رقم وارد کن.', 'Enter a positive whole number with up to 12 digits.')
    : '';
  const fmt = new Intl.NumberFormat(t('fa-IR', 'en-US'));
  $('#gift-sum').textContent = tomans
    ? t(fmt.format(tomans) + ' تومان معادل ' + fmt.format(tomans + '0') + ' ریال',
        fmt.format(tomans) + ' tomans = ' + fmt.format(tomans + '0') + ' rials')
    : '';
}
function clearGift() {
  $$('#gift-picker input[type=radio]').forEach(el => (el.checked = false));
  giftInput.value = '';
  showAmount();
}
$$('#gift-picker input[type=radio]').forEach(el => {
  el.onchange = () => {
    showAmount();
    if (el.value === 'custom') giftInput.focus();
  };
});
giftInput.oninput = showAmount;
async function copyAmount(rials) {
  const tomans = selectedTomans();
  if (!tomans) return;
  const value = rials ? tomans + '0' : tomans;
  const feedback = $('#amount-feedback');
  try {
    await navigator.clipboard.writeText(value);
    if (selectedTomans() !== tomans) return;
    feedback.textContent = rials ? t('مبلغ به ریال کپی شد.', 'Amount in rials copied.')
      : t('مبلغ به تومان کپی شد.', 'Amount in tomans copied.');
  } catch {
    if (selectedTomans() !== tomans) return;
    feedback.textContent = t('این عدد رو دستی کپی کن', 'Copy this number manually') + ' · ' +
      value + ' ' + (rials ? t('ریال', 'rials') : t('تومان', 'tomans'));
  }
}
$('#copy-toman').onclick = () => copyAmount(false);
$('#copy-rial').onclick = () => copyAmount(true);
function openSupport() {
  clearGift();
  a.pause();
  menu(false);
  revealCard(false);
  $('#bankName').textContent = t(projectSupport.bankFa, projectSupport.bank);
  $('#recipient').textContent = projectSupport.cardHolder;
  $('#revolut').href = projectSupport.url;
  $('#support').showModal();
  $('#support').scrollTop = 0;
}
async function copySupport(isCard) {
  if (isCard && $('#card-details').hidden) return;
  $('#fallback-url').hidden = true;
  try {
    await navigator.clipboard.writeText(
      isCard ? projectSupport.cardNumber : projectSupport.url,
    );
    $('#copied').textContent = isCard
      ? t('شماره کارت کپی شد.', 'Card number copied.')
      : t('لینک کپی شد.', 'Link copied.');
  } catch {
    if (!isCard) {
      $('#fallback-url').textContent = projectSupport.url;
      $('#fallback-url').hidden = false;
    }
    $('#copied').textContent = t(
      'کپی خودکار انجام نشد. متن رو انتخاب و کپی کن.',
      'Select the text and copy it manually.',
    );
  }
}
$$('[data-support]').forEach((btn) => (btn.onclick = openSupport));
$('#support .dismiss').onclick = () => $('#support').close();
$('#support').onclick = (e) => {
  if (e.target === $('#support')) e.target.close();
};
$('#support').onclose = () => {
  revealCard(false);
  clearGift();
  if (location.hash === '#support') history.replaceState(null, '', location.pathname + location.search);
};
$('#reveal-card').onclick = () => revealCard($('#card-details').hidden);
$('#copy-card').onclick = () => copySupport(true);
$('#copy-url').onclick = () => copySupport(false);

// Keep campaign tags and the current visitor's location out of shared links.
const copySocial = $('#share-social');
const socialAddress = $('#social-address');
copySocial.hidden = false;
copySocial.onclick = async () => {
  const address = new URL('#social', $('link[rel="canonical"]').href);
  if (lang) address.searchParams.set('lang', 'en');
  try {
    await navigator.clipboard.writeText(address.href);
    socialAddress.hidden = true;
    status(t('لینک شبکه‌های دانست کپی شد.', 'Link to Daanest channels copied.'));
  } catch {
    socialAddress.value = address.href;
    socialAddress.hidden = false;
    socialAddress.focus();
    socialAddress.select();
    status(t('لینک رو انتخاب و کپی کن.', 'Select and copy the link.'));
  }
};
$('#lang').addEventListener('click', () => { socialAddress.hidden = true; });

function supportFromLink() {
  if (location.hash === '#support' && !$('#support').open) openSupport();
}
window.addEventListener('hashchange', supportFromLink);
supportFromLink();

// Fixed labels only. The counter receives no URL, referrer, cookies or user ID.
(() => {
  if (location.origin !== 'https://milad67.github.io' ||
      !/^\/daanest\/(?:index\.html)?$/.test(location.pathname) ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1' ||
      typeof fetch !== 'function') return;
  const tag = new URLSearchParams(location.search).get('src');
  let source = 'direct';
  if (tag === 'bio' || tag === 'story') source = tag;
  else if (document.referrer) {
    try {
      const host = new URL(document.referrer).hostname;
      source = /(^|\.)instagram\.com$/i.test(host) ? 'instagram' : 'other';
    } catch {}
  }
  function send(event) {
    // Analytics must never hold up the direct GitHub download.
    try {
      fetch('https://daanest-counts.parhamabedazadc.chatgpt.site/v1/event', {
        method: 'POST', mode: 'cors', credentials: 'omit', redirect: 'error',
        referrerPolicy: 'no-referrer', keepalive: true, cache: 'no-store',
        headers: { 'Content-Type': 'text/plain' }, body: event + '.' + source,
      }).catch(() => {});
    } catch {}
  }
  function visible() {
    if (document.visibilityState !== 'visible' || document.prerendering) return;
    document.removeEventListener('visibilitychange', visible);
    document.removeEventListener('prerenderingchange', visible);
    send('view');
  }
  document.addEventListener('visibilitychange', visible);
  document.addEventListener('prerenderingchange', visible);
  visible();
  document.querySelectorAll('a[data-beta]').forEach(link => {
    const count = e => {
      if (!e.isTrusted || e.defaultPrevented || (e.type === 'auxclick' && e.button !== 1)) return;
      send(link.classList.contains('navbeta') ? 'apk_nav' :
           link.classList.contains('outline') ? 'apk_hero' : 'apk_bottom');
    };
    link.addEventListener('click', count, { passive: true });
    link.addEventListener('auxclick', count, { passive: true });
  });
})();
