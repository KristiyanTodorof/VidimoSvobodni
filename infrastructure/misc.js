'use strict';

class BrowserClockService {
  static _DAYS   = ['Неделя','Понеделник','Вторник','Сряда','Четвъртък','Петък','Събота'];
  static _MONTHS = ['януари','февруари','март','април','май','юни',
                    'юли','август','септември','октомври','ноември','декември'];

  now() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return {
      time: `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`,
      date: `${BrowserClockService._DAYS[d.getDay()]}, ${d.getDate()} ${BrowserClockService._MONTHS[d.getMonth()]} ${d.getFullYear()} г.`,
    };
  }
}

class InMemoryServicesRepository {
  getAll() {
    return [
      new ServiceCard({ id:'audio',   icon:'📚', title:'Аудио библиотека',   description:'Хиляди книги в аудио формат — безплатно и достъпно от всяко устройство.',            linkLabel:'Разгледай →', linkHref:'#' }),
      new ServiceCard({ id:'nav',     icon:'🗺️', title:'Звукова навигация',  description:'GPS маршрути с гласови инструкции, съобразени с пешеходното движение.',               linkLabel:'Разгледай →', linkHref:'#' }),
      new ServiceCard({ id:'forum',   icon:'💬', title:'Форум на общността', description:'Свържи се с хиляди потребители — обменяй съвети, опит и взаимопомощ.',                linkLabel:'Разгледай →', linkHref:'#' }),
      new ServiceCard({ id:'courses', icon:'🎓', title:'Обучения',           description:'Курсове за работа с помощни технологии: NVDA, JAWS, VoiceOver и др.',                  linkLabel:'Разгледай →', linkHref:'#' }),
      new ServiceCard({ id:'market',  icon:'🛒', title:'Достъпен пазар',     description:'Помощни устройства, брайлови дисплеи и технологии с проверени отзиви.',                linkLabel:'Разгледай →', linkHref:'#' }),
      new ServiceCard({ id:'phone',   icon:'📞', title:'Горещ телефон',      description:'Поддръжка 24/7. Специалисти, готови да ви помогнат по всяко време.',                   linkLabel:'0800 123 456 →', linkHref:'tel:0800123456' }),
    ];
  }
}

class InMemorySearchRepository {
  constructor(servicesRepository) {
    this._items = servicesRepository.getAll();
  }

  find(term) {
    const t = term.toLowerCase();
    return this._items.filter(s =>
      s.title.toLowerCase().includes(t) ||
      s.description.toLowerCase().includes(t)
    );
  }
}

class ReadingGuideService {
  constructor() {
    this._el  = null;
    this._fn  = null;
  }

  activate() {
    if (this._el) return;
    this._el = document.createElement('div');
    this._el.setAttribute('aria-hidden', 'true');
    Object.assign(this._el.style, {
      position:     'fixed',
      left:         '0',
      right:        '0',
      height:       '2.5em',
      background:   'rgba(240,224,64,0.10)',
      borderTop:    '2px solid rgba(240,224,64,0.5)',
      borderBottom: '2px solid rgba(240,224,64,0.5)',
      pointerEvents:'none',
      zIndex:       '500',
      transition:   'top 0.08s',
    });
    document.body.appendChild(this._el);
    this._fn = e => { this._el.style.top = (e.clientY - 20) + 'px'; };
    document.addEventListener('mousemove', this._fn);
  }

  deactivate() {
    if (!this._el) return;
    document.removeEventListener('mousemove', this._fn);
    this._el.remove();
    this._el = null;
    this._fn = null;
  }
}
