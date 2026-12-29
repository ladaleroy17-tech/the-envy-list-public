// The Envy List app attachment door: PWA install + future native app bridge.
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));}
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;const b=document.getElementById('install-envy-app');if(b)b.style.display='inline-block';});
window.EnvyListApp={install:async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;}else{alert('On iPhone: Share button, then Add to Home Screen.');}},version:'1.0.0',website:'https://ladaleroy17-tech.github.io/the-envy-list-public/'};
document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('install-envy-app');if(b)b.addEventListener('click',()=>window.EnvyListApp.install());});
