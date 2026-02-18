'use strict';

class AnnouncerComponent {
  constructor(eventBus) {
    this._$el  = $('#live-region');
    this._timer = null;
    eventBus.on('announce', msg => this.show(msg));
  }

  show(msg) {
    clearTimeout(this._timer);
    this._$el.text(msg).addClass('show');
    this._timer = setTimeout(() => this._$el.removeClass('show'), 2800);
  }
}
