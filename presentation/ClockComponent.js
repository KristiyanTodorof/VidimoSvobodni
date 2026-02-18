'use strict';

class ClockComponent {
  constructor({ clockUseCase }) {
    this._useCase = clockUseCase;
    this._tick();
    setInterval(() => this._tick(), 1000);
  }

  _tick() {
    const { time, date } = this._useCase.execute();
    $('#clock-time').text(time);
    $('#clock-date').text(date);
  }
}
