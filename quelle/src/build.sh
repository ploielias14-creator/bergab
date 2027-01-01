#!/bin/sh
# Setzt index.html aus den Teilen zusammen
cd "$(dirname "$0")"
{ cat head.html; cat peer.min.js; echo '</script><script>'; echo "addEventListener('error',()=>{if(!window.ok3d)document.getElementById('sub').textContent='Die 3D-Ansicht startet hier nicht. Bitte neu laden oder einen anderen Browser nehmen.'});"; cat a.js en.js sprache.js b.js tempo.js hot.js bau.js fest.js mx.js mx2.js sco.js skb.js ski.js berg.js bilder.js bilder2.js shop.js k.js klei.js snd.js d.js e.js x.js m.js h.js w.js wa.js ma.js stadt.js o.js spot.js park.js r.js p.js g.js pot.js ck.js karr.js cont.js sich.js tour.js hilfe.js stil.js netz.js replay.js c.js; } | sed "s/^let lt=0,acc=0,sl=0,nf=0;/window.ok3d=1;&/" > ../index.html
