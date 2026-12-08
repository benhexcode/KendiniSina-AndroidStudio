(function(){
"use strict";
var SUB={Matematik:["📐","#4c6ef5"],Fizik:["⚛️","#f76707"],Kimya:["⚗️","#ae3ec9"],Biyoloji:["🧬","#2f9e44"],Tarih:["🏛️","#a0662b"],"Din Kültürü":["🕌","#0ca678"]};
var KEY="lt:v1",$a=document.getElementById("app"),$n=document.getElementById("nav");
var st={p:{},a:0,c:0,sb:{},set:{theme:"auto",sq:true,so:true,len:10},last:null};
try{var raw=localStorage.getItem(KEY);if(raw){var o=JSON.parse(raw);for(var k in o)st[k]=o[k];st.set=Object.assign({theme:"auto",sq:true,so:true,len:10},st.set)}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var units={},subs=DATA;subs.forEach(function(s){s.units.forEach(function(u){u.sid=s.id;units[u.id]=u})});
function nq(u){return u.topics.reduce(function(a,t){return a+t.q.length},0)}
function rec(u,ti){return st.p[u.id+"|"+ti]}
function pct(u){var t=u.topics.length,s=0;u.topics.forEach(function(_,i){var r=rec(u,i);if(r)s+=r.best});return t?Math.round(s/t):0}
function done(u){return u.topics.filter(function(_,i){return rec(u,i)}).length}
function color(sid){return SUB[sid][1]}
function theme(){var t=st.set.theme,d=t==="dark"||(t==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.setAttribute("data-t",d?"dark":"light");try{if(window.AndroidBridge)AndroidBridge.setTheme(t)}catch(e){}}
function go(h){location.hash=h}
var tab=9,Q=null;
function nav(on){if(on===null){$n.style.display="none";return}$n.style.display="";$n.innerHTML=[["#/","🏠","Ana Sayfa"],["#/stats","📊","İstatistik"],["#/settings","⚙️","Ayarlar"]].map(function(x){return'<button class="'+(x[0]===on?"on":"")+'" onclick="location.hash=\''+x[0]+'\'"><span>'+x[1]+"</span>"+x[2]+"</button>"}).join("")}
function head(t,b){return'<div class="top"><button class="back" aria-label="Geri" onclick="history.back()">‹</button><h1>'+esc(t)+"</h1>"+(b||"")+"</div>"}
function view(h,n){$a.innerHTML='<div class="fade">'+h+"</div>";nav(n);window.scrollTo(0,0)}
function home(){
 var tq=0,tt=0,td=0;subs.forEach(function(s){s.units.forEach(function(u){tq+=nq(u);tt+=u.topics.length;td+=done(u)})});
 var acc=st.a?Math.round(st.c*100/st.a):0;
 var h='<h1>KendiniSına</h1><p class="mut">9, 10 ve 11. sınıf · '+tq+' soru</p><div class="hero" style="margin-top:14px"><b style="font-size:17px">İlerleme</b><div class="bar" style="background:rgba(255,255,255,.3)"><i style="width:'+Math.round(td*100/tt)+'%;background:#fff"></i></div><p class="mut" style="margin-top:6px">'+td+" / "+tt+' konu tamamlandı</p><div class="kpis"><div class="kpi"><b>'+st.a+'</b><span>Çözülen</span></div><div class="kpi"><b>%'+acc+'</b><span>Başarı</span></div><div class="kpi"><b>'+td+'</b><span>Konu</span></div></div></div>';
 var L=st.last&&units[st.last.u];
 if(L){var t=L.topics[st.last.t];h+='<button class="cont" onclick="location.hash=\'#/q/'+L.id+"/"+st.last.t+'\'"><i>'+SUB[L.sid][0]+'</i><div><b>Devam et</b><small class="mut">'+esc(L.sid+" · "+(t?t.n:L.title))+'</small></div><span class="chip">▶</span></button>'}
 h+="<h2>Dersler</h2><div class=\"grid\">"+subs.map(function(s){var q=0,t=0,d=0;s.units.forEach(function(u){q+=nq(u);t+=u.topics.length;d+=done(u)});return'<button class="sub" style="background:linear-gradient(145deg,'+color(s.id)+","+color(s.id)+'cc)" onclick="location.hash=\'#/s/'+encodeURIComponent(s.id)+'\'"><span class="em">'+SUB[s.id][0]+'</span><span><b>'+esc(s.id)+"</b><small>"+s.units.length+" bölüm · "+q+' soru</small><div class="pb"><i style="width:'+Math.round(d*100/t)+'%"></i></div></span></button>'}).join("")+"</div>";
 view(h,"#/")}
function subject(id){
 var s=subs.filter(function(x){return x.id===id})[0];if(!s)return go("#/");
 var gr=[9,10,11].filter(function(g){return s.units.some(function(u){return u.grade===g})});if(gr.indexOf(tab)<0)tab=gr[0];
 var c=color(id),h=head(id)+'<div class="tabs">'+gr.map(function(g){return'<button class="'+(g===tab?"on":"")+'" style="'+(g===tab?"background:"+c:"")+'" data-g="'+g+'">'+g+". Sınıf</button>"}).join("")+"</div>";
 h+=s.units.filter(function(u){return u.grade===tab}).map(function(u){var p=pct(u);return'<button class="row" onclick="location.hash=\'#/u/'+u.id+'\'"><span class="nb" style="background:'+c+'">'+u.no+'</span><span class="tx"><b>'+esc(u.title)+"</b><small>"+u.topics.length+" konu · "+nq(u)+' soru</small><div class="bar"><i style="width:'+p+"%;background:"+c+'"></i></div></span><span class="chip">%'+p+"</span></button>"}).join("");
 view(h,"#/");$a.querySelectorAll(".tabs button").forEach(function(b){b.onclick=function(){tab=+b.dataset.g;subject(id)}})}
function unit(id){
 var u=units[id];if(!u)return go("#/");var c=color(u.sid);
 var h=head(u.title)+'<p class="mut" style="margin:-6px 0 14px 50px">'+esc(u.sid)+" · "+u.grade+". Sınıf</p>";
 h+='<button class="row" style="background:'+c+';color:#fff" onclick="location.hash=\'#/q/'+u.id+'/mix\'"><span class="nb" style="background:rgba(255,255,255,.25)">🔀</span><span class="tx"><b>Ünite Karması</b><small style="color:rgba(255,255,255,.85)">Tüm konulardan karışık test</small></span></button>';
 h+=u.topics.map(function(t,i){var r=rec(u,i);return'<button class="row" onclick="location.hash=\'#/q/'+u.id+"/"+i+'\'"><span class="nb" style="background:'+c+'">'+(i+1)+'</span><span class="tx"><b>'+esc(t.n)+"</b><small>"+t.q.length+' soru'+(r?" · "+r.att+" deneme":"")+'</small></span><span class="chip">'+(r?"⭐ "+r.bs+"/"+r.bn:"Yeni")+"</span></button>"}).join("");
 view(h,"#/")}
function items(u,ti){
 var all=ti==="mix"?[].concat.apply([],u.topics.map(function(t){return t.q})):u.topics[ti].q,len=st.set.len;
 var a=st.set.sq?shuf(all):all.slice();if(ti==="mix")len=Math.min(len===0?30:Math.max(len,20),30);if(len>0&&a.length>len)a=a.slice(0,len);
 return a.map(function(r){var o=r.slice(1,5),c=r[5],ix=[0,1,2,3];if(st.set.so)ix=shuf(ix);return{q:r[0],o:ix.map(function(i){return o[i]}),c:ix.indexOf(c)}})}
function startQ(id,ti){
 var u=units[id];if(!u)return go("#/");var t=ti==="mix"?"mix":+ti;if(t!=="mix"&&!u.topics[t])return go("#/u/"+id);
 st.last={u:id,t:t==="mix"?0:t};save();
 Q={u:u,t:t,it:items(u,t),i:0,s:0,k:0,mk:0,w:[],lock:false};qView()}
function qView(){
 if(!Q)return go("#/");var d=Q.it[Q.i],n=Q.it.length,c=color(Q.u.sid);
 var h='<div class="qhead"><button class="back" aria-label="Kapat" onclick="history.back()">✕</button><div class="bar"><i style="width:'+(Q.i/n*100)+"%;background:"+c+'"></i></div></div><div class="qmeta"><span>'+(Q.i+1)+" / "+n+'</span><span>⭐ '+Q.s+"  🔥 "+Q.k+'</span></div><p class="q">'+esc(d.q)+'</p><div id="ops">'+d.o.map(function(x,i){return'<button class="opt" data-i="'+i+'"><b>'+"ABCD"[i]+"</b><span>"+esc(x)+"</span></button>"}).join("")+'</div><div class="fb" id="fb" aria-live="polite"></div><button class="btn hide" id="nx" style="display:none"></button>';
 view(h,null);Q.lock=false;
 $a.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){pick(+b.dataset.i)}})}
function pick(i){
 if(Q.lock)return;Q.lock=true;var d=Q.it[Q.i],bs=$a.querySelectorAll(".opt"),ok=i===d.c;
 bs.forEach(function(b,j){b.disabled=true;if(j===d.c)b.classList.add("ok");else if(j===i)b.classList.add("no");else b.classList.add("dim")});
 st.a++;var sb=st.sb[Q.u.sid]||(st.sb[Q.u.sid]={a:0,c:0});sb.a++;
 if(ok){Q.s++;Q.k++;st.c++;sb.c++;if(Q.k>Q.mk)Q.mk=Q.k}else{Q.k=0;Q.w.push({q:d.q,y:d.o[i],r:d.o[d.c]})}
 document.getElementById("fb").textContent=ok?"✅ Doğru!":"❌ Doğru cevap: "+"ABCD"[d.c];
 try{if(navigator.vibrate)navigator.vibrate(ok?15:[30,40,30])}catch(e){}
 var nx=document.getElementById("nx");nx.style.display="block";nx.textContent=Q.i===Q.it.length-1?"Sonucu Gör 🏁":"Sonraki ➜";
 nx.onclick=function(){Q.i++;if(Q.i>=Q.it.length)finish();else qView()};save()}
function finish(){
 var n=Q.it.length,p=Math.round(Q.s*100/n),key=Q.u.id+"|"+Q.t,r=st.p[key]||{best:-1,att:0};
 r.att++;if(p>r.best){r.best=p;r.bs=Q.s;r.bn=n}st.p[key]=r;save();
 var c=color(Q.u.sid),C=2*Math.PI*60,msg=p===100?"Tam puan! Mükemmel! 🏆":p>=70?"Çok iyi! 👏":p>=40?"Fena değil, tekrar dene 💪":"Konuyu tekrar edip yeniden dene 📖";
 var h='<h1 style="text-align:center">'+esc(Q.t==="mix"?"Ünite Karması":Q.u.topics[Q.t].n)+'</h1><svg class="ring" viewBox="0 0 150 150"><circle cx="75" cy="75" r="60" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="75" cy="75" r="60" fill="none" stroke="'+c+'" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+C*p/100+" "+C+'" transform="rotate(-90 75 75)"/><text x="75" y="84" text-anchor="middle" font-size="30" font-weight="800" fill="var(--ink)">%'+p+'</text></svg><p style="text-align:center;font-weight:700">'+Q.s+" / "+n+' doğru</p><p class="mut" style="text-align:center">'+msg+" · En uzun seri: "+Q.mk+"</p>";
 if(Q.w.length)h+='<h2>Yanlışların</h2>'+Q.w.map(function(x){return'<div class="rev"><b>'+esc(x.q)+'</b><div class="a">✗ '+esc(x.y)+'</div><div class="b">✓ '+esc(x.r)+"</div></div>"}).join("");
 h+='<button class="btn" id="again" style="background:'+c+'">Tekrar 🔁</button><button class="btn g" id="back">Konulara Dön</button>';
 view(h,null);document.getElementById("again").onclick=function(){startQ(Q.u.id,Q.t)};document.getElementById("back").onclick=function(){go("#/u/"+Q.u.id)}}
function stats(){
 var acc=st.a?Math.round(st.c*100/st.a):0,h="<h1>İstatistik</h1><p class=\"mut\">Genel performansın</p><div class=\"hero\" style=\"margin-top:14px\"><div class=\"kpis\" style=\"margin:0\"><div class=\"kpi\"><b>"+st.a+"</b><span>Çözülen</span></div><div class=\"kpi\"><b>"+st.c+"</b><span>Doğru</span></div><div class=\"kpi\"><b>%"+acc+"</b><span>Başarı</span></div></div></div><h2>Derslere Göre</h2>";
 h+=subs.map(function(s){var b=st.sb[s.id]||{a:0,c:0},p=b.a?Math.round(b.c*100/b.a):0;return'<div class="row"><span class="nb" style="background:'+color(s.id)+'">'+SUB[s.id][0]+'</span><span class="tx"><b>'+esc(s.id)+"</b><small>"+b.a+' soru · %'+p+' başarı</small><div class="bar"><i style="width:'+p+"%;background:"+color(s.id)+'"></i></div></span></div>'}).join("");
 var w=[];Object.keys(st.p).forEach(function(k){var a=k.split("|"),u=units[a[0]];if(!u)return;var t=a[1]==="mix"?null:u.topics[+a[1]];if(t)w.push({n:u.sid+" · "+t.n,p:st.p[k].best,u:u.id})});
 w.sort(function(a,b){return a.p-b.p});w=w.filter(function(x){return x.p<70}).slice(0,5);
 h+="<h2>Tekrar Etmen Gerekenler</h2>"+(w.length?w.map(function(x){return'<button class="row" onclick="location.hash=\'#/u/'+x.u+'\'"><span class="tx"><b>'+esc(x.n)+'</b></span><span class="chip">%'+x.p+"</span></button>"}).join(""):'<p class="empty">Henüz zayıf konu yok 🎉</p>');
 view(h,"#/stats")}
function settings(){
 function seg(k,opts){return'<div class="seg">'+opts.map(function(o){return'<button data-k="'+k+'" data-v="'+o[0]+'" class="'+(String(st.set[k])===String(o[0])?"on":"")+'">'+o[1]+"</button>"}).join("")+"</div>"}
 function sw(k){return'<button class="sw '+(st.set[k]?"on":"")+'" data-sw="'+k+'" role="switch" aria-checked="'+!!st.set[k]+'"><i></i></button>'}
 var h="<h1>Ayarlar</h1><div class=\"card\" style=\"margin-top:14px\"><div class=\"set\"><span>Tema</span>"+seg("theme",[["auto","Otomatik"],["light","Açık"],["dark","Koyu"]])+'</div><div class="set"><span>Test uzunluğu</span>'+seg("len",[[10,"10"],[20,"20"],[0,"Tümü"]])+'</div><div class="set"><span>Soruları karıştır</span>'+sw("sq")+'</div><div class="set"><span>Şıkları karıştır</span>'+sw("so")+'</div></div><div class="card" style="margin-top:14px"><div class="set"><span>İlerlemeyi sıfırla</span><button class="danger" id="rs">Sıfırla</button></div></div><p class="mut" style="text-align:center;margin-top:18px">KendiniSına · Sürüm 1.0.0</p>';
 view(h,"#/settings");
 $a.querySelectorAll(".seg button").forEach(function(b){b.onclick=function(){var v=b.dataset.v;st.set[b.dataset.k]=b.dataset.k==="len"?+v:v;save();theme();settings()}});
 $a.querySelectorAll(".sw").forEach(function(b){b.onclick=function(){st.set[b.dataset.sw]=!st.set[b.dataset.sw];save();settings()}});
 document.getElementById("rs").onclick=function(){if(confirm("Tüm ilerleme ve istatistikler silinsin mi?")){st.p={};st.a=0;st.c=0;st.sb={};st.last=null;save();settings()}}}
function route(){
 var p=(location.hash||"#/").slice(2).split("/").map(decodeURIComponent);
 if(p[0]==="s")subject(p[1]);else if(p[0]==="u")unit(p[1]);else if(p[0]==="q")startQ(p[1],p[2]);else if(p[0]==="stats")stats();else if(p[0]==="settings")settings();else home()}
window.addEventListener("hashchange",route);
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",theme)}catch(e){}
theme();route();
})();
