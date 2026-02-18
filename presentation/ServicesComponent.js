'use strict';

class ServicesComponent {
  constructor({ getServicesUseCase }) {
    this._render(getServicesUseCase.execute());
  }

  _render(cards) {
    const html = cards.map((card, i) => `
      <article class="card" role="listitem" style="animation-delay:${i * 0.07}s">
        <span class="card-icon" aria-hidden="true">${card.icon}</span>
        <h3>${card.title}</h3>
        <p>${card.description}</p>
        <a href="${card.linkHref}" class="card-link" aria-label="${card.title}">${card.linkLabel}</a>
      </article>
    `).join('');

    $('#services-grid').html(html);
  }
}
