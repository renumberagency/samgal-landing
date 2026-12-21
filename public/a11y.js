/* כפתור נגישות. קובץ אחד, בלי ספריות, בלי הרשמה ובלי פנייה לשום שרת.
 * הגדרות (לא חובה), לפני הקובץ:
 *   window.CM_A11Y = { color: '#e4572e', side: 'left' | 'right', lang: 'he', statement: 'accessibility.html',
 *                      officer: { name, phone, email }, avoid: '.bar', credit: false };
 * ההגדרות של הגולש נשמרות בדפדפן שלו (localStorage) ולא נשלחות לשום מקום. */
(function () {
  'use strict';
  if (window.__cmA11y) return;
  window.__cmA11y = true;

  var doc = document, root = doc.documentElement, W = window;
  var CFG = { color: '', side: 'left', lang: '', statement: 'accessibility.html', officer: {}, avoid: '.bar', credit: false, legacy: '.a11y-btn,.a11y-panel' };
  var user = W.CM_A11Y || {};
  for (var k in user) if (Object.prototype.hasOwnProperty.call(user, k)) CFG[k] = user[k];
  var KEY = 'cm-a11y-v1', HIDE = 'cm-a11y-hidden';
  var filled = function (v) { return typeof v === 'string' && v.trim() && v.indexOf('{{') < 0 ? v.trim() : ''; };

  // ---------- טקסטים ----------
  var T = {
    he: { dir: 'rtl', title: 'התאמות נגישות', open: 'פתיחת תפריט הנגישות', close: 'סגירת תפריט הנגישות', reset: 'איפוס', statement: 'הצהרת נגישות', hide: 'הסתרת הכפתור', lang: 'שפה',
      g1: 'טקסט וקריאה', g2: 'צבעים וניגודיות', g3: 'ניווט, סמן ותנועה', g4: 'מידע ועזרה',
      font: 'גודל טקסט', word: 'ריווח מילים', letter: 'ריווח אותיות', line: 'גובה שורה', normal: 'רגיל', less: 'הקטנה', more: 'הגדלה',
      readable: 'גופן קריא', links: 'הדגשת קישורים', headings: 'הדגשת כותרות', align: 'יישור טקסט לצד',
      dark: 'מצב כהה', light: 'מצב בהיר', high: 'ניגודיות גבוהה', invert: 'צבעים הפוכים', mono: 'שחור-לבן', satLow: 'הפחתת צבעים', satHigh: 'הגברת צבעים',
      tcolor: 'צבע לטקסט', hcolor: 'צבע לכותרות', bcolor: 'צבע לרקע', nocolor: 'בלי',
      guide: 'סרגל קריאה', mask: 'מסכת קריאה', speak: 'הקראה בקול', noimg: 'הסתרת תמונות', cursor: 'סמן גדול', cursorW: 'סמן לבן', still: 'עצירת אנימציות', keys: 'ניווט במקלדת',
      keysHelp: 'מקשי קיצור', report: 'דיווח על בעיית נגישות', officer: 'רכז נגישות',
      speakHint: 'לוחצים על טקסט בדף כדי לשמוע אותו', noVoice: 'אין במכשיר הזה קול בשפה הזו',
      keysList: ['Tab - מעבר לרכיב הבא', 'Shift + Tab - מעבר לרכיב הקודם', 'Enter - הפעלת כפתור או קישור', 'רווח - סימון בחירה', 'Esc - סגירת חלון', 'Alt + A - פתיחת תפריט הנגישות'],
      on: 'הופעל', off: 'כובה', resetDone: 'כל ההגדרות אופסו', hidden: 'הכפתור הוסתר. Alt + A מחזיר אותו', credit: '' },
    en: { dir: 'ltr', title: 'Accessibility', open: 'Open accessibility menu', close: 'Close accessibility menu', reset: 'Reset', statement: 'Accessibility statement', hide: 'Hide button', lang: 'Language',
      g1: 'Text & reading', g2: 'Colors & contrast', g3: 'Navigation, cursor & motion', g4: 'Info & help',
      font: 'Text size', word: 'Word spacing', letter: 'Letter spacing', line: 'Line height', normal: 'Normal', less: 'Decrease', more: 'Increase',
      readable: 'Readable font', links: 'Highlight links', headings: 'Highlight headings', align: 'Align text to side',
      dark: 'Dark mode', light: 'Light mode', high: 'High contrast', invert: 'Invert colors', mono: 'Grayscale', satLow: 'Low saturation', satHigh: 'High saturation',
      tcolor: 'Text color', hcolor: 'Heading color', bcolor: 'Background color', nocolor: 'None',
      guide: 'Reading guide', mask: 'Reading mask', speak: 'Read aloud', noimg: 'Hide images', cursor: 'Big cursor', cursorW: 'White cursor', still: 'Stop animations', keys: 'Keyboard navigation',
      keysHelp: 'Keyboard shortcuts', report: 'Report an accessibility issue', officer: 'Accessibility coordinator',
      speakHint: 'Click any text on the page to hear it', noVoice: 'No voice for this language on this device',
      keysList: ['Tab - next element', 'Shift + Tab - previous element', 'Enter - activate a button or link', 'Space - toggle a choice', 'Esc - close a window', 'Alt + A - open the accessibility menu'],
      on: 'on', off: 'off', resetDone: 'All settings were reset', hidden: 'Button hidden. Alt + A brings it back', credit: '' },
    ar: { dir: 'rtl', title: 'إمكانية الوصول', open: 'فتح قائمة إمكانية الوصول', close: 'إغلاق قائمة إمكانية الوصول', reset: 'إعادة الضبط', statement: 'بيان إمكانية الوصول', hide: 'إخفاء الزر', lang: 'اللغة',
      g1: 'النص والقراءة', g2: 'الألوان والتباين', g3: 'التنقل والمؤشر والحركة', g4: 'معلومات ومساعدة',
      font: 'حجم النص', word: 'تباعد الكلمات', letter: 'تباعد الأحرف', line: 'ارتفاع السطر', normal: 'عادي', less: 'تصغير', more: 'تكبير',
      readable: 'خط مقروء', links: 'إبراز الروابط', headings: 'إبراز العناوين', align: 'محاذاة النص للجانب',
      dark: 'الوضع الداكن', light: 'الوضع الفاتح', high: 'تباين عالٍ', invert: 'عكس الألوان', mono: 'أبيض وأسود', satLow: 'تقليل الألوان', satHigh: 'تعزيز الألوان',
      tcolor: 'لون النص', hcolor: 'لون العناوين', bcolor: 'لون الخلفية', nocolor: 'بدون',
      guide: 'مسطرة القراءة', mask: 'قناع القراءة', speak: 'القراءة بصوت عالٍ', noimg: 'إخفاء الصور', cursor: 'مؤشر كبير', cursorW: 'مؤشر أبيض', still: 'إيقاف الحركة', keys: 'التنقل بلوحة المفاتيح',
      keysHelp: 'اختصارات لوحة المفاتيح', report: 'الإبلاغ عن مشكلة', officer: 'منسق إمكانية الوصول',
      speakHint: 'اضغط على أي نص في الصفحة لسماعه', noVoice: 'لا يوجد صوت لهذه اللغة على هذا الجهاز',
      keysList: ['Tab - العنصر التالي', 'Shift + Tab - العنصر السابق', 'Enter - تفعيل زر أو رابط', 'المسافة - تحديد خيار', 'Esc - إغلاق نافذة', 'Alt + A - فتح قائمة إمكانية الوصول'],
      on: 'مفعّل', off: 'متوقف', resetDone: 'تمت إعادة ضبط كل الإعدادات', hidden: 'تم إخفاء الزر. Alt + A يعيده', credit: '' },
    ru: { dir: 'ltr', title: 'Доступность', open: 'Открыть меню доступности', close: 'Закрыть меню доступности', reset: 'Сброс', statement: 'Заявление о доступности', hide: 'Скрыть кнопку', lang: 'Язык',
      g1: 'Текст и чтение', g2: 'Цвета и контраст', g3: 'Навигация, курсор и движение', g4: 'Информация и помощь',
      font: 'Размер текста', word: 'Интервал между словами', letter: 'Интервал между буквами', line: 'Высота строки', normal: 'Обычный', less: 'Уменьшить', more: 'Увеличить',
      readable: 'Читаемый шрифт', links: 'Выделить ссылки', headings: 'Выделить заголовки', align: 'Выравнивание по краю',
      dark: 'Тёмный режим', light: 'Светлый режим', high: 'Высокий контраст', invert: 'Инверсия цветов', mono: 'Чёрно-белый', satLow: 'Меньше цвета', satHigh: 'Больше цвета',
      tcolor: 'Цвет текста', hcolor: 'Цвет заголовков', bcolor: 'Цвет фона', nocolor: 'Нет',
      guide: 'Линейка для чтения', mask: 'Маска для чтения', speak: 'Чтение вслух', noimg: 'Скрыть изображения', cursor: 'Большой курсор', cursorW: 'Белый курсор', still: 'Остановить анимацию', keys: 'Навигация с клавиатуры',
      keysHelp: 'Сочетания клавиш', report: 'Сообщить о проблеме', officer: 'Координатор по доступности',
      speakHint: 'Нажмите на текст на странице, чтобы услышать его', noVoice: 'На этом устройстве нет голоса для этого языка',
      keysList: ['Tab - следующий элемент', 'Shift + Tab - предыдущий элемент', 'Enter - нажать кнопку или ссылку', 'Пробел - отметить выбор', 'Esc - закрыть окно', 'Alt + A - открыть меню доступности'],
      on: 'вкл', off: 'выкл', resetDone: 'Все настройки сброшены', hidden: 'Кнопка скрыта. Alt + A вернёт её', credit: '' }
  };
  var LANGS = [['he', 'עברית'], ['en', 'English'], ['ar', 'العربية'], ['ru', 'Русский']];

  // ---------- מצב ----------
  var STEPS = { font: [1, 1.1, 1.25, 1.4, 1.6], word: [0, .12, .24, .36], letter: [0, .04, .08, .12], line: [0, 1.6, 1.9, 2.2] };
  var SWATCH = ['#000000', '#ffffff', '#1d4ed8', '#b91c1c', '#15803d', '#7c3aed', '#ffeb3b'];
  var BLANK = { font: 0, word: 0, letter: 0, line: 0, readable: false, links: false, headings: false, align: false, color: '', sat: '', tcolor: '', hcolor: '', bcolor: '',
    guide: false, mask: false, speak: false, noimg: false, cursor: '', still: false, keys: false };
  var S = clone(BLANK), lang = 'he';
  function clone(o) { var r = {}; for (var k in o) r[k] = o[k]; return r; }
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') { for (var k2 in BLANK) if (k2 in saved && typeof saved[k2] === typeof BLANK[k2]) S[k2] = saved[k2]; if (T[saved.lang]) lang = saved.lang; }
    else lang = pageLang();
  } catch (e) { lang = pageLang(); }
  function pageLang() { var l = (CFG.lang || root.lang || 'he').slice(0, 2).toLowerCase(); return T[l] ? l : 'he'; }
  for (var s in STEPS) if (!(S[s] >= 0 && S[s] < STEPS[s].length)) S[s] = 0;
  function save() { try { var o = clone(S); o.lang = lang; localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* בלי שמירה - עובד רק בדף הזה */ } }
  function t(k) { return (T[lang] && T[lang][k]) || T.he[k]; }

  // ---------- צבע המותג: כהה מספיק לטקסט לבן ----------
  function hex(c) { var m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(c || '').trim()); if (!m) return null; var h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1]; return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function lum(c) { var a = c.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  function darken(c, min) { var n = 0; while (ratio(c, [255, 255, 255]) < min && n++ < 40) c = c.map(function (v) { return Math.round(v * .92); }); return c; }
  function rgb(c) { return 'rgb(' + c.join(',') + ')'; }
  var brand = hex(CFG.color) || hex(getComputedStyle(root).getPropertyValue('--brand')) || [29, 78, 216];
  var cBtn = darken(brand, 3), cDark = darken(brand, 4.6), cTint = cDark.map(function (v) { return Math.round(v + (255 - v) * .88); });

  // ---------- אייקונים (שלנו, קווים פשוטים) ----------
  var I = {
    person: '<circle cx="12" cy="4.2" r="2.1" fill="currentColor" stroke="none"/><path d="M4.5 8.3 12 9.8l7.5-1.5M12 9.8v5.2m0 0-3.6 6.2M12 15l3.6 6.2"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>', reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.6M4 4v4.6h4.6"/>',
    doc: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 16.5h5"/>',
    eyeOff: '<path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 8.5 4.5 9.5 6-.5.8-1.6 2.3-3.2 3.6M6.4 7.6C4.6 8.9 3.2 10.7 2.5 12c1 1.5 4.5 6 9.5 6 1.6 0 3-.4 4.2-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    font: '<path d="M3 19 8 5l5 14M4.7 14.5h6.6M14.5 19l3.5-9 3.5 9M15.6 16.3h4.8"/>', word: '<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>',
    letter: '<path d="M3 5v14M21 5v14M8.5 17 12 7l3.5 10M9.7 13.8h4.6"/>', line: '<path d="M9 6h12M9 12h12M9 18h12M4.5 4v16M2.8 6 4.5 4l1.7 2M2.8 18l1.7 2 1.7-2"/>',
    readable: '<path d="M5 20 12 4l7 16M8 14h8"/>', links: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>',
    headings: '<path d="M6 4v16M18 4v16M6 12h12"/>', align: '<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>',
    dark: '<path d="M20.5 13.5A8.5 8.5 0 1 1 10.5 3.5a6.8 6.8 0 0 0 10 10z"/>', light: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    high: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>', invert: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M3.5 20.5 20.5 3.5V17a3.5 3.5 0 0 1-3.5 3.5z" fill="currentColor"/>',
    mono: '<path d="M12 3s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z"/><path d="M12 3v17" />', satLow: '<path d="M12 3s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z"/><path d="M8 15h8"/>',
    satHigh: '<path d="M12 3s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z" fill="currentColor"/>',
    guide: '<rect x="2.5" y="9.5" width="19" height="5" rx="1"/><path d="M2.5 5h19M2.5 19h19"/>', mask: '<rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M2.5 9.5h19M2.5 14.5h19"/>',
    speak: '<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z"/><path d="M16 9a4.2 4.2 0 0 1 0 6M18.8 6.2a8 8 0 0 1 0 11.6"/>',
    noimg: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 15.5l-4.5-4.5L9 18.5M3 3l18 18"/>',
    cursor: '<path d="M6 3l13 8-5.5 1.4L17 19l-2.6 1.4-3.4-6.8L6 17z" fill="currentColor"/>', cursorW: '<path d="M6 3l13 8-5.5 1.4L17 19l-2.6 1.4-3.4-6.8L6 17z"/>',
    still: '<circle cx="12" cy="12" r="8.5"/><path d="M10 9v6M14 9v6"/>', keys: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M7.5 14h9"/>',
    report: '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4.5M12 17.2h.01"/>', palette: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.9 1.8-1.8 0-1.4-1.2-1.6-1.2-2.8 0-.9.8-1.6 1.7-1.6H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (I[n] || '') + '</svg>'; }
  function esc(v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // ---------- השפעה על הדף ----------
  var pageStyle, host, sr, btn, panel, live, guideEl, maskTop, maskBot, isOpen = false, voices = [];
  var A = 'body *:not(#cm-a11y)';
  function cursorUrl(white) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24"><path d="M5 2.5l14 8.6-6 1.5 3.8 7.4-2.9 1.5-3.7-7.4L5 18.5z" fill="' + (white ? '#fff' : '#000') + '" stroke="' + (white ? '#000' : '#fff') + '" stroke-width="1.3" stroke-linejoin="round"/></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") 6 3, auto';
  }
  function pageCss() {
    var c = [];
    if (CFG.legacy) c.push(CFG.legacy + '{display:none!important}');
    if (S.word) c.push(A + '{word-spacing:' + STEPS.word[S.word] + 'em!important}');
    if (S.letter) c.push(A + '{letter-spacing:' + STEPS.letter[S.letter] + 'em!important}');
    if (S.line) c.push(A + '{line-height:' + STEPS.line[S.line] + '!important}');
    if (S.readable) c.push(A + ':not(i):not([class*="icon"]){font-family:Arial,"Helvetica Neue",Helvetica,sans-serif!important}');
    if (S.align) c.push(A + '{text-align:start!important}');
    if (S.links) c.push('body a:not(#cm-a11y){outline:3px solid #ffbf00!important;outline-offset:2px!important;text-decoration:underline!important;text-underline-offset:3px!important}');
    if (S.headings) c.push('body :is(h1,h2,h3,h4,h5,h6,[role="heading"]){outline:3px dashed #2563eb!important;outline-offset:4px!important}');
    var f = [];
    if (S.color === 'dark' || S.color === 'invert') f.push(S.color === 'dark' ? 'invert(1) hue-rotate(180deg)' : 'invert(1)');
    if (S.sat === 'mono') f.push('grayscale(1)'); else if (S.sat === 'low') f.push('saturate(.45)'); else if (S.sat === 'high') f.push('saturate(1.9)');
    if (f.length) c.push('body > *:not(#cm-a11y){filter:' + f.join(' ') + '!important}');
    if (S.color === 'dark' || S.color === 'invert') {
      c.push('html,body{background-color:#101010!important}');
      if (S.color === 'dark') c.push('body > *:not(#cm-a11y) :is(img,video,canvas,iframe){filter:invert(1) hue-rotate(180deg)!important}');
    }
    if (S.color === 'light') {
      c.push('html,body,' + A + '{background-color:#fff!important;color:#000!important;border-color:#000!important;text-shadow:none!important;box-shadow:none!important}', A + '{background-image:none!important}',
        'body a:not(#cm-a11y),body a *{color:#0000d6!important}', 'body :is(button,input,select,textarea){border:2px solid #000!important}');
    }
    if (S.color === 'high') {
      c.push('html,body,' + A + '{background-color:#000!important;color:#fff!important;border-color:#fff!important;text-shadow:none!important;box-shadow:none!important}', A + '{background-image:none!important}',
        'body a:not(#cm-a11y),body a *{color:#ffeb3b!important}', 'body :is(h1,h2,h3,h4,h5,h6),body :is(h1,h2,h3,h4,h5,h6) *{color:#7fdbff!important}', 'body :is(button,input,select,textarea){border:2px solid #fff!important}');
    }
    if (S.tcolor) c.push('body :is(p,li,span,label,td,th,dd,dt,blockquote,figcaption,small,strong,em,b,div):not(#cm-a11y){color:' + S.tcolor + '!important}');
    if (S.hcolor) c.push('body :is(h1,h2,h3,h4,h5,h6),body :is(h1,h2,h3,h4,h5,h6) *{color:' + S.hcolor + '!important}');
    if (S.bcolor) c.push('html,body,body :is(section,header,footer,main,article,aside,nav,div):not(#cm-a11y){background-color:' + S.bcolor + '!important;background-image:none!important}');
    if (S.noimg) c.push('body :is(img,picture,video,canvas,[role="img"]):not(#cm-a11y){visibility:hidden!important}', A + '{background-image:none!important}');
    if (S.cursor) c.push('html,html *{cursor:' + cursorUrl(S.cursor === 'white') + '!important}');
    if (S.still) c.push('*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}', 'body .reveal{opacity:1!important;transform:none!important}');
    if (S.keys) c.push(A + ':focus{outline:3px solid #ffbf00!important;outline-offset:2px!important;box-shadow:0 0 0 6px #111!important}');
    return c.join('\n');
  }
  // גודל טקסט: כל אלמנט עם טקסט מקבל את הגודל המקורי שלו כפול המקדם (בלי הצטברות בין אב לבן)
  var touched = [], SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, IFRAME: 1, svg: 1, SVG: 1, BR: 1 }, FORM = { INPUT: 1, BUTTON: 1, SELECT: 1, TEXTAREA: 1 };
  function hasText(el) { for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) return true; return false; }
  function applyFont() {
    for (var i = 0; i < touched.length; i++) { var x = touched[i]; if (x[1]) x[0].style.setProperty('font-size', x[1], x[2]); else x[0].style.removeProperty('font-size'); }
    touched = [];
    var f = STEPS.font[S.font] || 1;
    if (f === 1 || !doc.body) return;
    var all = doc.body.getElementsByTagName('*'), list = [];
    for (var j = 0; j < all.length; j++) {
      var el = all[j];
      if (el === host || SKIP[el.tagName] || el.closest('svg')) continue;
      if (!FORM[el.tagName] && !hasText(el)) continue;
      list.push([el, parseFloat(getComputedStyle(el).fontSize) || 16]);
    }
    for (var m = 0; m < list.length; m++) {
      var e = list[m][0];
      touched.push([e, e.style.getPropertyValue('font-size'), e.style.getPropertyPriority('font-size')]);
      e.style.setProperty('font-size', (list[m][1] * f).toFixed(2) + 'px', 'important');
    }
  }
  var pausedVideos = [];
  function applyMotion() {
    if (S.still) doc.querySelectorAll('video').forEach(function (v) { if (!v.paused) { v.pause(); pausedVideos.push(v); } });
    else { pausedVideos.forEach(function (v) { try { v.play(); } catch (e) { /* */ } }); pausedVideos = []; }
  }
  function applyPage() {
    pageStyle.textContent = pageCss();
    applyFont();
    applyMotion();
    guideEl.hidden = !S.guide;
    maskTop.hidden = maskBot.hidden = !S.mask;
    if (!S.speak && W.speechSynthesis) W.speechSynthesis.cancel();
  }

  // ---------- הקראה ----------
  var SPEECH = { he: 'he-IL', en: 'en-US', ar: 'ar-SA', ru: 'ru-RU' };
  function readLang() { var l = (root.lang || 'he').slice(0, 2).toLowerCase(); return SPEECH[l] ? l : 'he'; }
  function voiceFor(l) { for (var i = 0; i < voices.length; i++) if ((voices[i].lang || '').toLowerCase().replace('_', '-').indexOf(l) === 0) return voices[i]; return null; }
  function speak(text) {
    if (!W.speechSynthesis || !text) return;
    W.speechSynthesis.cancel();
    var l = readLang(), u = new SpeechSynthesisUtterance(text.replace(/\s+/g, ' ').trim().slice(0, 1800));
    u.lang = SPEECH[l]; var v = voiceFor(l); if (v) u.voice = v; u.rate = .95;
    W.speechSynthesis.speak(u);
  }
  function textOf(el) {
    var b = el.closest && el.closest('p,h1,h2,h3,h4,h5,h6,li,a,button,label,td,th,blockquote,figcaption,summary,dt,dd,legend') || el;
    return (b.getAttribute && (b.getAttribute('aria-label') || b.getAttribute('alt'))) || b.innerText || b.textContent || '';
  }
  function inWidget(e) { return e.composedPath && e.composedPath().indexOf(host) >= 0; }

  // ---------- הכפתור והלוח ----------
  var CSS = ':host{all:initial}' +
    '*{box-sizing:border-box;font-family:"Heebo","Assistant",system-ui,-apple-system,"Segoe UI",Arial,sans-serif}' +
    '[hidden]{display:none!important}' +
    '.btn{position:fixed;z-index:2147483000;width:56px;height:56px;border-radius:50%;border:3px solid #fff;background:var(--b);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0;box-shadow:0 6px 20px rgba(0,0,0,.3);transition:transform .15s}' +
    '.btn:hover{transform:scale(1.06)}.btn svg{width:32px;height:32px;stroke-width:2.2}' +
    '.panel{position:fixed;z-index:2147483001;width:410px;max-width:calc(100vw - 16px);max-height:calc(100vh - 100px);display:flex;flex-direction:column;background:#eef0f3;color:#15171c;border-radius:20px;box-shadow:0 20px 60px rgba(0,0,0,.35);overflow:hidden;font-size:15px;line-height:1.35}' +
    '.head{background:var(--d);color:#fff;padding:14px 16px 14px}' +
    '.top{display:flex;align-items:center;gap:10px}.top h2{margin:0;font-size:20px;font-weight:800;flex:1;text-align:center}' +
    '.lang{appearance:none;-webkit-appearance:none;background:rgba(255,255,255,.16) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%278%27%3E%3Cpath d=%27M1 1l5 5 5-5%27 fill=%27none%27 stroke=%27white%27 stroke-width=%272%27/%3E%3C/svg%3E") no-repeat left 10px center;color:#fff;border:1.5px solid rgba(255,255,255,.55);border-radius:999px;padding:6px 12px 6px 30px;font-size:14px;font-weight:700;cursor:pointer}' +
    '.panel[dir=ltr] .lang{background-position:right 10px center;padding:6px 30px 6px 12px}.lang option{color:#000;background:#fff}' +
    '.x{width:38px;height:38px;border-radius:50%;border:2px solid rgba(255,255,255,.75);background:transparent;color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}.x svg{width:20px;height:20px;stroke-width:2.4}' +
    '.acts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}' +
    '.act{display:flex;align-items:center;justify-content:center;gap:5px;min-height:42px;padding:6px;border-radius:999px;background:#fff;color:#15171c;border:0;font-weight:700;font-size:12.5px;white-space:nowrap;text-decoration:none;cursor:pointer;text-align:center}.act svg{width:18px;height:18px;flex:none}' +
    '.body{overflow:auto;padding:12px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain}' +
    '.grp{background:#fff;border-radius:16px;padding:12px}.grp h3{margin:2px 4px 10px;font-size:15.5px;font-weight:800;display:flex;align-items:center;gap:8px}.grp h3 svg{width:20px;height:20px}' +
    '.steps{display:flex;flex-direction:column;gap:8px;margin-bottom:8px}' +
    '.step{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;background:#f3f4f6;border-radius:14px;padding:8px 10px}' +
    '.step .mid{text-align:center}.step .lbl{font-weight:800;display:flex;align-items:center;justify-content:center;gap:6px}.step .lbl svg{width:20px;height:20px}' +
    '.step .val{display:block;font-weight:800;color:var(--d);margin-top:2px;font-size:14px}' +
    '.step button{width:44px;height:44px;border-radius:50%;border:0;background:var(--d);color:#fff;font-size:24px;font-weight:700;line-height:1;cursor:pointer;padding:0}.step button:disabled{opacity:.3;cursor:default}' +
    '.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.grid>.tile{grid-column:span 2}' +
    '.grid>.tile:last-child:nth-child(3n+1){grid-column:span 6;flex-direction:row;min-height:58px}' +
    '.grid>.tile:nth-last-child(2):nth-child(3n+1),.grid>.tile:last-child:nth-child(3n+2){grid-column:span 3}' +
    '.tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:86px;padding:10px 4px;border-radius:14px;border:2px solid transparent;background:#f3f4f6;color:#15171c;font-weight:700;font-size:13.5px;cursor:pointer;text-align:center;line-height:1.2}' +
    '.tile svg{width:26px;height:26px}.tile[aria-pressed="true"]{background:var(--t);border-color:var(--d);color:var(--d)}.tile:disabled{opacity:.45;cursor:default}' +
    '.sw{display:flex;align-items:center;gap:7px;flex-wrap:wrap;background:#f3f4f6;border-radius:14px;padding:10px;margin-top:8px}.sw .nm{font-weight:800;font-size:14px;flex-basis:100%;margin-bottom:2px}' +
    '.sw button{width:28px;height:28px;border-radius:50%;border:2px solid #9ca3af;cursor:pointer;padding:0}.sw button[aria-pressed="true"]{outline:3px solid var(--d);outline-offset:2px}' +
    '.sw .none{width:auto;padding:0 10px;border-radius:999px;background:#fff;font-weight:700;font-size:13px;height:28px}' +
    '.note{font-size:13px;color:#374151;margin:8px 4px 0}.keys{margin:8px 4px 0;padding:0 18px;font-size:13.5px}.keys li{margin:3px 0}' +
    '.info{display:flex;flex-direction:column;gap:8px}.info a,.info button{display:flex;align-items:center;gap:10px;background:#f3f4f6;border:0;border-radius:12px;padding:12px;color:#15171c;font-weight:700;font-size:14px;text-decoration:none;cursor:pointer;text-align:start}.info svg{width:22px;height:22px;flex:none}' +
    '.off{font-size:13px;color:#374151;line-height:1.5;padding:4px}' +
    '.foot{background:var(--d);color:#fff;padding:9px 14px;font-size:12.5px;display:flex;align-items:center;justify-content:center;gap:6px}.foot svg{width:16px;height:16px}' +
    'button:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid #ffbf00;outline-offset:2px}' +
    '.guide{position:fixed;left:0;right:0;height:14px;top:40%;background:rgba(255,200,0,.25);border-top:3px solid #111;border-bottom:3px solid #111;pointer-events:none;z-index:2147482998}' +
    '.mk{position:fixed;left:0;right:0;background:rgba(0,0,0,.55);pointer-events:none;z-index:2147482997}.mk.t{top:0;height:35%}.mk.b{bottom:0;top:calc(35% + 120px)}' +
    '.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
    '@media (max-width:600px){.panel{left:8px!important;right:8px!important;width:auto;max-width:none;bottom:8px!important;top:8px!important;max-height:none}.grid{grid-template-columns:repeat(2,1fr)}.grid>.tile,.grid>.tile:nth-last-child(2):nth-child(3n+1),.grid>.tile:last-child:nth-child(3n+2){grid-column:auto;flex-direction:column;min-height:86px}.grid>.tile:last-child:nth-child(odd){grid-column:span 2;flex-direction:row;min-height:58px}}' +
    '@media (prefers-reduced-motion:reduce){.btn{transition:none}}';

  function stepRow(k, icon) {
    var v = S[k], max = STEPS[k].length - 1;
    var val = v === 0 ? t('normal') : (k === 'font' ? Math.round(STEPS.font[v] * 100) + '%' : '+' + v);
    return '<div class="step" role="group" aria-label="' + esc(t(k)) + '">' +
      '<button type="button" data-s="' + k + '" data-d="-1" aria-label="' + esc(t(k) + ' - ' + t('less')) + '"' + (v <= 0 ? ' disabled' : '') + '>−</button>' +
      '<div class="mid"><span class="lbl">' + ic(icon) + esc(t(k)) + '</span><span class="val" aria-live="polite">' + esc(val) + '</span></div>' +
      '<button type="button" data-s="' + k + '" data-d="1" aria-label="' + esc(t(k) + ' - ' + t('more')) + '"' + (v >= max ? ' disabled' : '') + '>+</button></div>';
  }
  function tile(key, label, icon, pressed, extra) {
    return '<button type="button" class="tile" data-t="' + key + '" aria-pressed="' + (pressed ? 'true' : 'false') + '"' + (extra || '') + '>' + ic(icon) + '<span>' + esc(t(label)) + '</span></button>';
  }
  function swatches(k) {
    var h = '<div class="sw" role="group" aria-label="' + esc(t(k)) + '"><span class="nm">' + esc(t(k)) + '</span>';
    h += '<button type="button" class="none" data-c="' + k + '" data-v="" aria-pressed="' + (!S[k]) + '">' + esc(t('nocolor')) + '</button>';
    SWATCH.forEach(function (c) { h += '<button type="button" data-c="' + k + '" data-v="' + c + '" style="background:' + c + '" aria-label="' + esc(t(k) + ' ' + c) + '" aria-pressed="' + (S[k] === c) + '"></button>'; });
    return h + '</div>';
  }
  function officerHtml() {
    var o = CFG.officer || {}, name = filled(o.name), phone = filled(o.phone), email = filled(o.email);
    if (!name && !phone && !email) return '';
    var parts = [name, phone, email].filter(Boolean).map(esc).join(' · ');
    return '<p class="off"><strong>' + esc(t('officer')) + ':</strong> ' + parts + '</p>';
  }
  function reportHref() {
    var o = CFG.officer || {}, email = filled(o.email), phone = filled(o.phone).replace(/[^\d+]/g, '');
    if (email) return 'mailto:' + encodeURIComponent(email) + '?subject=' + encodeURIComponent(t('report') + ' - ' + location.hostname);
    if (phone) return 'https://wa.me/' + phone.replace(/^\+/, '').replace(/^0/, '972') + '?text=' + encodeURIComponent(t('report') + ': ' + location.href);
    return '';
  }
  var speechOk = !!(W.speechSynthesis && W.SpeechSynthesisUtterance), fine = W.matchMedia && W.matchMedia('(pointer:fine)').matches, showKeys = false;
  function render() {
    var dir = T[lang].dir, stmt = filled(CFG.statement), rep = reportHref(), noVoice = speechOk && voices.length && !voiceFor(readLang());
    var h = '<div class="head"><div class="top">' +
      '<select class="lang" aria-label="' + esc(t('lang')) + '">' + LANGS.map(function (l) { return '<option value="' + l[0] + '"' + (l[0] === lang ? ' selected' : '') + '>' + l[1] + '</option>'; }).join('') + '</select>' +
      '<h2 id="cma-title">' + esc(t('title')) + '</h2>' +
      '<button type="button" class="x" data-a="close" aria-label="' + esc(t('close')) + '">' + ic('close') + '</button></div>' +
      '<div class="acts"><button type="button" class="act" data-a="reset">' + ic('reset') + esc(t('reset')) + '</button>' +
      (stmt ? '<a class="act" href="' + esc(stmt) + '">' + ic('doc') + esc(t('statement')) + '</a>' : '') +
      '<button type="button" class="act" data-a="hide">' + ic('eyeOff') + esc(t('hide')) + '</button></div></div>' +
      '<div class="body">' +
      '<section class="grp"><h3>' + ic('font') + esc(t('g1')) + '</h3><div class="steps">' + stepRow('font', 'font') + stepRow('word', 'word') + stepRow('letter', 'letter') + stepRow('line', 'line') + '</div>' +
      '<div class="grid">' + tile('readable', 'readable', 'readable', S.readable) + tile('headings', 'headings', 'headings', S.headings) + tile('links', 'links', 'links', S.links) + tile('align', 'align', 'align', S.align) + '</div></section>' +
      '<section class="grp"><h3>' + ic('palette') + esc(t('g2')) + '</h3><div class="grid">' +
      tile('color:dark', 'dark', 'dark', S.color === 'dark') + tile('color:light', 'light', 'light', S.color === 'light') + tile('color:high', 'high', 'high', S.color === 'high') +
      tile('color:invert', 'invert', 'invert', S.color === 'invert') + tile('sat:mono', 'mono', 'mono', S.sat === 'mono') + tile('sat:low', 'satLow', 'satLow', S.sat === 'low') + tile('sat:high', 'satHigh', 'satHigh', S.sat === 'high') +
      '</div>' + swatches('tcolor') + swatches('hcolor') + swatches('bcolor') + '</section>' +
      '<section class="grp"><h3>' + ic('keys') + esc(t('g3')) + '</h3><div class="grid">' +
      tile('guide', 'guide', 'guide', S.guide) + tile('mask', 'mask', 'mask', S.mask) +
      (speechOk ? tile('speak', 'speak', 'speak', S.speak, noVoice ? ' disabled' : '') : '') +
      tile('noimg', 'noimg', 'noimg', S.noimg) + (fine ? tile('cursor:big', 'cursor', 'cursor', S.cursor === 'big') + tile('cursor:white', 'cursorW', 'cursorW', S.cursor === 'white') : '') +
      tile('still', 'still', 'still', S.still) + tile('keys', 'keys', 'keys', S.keys) + '</div>' +
      (S.speak ? '<p class="note">' + esc(t('speakHint')) + '</p>' : '') + (noVoice ? '<p class="note">' + esc(t('noVoice')) + '</p>' : '') + '</section>' +
      '<section class="grp"><h3>' + ic('doc') + esc(t('g4')) + '</h3><div class="info">' +
      (stmt ? '<a href="' + esc(stmt) + '">' + ic('doc') + esc(t('statement')) + '</a>' : '') +
      '<button type="button" data-a="keyshelp" aria-expanded="' + showKeys + '">' + ic('keys') + esc(t('keysHelp')) + '</button>' +
      (showKeys ? '<ul class="keys">' + t('keysList').map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      (rep ? '<a href="' + esc(rep) + '" target="_blank" rel="noopener">' + ic('report') + esc(t('report')) + '</a>' : '') +
      '</div>' + officerHtml() + '</section></div>' +
      (CFG.credit !== false ? '<div class="foot">' + ic('person') + esc(t('credit')) + '</div>' : '');
    panel.setAttribute('dir', dir);
    panel.setAttribute('lang', lang);
    panel.innerHTML = h;
  }
  function rerender() {
    var a = sr.activeElement, key = a && (a.getAttribute('data-t') || a.getAttribute('data-a') || (a.getAttribute('data-s') ? a.getAttribute('data-s') + a.getAttribute('data-d') : '') || (a.getAttribute('data-c') ? a.getAttribute('data-c') + a.getAttribute('data-v') : '') || (a.classList.contains('lang') ? 'lang' : ''));
    var top = (panel.querySelector('.body') || {}).scrollTop || 0;
    render();
    var b = panel.querySelector('.body'); if (b) b.scrollTop = top;
    if (!key) return;
    var all = panel.querySelectorAll('button,select,a');
    for (var i = 0; i < all.length; i++) {
      var e = all[i], k = e.getAttribute('data-t') || e.getAttribute('data-a') || (e.getAttribute('data-s') ? e.getAttribute('data-s') + e.getAttribute('data-d') : '') || (e.getAttribute('data-c') ? e.getAttribute('data-c') + e.getAttribute('data-v') : '') || (e.classList.contains('lang') ? 'lang' : '');
      if (k === key) { (e.disabled ? (panel.querySelector('.x')) : e).focus(); return; }
    }
  }
  function say(msg) { live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 30); }

  function place() {
    var side = CFG.side === 'right' ? 'right' : 'left', other = side === 'left' ? 'right' : 'left', b = 20;
    var av = CFG.avoid && doc.querySelector(CFG.avoid);
    if (av) {
      var cs = getComputedStyle(av), r = av.getBoundingClientRect();
      if (cs.display !== 'none' && cs.visibility !== 'hidden' && /fixed|sticky/.test(cs.position) && r.height && r.top > innerHeight / 2) b = Math.max(b, Math.ceil(innerHeight - r.top) + 12);
    }
    btn.style[side] = '16px'; btn.style[other] = 'auto'; btn.style.bottom = 'calc(' + b + 'px + env(safe-area-inset-bottom, 0px))';
    panel.style[side] = '16px'; panel.style[other] = 'auto'; panel.style.bottom = (b + 66) + 'px'; panel.style.top = 'auto';
  }
  function open(v, keepFocus) {
    isOpen = v; panel.hidden = !v; btn.setAttribute('aria-expanded', v ? 'true' : 'false');
    if (v) { render(); var x = panel.querySelector('.x'); if (x) x.focus(); }
    else if (!keepFocus) btn.focus();
  }
  function setHidden(v) {
    host.style.display = v ? 'none' : '';
    try { if (v) sessionStorage.setItem(HIDE, '1'); else sessionStorage.removeItem(HIDE); } catch (e) { /* */ }
  }

  function onClick(e) {
    var el = e.target.closest('button,a,select');
    if (!el || !panel.contains(el)) return;
    var a = el.getAttribute('data-a'), tk = el.getAttribute('data-t'), sk = el.getAttribute('data-s'), ck = el.getAttribute('data-c');
    if (a === 'close') return open(false);
    if (a === 'reset') { S = clone(BLANK); save(); applyPage(); rerender(); return say(t('resetDone')); }
    if (a === 'hide') { open(false, true); setHidden(true); return; }
    if (a === 'keyshelp') { showKeys = !showKeys; return rerender(); }
    if (sk) { var n = S[sk] + (+el.getAttribute('data-d')); if (n < 0 || n >= STEPS[sk].length) return; S[sk] = n; save(); applyPage(); return rerender(); }
    if (ck) { S[ck] = el.getAttribute('data-v') || ''; save(); applyPage(); return rerender(); }
    if (tk) {
      var p = tk.split(':'), on;
      if (p.length === 2) { S[p[0]] = S[p[0]] === p[1] ? '' : p[1]; on = S[p[0]] === p[1]; }
      else { S[tk] = !S[tk]; on = S[tk]; }
      if (tk === 'guide' && S.guide) S.mask = false; if (tk === 'mask' && S.mask) S.guide = false;
      save(); applyPage(); rerender();
      say(el.textContent.trim() + ' - ' + t(on ? 'on' : 'off'));
    }
  }

  function init() {
    if (doc.getElementById('cm-a11y')) return;
    pageStyle = doc.createElement('style'); pageStyle.id = 'cm-a11y-page'; (doc.head || root).appendChild(pageStyle);
    host = doc.createElement('div'); host.id = 'cm-a11y';
    host.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;z-index:2147483000;overflow:visible';
    doc.body.insertBefore(host, doc.body.firstChild);
    sr = host.attachShadow({ mode: 'open' });
    sr.innerHTML = '<style>' + CSS + '</style>' +
      '<button type="button" class="btn" aria-haspopup="dialog" aria-expanded="false" aria-controls="cma-panel">' + ic('person') + '<span class="sr"></span></button>' +
      '<div class="panel" id="cma-panel" role="dialog" aria-modal="false" aria-labelledby="cma-title" hidden></div>' +
      '<div class="guide" hidden></div><div class="mk t" hidden></div><div class="mk b" hidden></div><div class="sr" aria-live="polite"></div>';
    sr.host.style.setProperty('--b', rgb(cBtn)); sr.host.style.setProperty('--d', rgb(cDark)); sr.host.style.setProperty('--t', rgb(cTint));
    btn = sr.querySelector('.btn'); panel = sr.querySelector('.panel'); guideEl = sr.querySelector('.guide'); maskTop = sr.querySelector('.mk.t'); maskBot = sr.querySelector('.mk.b'); live = sr.querySelectorAll('.sr')[1];
    btn.setAttribute('aria-label', t('open')); btn.querySelector('.sr').textContent = t('open');
    btn.addEventListener('click', function () { open(!isOpen); });
    panel.addEventListener('click', onClick);
    panel.addEventListener('change', function (e) {
      if (e.target.classList.contains('lang')) { lang = e.target.value; save(); btn.setAttribute('aria-label', t('open')); btn.querySelector('.sr').textContent = t('open'); rerender(); }
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) { e.preventDefault(); open(false); }
      if (e.altKey && (e.code === 'KeyA')) { e.preventDefault(); setHidden(false); open(!isOpen); }
    });
    // סרגל ומסכת קריאה עוקבים אחרי העכבר / האצבע
    var follow = function (y) { guideEl.style.top = (y - 7) + 'px'; maskTop.style.height = Math.max(0, y - 60) + 'px'; maskBot.style.top = (y + 60) + 'px'; };
    doc.addEventListener('mousemove', function (e) { if (S.guide || S.mask) follow(e.clientY); }, { passive: true });
    doc.addEventListener('touchmove', function (e) { if ((S.guide || S.mask) && e.touches[0]) follow(e.touches[0].clientY); }, { passive: true });
    // הקראה: לחיצה על טקסט או מעבר במקלדת
    doc.addEventListener('click', function (e) { if (S.speak && !inWidget(e)) speak(textOf(e.target)); }, true);
    var kbd = false;
    doc.addEventListener('keydown', function (e) { if (e.key === 'Tab') kbd = true; }, true);
    doc.addEventListener('pointerdown', function () { kbd = false; }, true);
    doc.addEventListener('focusin', function (e) { if (S.speak && kbd && !inWidget(e)) speak(textOf(e.target)); });
    if (speechOk) { var lv = function () { voices = W.speechSynthesis.getVoices() || []; if (isOpen) rerender(); }; lv(); W.speechSynthesis.addEventListener && W.speechSynthesis.addEventListener('voiceschanged', lv); }
    place();
    W.addEventListener('resize', place);
    setTimeout(place, 800);
    try { if (sessionStorage.getItem(HIDE)) host.style.display = 'none'; } catch (e) { /* */ }
    applyPage();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})();
