(()=>{'use strict';
const cfg=window.NABABI_CONFIG||{},$=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy={
 bn:{title:'NABABI AI সহকারী',hello:'আসসালামু আলাইকুম! আমি NABABI AI। মেনু, বুকিং, খোলার সময় ও রেস্টুরেন্ট সম্পর্কে আমাকে প্রশ্ন করুন।',placeholder:'আপনার প্রশ্ন লিখুন…',send:'পাঠান',voice:'কথা বলুন',stop:'থামুন',listening:'শুনছি…',thinking:'তথ্য খুঁজছি…',fallback:'এই বিষয়ে আমার কাছে নিশ্চিত তথ্য নেই। অনুগ্রহ করে রেস্টুরেন্টে যোগাযোগ করুন: +39 393 3805350 অথবা nababiristorante@gmail.com।',menu:'বর্তমান মেনুতে পাওয়া যাচ্ছে',hours:'রেস্টুরেন্টের সময়সূচি',booking:'বুকিং করতে ওয়েবসাইটের Booking অংশে গিয়ে তারিখ, সময়, অতিথির সংখ্যা এবং সবুজ রঙের উপলব্ধ টেবিল নির্বাচন করুন। লাল টেবিল বুকড। একই টেবিলের বুকিং সময় থেকে ৯০ মিনিট পর্যন্ত সেটি অনুপলব্ধ থাকে।',event:'জন্মদিন বা বিয়ের/অনুষ্ঠানের জন্য Booking অংশে Birthday বা Event অপশন নির্বাচন করে অনুরোধ পাঠান।',recipe:'এই খাবারের নির্ভুল রেসিপি এখনো রেস্টুরেন্টের তথ্যভান্ডারে যোগ করা হয়নি। Admin Panel থেকে রেসিপি ও প্রস্তুতির ধাপ যোগ করলে আমি তা ব্যাখ্যা করতে পারব।',contact:'ঠিকানা: Via Vespasiano 73/75/77, Roma, Italy। ফোন/WhatsApp: +39 393 3805350। ইমেইল: nababiristorante@gmail.com।',noVoice:'এই ব্রাউজারে ভয়েস ইনপুট সমর্থিত নয়। অনুগ্রহ করে লিখে প্রশ্ন করুন.',menuEmpty:'এখনো কোনো উপলব্ধ খাবারের তথ্য মেনুতে পাওয়া যায়নি.'},
 it:{title:'Assistente NABABI AI',hello:'Assalamu Alaikum! Benvenuto. Sono NABABI AI. Chiedimi informazioni su menu, prenotazioni, orari e ristorante.',placeholder:'Scrivi la tua domanda…',send:'Invia',voice:'Parla',stop:'Stop',listening:'Ti ascolto…',thinking:'Cerco le informazioni…',fallback:'Non ho informazioni verificate su questo argomento. Contatta il ristorante: +39 393 3805350 oppure nababiristorante@gmail.com.',menu:'Piatti attualmente disponibili',hours:'Orari del ristorante',booking:'Per prenotare, vai alla sezione Booking, scegli data, ora, numero di ospiti e un tavolo verde disponibile. I tavoli rossi sono occupati. Ogni prenotazione blocca lo stesso tavolo per 90 minuti dall’orario selezionato.',event:'Per compleanni, matrimoni o altri eventi, seleziona Birthday o Event nella sezione Booking e invia la richiesta.',recipe:'La ricetta verificata di questo piatto non è ancora stata aggiunta alla base di conoscenza. Un amministratore può inserirla dal pannello Admin.',contact:'Indirizzo: Via Vespasiano 73/75/77, Roma, Italia. Telefono/WhatsApp: +39 393 3805350. Email: nababiristorante@gmail.com.',noVoice:'Questo browser non supporta l’inserimento vocale. Scrivi la tua domanda.',menuEmpty:'Nessun piatto disponibile trovato nel menu.'},
 en:{title:'NABABI AI Assistant',hello:'Assalamu Alaikum! Welcome. I am NABABI AI. Ask me about the menu, bookings, opening hours and the restaurant.',placeholder:'Type your question…',send:'Send',voice:'Speak',stop:'Stop',listening:'Listening…',thinking:'Checking information…',fallback:'I do not have verified information about that. Please contact the restaurant: +39 393 3805350 or nababiristorante@gmail.com.',menu:'Currently available menu items',hours:'Restaurant opening hours',booking:'To book, open the Booking section, choose a date, time, party size and a green available table. Red tables are booked. Each booking blocks the same table for 90 minutes from the selected reservation time.',event:'For birthdays, weddings or other events, choose Birthday or Event in the Booking section and send your request.',recipe:'A verified recipe for this dish has not been added to the knowledge base yet. An administrator can add its ingredients and preparation steps in the Admin Panel.',contact:'Address: Via Vespasiano 73/75/77, Rome, Italy. Phone/WhatsApp: +39 393 3805350. Email: nababiristorante@gmail.com.',noVoice:'Voice input is not supported in this browser. Please type your question.',menuEmpty:'No available menu items were found.'}
};
let lang='en',db=null,faq=[],dishes=[],socialLinks=[],deliveryLinks=[],recognition=null,chat=null,input=null,status=null,knowledgePromise=null,voiceConsent=false,voiceRecorder=null,voiceFallbackBusy=false;
const tr=k=>(copy[lang]||copy.en)[k]||copy.en[k];
function normalize(s){return String(s||'').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim()}
function addMessage(text,who){const row=document.createElement('div');row.className='nababi-ai-message '+(who==='user'?'is-user':'is-assistant');const avatar=document.createElement('span');avatar.className='nababi-ai-avatar';avatar.setAttribute('aria-hidden','true');avatar.innerHTML=who==='user'?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.7-4 3.2-6 7.5-6s6.8 2 7.5 6"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 2.2 5.2L20 9l-5.8 1.8L12 16l-2.2-5.2L4 9l5.8-1.8L12 2Z"/><path d="M19 15v2m-1-1h2M5 16v2m-1-1h2"/></svg>';const bubble=document.createElement('div');bubble.className='nababi-ai-bubble';bubble.textContent=text;row.append(avatar,bubble);if(who!=='user'){const replay=document.createElement('button');replay.type='button';replay.className='nababi-ai-replay';replay.textContent='🔊';replay.title=lang==='bn'?'উত্তর শুনুন':lang==='it'?'Ascolta la risposta':'Listen to answer';replay.setAttribute('aria-label',replay.title);replay.onclick=()=>say(bubble.textContent);row.append(replay)}chat.append(row);chat.scrollTop=chat.scrollHeight;return row}
function renderQuickLinks(row,question){
 if(row.querySelector('.nababi-ai-quicklinks'))return;
 const q=normalize(question);
 const wantsMap=/(google\s*maps?|map|location|directions?|address|লোকেশন|ম্যাপ|ঠিকানা|পথ|ম্যাপে|indirizzo|mappa|indicazioni|posizione)/.test(q);
 const wantsBooking=/(booking|book|reservation|reserve|prenot|বুকিং|টেবিল বুক)/.test(q);
 const wantsMenu=/(digital menu|menu link|menu online|মেনুর লিংক|মেনু লিংক|মেনু দেখ|menu digitale)/.test(q);
 const wantsPhone=/(phone|call|telephone|whatsapp|ফোন|কল|হোয়াটসঅ্যাপ|হোয়াটসঅ্যাপ|telefono|chiama)/.test(q);
 const wantsEmail=/(email|e mail|ইমেইল|মেইল|posta elettronica)/.test(q);
 const wantsAllSocial=/(social media|social links|social network|সোশ্যাল মিডিয়া|সোশ্যাল মিডিয়া|সোশ্যাল লিংক|social)/.test(q);
 const wantsDelivery=/(delivery|deliver|food order|order online|ডেলিভারি|অনলাইন অর্ডার|consegna|ordinare)/.test(q);
 const platformMatches=socialLinks.filter(x=>{const platform=normalize(x.platform||'');return platform&&q.includes(platform)});
 const requestedSocial=wantsAllSocial?socialLinks:platformMatches;
 const requestedDelivery=wantsDelivery?deliveryLinks:[];
 const labels=lang==='bn'?{title:'আপনার চাওয়া লিংক',map:'Google Maps-এ লোকেশন',phone:'ফোন / WhatsApp',email:'ইমেইল',booking:'টেবিল বুকিং',menu:'ডিজিটাল মেনু',delivery:'ডেলিভারি'}:lang==='it'?{title:'Link richiesti',map:'Apri Google Maps',phone:'Chiama / WhatsApp',email:'Email',booking:'Prenota un tavolo',menu:'Menu digitale',delivery:'Consegna'}:{title:'Requested links',map:'Open Google Maps',phone:'Call / WhatsApp',email:'Email',booking:'Book a table',menu:'Digital menu',delivery:'Delivery'};
 const wrap=document.createElement('div');wrap.className='nababi-ai-quicklinks';
 const heading=document.createElement('strong');heading.textContent=labels.title;wrap.append(heading);
 const add=(label,url,icon)=>{if(!url)return;const a=document.createElement('a');a.href=url;a.textContent=icon+' '+label;if(url.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer'}wrap.append(a)};
 if(wantsMap)add(labels.map,'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Via Vespasiano 73/75/77, Roma, Italy'),'📍');
 if(wantsPhone)add(labels.phone,'tel:+393933805350','☎');
 if(wantsEmail)add(labels.email,'mailto:nababiristorante@gmail.com','✉');
 if(wantsBooking)add(labels.booking,'/#booking','▣');
 if(wantsMenu)add(labels.menu,'/digital-menu.html','☷');
 requestedSocial.forEach(x=>add(x.platform||'Social',x.url,'↗'));
 requestedDelivery.forEach(x=>add(x.name||labels.delivery,x.url,'↗'));
 if(!wrap.querySelector('a'))return;
 row.append(wrap);
}
let speechRunId=0;
function pickSpeechVoice(synth,locale){
 const voices=synth.getVoices(),prefix=locale.split('-')[0].toLowerCase();
 const matching=voices.filter(v=>(v.lang||'').toLowerCase().startsWith(prefix));
 if(!matching.length)return null;
 const exact=matching.filter(v=>(v.lang||'').toLowerCase()===locale.toLowerCase());
 const pool=exact.length?exact:matching;
 const quality=/neural|natural|premium|enhanced|google|microsoft|siri/i;
 return pool.slice().sort((a,b)=>{
  const score=v=>((v.lang||'').toLowerCase()===locale.toLowerCase()?100:60)+(quality.test(v.name||'')?25:0)+(v.default?4:0)+(v.localService?2:0);
  return score(b)-score(a);
 })[0];
}
function speechChunks(value){
 const sentences=String(value||'').replace(/https?:\/\/\S+/g,'').replace(/\s+/g,' ').trim().match(/[^.!?。！？]+[.!?。！？]?/g)||[String(value||'')];
 const chunks=[];let current='';
 sentences.forEach(sentence=>{
  const part=sentence.trim();if(!part)return;
  if((current+' '+part).trim().length<=220){current=(current+' '+part).trim();return;}
  if(current)chunks.push(current);
  if(part.length<=220){current=part;return;}
  for(let i=0;i<part.length;i+=200)chunks.push(part.slice(i,i+200));
  current='';
 });
 if(current)chunks.push(current);
 return chunks;
}
async function say(text){
 if(!('speechSynthesis'in window)||typeof SpeechSynthesisUtterance==='undefined'){if(status)status.textContent=lang==='bn'?'এই ব্রাউজারে ভয়েস উত্তর সমর্থিত নয়।':'Speech output is not supported in this browser.';return;}
 const synth=window.speechSynthesis,run=++speechRunId;
 synth.cancel();
 let voices=synth.getVoices();
 if(!voices.length){
  await new Promise(resolve=>{
   let finished=false;const done=()=>{if(finished)return;finished=true;try{synth.removeEventListener('voiceschanged',done)}catch{}resolve()};
   try{synth.addEventListener('voiceschanged',done,{once:true})}catch{}
   setTimeout(done,900);
  });
  if(run!==speechRunId)return;
  voices=synth.getVoices();
 }
 const locale=lang==='bn'?'bn-BD':lang==='it'?'it-IT':'en-US';
 const voice=pickSpeechVoice({getVoices:()=>voices},locale);
 const chunks=speechChunks(text);
 if(!chunks.length)return;
 let index=0;
 const speakNext=()=>{
  if(run!==speechRunId||index>=chunks.length){if(run===speechRunId&&status)status.textContent='';return;}
  const utterance=new SpeechSynthesisUtterance(chunks[index++]);
  utterance.lang=locale;utterance.rate=0.86;utterance.pitch=1;utterance.volume=1;
  if(voice)utterance.voice=voice;
  utterance.onstart=()=>{if(run===speechRunId&&status)status.textContent=lang==='bn'?'উত্তর শোনানো হচ্ছে…':lang==='it'?'Riproduzione della risposta…':'Speaking…'};
  utterance.onend=speakNext;
  utterance.onerror=()=>{if(run===speechRunId&&status)status.textContent=lang==='bn'?'ভয়েস চালাতে সমস্যা হচ্ছে। আবার 🔊 চাপুন।':lang==='it'?'Problema nella riproduzione audio. Riprova.':'Audio playback problem. Please try again.'};
  try{synth.speak(utterance)}catch(e){if(status)status.textContent='Voice playback unavailable.'}
 };
 speakNext();
}
function hoursAnswer(){return lang==='bn'?'রবিবার ০৮:০০–২৩:৩০, সোমবার ০৮:০০–২৩:৩০, মঙ্গলবার ০৮:০০–২৩:৩০, বুধবার ০৮:০০–২৩:৪০, বৃহস্পতিবার ০৮:০০–২৩:৩০, শুক্রবার ০৮:০০–২৩:৩০, শনিবার ০৮:০০–২৩:০০।':lang==='it'?'Domenica 08:00–23:30 · Lunedì 08:00–23:30 · Martedì 08:00–23:30 · Mercoledì 08:00–23:40 · Giovedì 08:00–23:30 · Venerdì 08:00–23:30 · Sabato 08:00–23:00.':'Sunday 08:00–23:30 · Monday 08:00–23:30 · Tuesday 08:00–23:30 · Wednesday 08:00–23:40 · Thursday 08:00–23:30 · Friday 08:00–23:30 · Saturday 08:00–23:00.'}
function bestFaq(q){const n=normalize(q),tokens=n.split(' ').filter(x=>x.length>1);let best=null,score=0;for(const item of faq){const keys=[...(item.keywords||[]),item.question_bn,item.question_it,item.question_en].filter(Boolean).map(normalize);let value=0;for(const k of keys){if(!k)continue;if(n===k)value=Math.max(value,12);else if(n.includes(k)||k.includes(n))value=Math.max(value,8+Math.min(k.length,40)/20);const kt=k.split(' ').filter(x=>x.length>1);const overlap=tokens.filter(t=>kt.some(w=>w===t||w.includes(t)||t.includes(w))).length;if(overlap)value=Math.max(value,overlap*2.5);}if(value>score){score=value;best=item}}return score>=2.5?best:null}
function answerQuestion(raw){const q=normalize(raw);if(!q)return tr('fallback');
const found=bestFaq(raw);if(found){const answer=found['answer_'+lang]||found.answer_bn||found.answer_it||found.answer_en;if(answer)return answer;}
if(/(hour|open|close|সময়|সময়|খোলা|বন্ধ|orari|aperto|chiuso)/.test(q))return hoursAnswer();
if(/(book|booking|reserv|table|টেবিল|বুকিং|prenot|tavolo)/.test(q))return tr('booking');
if(/(birthday|wedding|event|জন্মদিন|বিয়ে|বিয়ে|অনুষ্ঠান|compleanno|matrimonio)/.test(q))return tr('event');
if(/(address|where|contact|phone|email|ঠিকানা|ফোন|যোগাযোগ|indirizzo|contatto|telefono)/.test(q))return tr('contact');
if(/(recipe|cook|prepare|ingredient|রান্না|তৈরি|উপকরণ|রেসিপি|ricetta|cucin|ingredienti)/.test(q))return tr('recipe');
const matched=dishes.filter(d=>{const values=[d.name,d.name_bn,d.name_it,d.name_en,d.category,d.description,d.description_bn,d.description_it,d.description_en].filter(Boolean).map(normalize);return values.some(v=>v&&q.includes(v))});
if(matched.length){return matched.slice(0,5).map(d=>{const name=d['name_'+lang]||d.name||'Menu item',desc=d['description_'+lang]||d.description||'',price=d.price!=null?' · €'+Number(d.price).toFixed(2):'';return name+price+(desc?' — '+desc:'')}).join('\n')}
if(/(menu|food|dish|eat|খাবার|মেনু|খেতে|পদ|piatto|cibo|mangiare)/.test(q)){const items=dishes.slice(0,8).map(d=>(d['name_'+lang]||d.name||'')+(d.price!=null?' (€'+Number(d.price).toFixed(2)+')':''));return items.length?tr('menu')+':\n'+items.join('\n'):tr('menuEmpty')}

return tr('fallback')}
async function loadKnowledge(){try{if(!window.supabase||!cfg.SUPABASE_URL||!cfg.SUPABASE_ANON_KEY)return;db=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);const [k,m,social,delivery]=await Promise.all([db.from('site_settings').select('setting_value').eq('setting_key','nababi_ai_knowledge').maybeSingle(),db.from('menu_items').select('name,name_it,name_en,name_bn,description,description_it,description_en,description_bn,category,price,is_available').eq('is_available',true).limit(100),db.from('social_links').select('platform,url').eq('is_active',true).order('display_order'),db.from('food_delivery_links').select('name,url').eq('is_active',true).order('sort_order')]);if(!k.error&&k.data?.setting_value){try{faq=JSON.parse(k.data.setting_value)||[]}catch(e){console.warn('NABABI AI knowledge format error',e)}}if(!m.error)dishes=m.data||[];if(!social.error)socialLinks=(social.data||[]).filter(x=>/^https:\/\//i.test(x.url||''));if(!delivery.error)deliveryLinks=(delivery.data||[]).filter(x=>/^https:\/\//i.test(x.url||''));}catch(e){console.warn('NABABI AI data unavailable',e)}}
async function askGenerativeAssistant(message){if(!db)throw new Error('AI service is not initialized');const {data,error}=await db.functions.invoke('nababi-ai-chat',{body:{message:String(message||'').slice(0,1200),language:lang}});if(error)throw error;const answer=String(data?.answer||'').trim();if(!answer)throw new Error('AI returned an empty answer');return answer}
async function respond(text){addMessage(text,'user');const wait=addMessage(tr('thinking'),'assistant');try{if(knowledgePromise)await knowledgePromise;let answer;try{answer=await askGenerativeAssistant(text)}catch(aiError){console.warn('NABABI generative AI unavailable; using verified local answers',aiError);answer=answerQuestion(text)}const bubble=wait.querySelector('.nababi-ai-bubble');if(bubble)bubble.textContent=answer;renderQuickLinks(wait,text);chat.scrollTop=chat.scrollHeight;if($('#nababiAiSpeak')?.checked)say(answer)}catch(e){const bubble=wait.querySelector('.nababi-ai-bubble');if(bubble)bubble.textContent=tr('fallback');console.warn('NABABI AI response failed',e)}}
function setListening(on){const b=$('#nababiAiMic');if(b){b.classList.toggle('is-listening',on);b.textContent=on?'■':'🎙';b.setAttribute('aria-label',on?tr('stop'):tr('voice'));}}
async function audioBlobToWav(blob){
 const AudioContextClass=window.AudioContext||window.webkitAudioContext;
 if(!AudioContextClass)throw new Error('Audio conversion is not supported on this device.');
 const context=new AudioContextClass();
 try{
  const decoded=await context.decodeAudioData(await blob.arrayBuffer());
  const targetRate=16000,targetLength=Math.ceil(decoded.duration*targetRate);
  if(!targetLength||targetLength>targetRate*22)throw new Error('Please record a shorter voice message.');
  const channels=Array.from({length:decoded.numberOfChannels},(_,i)=>decoded.getChannelData(i));
  const pcm=new ArrayBuffer(44+targetLength*2),view=new DataView(pcm);
  const writeText=(offset,value)=>{for(let i=0;i<value.length;i++)view.setUint8(offset+i,value.charCodeAt(i))};
  writeText(0,'RIFF');view.setUint32(4,36+targetLength*2,true);writeText(8,'WAVE');writeText(12,'fmt ');
  view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);
  view.setUint32(24,targetRate,true);view.setUint32(28,targetRate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);
  writeText(36,'data');view.setUint32(40,targetLength*2,true);
  for(let i=0;i<targetLength;i++){
   const source=i*decoded.sampleRate/targetRate,lo=Math.floor(source),hi=Math.min(lo+1,decoded.length-1),mix=source-lo;
   let sample=0;for(const channel of channels)sample+=channel[lo]*(1-mix)+channel[hi]*mix;
   sample/=channels.length;sample=Math.max(-1,Math.min(1,sample));
   view.setInt16(44+i*2,sample<0?sample*0x8000:sample*0x7fff,true);
  }
  return new Blob([pcm],{type:'audio/wav'});
 }finally{try{await context.close()}catch{}}
}
function blobToBase64(blob){
 return blob.arrayBuffer().then(buffer=>{
  const bytes=new Uint8Array(buffer);let binary='';
  for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,Math.min(i+0x8000,bytes.length)));
  return btoa(binary);
 });
}
async function transcribeVoice(blob){
 if(!db)throw new Error('Voice service is not initialized.');
 const wav=await audioBlobToWav(blob);
 if(wav.size>1200000)throw new Error('Voice recording is too large. Please try a shorter message.');
 const audioBase64=await blobToBase64(wav);
 const {data,error}=await db.functions.invoke('nababi-ai-chat',{body:{action:'transcribe',audioBase64,mimeType:'audio/wav',language:lang}});
 if(error)throw error;
 const transcript=String(data?.transcript||'').trim().slice(0,1200);
 if(!transcript)throw new Error('No speech was recognized. Please try again.');
 return transcript;
}
async function startRecorderVoice(){
 if(voiceRecorder&&voiceRecorder.state!=='inactive'){voiceRecorder.stop();return;}
 if(voiceFallbackBusy)return;
 if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){
  status.textContent=lang==='bn'?'এই ব্রাউজারে মাইক্রোফোন রেকর্ডিং সমর্থিত নয়। অনুগ্রহ করে লিখুন।':lang==='it'?'La registrazione audio non è supportata. Scrivi il messaggio.':'Microphone recording is not supported here. Please type your message.';
  return;
 }
 if(!voiceConsent){
  const notice=lang==='bn'?'ভয়েস বুঝতে আপনার রেকর্ডিং নিরাপদ সংযোগে Google Gemini-তে পাঠিয়ে লেখায় রূপান্তর করা হবে। এই ওয়েবসাইট অডিও ফাইল হিসেবে সংরক্ষণ করবে না। Google-এর সেবা নীতিমালা প্রযোজ্য। চালিয়ে যাবেন?':lang==='it'?'Per riconoscere la voce, la registrazione sarà inviata tramite connessione sicura a Google Gemini per la trascrizione. Il sito non salva il file audio; si applicano le norme di Google. Vuoi continuare?':'To recognize your voice, the recording will be sent securely to Google Gemini for transcription. This website does not save the audio file; Google’s service policies apply. Continue?';
  if(!window.confirm(notice)){status.textContent='';return;}
  voiceConsent=true;
 }
 voiceFallbackBusy=true;
 try{
  const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  const preferred=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'];
  const mimeType=preferred.find(type=>MediaRecorder.isTypeSupported?.(type));
  const recorder=new MediaRecorder(stream,mimeType?{mimeType}:undefined),parts=[];
  voiceRecorder=recorder;
  recorder.ondataavailable=e=>{if(e.data?.size)parts.push(e.data)};
  recorder.onerror=()=>{stream.getTracks().forEach(track=>track.stop());voiceRecorder=null;voiceFallbackBusy=false;setListening(false);status.textContent=lang==='bn'?'রেকর্ডিংয়ে সমস্যা হয়েছে। আবার চেষ্টা করুন।':'Recording failed. Please try again.'};
  recorder.onstop=async()=>{
   stream.getTracks().forEach(track=>track.stop());voiceRecorder=null;setListening(false);
   status.textContent=lang==='bn'?'কথা বুঝে নিচ্ছি…':lang==='it'?'Trascrizione in corso…':'Transcribing your voice…';
   try{const transcript=await transcribeVoice(new Blob(parts,{type:recorder.mimeType||'audio/webm'}));status.textContent='';input.value=transcript;respond(transcript);input.value='';}
   catch(error){console.warn('NABABI voice transcription failed',error);status.textContent=lang==='bn'?'কথা শনাক্ত করা যায়নি। আবার চেষ্টা করুন অথবা লিখে পাঠান।':lang==='it'?'Voce non riconosciuta. Riprova o scrivi il messaggio.':'Could not recognize speech. Try again or type your message.';}
   finally{voiceFallbackBusy=false}
  };
  recorder.start();setListening(true);
  status.textContent=lang==='bn'?'বলুন… শেষ হলে মাইক্রোফোনে আবার চাপুন (সর্বোচ্চ ২০ সেকেন্ড)।':lang==='it'?'Parla… premi di nuovo il microfono per terminare (max 20 secondi).':'Speak… tap the microphone again to finish (max 20 seconds).';
  setTimeout(()=>{if(recorder.state!=='inactive')recorder.stop()},20000);
 }catch(error){
  voiceFallbackBusy=false;setListening(false);
  status.textContent=error?.name==='NotAllowedError'||error?.name==='SecurityError'
   ?(lang==='bn'?'মাইক্রোফোন অনুমতি দিন এবং HTTPS-এ সাইটটি খুলুন।':lang==='it'?'Consenti l’accesso al microfono e apri il sito tramite HTTPS.':'Allow microphone access and open the site over HTTPS.')
   :(lang==='bn'?'মাইক্রোফোন চালু করা যায়নি। আবার চেষ্টা করুন।':lang==='it'?'Impossibile avviare il microfono. Riprova.':'Could not start the microphone. Please try again.');
 }
}
function startVoice(){
 if(recognition){try{recognition.stop()}catch{}recognition=null;setListening(false);return;}
 const C=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!C){startRecorderVoice();return;}
 try{
  recognition=new C();recognition.lang=lang==='bn'?'bn-BD':lang==='it'?'it-IT':'en-US';recognition.interimResults=false;recognition.maxAlternatives=1;
  recognition.onstart=()=>{status.textContent=tr('listening');setListening(true)};
  recognition.onerror=e=>{
   const reason=e.error;recognition=null;setListening(false);
   if(['service-not-allowed','network','language-not-supported','no-speech'].includes(reason)){status.textContent='';startRecorderVoice();}
   else status.textContent=tr('noVoice')+' ('+reason+')';
  };
  recognition.onend=()=>{recognition=null;setListening(false)};
  recognition.onresult=e=>{const transcript=e.results?.[0]?.[0]?.transcript?.trim()||'';status.textContent='';if(transcript)respond(transcript);else startRecorderVoice();};
  recognition.start();
 }catch(error){recognition=null;setListening(false);startRecorderVoice()}
}
function mount(){if(document.getElementById('nababiAiRoot'))return;lang=(document.documentElement.lang||'en').slice(0,2);if(!copy[lang])lang='en';
const root=document.createElement('div');root.id='nababiAiRoot';root.innerHTML='<button id="nababiAiLauncher" class="nababi-ai-launcher" type="button" aria-label="Open NABABI AI"><svg class="nababi-ai-launcher-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.7-4 3.2-6 7.5-6s6.8 2 7.5 6"/></svg><b>AI</b></button><section id="nababiAiPanel" class="nababi-ai-panel" aria-label="NABABI AI assistant" hidden><header class="nababi-ai-head"><div><small>♛ NABABI RISTORANTE</small><strong id="nababiAiHeadTitle">'+esc(tr('title'))+'</strong></div><select id="nababiAiLanguage" aria-label="Language"><option value="bn">বাংলা</option><option value="it">Italiano</option><option value="en">English</option></select><button id="nababiAiClose" type="button" aria-label="Close">×</button></header><div id="nababiAiChat" class="nababi-ai-chat" aria-live="polite"></div><div class="nababi-ai-tools"><label><input id="nababiAiSpeak" type="checkbox" checked> '+(lang==='bn'?'উত্তর পড়ে শোনান':lang==='it'?'Leggi le risposte':'Read answers aloud')+'</label><span id="nababiAiStatus"></span></div><form id="nababiAiForm" class="nababi-ai-form"><button id="nababiAiMic" type="button" aria-label="'+esc(tr('voice'))+'">🎙</button><input id="nababiAiInput" maxlength="700" autocomplete="off" placeholder="'+esc(tr('placeholder'))+'" required><button type="submit">'+esc(tr('send'))+'</button></form><p class="nababi-ai-note">'+(lang==='bn'?'NABABI AI Concierge · সম্মতি দিলে অডিও Google Gemini-তে ট্রান্সক্রিপশনের জন্য পাঠানো হয়।':lang==='it'?'NABABI AI Concierge · con il tuo consenso, l’audio viene inviato a Google Gemini per la trascrizione.':'AI concierge · voice audio is sent securely to Google Gemini for transcription after you confirm.')+'</p></section>';document.body.append(root);chat=$('#nababiAiChat');input=$('#nababiAiInput');status=$('#nababiAiStatus');addMessage(tr('hello'),'assistant');const languagePicker=$('#nababiAiLanguage');languagePicker.value=lang;languagePicker.onchange=()=>{lang=languagePicker.value;$('#nababiAiInput').placeholder=tr('placeholder');$('#nababiAiForm button[type=submit]').textContent=tr('send');$('#nababiAiMic').setAttribute('aria-label',tr('voice'));$('#nababiAiHeadTitle').textContent=tr('title');addMessage(tr('hello'),'assistant')};$('#nababiAiLauncher').onclick=()=>{$('#nababiAiPanel').hidden=false;$('#nababiAiLauncher').hidden=true;input.focus()};$('#nababiAiClose').onclick=()=>{$('#nababiAiPanel').hidden=true;$('#nababiAiLauncher').hidden=false;if(recognition){try{recognition.stop()}catch{}recognition=null;setListening(false)}};$('#nababiAiMic').onclick=startVoice;$('#nababiAiForm').onsubmit=e=>{e.preventDefault();const q=input.value.trim();if(q)respond(q);input.value='';};knowledgePromise=loadKnowledge();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
