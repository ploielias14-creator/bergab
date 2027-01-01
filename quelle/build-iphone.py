# Baut aus index.html die installierbare Web-App in iphone-app/. Aufruf: build-iphone.py <three.min.js> <Ordner mit Schriften>
import sys,re,base64,hashlib,json,pathlib
three,fonts=map(pathlib.Path,sys.argv[1:3]);here=pathlib.Path(__file__).parent;out=here/'iphone-app'
s=(here/'index.html').read_text()
def r(a,b):
    global s
    assert s.count(a)==1,a
    s=s.replace(a,b)
css=''.join('@font-face{font-family:"Barlow Condensed";font-weight:%s;font-style:%s;src:url(data:font/woff2;base64,%s) format("woff2")}\n'%(w,st,base64.b64encode((fonts/f'barlow-condensed-latin-{w}-{st}.woff2').read_bytes()).decode()) for w,st in((600,'normal'),(700,'normal'),(900,'italic')))
s,n=re.subn(r'<link rel="stylesheet" href="https://fonts.googleapis[^>]*>',lambda m:'''<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#23566b">
<style>'''+css+'</style>',s);assert n==1
r('width=device-width,','viewport-fit=cover,width=device-width,')
r('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js')
i=s.rindex('</style>')
s=s[:i]+'''
/* Platz für Kameraausschnitt und Home-Balken */
#hud{inset:max(12px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) auto max(14px,env(safe-area-inset-left))}
@media(orientation:landscape){#hint,#toast{top:calc(max(12px,env(safe-area-inset-top)) + 60px)}}
#zl,#zr{top:calc(max(12px,env(safe-area-inset-top)) + 68px)}
#st{margin-left:env(safe-area-inset-left);margin-bottom:env(safe-area-inset-bottom)}#tb{margin-right:env(safe-area-inset-right);margin-bottom:env(safe-area-inset-bottom)}
#st[style*="top"]{margin:0}
.scr{padding:max(20px,4vh,env(safe-area-inset-top)) max(20px,env(safe-area-inset-right)) max(20px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left))}
#bar{top:max(12px,env(safe-area-inset-top));left:max(12px,env(safe-area-inset-left))}#mini{top:calc(max(12px,env(safe-area-inset-top)) + 58px);left:max(12px,env(safe-area-inset-left))}#panel{padding-right:max(12px,env(safe-area-inset-right))}
#inst{background:#14212cf2;color:#fff;border-radius:14px;padding:12px 16px;font-size:19px}
'''+s[i:]
r('<div id="post"></div>','<div id="inst" hidden>Als App installieren: in Safari auf Teilen tippen, dann „Zum Home-Bildschirm“.</div>\n<div id="post"></div>')
i=s.rindex('</script>')
s=s[:i]+'''
/* App-Betrieb: offline, Bildschirm bleibt an, Installationshinweis */
if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
$('inst').hidden=!!navigator.standalone||matchMedia('(display-mode:standalone)').matches||!/iPhone|iPad|iPod/.test(navigator.userAgent)&&!(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform));
{let wl=null;const keep=async()=>{if(wl||document.hidden||!navigator.wakeLock)return;try{wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>wl=null)}catch(e){}};document.addEventListener('pointerdown',keep)}
'''+s[i:]
(out/'index.html').write_text(s);(out/'three.min.js').write_bytes(three.read_bytes());(out/'.nojekyll').write_text('')
(out/'manifest.webmanifest').write_text(json.dumps({"name":"Slopestorm","short_name":"Slopestorm","lang":"de","start_url":"./","scope":"./","display":"standalone","background_color":"#23566b","theme_color":"#23566b","icons":[{"src":f"icon-{n}.png","sizes":f"{n}x{n}","type":"image/png"} for n in(192,512)]},indent=1))
F=['./','three.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']
h=hashlib.sha256(b''.join((out/(f if f!='./' else 'index.html')).read_bytes() for f in F)).hexdigest()[:10]
(out/'sw.js').write_text(f'''const V='bergab-{h}',F={json.dumps(F)};
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bergab-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{{ignoreSearch:true}})).then(r=>r||fetch(e.request)))}});
''')
