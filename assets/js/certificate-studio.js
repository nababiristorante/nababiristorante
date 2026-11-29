(() => {
  window.renderCertificateStudio = function() {
    return \`
      <section class="nc-studio">
        <header class="nc-studio-head"><div><p class="nc-kicker">NABABI RISTORANTE · DESIGN STUDIO</p><h2>Certificate Studio</h2><p class="nc-intro">Scegli il modello e controlla il design ufficiale prima di aggiungere nomi, fotografie e dettagli.</p></div><span class="nc-step">FASE 01 · DESIGN</span></header>
        <div class="nc-workspace">
          <aside class="nc-controls">
            <p class="nc-control-label">MODELLO CERTIFICATO</p>
            <button type="button" class="nc-template-choice is-active" data-nc-template="birthday" aria-pressed="true"><span class="nc-choice-icon">✦</span><span><strong>Compleanno</strong><small>Auguri e celebrazione personale</small></span><span class="nc-choice-check">✓</span></button>
            <button type="button" class="nc-template-choice" data-nc-template="event" aria-pressed="false"><span class="nc-choice-icon">❧</span><span><strong>Evento / Matrimonio</strong><small>Un ricordo elegante da condividere</small></span><span class="nc-choice-check">✓</span></button>
            <div class="nc-control-note"><span class="nc-note-mark">✧</span><div><strong>Anteprima del design</strong><p>In questa fase stiamo definendo soltanto l’aspetto grafico. I campi, le foto e il QR saranno aggiunti dopo l’approvazione.</p></div></div>
            <button type="button" class="nc-print-button" data-nc-print>Stampa anteprima <span>↗</span></button>
          </aside>
          <div class="nc-preview-area"><div class="nc-preview-toolbar"><span>ANTEPRIMA · A4 ORIZZONTALE</span><span class="nc-live-dot">DESIGN</span></div>
            <div class="nc-paper-wrap"><article class="nc-paper nc-paper-birthday" id="ncDesignPreview">
              <img class="nc-frame" src="assets/images/certificates/birthday-luxury.svg" alt="" aria-hidden="true">
              <div class="nc-paper-content">
                <div class="nc-brandline"><span class="nc-crown">♛</span><span>NABABI <i>RISTORANTE</i></span></div>
                <div class="nc-divider"><span></span><b>✧</b><span></span></div>
                <p class="nc-overline" id="ncOverline">UN GIORNO SPECIALE</p>
                <h3 id="ncMainTitle">Certificato di<br><em>Buon Compleanno</em></h3>
                <p class="nc-subtitle" id="ncSubtitle">Un’occasione speciale merita un ricordo indimenticabile</p>
                <div class="nc-name-rule"><span></span><b id="ncName">Nome del festeggiato</b><span></span></div>
                <p class="nc-message" id="ncMessage">Con i nostri più sinceri auguri di felicità, salute e momenti meravigliosi. Che ogni nuovo giorno sia ricco di gioia e soddisfazioni.</p>
                <div class="nc-bottom"><div class="nc-date"><small>DATA</small><strong>— · — · —</strong></div><div class="nc-seal"><span>♛</span><small>NABABI<br>RISTORANTE</small></div><div class="nc-sign"><span class="nc-sign-line"></span><small>LA DIREZIONE</small></div></div>
              </div>
            </article></div>
            <p class="nc-preview-footnote">La proporzione e i margini sono impostati per la stampa A4 in formato orizzontale.</p>
          </div>
        </div>
      </section>\`;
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
      document.getElementById('ncOverline').textContent = birthday ? 'UN GIORNO SPECIALE' : 'UN RICORDO DA CELEBRARE';
      document.getElementById('ncMainTitle').innerHTML = birthday ? 'Certificato di<br><em>Buon Compleanno</em>' : 'Certificato di<br><em>Celebrazione</em>';
      document.getElementById('ncSubtitle').textContent = birthday ? 'Un’occasione speciale merita un ricordo indimenticabile' : 'Un momento speciale da custodire nel tempo';
      document.getElementById('ncName').textContent = birthday ? 'Nome del festeggiato' : 'Nomi dei festeggiati';
      document.getElementById('ncMessage').textContent = birthday ? 'Con i nostri più sinceri auguri di felicità, salute e momenti meravigliosi. Che ogni nuovo giorno sia ricco di gioia e soddisfazioni.' : 'Con i nostri più sentiti auguri, celebriamo insieme questo momento speciale e vi auguriamo un futuro ricco di felicità, amore e serenità.';
    }
    if (event.target.closest('[data-nc-print]')) window.print();
  });
})();