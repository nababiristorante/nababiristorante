(() => {
'use strict';
const cfg = window.NABABI_CONFIG || {};
const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let pages = [];
let pageIndex = 0;
let rotateTimer = null;
let refreshTimer = null;

function groupItems(rows) {
  const groups = new Map();
  rows.forEach(item => {
    const category = String(item.category || 'Menu').trim() || 'Menu';
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push(item);
  });
  return [...groups.entries()].map(([name,items]) => ({name,items}));
}

function renderPage() {
  const page = pages[pageIndex];
  if (!page) return;
  $('categoryTitle').textContent = page.name;
  $('pageIndicator').textContent = String(pageIndex + 1).padStart(2,'0') + ' / ' + String(pages.length).padStart(2,'0');
  $('dishGrid').innerHTML = page.items.map(item => `
    <article class="dish-card">
      ${item.image_url ? `<img src="${esc(item.image_url)}" alt="${esc(item.name)}" loading="eager">` : '<div class="no-image">♛</div>'}
      <div class="dish-copy">
        <h3>${esc(item.name)}</h3>
        ${item.description ? `<p>${esc(item.description)}</p>` : ''}
        <div class="dish-price">€ ${Number(item.price || 0).toFixed(2).replace('.',',')}</div>
      </div>
    </article>`).join('');
}

async function loadMenu() {
  try {
    const client = window.supabase?.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);
    if (!client) throw new Error('Configurazione menu non disponibile.');
    const {data,error} = await client.from('menu_items')
      .select('id,name,price,category,description,image_url,is_available')
      .eq('is_available',true)
      .order('category',{ascending:true})
      .order('name',{ascending:true});
    if (error) throw error;
    const groups = groupItems(data || []);
    if (!groups.length) {
      $('dishGrid').innerHTML = '<p class="loading">Il menu non contiene ancora piatti disponibili.</p>';
      $('categoryTitle').textContent = 'Benvenuti';
      $('pageIndicator').textContent = '';
      pages = [];
      return;
    }
    pages = groups.map(group => {
      const items = [];
      for (let i=0;i<group.items.length;i+=6) items.push(group.items.slice(i,i+6));
      return items.map(slice => ({name:group.name,items:slice}));
    }).flat();
    pageIndex = pageIndex % pages.length;
    renderPage();
    if (rotateTimer) clearInterval(rotateTimer);
    rotateTimer = pages.length > 1 ? setInterval(() => {
      pageIndex = (pageIndex + 1) % pages.length;
      renderPage();
    },12000) : null;
    $('menuStatus').textContent = '';
  } catch (error) {
    $('dishGrid').innerHTML = '<p class="loading">Menu temporaneamente non disponibile.</p>';
    $('menuStatus').textContent = error.message || 'Errore di caricamento.';
  }
}

$('fullscreenBtn').addEventListener('click', async () => {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  } catch (_) {
    $('menuStatus').textContent = 'La modalità schermo intero non è disponibile su questo dispositivo.';
  }
});

loadMenu();
refreshTimer = setInterval(loadMenu,60000);
window.addEventListener('beforeunload',() => {
  if (rotateTimer) clearInterval(rotateTimer);
  if (refreshTimer) clearInterval(refreshTimer);
});
})();