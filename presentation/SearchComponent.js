'use strict';

class SearchComponent {
  constructor({ searchUseCase, eventBus }) {
    this._useCase  = searchUseCase;
    this._$results = $('#search-results');

    $('#search-form').on('submit', e => {
      e.preventDefault();
      this._useCase.execute($('#search-input').val());
    });

    eventBus.on('search:results', results => this._renderResults(results));
  }

  _renderResults(results) {
    if (!results.length) {
      this._$results.html('<p class="search-empty">Няма намерени резултати.</p>').show();
      return;
    }

    const html = results.map(r => `
      <div class="search-result-item">
        <span aria-hidden="true">${r.icon}</span>
        <div>
          <strong>${r.title}</strong>
          <p>${r.description}</p>
        </div>
      </div>
    `).join('');

    this._$results.html(html).show();
  }
}
