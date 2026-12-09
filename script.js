/* KazStroySnab INVEST — script.js
   Каталог: data/catalog.json · Партнёры: data/partners.json · События: data/events.json */
(() => {
'use strict';

const WA = '77051014700';
const TG = 'adil737';
/* Email компании для копии заявок из формы. Если оставить пустым — отправка на почту выключена.
   Укажите адрес, например 'info@example.kz'. Отправка идёт через сервис FormSubmit (при первой заявке он пришлёт на этот адрес письмо с просьбой подтвердить). */
const EMAIL_TO = 'info@kazstroysnab.kz';
const LS_KEY = 'ksi_lang';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- i18n ---------- */
const I18N = {
ru: {
 skip:'Перейти к содержимому',
 'msg.mail':'Отправить на почту','msg.mailhint':'Заявка из формы также будет отправлена копией на почту компании.','msg.mailok':'Заявка отправлена на почту','msg.mailfail':'Не удалось отправить на почту — воспользуйтесь мессенджером',
 'nav.about':'О компании','nav.catalog':'Каталог','nav.solutions':'Отсрочка/финансирование','nav.partners':'Партнёры','nav.projects':'Проекты','nav.contacts':'Контакты',
 'cta.apply':'Оставить заявку','cta.catalog':'Каталог материалов',
 'hero.eyebrow':'KazStroySnab INVEST · Алматы',
 'hero.title':'Генеральное снабжение строительных объектов',
 'hero.lead':'Полный цикл поставок строительных и инертных материалов для девелоперов, подрядчиков и промышленных объектов.',
 'adv.1':'Комплексные поставки','adv.2':'Отсрочка платежа','adv.3':'Прямые поставки от производителей','adv.4':'Логистика по всему Казахстану','adv.5':'Более 50 категорий материалов',
 'st.1':'заводов / производителей','st.2':'регионов Казахстана','st.3':'наименований в каталоге','st.4':'поддержка клиентов',
 'cat.title':'Каталог материалов','cat.sub':'Выберите категорию или воспользуйтесь поиском по названию материала',
 'cat.ph':'Поиск: цемент, щебень, бетон…','cat.cats':'Категории','cat.all':'Все категории','cat.none':'Ничего не найдено','cat.none.cta':'Не нашли? Оставьте заявку',
 'cat.price':'Уточнить цену','cat.pricetxt':'Цена: уточнить','cat.found':'Найдено позиций: ','cat.shown':'Позиций: ','cat.sub.all':'Все',
 'cat.incomplete':'Список этой категории требует уточнения — перечень будет дополнен.',
 'cat.noimg':'Фото будет добавлено',
 'about.sub':'Стратегический партнёр в сфере снабжения строительных объектов',
 'about.desc':'Обеспечиваем строительные и промышленные объекты полным спектром материалов, оборудования и решений — от подбора до поставки на объект.',
 'ab.1':'года на рынке','ab.2':'заводов / производителей','ab.3':'регионов','ab.4':'наименований',
 'mis.t':'Наша миссия','mis.d':'Надёжное снабжение ключевых строительных проектов Казахстана.',
 'val.t':'Наши ценности','val.d':'Надёжность, партнёрство, эффективность, развитие.',
 'goal.t':'Наша цель','goal.d':'Стать №1 в сфере генерального снабжения в Казахстане.',
 'sol.title':'Отсрочка платежа и финансирование поставок','sol.sub':'Гибкие финансовые инструменты для реализации ваших строительных проектов',
 'sol.1.t':'Отсрочка платежа','sol.1.d':'Поставка материалов сейчас — оплата после сдачи объекта.',
 'sol.2.t':'Факторинг','sol.2.d':'Финансирование поставок через партнёрские факторинговые компании.',
 'sol.3.t':'Гибкие условия','sol.3.d':'Индивидуальные условия, лимиты и финансовые решения под ваш проект.',
 'sol.note':'Условия отсрочки и финансирования определяются индивидуально и согласовываются по каждому проекту.',
 'how.title':'Как это работает?',
 'how.1.t':'Смета / заявка','how.1.d':'Изучим смету и спецификацию, подберём заводы и производителей и сформируем индивидуальную матрицу с ценами и условиями.',
 'how.2.t':'Стратегия / план','how.2.d':'Согласуем с вами стратегию и план поставок до конца строительства исходя из бюджета.',
 'how.3.t':'Поставка','how.3.d':'Организуем весь цикл поставки: от закупа до логистики и разгрузки на объекте.',
 'how.4.t':'Оплата','how.4.d':'Расчёт по согласованным условиям.',
 'how.cta':'Получить консультацию',
 'par.title':'Наши партнёры','par.sub':'Производители и поставщики, с которыми мы работаем','par.slot':'Логотип партнёра','par.more':'и ещё 39+ партнёров',
 'life.title':'Жизнь компании','life.intro':'Мы верим, что устойчивый бизнес — это не только развитие и результаты, но и вклад в общество. KazStroySnab регулярно поддерживает социальные инициативы и благотворительные проекты в Казахстане.','life.more':'Подробнее','cat.photo':'Фото: Wikimedia Commons','life.all':'Все события','life.team':'Команда','life.projects':'Проекты','life.charity':'Благотворительность','life.empty':'Материалы в этом разделе скоро появятся.',
 'con.title':'Контакты','con.phone':'Телефон','con.email':'Эл. почта','con.city':'Город','con.cityv':'Алматы','con.hours':'График работы','con.h1':'Пн–Пт: 09:00–18:00','con.h2':'Сб–Вс: по договорённости',
 'form.title':'Оставьте заявку','form.name':'Ваше имя','form.company':'Компания','form.phone':'Телефон','form.msg':'Сообщение','form.submit':'Отправить заявку',
 'form.hint':'После нажатия вы выберете WhatsApp или Telegram — сообщение откроется уже заполненным. Ничего не отправляется без вашего действия.',
 'err.name':'Укажите ваше имя','err.phone':'Укажите корректный номер телефона',
 'msg.title':'Выберите способ связи','msg.sub':'Сообщение подготовлено заранее — вам останется нажать «Отправить».','msg.copy':'Скопировать текст','msg.copied':'Текст скопирован',
 'msg.tghint':'Текст скопирован. Если Telegram не подставил его автоматически — вставьте в чат.',
 'alt.site':'Современная строительная площадка','alt.office':'Здание компании KazStroySnab INVEST','alt.photo':'Фотография',
 t_general:'Здравствуйте! Меня интересуют услуги компании KazStroySnab INVEST. Хотелось бы получить консультацию по условиям сотрудничества и поставкам материалов.',
 t_price:(n,c)=>`Здравствуйте! Пишу с сайта KazStroySnab INVEST. Хотел(а) бы уточнить цену на «${n}» (категория: ${c}) и условия поставки. Подскажите, пожалуйста.`,
 t_finance:'Здравствуйте! Меня интересуют условия отсрочки платежа и финансирования поставок для строительного проекта. Хотелось бы получить подробную консультацию.',
 t_form:(f)=>`Здравствуйте! Оставляю заявку на сайте KazStroySnab INVEST.\nИмя: ${f.name}\nКомпания: ${f.company||'—'}\nТелефон: ${f.phone}\nСообщение: ${f.message||'—'}`,
 title:'KazStroySnab INVEST — генеральное снабжение строительных объектов',
 desc:'KazStroySnab INVEST — полный цикл поставок строительных и инертных материалов для девелоперов, подрядчиков и промышленных объектов Казахстана. Отсрочка платежа и финансирование поставок.'
},
kk: {
 skip:'Негізгі мазмұнға өту',
 'msg.mail':'Поштаға жіберу','msg.mailhint':'Формадағы өтінімнің көшірмесі компанияның поштасына да жіберіледі.','msg.mailok':'Өтінім поштаға жіберілді','msg.mailfail':'Поштаға жіберу мүмкін болмады — мессенджерді пайдаланыңыз',
 'nav.about':'Компания туралы','nav.catalog':'Каталог','nav.solutions':'Кейінге қалдыру/қаржыландыру','nav.partners':'Серіктестер','nav.projects':'Жобалар','nav.contacts':'Байланыс',
 'cta.apply':'Өтінім қалдыру','cta.catalog':'Материалдар каталогы',
 'hero.eyebrow':'KazStroySnab INVEST · Алматы',
 'hero.title':'Құрылыс объектілерін жалпы жабдықтау',
 'hero.lead':'Девелоперлерге, мердігерлерге және өнеркәсіптік объектілерге арналған құрылыс және инертті материалдарды жеткізудің толық циклі.',
 'adv.1':'Кешенді жеткізілімдер','adv.2':'Төлемді кейінге қалдыру','adv.3':'Өндірушілерден тікелей жеткізу','adv.4':'Бүкіл Қазақстан бойынша логистика','adv.5':'50-ден астам материал санаты',
 'st.1':'зауыттар / өндірушілер','st.2':'Қазақстан өңірі','st.3':'каталогтағы атау','st.4':'клиенттерді қолдау',
 'cat.title':'Материалдар каталогы','cat.sub':'Санатты таңдаңыз немесе материал атауы бойынша іздеңіз',
 'cat.ph':'Іздеу: цемент, қиыршық тас, бетон…','cat.cats':'Санаттар','cat.all':'Барлық санаттар','cat.none':'Ештеңе табылмады','cat.none.cta':'Таппадыңыз ба? Өтінім қалдырыңыз',
 'cat.price':'Бағасын нақтылау','cat.pricetxt':'Бағасы: нақтылаңыз','cat.found':'Табылған позициялар: ','cat.shown':'Позициялар: ','cat.sub.all':'Барлығы',
 'cat.incomplete':'Бұл санаттың тізімі нақтылауды қажет етеді — тізім толықтырылады.',
 'cat.noimg':'Фото қосылады',
 'about.sub':'Құрылыс объектілерін жабдықтау саласындағы стратегиялық серіктес',
 'about.desc':'Құрылыс және өнеркәсіптік объектілерді материалдардың, жабдықтардың және шешімдердің толық спектрімен қамтамасыз етеміз — таңдаудан объектіге жеткізуге дейін.',
 'ab.1':'жыл нарықта','ab.2':'зауыттар / өндірушілер','ab.3':'өңір','ab.4':'атау',
 'mis.t':'Біздің миссиямыз','mis.d':'Қазақстанның негізгі құрылыс жобаларын сенімді жабдықтау.',
 'val.t':'Біздің құндылықтарымыз','val.d':'Сенімділік, серіктестік, тиімділік, даму.',
 'goal.t':'Біздің мақсатымыз','goal.d':'Қазақстанда жалпы жабдықтау саласында №1 болу.',
 'sol.title':'Төлемді кейінге қалдыру және жеткізілімдерді қаржыландыру','sol.sub':'Құрылыс жобаларыңызды іске асыруға арналған икемді қаржы құралдары',
 'sol.1.t':'Төлемді кейінге қалдыру','sol.1.d':'Материалдар қазір жеткізіледі — төлем объект тапсырылғаннан кейін.',
 'sol.2.t':'Факторинг','sol.2.d':'Жеткізілімдерді серіктес факторингтік компаниялар арқылы қаржыландыру.',
 'sol.3.t':'Икемді шарттар','sol.3.d':'Жобаңызға арналған жеке шарттар, лимиттер және қаржылық шешімдер.',
 'sol.note':'Төлемді кейінге қалдыру және қаржыландыру шарттары жеке белгіленеді және әр жоба бойынша келісіледі.',
 'how.title':'Бұл қалай жұмыс істейді?',
 'how.1.t':'Смета / өтінім','how.1.d':'Сметаны мен спецификацияны зерттейміз, зауыттар мен өндірушілерді таңдап, бағалар мен шарттары бар жеке матрица қалыптастырамыз.',
 'how.2.t':'Стратегия / жоспар','how.2.d':'Құрылыс аяқталғанға дейінгі жеткізу стратегиясын мен жоспарын бюджетіңізге сай сізбен келісеміз.',
 'how.3.t':'Жеткізу','how.3.d':'Жеткізудің бүкіл циклін ұйымдастырамыз: сатып алудан бастап логистикаға және объектіде түсіруге дейін.',
 'how.4.t':'Төлем','how.4.d':'Келісілген шарттар бойынша есеп айырысу.',
 'how.cta':'Кеңес алу',
 'par.title':'Біздің серіктестер','par.sub':'Біз бірге жұмыс істейтін өндірушілер мен жеткізушілер','par.slot':'Серіктес логотипі','par.more':'және тағы 39+ серіктес',
 'life.title':'Компания өмірі','life.intro':'Біз тұрақты бизнес — тек даму мен нәтиже ғана емес, қоғамға қосқан үлес те деп сенеміз. KazStroySnab Қазақстандағы әлеуметтік бастамалар мен қайырымдылық жобаларын тұрақты қолдайды.','life.more':'Толығырақ','cat.photo':'Фото: Wikimedia Commons','life.all':'Барлық оқиғалар','life.team':'Команда','life.projects':'Жобалар','life.charity':'Қайырымдылық','life.empty':'Бұл бөлімнің материалдары жақында қосылады.',
 'con.title':'Байланыс','con.phone':'Телефон','con.email':'Эл. пошта','con.city':'Қала','con.cityv':'Алматы','con.hours':'Жұмыс кестесі','con.h1':'Дс–Жм: 09:00–18:00','con.h2':'Сб–Жс: келісім бойынша',
 'form.title':'Өтінім қалдырыңыз','form.name':'Атыңыз','form.company':'Компания','form.phone':'Телефон','form.msg':'Хабарлама','form.submit':'Өтінімді жіберу',
 'form.hint':'Басқаннан кейін WhatsApp немесе Telegram таңдайсыз — хабарлама толтырылған күйде ашылады. Сіздің әрекетіңізсіз ештеңе жіберілмейді.',
 'err.name':'Атыңызды көрсетіңіз','err.phone':'Телефон нөмірін дұрыс көрсетіңіз',
 'msg.title':'Байланыс тәсілін таңдаңыз','msg.sub':'Хабарлама алдын ала дайындалған — «Жіберу» түймесін басу жеткілікті.','msg.copy':'Мәтінді көшіру','msg.copied':'Мәтін көшірілді',
 'msg.tghint':'Мәтін көшірілді. Telegram автоматты түрде қоймаса — чатқа қойыңыз.',
 'alt.site':'Заманауи құрылыс алаңы','alt.office':'KazStroySnab INVEST компаниясының ғимараты','alt.photo':'Фотосурет',
 t_general:'Сәлеметсіз бе! Мені KazStroySnab INVEST компаниясының қызметтері қызықтырады. Ынтымақтастық шарттары мен материалдар жеткізілімдері бойынша кеңес алғым келеді.',
 t_price:(n,c)=>`Сәлеметсіз бе! KazStroySnab INVEST сайтынан жазып отырмын. «${n}» (санаты: ${c}) бағасын және жеткізу шарттарын нақтылағым келеді. Көмектесіңізші.`,
 t_finance:'Сәлеметсіз бе! Мені құрылыс жобасына арналған төлемді кейінге қалдыру және жеткізілімдерді қаржыландыру шарттары қызықтырады. Толық кеңес алғым келеді.',
 t_form:(f)=>`Сәлеметсіз бе! KazStroySnab INVEST сайтында өтінім қалдырамын.\nАты: ${f.name}\nКомпания: ${f.company||'—'}\nТелефон: ${f.phone}\nХабарлама: ${f.message||'—'}`,
 title:'KazStroySnab INVEST — құрылыс объектілерін жалпы жабдықтау',
 desc:'KazStroySnab INVEST — девелоперлерге, мердігерлерге және өнеркәсіптік объектілерге арналған құрылыс және инертті материалдарды жеткізудің толық циклі. Төлемді кейінге қалдыру және қаржыландыру.'
}
};

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lang = 'ru';
const t = (k) => (I18N[lang][k] ?? I18N.ru[k] ?? k);
const norm = (s) => String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/ә/g,'а').replace(/ғ/g,'г').replace(/қ/g,'к').replace(/ң/g,'н').replace(/ө/g,'о').replace(/ұ|ү/g,'у').replace(/һ/g,'х').replace(/і/g,'и');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const loc = (o) => (o && typeof o === 'object') ? (o[lang] || o.ru || '') : (o || '');
const toast = (m) => { const el = $('#toast'); el.textContent = m; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2600); };

/* ---------- language ---------- */
function applyLang() {
  document.documentElement.lang = lang === 'kk' ? 'kk' : 'ru';
  document.title = t('title');
  $('meta[name="description"]').setAttribute('content', t('desc'));
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  $$('[data-i18n-alt]').forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  $$('[data-set-lang]').forEach((b) => b.classList.toggle('is-active', b.dataset.setLang === lang && !b.closest('.lang-modal')));
  $$('.err').forEach((e) => { if (e.textContent) e.textContent = t('err.' + e.dataset.err); });
  renderCatalog(); renderPartners(); renderLife();
}
function setLang(l, remember = true) {
  lang = l;
  if (remember) { try { localStorage.setItem(LS_KEY, l); } catch (e) {} }
  applyLang();
  closeModal($('#langModal'));
}

/* ---------- modals ---------- */
let lastFocus = null;
function openModal(m) { lastFocus = document.activeElement; m.hidden = false; document.body.style.overflow = 'hidden'; const f = $('button,a', m); f && f.focus({ preventScroll: true }); }
function closeModal(m) { if (!m || m.hidden) return; m.hidden = true; if (!$$('.modal').some((x) => !x.hidden)) document.body.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { $$('.modal').forEach((m) => { if (m.id !== 'langModal') closeModal(m); }); closeMenu(); } });
$$('.modal').forEach((m) => m.addEventListener('click', (e) => { if ((e.target === m && m.id !== 'langModal') || e.target.closest('[data-close]')) closeModal(m); }));

/* ---------- messengers ---------- */
let currentText = ''; let currentForm = null; let mailSent = false;
function openMessenger(text, formData = null) {
  currentText = text; currentForm = formData; mailSent = false;
  const mail = !!(EMAIL_TO && formData);
  $('#goMail').hidden = !EMAIL_TO; $('#mailHint').hidden = !mail;
  $('#msgPreview').textContent = text;
  $('#tgHint').hidden = true;
  openModal($('#msgModal'));
}
async function sendEmail() {
  if (!EMAIL_TO || !currentForm || mailSent) return;
  mailSent = true;
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(EMAIL_TO), {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: 'Заявка с сайта KazStroySnab INVEST', _template: 'table', _captcha: 'false',
        Имя: currentForm.name, Компания: currentForm.company || '—', Телефон: currentForm.phone, Сообщение: currentForm.message || '—' })
    });
    if (!r.ok) throw new Error(r.status);
    toast(t('msg.mailok'));
  } catch (e) { mailSent = false; toast(t('msg.mailfail')); }
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} ta.remove(); return ok;
  }
}
$('#goWa').addEventListener('click', () => { sendEmail(); window.open(`https://wa.me/${WA}?text=${encodeURIComponent(currentText)}`, '_blank', 'noopener'); });
$('#goTg').addEventListener('click', () => { sendEmail();
  copyText(currentText); $('#tgHint').hidden = false;
  window.open(`https://t.me/${TG}?text=${encodeURIComponent(currentText)}`, '_blank', 'noopener');
});
$('#goMail').addEventListener('click', () => {
  if (currentForm) return sendEmail();
  window.location.href = `mailto:${EMAIL_TO}?subject=${encodeURIComponent('Запрос с сайта KazStroySnab INVEST')}&body=${encodeURIComponent(currentText)}`;
});
$('#copyMsg').addEventListener('click', async () => { (await copyText(currentText)) && toast(t('msg.copied')); });
$$('[data-open-general]').forEach((b) => b.addEventListener('click', () => { closeMenu(); openMessenger(t('t_general')); }));
$$('[data-open-finance]').forEach((b) => b.addEventListener('click', () => openMessenger(t('t_finance'))));
$$('[data-set-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.setLang)));

/* ---------- mobile menu ---------- */
const burger = $('#burger'), nav = $('#nav');
function closeMenu() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); if (!$$('.modal').some((x) => !x.hidden)) document.body.style.overflow = ''; }
burger.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : '';
});
$$('#nav a').forEach((a) => a.addEventListener('click', closeMenu));
window.matchMedia('(min-width:961px)').addEventListener('change', closeMenu);

/* ---------- catalog ---------- */
let CATALOG = [];
let state = { cat: 'all', sub: 'all', q: '' };
const gridEl = $('#catGrid');

async function loadCatalog() {
  try {
    const j = (window.SITE_DATA && window.SITE_DATA.catalog) || await (await fetch('data/catalog.json')).json();
    CATALOG = j.categories.map((c) => ({
      ...c,
      items: c.items.map((it) => ({ ...it, catId: c.id,
        hay: norm([loc(it.name), it.name.ru, it.name.kk, (it.keywords || []).join(' '), it.sub || '', c.name.ru, c.name.kk].join(' ')) }))
    }));
    renderCatalog();
  } catch (e) {
    gridEl.innerHTML = '<p class="muted">Не удалось загрузить каталог. Проверьте, что файл data.js (или папка data/) загружен рядом с index.html.</p>';
  }
}
function terms() { return norm(state.q).split(/\s+/).filter(Boolean); }
function matches(it, ts) { return ts.every((w) => it.hay.includes(w)); }
function highlight(text, ts) {
  if (!ts.length) return esc(text);
  const n = norm(text); const ranges = [];
  ts.forEach((w) => { let i = n.indexOf(w); while (i > -1) { ranges.push([i, i + w.length]); i = n.indexOf(w, i + w.length); } });
  if (!ranges.length) return esc(text);
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [ranges[0].slice()];
  ranges.slice(1).forEach((r) => { const l = merged[merged.length - 1]; if (r[0] <= l[1]) l[1] = Math.max(l[1], r[1]); else merged.push(r.slice()); });
  let out = '', p = 0;
  merged.forEach(([a, b]) => { out += esc(text.slice(p, a)) + '<mark>' + esc(text.slice(a, b)) + '</mark>'; p = b; });
  return out + esc(text.slice(p));
}
function renderCatalog() {
  if (!CATALOG.length) return;
  const ts = terms();
  const counts = {}; let total = 0;
  CATALOG.forEach((c) => { counts[c.id] = c.items.filter((i) => matches(i, ts)).length; total += counts[c.id]; });

  // sidebar + select
  const list = $('#catList'); const sel = $('#catSelect');
  const rows = [{ id: 'all', label: t('cat.all'), n: total }, ...CATALOG.map((c) => ({ id: c.id, label: loc(c.name), n: counts[c.id] }))];
  list.innerHTML = rows.map((r) => `<button type="button" data-cat="${r.id}" class="${state.cat === r.id ? 'is-active' : ''}"><span>${esc(r.label)}</span><span class="n">${r.n}</span></button>`).join('');
  sel.innerHTML = rows.map((r) => `<option value="${r.id}" ${state.cat === r.id ? 'selected' : ''}>${esc(r.label)} (${r.n})</option>`).join('');

  // subcategories (only when items define "sub")
  const subs = state.cat === 'all' ? [] : [...new Set(CATALOG.find((c) => c.id === state.cat).items.map((i) => i.sub).filter(Boolean))];
  $('#subChips').innerHTML = subs.length ? [t('cat.sub.all'), ...subs].map((s, i) => `<button type="button" data-sub="${i ? esc(s) : 'all'}" class="${(i ? s : 'all') === state.sub ? 'is-active' : ''}">${esc(s)}</button>`).join('') : '';

  // items
  let items = [];
  CATALOG.forEach((c) => { if (state.cat === 'all' || state.cat === c.id) items.push(...c.items.filter((i) => matches(i, ts) && (state.sub === 'all' || i.sub === state.sub))); });

  const incomplete = state.cat !== 'all' && CATALOG.find((c) => c.id === state.cat)?.incomplete;
  $('#catInfo').innerHTML = (incomplete ? `<span class="incomplete" style="display:block">${esc(t('cat.incomplete'))}</span>` : '') + esc((ts.length ? t('cat.found') : t('cat.shown')) + items.length);
  $('#catEmpty').hidden = items.length > 0;

  const catById = Object.fromEntries(CATALOG.map((c) => [c.id, c]));
  renderTiles(counts, ts);
  gridEl.innerHTML = items.map((it, idx) => {
    const c = catById[it.catId]; const img = it.image;
    const imgHtml = img ? `<div class="pcard__img"><img src="${esc(img)}" alt="${esc(loc(it.name))}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.closest('.pcard').classList.add('pcard--noimg');this.closest('.pcard__img').remove()"></div>` : '';
    const d = loc(it.desc);
    return `<article class="pcard${img ? '' : ' pcard--noimg'}" style="animation-delay:${Math.min(idx, 12) * 35}ms">
      ${imgHtml}
      <div class="pcard__body"><span class="pcard__cat">${esc(loc(c.name))}</span>
      <h3>${highlight(loc(it.name), ts)}</h3>${d ? `<p>${esc(d)}</p>` : ''}
      <div class="pcard__price">${esc(t('cat.pricetxt'))}</div>
      <button class="btn btn--primary btn--sm" type="button" data-price="${esc(it.id)}">${esc(t('cat.price'))}</button></div></article>`;
  }).join('');
}
$('#catTiles').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) { state.cat = b.dataset.cat; state.sub = 'all'; renderCatalog(); $('#catalog .catalog__body').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); } });
$('#catList').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) { state.cat = b.dataset.cat; state.sub = 'all'; renderCatalog(); } });
$('#catSelect').addEventListener('change', (e) => { state.cat = e.target.value; state.sub = 'all'; renderCatalog(); });
$('#subChips').addEventListener('click', (e) => { const b = e.target.closest('[data-sub]'); if (b) { state.sub = b.dataset.sub; renderCatalog(); } });
const searchEl = $('#catSearch'), clearEl = $('#catClear');
let st; searchEl.addEventListener('input', () => { clearTimeout(st); st = setTimeout(() => { state.q = searchEl.value; clearEl.hidden = !state.q; renderCatalog(); }, 120); });
clearEl.addEventListener('click', () => { searchEl.value = ''; state.q = ''; clearEl.hidden = true; renderCatalog(); searchEl.focus(); });
gridEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-price]'); if (!b) return;
  const it = CATALOG.flatMap((c) => c.items).find((i) => i.id === b.dataset.price);
  const c = CATALOG.find((x) => x.id === it.catId);
  openMessenger(I18N[lang].t_price(loc(it.name), loc(c.name)));
});


function renderTiles(counts, ts) {
  const box = $('#catTiles'); const show = state.cat === 'all' && !ts.length;
  box.hidden = !show;
  if (!show) { box.innerHTML = ''; return; }
  box.innerHTML = CATALOG.map((c) => `<button type="button" class="ctile${c.image ? '' : ' ctile--noimg'}" data-cat="${esc(c.id)}">${c.image ? `<div class="ctile__img"><img src="${esc(c.image)}" alt="${esc(loc(c.name))}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('.ctile').classList.add('ctile--noimg');this.closest('.ctile__img').remove()"></div>` : ''}<div class="ctile__body"><b>${esc(loc(c.name))}</b><span>${counts[c.id]}</span></div></button>`).join('');
}

/* ---------- partners ---------- */
let PARTNERS = [];
function renderPartners() {
  const g = $('#partnersGrid');
  g.innerHTML = PARTNERS.length
    ? PARTNERS.map((p) => `<div class="plogo"><img src="${esc(p.logo)}" alt="${esc(p.name)}" loading="lazy"></div>`).join('')
    : Array.from({ length: 6 }, () => `<div class="plogo plogo--empty">${esc(t('par.slot'))}</div>`).join('');
}
(window.SITE_DATA && window.SITE_DATA.partners ? Promise.resolve(window.SITE_DATA.partners) : fetch('data/partners.json').then((r) => r.json())).then((j) => { PARTNERS = j.partners || []; renderPartners(); }).catch(() => {});

/* ---------- life ---------- */
let EVENTS = []; let lifeCat = 'all';
function renderLife() {
  const list = EVENTS.filter((e) => lifeCat === 'all' || e.category === lifeCat);
  $('#lifeEmpty').hidden = list.length > 0;
  const feats = list.filter((e) => e.featured), rest = list.filter((e) => !e.featured);
  const feat = (e) => { const title = loc(e.title); return `<article class="feature">
      <div class="feature__text"><span class="chip">${esc(loc(e.date))}</span><h3>${esc(title)}</h3><p>${esc(loc(e.desc))}</p>
      <button class="btn btn--ghost-dark" type="button" data-img="${esc(e.image)}" data-alt="${esc(title)}">${esc(t('life.more'))} <span aria-hidden="true">→</span></button></div>
      <button class="feature__img" type="button" data-img="${esc(e.image)}" data-alt="${esc(title)}" aria-label="${esc(title)}"><img src="${esc(e.image)}" alt="${esc(title)}" loading="lazy" decoding="async"></button></article>`; };
  const card = (e, i) => { const title = loc(e.title) || t('life.' + e.category); const d = loc(e.desc);
    return `<button type="button" class="gcard" style="animation-delay:${i * 80}ms" data-img="${esc(e.image)}" data-alt="${esc(title)}">
      <div class="gcard__img"><img src="${esc(e.image)}" alt="${esc(title)}" loading="lazy" decoding="async"></div>
      <div class="gcard__body"><small>${esc(t('life.' + e.category))}${loc(e.date) ? ' · ' + esc(loc(e.date)) : ''}</small>${loc(e.title) ? `<h4>${esc(loc(e.title))}</h4>` : ''}${d ? `<p>${esc(d)}</p>` : ''}</div></button>`; };
  $('#lifeGrid').className = 'lifewrap';
  $('#lifeGrid').innerHTML = feats.map(feat).join('') + (rest.length ? `<div class="gallery">${rest.map(card).join('')}</div>` : '');
}
(window.SITE_DATA && window.SITE_DATA.events ? Promise.resolve(window.SITE_DATA.events) : fetch('data/events.json').then((r) => r.json())).then((j) => { EVENTS = j.events || []; renderLife(); }).catch(() => {});
$('#lifeTabs').addEventListener('click', (e) => {
  const b = e.target.closest('.tab'); if (!b) return;
  lifeCat = b.dataset.cat;
  $$('.tab').forEach((x) => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', String(on)); });
  renderLife();
});
$('#lifeGrid').addEventListener('click', (e) => {
  const b = e.target.closest('[data-img]'); if (!b) return;
  const im = $('#lbImg'); im.src = b.dataset.img; im.alt = b.dataset.alt; openModal($('#lightbox'));
});

/* ---------- form ---------- */
const form = $('#leadForm');
function validate() {
  let ok = true;
  const name = form.name.value.trim(); const digits = form.phone.value.replace(/\D/g, '');
  const rules = { name: name.length >= 2, phone: digits.length >= 10 && digits.length <= 15 };
  Object.entries(rules).forEach(([k, v]) => {
    const wrap = form[k].closest('label'); wrap.classList.toggle('has-err', !v);
    $(`[data-err="${k}"]`, wrap).textContent = v ? '' : t('err.' + k);
    if (!v) ok = false;
  });
  return ok;
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate()) { const bad = $('.has-err input', form); bad && bad.focus(); return; }
  const fd = { name: form.name.value.trim(), company: form.company.value.trim(), phone: form.phone.value.trim(), message: form.message.value.trim() };
  openMessenger(I18N[lang].t_form(fd), fd);
});
form.addEventListener('input', (e) => { if (e.target.closest('.has-err')) validate(); });

/* ---------- animations ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
$$('.reveal').forEach((el, i) => {
  const sib = [...el.parentElement.children].filter((c) => c.classList.contains('reveal')).indexOf(el);
  el.style.setProperty('--d', Math.min(sib, 6) * 0.09 + 's');
  io ? io.observe(el) : el.classList.add('in');
});

function runCounter(el) {
  const to = +el.dataset.count; if (reduceMotion) { el.textContent = to; return; }
  const dur = 1600, t0 = performance.now();
  (function tick(now) { const p = Math.min((now - t0) / dur, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); })(t0);
}
const cio = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { runCounter(en.target); cio.unobserve(en.target); } }), { threshold: 0.6 }) : null;
$$('[data-count]').forEach((el) => cio ? cio.observe(el) : (el.textContent = el.dataset.count));

const header = $('#header'); const par = $('[data-parallax] img');
let ticking = false;
function onScroll() {
  header.classList.toggle('is-scrolled', window.scrollY > 8);
  if (par && !reduceMotion && window.scrollY < window.innerHeight * 1.2) {
    const max = par.parentElement.clientHeight * 0.1;
    par.style.transform = `translate3d(0,${-Math.min(window.scrollY * 0.06, max)}px,0)`;
  }
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ---------- init ---------- */
$('#year').textContent = new Date().getFullYear();
let saved = null; try { saved = localStorage.getItem(LS_KEY); } catch (e) {}
if (saved === 'ru' || saved === 'kk') { lang = saved; applyLang(); }
else { lang = 'ru'; applyLang(); openModal($('#langModal')); }
loadCatalog();
})();
