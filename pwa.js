(function(){
  var h=document.head;
  function add(tag,attrs){var e=document.createElement(tag);for(var k in attrs)e.setAttribute(k,attrs[k]);h.appendChild(e);}
  add('link',{rel:'manifest',href:'manifest.json'});
  add('meta',{name:'theme-color',content:'#7C5CD6'});
  add('meta',{name:'mobile-web-app-capable',content:'yes'});
  add('meta',{name:'apple-mobile-web-app-capable',content:'yes'});
  add('meta',{name:'apple-mobile-web-app-title',content:'Absensi DF'});
  add('meta',{name:'apple-mobile-web-app-status-bar-style',content:'default'});
  add('link',{rel:'apple-touch-icon',href:'icon-192.png'});

  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});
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
    document.body.appendChild(b);
  }
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();deferred=e;
    tombol('📲 Install Aplikasi',function(b){
      deferred.prompt();
      deferred.userChoice.then(function(){deferred=null;b.remove();});
    });
  });
  window.addEventListener('appinstalled',function(){var b=document.getElementById('btnInstallPWA');if(b)b.remove();});

  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  if(ios){
    window.addEventListener('load',function(){
      tombol('📲 Install',function(b){
        alert('Cara install di iPhone:\n1. Tekan tombol Share (kotak panah atas) di Safari\n2. Pilih "Add to Home Screen" / "Tambah ke Layar Utama"\n3. Tekan Add');
      });
    });
  }
})();
