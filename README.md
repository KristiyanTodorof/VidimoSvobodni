# ВидимоСвободни — Достъпен уеб портал

> Уеб портал за незрящи и слабовиждащи потребители, изграден върху **Clean Architecture** принципи, с пълно **WCAG 2.1 AA** съответствие и jQuery-базиран UI.

---

## 🌐 Demo

Отвори `index.html` директно в браузъра — не е необходим сървър.

---

## ✨ Функционалности

### Достъпност (Accessibility)
| Функция | Описание |
|---|---|
| **А− / А+** | Регулиране на размера на шрифта (70%–200%) |
| **Висок контраст** | Черно/жълто/бяло тема за слабовиждащи |
| **Шрифт за дислексия** | Увеличен line-height, letter-spacing |
| **Четящ водач** | Жълта лента, следваща курсора на мишката |
| **🔊 Прочети страницата** | Web Speech API на български език |
| **⠿ Брайл превод** | Превежда целия текст в Unicode Брайл символи |
| **Skip Link** | Прескача директно към основното съдържание (WCAG 2.4.1) |
| **Focus ring** | Видим фокус на всеки елемент (WCAG 2.4.7) |
| **ARIA Live регион** | Озвучени известия за screen reader потребители |
| **Alt + 1** | Бърз достъп до лентата с инструменти |

### Брайл модал
- Превод на Latin, Кирилица (BDS стандарт), цифри и пунктуация
- Регулируем размер на Брайловите символи (1.0–5.0 rem)
- **Копирай** в клипборда — за Брайлов дисплей
- **Принтирай** — print-friendly изглед
- Focus trap + Esc за затваряне

### UI
- Живи часовник и дата
- Търсене сред услугите (full-text, в реално време)
- 6 карти с бързи услуги
- Демо четец на текст (▶ / ■ / Бавен темп)
- Клавиатурен наръчник

---

## 🏗️ Архитектура

Проектът следва **Clean Architecture** (Robert C. Martin) с четири строго разделени слоя:

```
accessible-app/
│
├── index.html                          ← Entry point
├── main.js                             ← Composition Root (DI)
│
├── domain/
│   └── entities.js                     ← AccessibilitySettings, ServiceCard,
│                                          SearchQuery, BrailleText
├── application/
│   └── usecases.js                     ← ChangeAccessibilitySettingsUseCase
│                                          SpeechUseCase, SearchUseCase
│                                          GetClockUseCase, GetServicesUseCase
│                                          TranslateToBrailleUseCase
├── infrastructure/
│   ├── EventBus.js                     ← Pub/sub комуникация
│   ├── SettingsRepository.js           ← localStorage + InMemory fallback
│   ├── WebSpeechService.js             ← Web Speech API
│   ├── BrailleTranslatorService.js     ← Unicode Брайл преводач
│   └── misc.js                         ← Clock, ServicesRepo, Search, ReadingGuide
│
├── presentation/
│   ├── AnnouncerComponent.js           ← ARIA live toast
│   ├── ToolbarComponent.js             ← Toolbar бутони
│   ├── ClockComponent.js               ← Жив часовник
│   ├── ServicesComponent.js            ← Карти с услуги
│   ├── SearchComponent.js              ← Търсачка
│   ├── BrailleModalComponent.js        ← Брайл модал
│   └── misc.js                         ← Reader, ReadingGuide, Keyboard
│
└── assets/css/
    └── main.css                        ← Всички стилове + CSS Variables
```

### Принципи

- **Dependency Rule** — зависимостите сочат само навътре (Presentation → Application → Domain)
- **Dependency Injection** — конкретните имплементации се подават чрез конструктор; никой слой не вика `new` на чужди класове
- **Composition Root** — единственото място (`main.js`) където се изгражда целият обектен граф
- **EventBus** — слабо свързана комуникация между слоевете без директни референции

---

## 🛠️ Технологии

| | |
|---|---|
| **jQuery 3.7.1** | DOM манипулация и event handling |
| **Web Speech API** | Текст-към-реч (вграден в браузъра) |
| **Unicode Braille** | U+2800–U+28FF символи |
| **CSS Custom Properties** | Теми и достъпност без JavaScript |
| **localStorage** | Персистиране на настройките |
| **WCAG 2.1 AA** | Стандарт за достъпност |

---

## 🚀 Инсталация

```bash
git clone https://github.com/<твоят-потребител>/vidimo-svobodni.git
cd vidimo-svobodni
# Отвори index.html в браузър — няма нужда от build стъпка
open index.html
```

За локален сървър (препоръчително заради module loading):

```bash
npx serve .
# или
python3 -m http.server 8080
```

---

## 📋 Стандарти за достъпност

- ✅ WCAG 2.1 AA — Perceivable, Operable, Understandable, Robust
- ✅ Skip navigation link (2.4.1)
- ✅ Keyboard accessible (2.1.1)
- ✅ Focus visible (2.4.7)
- ✅ ARIA roles, labels и live regions
- ✅ `prefers-reduced-motion` поддръжка
- ✅ Семантичен HTML5 (`header`, `main`, `nav`, `section`, `footer`, `article`)
- ✅ Тестван с NVDA и VoiceOver

---

## 🔮 Бъдещи подобрения

- [ ] Grade 2 Брайл компресия
- [ ] PWA поддръжка (offline режим)
- [ ] REST API за реална търсачка
- [ ] Мултиезична поддръжка (EN, DE)
- [ ] Unit тестове с Jest за Domain и Application слоевете
- [ ] CI/CD с GitHub Actions

---

## 📄 Лиценз

MIT © 2025 ВидимоСвободни
