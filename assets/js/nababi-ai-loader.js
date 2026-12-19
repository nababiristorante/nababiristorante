(()=>{'use strict';
const assistantPath='assets/js/nababi-ai-assistant.js';
function showRecovery(){
 if(document.getElementById('nababiAiRoot')||document.getElementById('nababiAiRecovery'))return;
 const root=document.createElement('div');root.id='nababiAiRecovery';
 root.style.cssText='position:fixed!important;right:16px!important;bottom:16px!important;z-index:2147483647!important;font-family:Arial,sans-serif!important;color:#f7e9c9!important;';
 const button=document.createElement('button');button.type='button';button.textContent='NABABI AI';button.setAttribute('aria-label','NABABI AI support');
 button.style.cssText='border:2px solid #e7b85b!important;border-radius:999px!important;background:#080e10!important;color:#ffdc91!important;padding:16px 18px!important;font-weight:700!important;box-shadow:0 6px 24px #000b!important;cursor:pointer!important;';
 const panel=document.createElement('div');panel.hidden=true;panel.style.cssText='width:min(310px,calc(100vw - 32px))!important;margin-bottom:10px!important;padding:16px!important;border:1px solid #e7b85b!important;border-radius:14px!important;background:#080e10!important;box-shadow:0 12px 35px #000c!important;line-height:1.5!important;font-size:14px!important;';
 const title=document.createElement('strong');title.textContent='NABABI AI';title.style.cssText='display:block!important;color:#ffdc91!important;font-size:18px!important;margin-bottom:8px!important;';
 const message=document.createElement('p');message.textContent='L’assistente AI non è riuscito a caricarsi. Puoi contattare direttamente il ristorante.';message.style.cssText='margin:0 0 12px!important;';
 const phone=document.createElement('a');phone.href='https://wa.me/393933805350';phone.textContent='WhatsApp';phone.style.cssText='display:inline-block!important;margin-right:12px!important;color:#ffdc91!important;';
 const email=document.createElement('a');email.href='mailto:nababiristorante@gmail.com';email.textContent='Email';email.style.cssText='display:inline-block!important;color:#ffdc91!important;';
 const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','Close');close.style.cssText='float:right!important;border:0!important;background:transparent!important;color:#ffdc91!important;font-size:22px!important;cursor:pointer!important;';
 close.onclick=()=>{panel.hidden=true};
 panel.append(close,title,message,phone,email);button.onclick=()=>{panel.hidden=!panel.hidden};root.append(panel,button);document.body.append(root);
}
function boot(attempt){
 if(document.getElementById('nababiAiRoot'))return;
 const script=document.createElement('script');
 script.src=assistantPath+'?v=20261220-recovery'+(attempt?'&retry='+attempt:'');
 script.async=true;
 let settled=false;
 const check=()=>{if(settled)return;settled=true;setTimeout(()=>{if(!document.getElementById('nababiAiRoot')){if(attempt<1)boot(attempt+1);else showRecovery()}},1200)};
 script.onload=check;
 script.onerror=()=>{if(settled)return;settled=true;if(attempt<1)boot(attempt+1);else showRecovery()};
 document.head.appendChild(script);
}
function start(){boot(0);setTimeout(()=>{if(!document.getElementById('nababiAiRoot')&&!document.getElementById('nababiAiRecovery'))boot(1)},3500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();