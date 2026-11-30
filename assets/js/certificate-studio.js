(() => {
  'use strict';
  window.renderCertificateStudio = function () {
    requestAnimationFrame(() => {
      const image = document.getElementById('ncBirthdayBackground');
      if (!image) return;
      fetch('assets/images/certificates/birthday-background.jpg.b64', { cache: 'force-cache' })
        .then(response => {
          if (!response.ok) throw new Error('Birthday background asset unavailable');
          return response.text();
        })
        .then(base64 => {
          image.src = 'data:image/jpeg;base64,' + base64.trim();
          image.classList.add('is-loaded');
        })
        .catch(error => {
          console.error('Certificate Studio background could not be loaded:', error);
          image.alt = 'Impossibile caricare lo sfondo del certificato';
        });
    });
    return `
      <section class="nc-studio nc-studio-background-only" aria-label="Anteprima sfondo certificato compleanno">
        <div class="nc-background-preview">
          <img id="ncBirthdayBackground" class="nc-background-artwork" alt="Sfondo realistico per certificato di compleanno con torta, palloncini, fiori e cornice dorata" />
        </div>
      </section>`;
  };
})();