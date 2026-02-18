'use strict';

class WebSpeechService {
  constructor(lang = 'bg-BG') {
    this._lang      = lang;
    this._utterance = null;
    this.supported  = 'speechSynthesis' in window;
  }
  
  speak(text, rate = 1.0, onEnd) {
    if (!this.supported) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang  = this._lang;
    utt.rate  = rate;
    if (onEnd) utt.onend = onEnd;
    this._utterance = utt;
    window.speechSynthesis.speak(utt);
  }

  stop() {
    if (this.supported) window.speechSynthesis.cancel();
    this._utterance = null;
  }

  isBusy() {
    return this.supported && window.speechSynthesis.speaking;
  }
}
