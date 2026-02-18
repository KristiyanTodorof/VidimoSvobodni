'use strict';

class BrailleTranslatorService {

  constructor() {
    this._latin = {
      a:'⠁', b:'⠃', c:'⠉', d:'⠙', e:'⠑', f:'⠋', g:'⠛', h:'⠓',
      i:'⠊', j:'⠚', k:'⠅', l:'⠇', m:'⠍', n:'⠝', o:'⠕', p:'⠏',
      q:'⠟', r:'⠗', s:'⠎', t:'⠞', u:'⠥', v:'⠧', w:'⠺', x:'⠭',
      y:'⠽', z:'⠵',
    };
    this._cyrillic = {
      'а':'⠁', 'б':'⠃', 'в':'⠺', 'г':'⠛', 'д':'⠙', 'е':'⠑',
      'ж':'⠚', 'з':'⠵', 'и':'⠊', 'й':'⠽', 'к':'⠅', 'л':'⠇',
      'м':'⠍', 'н':'⠝', 'о':'⠕', 'п':'⠏', 'р':'⠗', 'с':'⠎',
      'т':'⠞', 'у':'⠥', 'ф':'⠋', 'х':'⠓', 'ц':'⠉', 'ч':'⠟',
      'ш':'⠱', 'щ':'⠭', 'ъ':'⠷', 'ь':'⠾', 'ю':'⠜', 'я':'⠈',
    };
    this._numberSign = '⠼';
    this._digits = {
      '1':'⠁','2':'⠃','3':'⠉','4':'⠙','5':'⠑',
      '6':'⠋','7':'⠛','8':'⠓','9':'⠊','0':'⠚',
    };

    this._capitalSign = '⠠';

    this._punct = {
      '.':'⠲', ',':'⠂', '?':'⠦', '!':'⠖', ';':'⠆', ':':'⠒',
      '-':'⠤', '—':'⠤⠤', '–':'⠤', '"':'⠦', '"':'⠴', '"':'⠦',
      "'":"⠄", '(':'⠦', ')':'⠴', '/':'⠌', '\\':'⠡',
      '@':'⠈⠁', '#':'⠼', '%':'⠏⠑', '&':'⠯', '*':'⠔',
      '+':'⠬', '=':'⠿', '<':'⠣', '>':'⠜',
    };
  }

  translate(text) {
    if (!text || !text.trim()) return new BrailleText(text, '');

    let result = '';
    let inNumber = false;
    const chars  = [...text];

    for (const ch of chars) {
      if (ch === ' ' || ch === '\u00a0') { result += ' '; inNumber = false; continue; }
      if (ch === '\n') { result += '\n'; inNumber = false; continue; }
      if (ch === '\t') { result += '  '; inNumber = false; continue; }

      if (/\d/.test(ch)) {
        if (!inNumber) { result += this._numberSign; inNumber = true; }
        result += this._digits[ch] || ch;
        continue;
      }
      inNumber = false;

      if (this._punct[ch]) { result += this._punct[ch]; continue; }

      const lower = ch.toLowerCase();

      if (this._cyrillic[lower]) {
        if (ch !== lower) result += this._capitalSign;
        result += this._cyrillic[lower];
        continue;
      }

      if (this._latin[lower]) {
        if (ch !== lower) result += this._capitalSign;
        result += this._latin[lower];
        continue;
      }
      result += ch;
    }

    return new BrailleText(text, result);
  }
}
