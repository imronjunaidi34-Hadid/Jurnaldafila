(function(){
  var h=document.head;
  function add(tag,attrs){var e=document.createElement(tag);for(var k in attrs)e.setAttribute(k,attrs[k]);h.appendChild(e);}
  add('link',{rel:'manifest',href:'manifest.json'});
  add('link',{rel:'icon',type:'image/png',href:'icon-192.png'});
  add('link',{rel:'apple-touch-icon',href:'apple-touch-icon.png'});
  add('meta',{name:'theme-color',content:'#7C5CD6'});
  add('meta',{name:'mobile-web-app-capable',content:'yes'});
  add('meta',{name:'apple-mobile-web-app-capable',content:'yes'});
  add('meta',{name:'apple-mobile-web-app-title',content:'Absensi DF'});

  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
      navigator.serviceWorker.register('sw.js').catch(function(e){console.log('SW gagal:',e);});
    });
  }
  var standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  if(standalone)return;

  var deferred=null;
  function tombol(teks,aksi){
    if(document.getElementById('btnInstallPWA'))return;
    var b=document.createElement('button');
    b.id='btnInstallPWA';b.textContent=teks;
    b.style.cssText='position:fixed;top:10px;right:10px;z-index:9999;background:#00A651;color:#fff;font-weight:800;font-size:12px;padding:10px 14px;border:0;border-radius:99px;box-shadow:0 4px 12px rgba(0,0,0,.25)';
    b.onclick=function(){aksi(b);};
    (document.body||document.documentElement).appendChild(b);
  }
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();deferred=e;
    var go=function(){tombol('📲 Install Aplikasi',function(b){deferred.prompt();deferred.userChoice.then(function(){deferred=null;b.remove();});});};
    if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
  });
  window.addEventListener('appinstalled',function(){var b=document.getElementById('btnInstallPWA');if(b)b.remove();});
  if(/iphone|ipad|ipod/i.test(navigator.userAgent)){
    window.addEventListener('load',function(){
      tombol('📲 Install',function(){
        alert('Cara install di iPhone:\n1. Buka lewat Safari\n2. Tekan tombol Share (kotak panah atas)\n3. Pilih "Add to Home Screen"\n4. Tekan Add');
      });
    });
  }
})();
