let galeriDefault=[{id:"def1",nama:"Foto 1",tipe:"gambar",src:"https://picsum.photos/400/300?1"},{id:"def2",nama:"Foto 2",tipe:"gambar",src:"https://picsum.photos/400/301?2"},{id:"def3",nama:"Video Contoh",tipe:"video",src:"https://www.w3schools.com/html/mov_bbb.mp4"},{id:"def4",nama:"Musik Contoh",tipe:"musik",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"}];
let galeriUpload=[];let hiddenDefault=[];
try{galeriUpload=JSON.parse(localStorage.getItem("codots_galeri")||"[]")}catch(e){}
try{hiddenDefault=JSON.parse(localStorage.getItem("codots_hidden")||"[]")}catch(e){}
function getData(){return galeriUpload.concat(galeriDefault.filter(function(x){return hiddenDefault.indexOf(x.id)===-1}))}
let galeriData=getData();let filterAktif="semua";let isi=document.getElementById("isi");
let k=parseInt(localStorage.getItem("codots_kunjungan")||"0")+1;localStorage.setItem("codots_kunjungan",k);document.getElementById("trafik").innerText=k;
setInterval(function(){document.getElementById("jam").innerText=new Date().toLocaleTimeString("id-ID")},1000);
fetch("https://api.ipify.org?format=json").then(function(r){return r.json()}).then(function(d){document.getElementById("ip").innerText=d.ip}).catch(function(){document.getElementById("ip").innerText="Tidak terdeteksi"});
document.querySelectorAll(".menu-btn").forEach(function(b){b.addEventListener("click",function(){tampil(b.getAttribute("data-m"))})});
function simpanGaleri(){try{localStorage.setItem("codots_galeri",JSON.stringify(galeriUpload));localStorage.setItem("codots_hidden",JSON.stringify(hiddenDefault))}catch(e){alert("Memori penuh!")}}
function tampil(m){
if(m==="home")isi.innerHTML="<h3>HOME</h3><p>Selamat datang di CODOTS!</p>";
if(m==="hermes")isi.innerHTML="<h3>FILE HERMES</h3><input type=file><br><button class=btn style=background:#f97316 id=btnHermes>Simpan</button>";
if(m==="download")isi.innerHTML="<h3>DOWNLOAD</h3><p>Buka Galeri lalu klik Download.</p><button class=btn style=background:#f59e0b id=btnKeGaleri>Buka Galeri</button>";
if(m==="galeri")renderGaleri();
if(m==="game")isi.innerHTML="<h3>GAME Tebak Angka 1-10</h3><input type=number id=tebak><button class=btn style=background:#10b981 id=btnTebak>Tebak</button><p id=hasil></p>";
if(m==="chat")isi.innerHTML="<h3>CHAT</h3><div id=chatBox style=background:#1e293b;padding:10px;border-radius:8px>Halo!</div><input id=pesan placeholder=Ketik pesan...><button class=btn style=background:#14b8a6 id=btnKirim>Kirim</button>";
if(m==="setting")isi.innerHTML="<h3>SETTING</h3><button class=btn style=background:#06b6d4 id=btnTema>Ganti Tema</button>";
if(m==="profil")isi.innerHTML="<h3>PROFIL</h3><input placeholder=Nama><input placeholder=Umur><input placeholder=Kota><button class=btn style=background:#3b82f6 id=btnProfil>Simpan</button>";
if(m==="kamera")isi.innerHTML="<h3>KAMERA</h3><button class=btn style=background:#6366f1 id=btnCam>Buka Kamera</button><video id=cam autoplay playsinline style=display:none;width:100%></video>";
if(m==="catatan")isi.innerHTML="<h3>CATATAN</h3><textarea id=cat rows=4></textarea><button class=btn style=background:#a855f7 id=btnCat>Simpan Catatan</button>";
if(m==="kalender")isi.innerHTML="<h3>KALENDER</h3><input type=date><p>Hari ini: "+new Date().toLocaleDateString("id-ID")+"</p>";
if(m==="browser")isi.innerHTML="<h3>BROWSER</h3><input id=url placeholder=google.com><button class=btn style=background:#ec4899 id=btnBrowser>Buka</button>";
if(m==="keluar"){if(confirm("Yakin mau keluar?"))isi.innerHTML="<h3>Kamu sudah keluar.</h3>"}
let a=document.getElementById("btnHermes");if(a)a.onclick=function(){alert("File disimpan!")};
a=document.getElementById("btnKeGaleri");if(a)a.onclick=function(){renderGaleri()};
a=document.getElementById("btnTebak");if(a)a.onclick=function(){let v=document.getElementById("tebak").value;document.getElementById("hasil").innerText=(v==7?"BENER!":"Salah, coba lagi!")};
a=document.getElementById("btnKirim");if(a)a.onclick=function(){let p=document.getElementById("pesan").value;document.getElementById("chatBox").innerHTML+="<br>Kamu: "+p;document.getElementById("pesan").value=""};
a=document.getElementById("btnTema");if(a)a.onclick=function(){document.body.style.background=document.body.style.background=="white"?"#0f172a":"white";document.body.style.color=document.body.style.color=="black"?"white":"black"};
a=document.getElementById("btnProfil");if(a)a.onclick=function(){alert("Profil disimpan!")};
a=document.getElementById("btnCam");if(a)a.onclick=async function(){let v=document.getElementById("cam");v.style.display="block";let s=await navigator.mediaDevices.getUserMedia({video:true});v.srcObject=s};
a=document.getElementById("btnCat");if(a){document.getElementById("cat").value=localStorage.getItem("catatan")||"";a.onclick=function(){localStorage.setItem("catatan",document.getElementById("cat").value);alert("Tersimpan!")}};
a=document.getElementById("btnBrowser");if(a)a.onclick=function(){window.open("https://"+document.getElementById("url").value)};
}
function renderGaleri(){
let list=galeriData.filter(function(x){return filterAktif==="semua"||x.tipe===filterAktif});
let html="<h3>GALERI HP</h3><label style=background:#22c55e;padding:12px;border-radius:10px;display:block;text-align:center;font-weight:bold>+ UPLOAD GAMBAR / VIDEO / MUSIK<input type=file id=up accept=image/*,video/*,audio/* multiple style=display:none></label><button id=hapusSemua class=btn style=background:#ef4444;margin-top:8px;width:100%>HAPUS SEMUA UPLOAD</button><div class=tab><button data-f=semua>Semua</button><button data-f=gambar>Gambar</button><button data-f=video>Video</button><button data-f=musik>Musik</button></div><div class=g-grid>";
if(list.length===0)html+="<p>Galeri kosong. Upload dulu ya!</p>";
list.forEach(function(item){let media="";if(item.tipe==="gambar")media="<img src="+item.src+">";if(item.tipe==="video")media="<video controls src="+item.src+"></video>";if(item.tipe==="musik")media="<audio controls src="+item.src+"></audio>";html+="<div class=item>"+media+"<p>"+item.nama+"</p><a href="+item.src+" download>Download</a><button class=hapus data-hapus="+item.id+">Hapus</button></div>"});
html+="</div>";isi.innerHTML=html;
document.querySelectorAll("[data-f]").forEach(function(b){if(b.getAttribute("data-f")===filterAktif)b.classList.add("aktif");b.addEventListener("click",function(){filterAktif=b.getAttribute("data-f");renderGaleri()})});
document.getElementById("hapusSemua").addEventListener("click",function(){if(!confirm("Hapus semua upload?"))return;galeriUpload=[];hiddenDefault=[];galeriData=getData();simpanGaleri();renderGaleri()});
document.querySelectorAll("[data-hapus]").forEach(function(b){b.addEventListener("click",function(){if(!confirm("Hapus item ini?"))return;let id=b.getAttribute("data-hapus");galeriUpload=galeriUpload.filter(function(x){return String(x.id)!==String(id)});if(id.indexOf("def")===0&&hiddenDefault.indexOf(id)===-1)hiddenDefault.push(id);galeriData=getData();simpanGaleri();renderGaleri()})});
document.getElementById("up").addEventListener("change",function(e){let files=Array.from(e.target.files);let sisa=files.length;if(sisa===0)return;files.forEach(function(f){let reader=new FileReader();reader.onload=function(ev){let tipe="musik";if(f.type.indexOf("image")===0)tipe="gambar";if(f.type.indexOf("video")===0)tipe="video";galeriUpload.unshift({id:Date.now()+Math.random(),nama:f.name,tipe:tipe,src:ev.target.result});galeriData=getData();simpanGaleri();sisa--;if(sisa===0){renderGaleri();alert("Berhasil upload!")}};reader.readAsDataURL(f)})});
}
tampil("galeri");
setTimeout(function(){var i=document.getElementById("intro");if(i)i.style.display="none"},2400);