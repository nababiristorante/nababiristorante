(() => {
  'use strict';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const KEY = 'nababi_social_drafts_v1';
  const platforms = [
    {id:'facebook',name:'Facebook',emoji:'📘'},
    {id:'instagram',name:'Instagram',emoji:'📸'},
    {id:'tiktok',name:'TikTok',emoji:'🎵'},
    {id:'whatsapp',name:'WhatsApp',emoji:'💬'}
  ];
  let drafts = [];
  try { const saved = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(saved)) drafts = saved; } catch (_) {}

  function page() {
    return '<section class="panel social-auto-intro"><p class="eyebrow">NABABI · SOCIAL MEDIA</p><h2>Social Media Automation</h2><p class="help">এক জায়গা থেকে Facebook, Instagram, TikTok ও WhatsApp-এর জন্য পোস্টের খসড়া তৈরি ও সম্পাদনা করুন।</p><div class="social-auto-status"><span class="social-auto-dot"></span><div><b>Draft mode</b><small>এখনো কোনো পোস্ট প্রকাশ বা কোনো সোশ্যাল অ্যাকাউন্টে পাঠানো হচ্ছে না।</small></div></div></section>' +
    '<section class="panel"><h2>নতুন পোস্টের খসড়া তৈরি করুন</h2><form id="socialDraftBuilder" class="admin-form"><label class="field">পোস্টের বিষয়<input name="topic" maxlength="180" required placeholder="যেমন: Nababi-তে নতুন খাবারের আয়োজন"></label><label class="field">কার জন্য পোস্ট<input name="audience" maxlength="120" value="সাধারণ গ্রাহক"></label><label class="field">লেখার ধরন<select name="tone"><option value="বন্ধুত্বপূর্ণ ও আকর্ষণীয়">বন্ধুত্বপূর্ণ ও আকর্ষণীয়</option><option value="আনুষ্ঠানিক">আনুষ্ঠানিক</option><option value="উৎসবমুখর">উৎসবমুখর</option></select></label><fieldset class="social-platform-choices"><legend>প্ল্যাটফর্ম বেছে নিন</legend>' +
    platforms.map(p=>'<label><input type="checkbox" name="platform" value="'+p.id+'" checked> '+p.emoji+' '+p.name+'</label>').join('') +
    '</fieldset><button class="gold-button" type="submit">খসড়া তৈরি করুন</button><p class="message" id="socialDraftStatus" role="status" aria-live="polite"></p></form></section>' +
    '<section class="panel"><div class="social-drafts-heading"><div><h2>আপনার খসড়া</h2><p class="help">প্রতিটি ক্যাপশন সম্পাদনা বা কপি করতে পারবেন।</p></div><button class="secondary-button" id="socialClearDrafts" type="button">সব খসড়া মুছুন</button></div><div id="socialDraftList">'+renderDrafts()+'</div></section>' +
    '<section class="panel social-auto-next"><h2>n8n সংযোগ</h2><p class="help">বর্তমানে এই পেজটি স্থানীয়ভাবে খসড়া তৈরি ও সংরক্ষণ করে। আপনার n8n workflow-তে Webhook trigger এবং নিরাপদ server-side সংযোগ তৈরি হলে এখান থেকে workflow চালানো যাবে। API token বা access token কখনো এই পেজে লিখবেন না।</p><span class="social-auto-pending">n8n connection · Not configured</span></section>';
  }

  function renderDrafts() {
    if (!drafts.length) return '<div class="social-drafts-empty">এখনো কোনো খসড়া নেই। উপরের ফর্ম থেকে প্রথম খসড়াটি তৈরি করুন।</div>';
    return '<div class="social-draft-grid">'+drafts.map((d,i)=>'<article class="social-draft-card"><div class="social-draft-card-head"><b>'+esc(d.platformName)+'</b><span>Draft</span></div><textarea class="social-draft-text" data-social-draft="'+i+'" rows="7" aria-label="'+esc(d.platformName)+' caption">'+esc(d.caption)+'</textarea><div class="social-draft-actions"><button class="gold-button" type="button" data-social-copy="'+i+'">কপি করুন</button><button class="secondary-button" type="button" data-social-save="'+i+'">সংরক্ষণ</button></div></article>').join('')+'</div>';
  }

  function persist() { try { localStorage.setItem(KEY, JSON.stringify(drafts)); } catch (_) {} }
  function makeCaption(platform, topic, audience, tone) {
    const lead = 'Nababi Ristorante-এ '+topic+'.';
    const close = 'আপনাদের জন্যই আমাদের এই আয়োজন। বিস্তারিত জানতে বা যোগাযোগ করতে আমাদের মেসেজ করুন।';
    if (platform === 'facebook') return lead+'\n\n'+close+'\n\n#NababiRistorante #Rome #GoodFoodGoodMood';
    if (platform === 'instagram') return '✨ '+lead+'\n\n'+close+'\n\n#NababiRistorante #IndianFood #BangladeshiFood #RomeFood';
    if (platform === 'tiktok') return lead+' 🍽️ '+close+' #NababiRistorante #FoodTok';
    return 'নমস্কার! Nababi Ristorante-এর আপডেট: '+topic+'.\n\n'+close;
  }

  document.addEventListener('submit', event => {
    const form = event.target;
    if (!form || form.id !== 'socialDraftBuilder') return;
    event.preventDefault();
    const data = new FormData(form);
    const topic = String(data.get('topic') || '').trim();
    const audience = String(data.get('audience') || 'সাধারণ গ্রাহক').trim();
    const tone = String(data.get('tone') || 'বন্ধুত্বপূর্ণ ও আকর্ষণীয়');
    const selected = data.getAll('platform');
    const status = document.getElementById('socialDraftStatus');
    if (!topic) { if (status) status.textContent = 'পোস্টের বিষয় লিখুন।'; return; }
    if (!selected.length) { if (status) status.textContent = 'অন্তত একটি প্ল্যাটফর্ম বেছে নিন।'; return; }
    drafts = selected.map(id => {
      const platform = platforms.find(p => p.id === id);
      return {platform:id,platformName:platform.name,caption:makeCaption(id,topic,audience,tone),updatedAt:new Date().toISOString()};
    });
    persist();
    const list = document.getElementById('socialDraftList');
    if (list) list.innerHTML = renderDrafts();
    if (status) status.textContent = 'খসড়া তৈরি হয়েছে। এগুলো এখনো প্রকাশ করা হয়নি।';
  });

  document.addEventListener('input', event => {
    const field = event.target.closest('[data-social-draft]');
    if (!field) return;
    const index = Number(field.dataset.socialDraft);
    if (drafts[index]) drafts[index].caption = field.value;
  });

  document.addEventListener('click', async event => {
    const copy = event.target.closest('[data-social-copy]');
    if (copy) {
      const index = Number(copy.dataset.socialCopy), caption = drafts[index]?.caption || '';
      try {
        await navigator.clipboard.writeText(caption);
        copy.textContent = 'কপি হয়েছে';
      } catch (_) {
        const area = document.querySelector('[data-social-draft="'+index+'"]');
        if (area) { area.focus(); area.select(); copy.textContent = 'সিলেক্ট হয়েছে · Ctrl+C চাপুন'; }
      }
      return;
    }
    const save = event.target.closest('[data-social-save]');
    if (save) {
      const index = Number(save.dataset.socialSave);
      const area = document.querySelector('[data-social-draft="'+index+'"]');
      if (drafts[index] && area) drafts[index].caption = area.value;
      persist();
      save.textContent = 'সংরক্ষিত';
      return;
    }
    if (event.target.closest('#socialClearDrafts')) {
      drafts = [];
      persist();
      const list = document.getElementById('socialDraftList');
      if (list) list.innerHTML = renderDrafts();
    }
  });

  window.NababiSocialAutomation = { page };
})();