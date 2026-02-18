'use strict';

$(document).ready(function () {

  const eventBus = new EventBus();

  const settingsRepository = (() => {
    try {
      localStorage.setItem('__probe', '1');
      localStorage.removeItem('__probe');
      return new LocalStorageSettingsRepository();
    } catch (_) {
      return new InMemorySettingsRepository();
    }
  })();

  const speechService          = new WebSpeechService('bg-BG');
  const clockService           = new BrowserClockService();
  const servicesRepository     = new InMemoryServicesRepository();
  const searchRepository       = new InMemorySearchRepository(servicesRepository);
  const readingGuideService    = new ReadingGuideService();
  const brailleTranslatorService = new BrailleTranslatorService();

  const settingsUseCase      = new ChangeAccessibilitySettingsUseCase({ settingsRepository, eventBus });
  const speechUseCase        = new SpeechUseCase({ speechService, settingsRepository, eventBus });
  const searchUseCase        = new SearchUseCase({ searchRepository, eventBus });
  const clockUseCase         = new GetClockUseCase({ clockService });
  const getServicesUseCase   = new GetServicesUseCase({ servicesRepository });
  const brailleUseCase       = new TranslateToBrailleUseCase({ brailleTranslatorService, eventBus });

  new AnnouncerComponent(eventBus);
  new ToolbarComponent({ settingsUseCase, speechUseCase, settingsRepository, eventBus });
  new ClockComponent({ clockUseCase });
  new ServicesComponent({ getServicesUseCase });
  new SearchComponent({ searchUseCase, eventBus });
  new ReaderComponent({ speechUseCase, eventBus });
  new ReadingGuidePresenter({ eventBus, readingGuideService });
  new KeyboardShortcutsComponent({ eventBus });
  new BrailleModalComponent({ brailleUseCase, eventBus });

  setTimeout(() =>
    eventBus.emit('announce', 'Добре дошли в ВидимоСвободни. Страницата е заредена.'),
    600
  );
});
