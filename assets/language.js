(() => {
  const languages = ['en', 'ru', 'it'];
  const locales = { en: 'en_US', ru: 'ru_RU', it: 'it_IT' };
  const storageKey = 'sodicom-language';
  const copy = {
    siteTitle: ['Sodicom | Websites from planning to launch', 'Sodicom | Сайты под ключ для бизнеса', 'Sodicom | Siti web chiavi in mano'],
    siteDescription: [
      'Sodicom builds custom websites for businesses, from planning and design to development, testing and launch.',
      'Sodicom создаёт сайты для бизнеса под ключ. В проект входят структура, дизайн, разработка и публикация на вашем домене.',
      'Sodicom realizza siti web su misura per le aziende, dalla struttura e dal design allo sviluppo, ai test e alla pubblicazione.',
    ],
    skip: ['Skip to content', 'Перейти к содержанию', 'Vai al contenuto'],
    siteLoading: ['Loading Sodicom', 'Загрузка Sodicom', 'Caricamento di Sodicom'],
    brand: ['Sodicom home', 'Главная страница Sodicom', 'Pagina iniziale di Sodicom'],
    navigation: ['Main navigation', 'Главное меню', 'Navigazione principale'],
    breadcrumb: ['Breadcrumb', 'Навигационная цепочка', 'Percorso di navigazione'],
    language: ['Language', 'Язык', 'Lingua'],
    home: ['Home', 'Главная', 'Home'],
    templates: ['Demos', 'Демо', 'Demo'],
    services: ['Services', 'Услуги', 'Servizi'],
    process: ['Process', 'Этапы', 'Fasi'],
    contact: ['Contact', 'Контакты', 'Contatti'],
    heroDescription: ['Business websites from planning to launch.', 'Сайты под ключ для бизнеса. От идеи до запуска.', 'Siti web chiavi in mano per la tua attività.'],
    discussSite: ['Discuss your project', 'Обсудить сайт', 'Parliamo del tuo sito'],
    browseTemplates: ['View demos', 'Посмотреть демо', 'Esplora le demo'],
    portrait: ['Fan art of Rei Ayanami in front of a red circle', 'Фан-арт с Рей Аянами на фоне красного круга', 'Fan art di Rei Ayanami davanti a un cerchio rosso'],
    portraitCredit: ['Rei Ayanami · fan art', 'Рей Аянами · фан-арт', 'Rei Ayanami · fan art'],
    templatesTitle: ['Website demos', 'Демо сайтов', 'Demo dei siti'],
    templatesDescription: [
      'Try the inquiry form on a service page, then browse a catalog with category filters.',
      'Попробуйте форму заявки на сайте услуг и посмотрите, как работают фильтры в каталоге.',
      'Prova il modulo di contatto sul sito di servizi e i filtri nel catalogo.',
    ],
    studioTitle: ['Design studio website', 'Сайт дизайн-студии', 'Sito per uno studio di design'],
    studioDescription: [
      'See how a single page explains what the studio offers and gives visitors a way to send an inquiry.',
      'На одной странице собраны услуги студии и форма, через которую посетитель может оставить заявку.',
      'Una sola pagina presenta i servizi dello studio e permette ai visitatori di inviare una richiesta.',
    ],
    catalogTitle: ['Filterable catalog', 'Каталог с фильтрами', 'Catalogo con filtri'],
    catalogDescription: [
      'Switch between categories and compare the items on each card.',
      'Переключайте категории и сравнивайте позиции по карточкам.',
      'Passa da una categoria all’altra e confronta i prodotti nelle schede.',
    ],
    preview: ['Open demo', 'Открыть демо', 'Apri demo'],
    previewTitle: ['Project demo', 'Демо проекта', 'Demo del progetto'],
    closePreview: ['Close preview', 'Закрыть демо', 'Chiudi anteprima'],
    servicesTitle: ['A site built for your business', 'Сайт под вашу задачу', 'Un sito per la tua attività'],
    servicesDescription: [
      'I handle planning, design, development and launch. We agree on the scope, timeline and price before work begins.',
      'Я беру на себя структуру, дизайн, разработку и запуск. Объём работ, сроки и стоимость согласуем до начала проекта.',
      'Mi occupo di struttura, design, sviluppo e pubblicazione. Prima di iniziare concordiamo il lavoro da fare, i tempi e il costo.',
    ],
    landingService: ['Landing page', 'Лендинг', 'Landing page'],
    landingDescription: [
      'Present a service, event or offer on one page with a form that sends inquiries to you.',
      'Страница для услуги, события или акции. Посетитель узнаёт о предложении и может сразу оставить заявку.',
      'Una pagina per presentare un servizio, un evento o un’offerta e ricevere richieste tramite un modulo.',
    ],
    catalogService: ['Product catalog', 'Каталог товаров', 'Catalogo prodotti'],
    catalogServiceDescription: [
      'Organize your products into categories with details and a clear way to order or ask a question.',
      'Витрина с категориями и карточками товаров, где покупатель может перейти к заказу или задать вопрос.',
      'Una vetrina con categorie e schede prodotto, da cui i clienti possono ordinare o chiedere informazioni.',
    ],
    bookingService: ['Booking website', 'Сайт с онлайн-записью', 'Sito con prenotazioni'],
    bookingServiceDescription: [
      'Show your services, prices and work, then let clients request an appointment online.',
      'Сайт с услугами, ценами и примерами работ. Клиент может отправить заявку на удобное время.',
      'Presenta servizi, prezzi ed esempi dei tuoi lavori e lascia che i clienti richiedano un appuntamento online.',
    ],
    processTitle: ['How I build your site', 'Как я делаю сайты', 'Come realizzo il tuo sito'],
    brief: ['Goals and structure', 'Задача и структура', 'Obiettivi e struttura'],
    briefDescription: [
      'We discuss your business, who the site is for and what visitors should be able to do. I suggest the pages and features to include.',
      'Обсудим ваш бизнес, аудиторию и задачи сайта. Я предложу структуру страниц и нужные функции.',
      'Parliamo della tua attività, del tuo pubblico e di cosa dovrà fare il sito. Ti propongo le pagine e le funzioni necessarie.',
    ],
    design: ['Page design', 'Дизайн страниц', 'Design delle pagine'],
    designDescription: [
      'I show you how the pages will look on phones and desktops and incorporate your feedback before building them.',
      'Покажу, как страницы будут выглядеть на телефоне и компьютере, и учту ваши правки до сборки.',
      'Ti mostro le pagine su smartphone e computer e raccolgo le tue osservazioni prima di svilupparle.',
    ],
    development: ['Development', 'Сборка сайта', 'Sviluppo'],
    developmentDescription: [
      'I build the responsive pages and set up the forms, catalog or booking features we agreed on.',
      'Соберу адаптивные страницы и подключу формы, каталог или запись, о которых договорились.',
      'Sviluppo le pagine responsive e integro i moduli, il catalogo o le prenotazioni che abbiamo concordato.',
    ],
    testing: ['Testing and launch', 'Проверка и запуск', 'Test e pubblicazione'],
    testingDescription: [
      'I test links, forms and the mobile version. Then I publish the site on your domain and walk you through it.',
      'Проверю ссылки, формы и мобильную версию. Затем опубликую сайт на вашем домене и покажу, как им пользоваться.',
      'Controllo i link, i moduli e la versione mobile. Poi pubblico il sito sul tuo dominio e ti mostro come usarlo.',
    ],
    contactTitle: ['Let’s talk about your site', 'Обсудим ваш сайт?', 'Parliamo del tuo sito'],
    contactDescription: [
      'Tell me what your business does and what you need the site to do. I’ll suggest a format and give you an idea of cost and timing.',
      'Расскажите, чем вы занимаетесь и для чего нужен сайт. Я предложу формат и сориентирую по срокам и стоимости.',
      'Raccontami di cosa si occupa la tua attività e cosa vorresti ottenere dal sito. Ti propongo un formato e una stima di costi e tempi.',
    ],
    email: ['Send an email', 'Написать на почту', 'Scrivimi via email'],
    pauseSnow: ['Pause snowfall', 'Остановить снег', 'Metti in pausa la neve'],
    resumeSnow: ['Resume snowfall', 'Возобновить снег', 'Riavvia la neve'],
    downloadSite: ['Download site', 'Скачать сайт', 'Scarica il sito'],
    backTop: ['Back to top', 'Наверх', 'Torna in cima'],
    notFound: ['Page not found', 'Страница не найдена', 'Pagina non trovata'],
    errorDescription: [
      'Return to the homepage to see how I build websites, try the demos or get in touch.',
      'На главной можно узнать, как я делаю сайты, посмотреть демо и связаться со мной.',
      'Torna alla home per scoprire come realizzo i siti, provare le demo o contattarmi.',
    ],
    backHome: ['Back to home', 'На главную', 'Torna alla home'],
  };

  const picker = document.querySelector('.language-picker');
  const select = picker.querySelector('select');
  const code = picker.querySelector('.language-code');
  const strings = document.querySelectorAll('[data-i18n]');
  const labels = document.querySelectorAll('[data-i18n-label]');
  const routeLinks = [...document.querySelectorAll('[data-site-route]')].map(link => [link, link.href]);
  const missing = document.body.classList.contains('not-found');
  const description = document.querySelector('meta[name="description"]');
  const socialTitle = document.querySelector('meta[property="og:title"]');
  const socialDescription = document.querySelector('meta[property="og:description"]');
  const socialLocale = document.querySelector('meta[property="og:locale"]');
  let language = 'en';

  function t(key) {
    return copy[key][languages.indexOf(language)];
  }

  function applyLanguage(next) {
    language = next;
    document.documentElement.lang = language;
    select.value = language;
    code.textContent = language.toUpperCase();
    for (const element of strings) element.textContent = t(element.dataset.i18n);
    for (const element of labels) element.setAttribute('aria-label', t(element.dataset.i18nLabel));
    for (const [link, href] of routeLinks) {
      const target = new URL(href);
      target.searchParams.set('lang', language);
      link.href = target.href;
    }
    document.title = missing ? t('notFound') + ' | Sodicom' : t('siteTitle');
    if (description) description.content = t('siteDescription');
    if (socialTitle) socialTitle.content = document.title;
    if (socialDescription) socialDescription.content = t('siteDescription');
    if (socialLocale) socialLocale.content = locales[language];
    document.dispatchEvent(new Event('sodicom:languagechange'));
  }

  const url = new URL(location.href);
  const requested = url.searchParams.get('lang');
  let saved;
  try {
    saved = localStorage.getItem(storageKey);
  } catch {
    // The page URL still carries an explicit language when storage is blocked.
  }
  window.sodicomText = t;
  applyLanguage([requested, saved].find(value => languages.includes(value)) ?? 'en');
  picker.hidden = false;

  select.addEventListener('change', () => {
    if (!languages.includes(select.value)) return;
    applyLanguage(select.value);
    url.hash = location.hash;
    url.searchParams.set('lang', language);
    try {
      history.replaceState(history.state, '', url);
    } catch {
      // Some embedded previews restrict history changes.
    }
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // The selected language still applies to the current page.
    }
  });
})();
