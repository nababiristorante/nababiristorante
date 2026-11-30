(() => {
  'use strict';
  window.renderCertificateStudio = function () {
    return `
      <section class="nc-studio">
        <header class="nc-studio-head">
          <div><p class="nc-kicker">NABABI RISTORANTE · DESIGN STUDIO</p><h2>Certificate Studio</h2><p class="nc-intro">Due modelli distinti, ispirati al design approvato. Formato A4 verticale, pronto per la stampa.</p></div>
          <span class="nc-step">FASE 01 · DESIGN</span>
        </header>
        <div class="nc-workspace">
          <aside class="nc-controls">
            <p class="nc-control-label">MODELLO CERTIFICATO</p>
            <button type="button" class="nc-template-choice is-active" data-nc-template="birthday" aria-pressed="true"><span class="nc-choice-icon">🎈</span><span><strong>Compleanno</strong><small>Balloncini, torta e fiori</small></span><span class="nc-choice-check">✓</span></button>
            <button type="button" class="nc-template-choice" data-nc-template="event" aria-pressed="false"><span class="nc-choice-icon">🎀</span><span><strong>Evento / Matrimonio</strong><small>Nastro, fiori e calici</small></span><span class="nc-choice-check">✓</span></button>
            <div class="nc-control-note"><span class="nc-note-mark">✧</span><div><strong>Anteprima del design</strong><p>In questa fase approviamo soltanto il design. Foto, dati personali e QR definitivo saranno collegati in seguito.</p></div></div>
            <button type="button" class="nc-print-button" data-nc-print>Stampa anteprima <span>↗</span></button>
          </aside>
          <div class="nc-preview-area">
            <div class="nc-preview-toolbar"><span>ANTEPRIMA · A4 VERTICALE</span><span class="nc-live-dot">DESIGN</span></div>
            <div class="nc-paper-wrap">
              <article class="nc-paper nc-paper-birthday" id="ncDesignPreview">
                <img class="nc-frame" src="assets/images/certificates/birthday-luxury.svg" alt="" aria-hidden="true">
                <div class="nc-decor nc-decor-birthday" aria-hidden="true"><span class="nc-balloons">🎈<br>🎈</span><span class="nc-cake">🎂</span><span class="nc-flowers">🌸</span></div>
                <div class="nc-decor nc-decor-event" aria-hidden="true"><span class="nc-ribbon">🎀</span><span class="nc-event-flower">💐</span><span class="nc-glasses">🥂</span></div>
                <div class="nc-paper-content">
                  <div class="nc-brand"><span class="nc-crown">♛</span><strong>Nababi Ristorante</strong><small>Cucina Italiana, Emozioni Autentiche</small><span class="nc-flag">🇮🇹</span></div>
                  <p class="nc-overline" id="ncOverline">UN GIORNO SPECIALE</p>
                  <h3 id="ncMainTitle">Certificato di Auguri<br><em>di Buon Compleanno</em></h3>
                  <div class="nc-gold-rule"><span></span><b>✦</b><span></span></div>
                  <p class="nc-message" id="ncMessage">Nababi Ristorante è lieto di celebrare questo giorno speciale e porge i più sentiti auguri di buon compleanno.<br><br>Che il nuovo anno di vita sia ricco di felicità, salute, serenità e splendide soddisfazioni.</p>
                  <p class="nc-signoff" id="ncSignoff">Con affetto e stima,<br>lo Staff di Nababi Ristorante</p>
                  <div class="nc-footer">
                    <div class="nc-qr-block"><div class="nc-qr-placeholder" aria-hidden="true"></div><div class="nc-meta"><span>Certificato N.</span><strong id="ncNumber">BR-2025-001</strong><span>Data: <b>25/05/2025</b></span></div></div>
                    <div class="nc-signature"><span class="nc-signature-mark">Nababi</span><i></i><small>Il Titolare</small></div>
                  </div>
                </div>
              </article>
            </div>
            <p class="nc-preview-footnote">Formato di stampa: A4 verticale · 210 × 297 mm.</p>
          </div>
        </div>
      </section>`;
  };
  document.addEventListener('click', event => {
    const choice = event.target.closest('[data-nc-template]');
    if (choice) {
      const birthday = choice.dataset.ncTemplate === 'birthday';
      const preview = document.getElementById('ncDesignPreview');
      if (!preview) return;
      document.querySelectorAll('[data-nc-template]').forEach(button => {
        const active = button === choice;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      preview.classList.toggle('nc-paper-birthday', birthday);
      preview.classList.toggle('nc-paper-event', !birthday);
      preview.querySelector('.nc-frame').src = birthday ? 'assets/images/certificates/birthday-luxury.svg' : 'assets/images/certificates/event-luxury.svg';
      document.getElementById('ncOverline').textContent = birthday ? 'UN GIORNO SPECIALE' : 'UN MOMENTO DA RICORDARE';
      document.getElementById('ncMainTitle').innerHTML = birthday ? 'Certificato di Auguri<br><em>di Buon Compleanno</em>' : 'Certificato di Partecipazione<br><em>all’Evento Speciale</em>';
      document.getElementById('ncMessage').innerHTML = birthday
        ? 'Nababi Ristorante è lieto di celebrare questo giorno speciale e porge i più sentiti auguri di buon compleanno.<br><br>Che il nuovo anno di vita sia ricco di felicità, salute, serenità e splendide soddisfazioni.'
        : 'Nababi Ristorante è onorato di aver condiviso con voi questo momento speciale e vi ringrazia per la vostra presenza.<br><br>Che questa occasione sia l’inizio di nuovi ricordi indimenticabili, all’insegna della gioia e dell’amicizia.';
      document.getElementById('ncSignoff').innerHTML = birthday
        ? 'Con affetto e stima,<br>lo Staff di Nababi Ristorante'
        : 'Grazie di cuore,<br>lo Staff di Nababi Ristorante';
      document.getElementById('ncNumber').textContent = birthday ? 'BR-2025-001' : 'EV-2025-001';
    }
    if (event.target.closest('[data-nc-print]')) window.print();
  });
})();