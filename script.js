// ===== Data Layanan FleetFlow =====
var bisnis=[
 {n:"Jasa Ekspor",t:"Ekspor ke Seluruh Dunia",d:"Layanan ekspor lengkap mulai dari pengurusan dokumen, packing, hingga pengiriman ke 50+ negara. Kami menangani berbagai komoditas termasuk CPO, tekstil, elektronik, dan produk manufaktur.",m:"Ekspor Mudah, Cepat, Terpercaya"},
 {n:"Jasa Impor",t:"Impor Barang & Bahan Baku",d:"Solusi impor untuk kebutuhan industri dan perdagangan. Dari pengurusan izin impor, customs clearance, hingga delivery ke gudang Anda dengan aman dan efisien.",m:"Impor Lancar Tanpa Hambatan"},
 {n:"Customs Clearance",t:"Pengurusan Bea Cukai",d:"Tim ahli bea cukai berpengalaman memastikan proses clearance berjalan cepat dan sesuai regulasi. Melayani semua pelabuhan utama di Indonesia.",m:"Clearance Cepat & Legal"},
 {n:"Logistik Global",t:"Pengiriman Internasional",d:"Jaringan mitra logistik global yang kuat memungkinkan kami menawarkan solusi pengiriman multimodal (laut, udara, darat) dengan harga kompetitif dan tracking real-time.",m:"Terhubung ke Seluruh Dunia"}
];

var berita=[
 {d:"20 Oktober 2026",t:"Regulasi Baru Ekspor 2026: Apa yang Perlu Diketahui Pelaku Usaha",c:["#0a2147","#0b3f93"]},
 {d:"15 Oktober 2026",t:"FleetFlow Buka Kantor Cabang di Surabaya untuk Layani Wilayah Timur",c:["#1b7f79","#12365c"]},
 {d:"8 Oktober 2026",t:"Tips Memilih Forwarder Terpercaya untuk Bisnis Ekspor-Impor",c:["#0b3f93","#e8761f"]}
];

// ===== Menu & dropdown =====
var btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
if(btn && nav){
  btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  document.querySelectorAll('.dd').forEach(function(b){
    b.addEventListener('click',function(){
      var li=b.parentElement,o=!li.classList.contains('open');
      document.querySelectorAll('nav li.open').forEach(function(x){x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')});
      if(o){li.classList.add('open');b.setAttribute('aria-expanded','true')}
    });
  });
  nav.addEventListener('click',function(e){
    if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');
      document.querySelectorAll('nav li.open').forEach(function(x){x.classList.remove('open')})}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('nav li.open').forEach(function(x){x.classList.remove('open')})});
}

// ===== Slider =====
var slides=document.getElementById('slides');
if(slides){
  var n=slides.children.length,i=0,timer=null,playing=true;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dots=document.getElementById('dots'),pp=document.getElementById('pp'),dotEls=[];
  for(var k=0;k<n;k++){(function(k){
    var d=document.createElement('button');d.className='dot';d.setAttribute('aria-label','Slide '+(k+1));
    d.addEventListener('click',function(){go(k)});dots.insertBefore(d,pp);dotEls.push(d);
  })(k)}
  function go(x){i=(x+n)%n;slides.style.transform='translateX(-'+i*100+'%)';
    dotEls.forEach(function(d,j){d.setAttribute('aria-current',j===i)})}
  function start(){stop();if(playing&&!reduce)timer=setInterval(function(){go(i+1)},6000)}
  function stop(){clearInterval(timer)}
  pp.addEventListener('click',function(){playing=!playing;pp.textContent=playing?'Jeda':'Putar';start()});
  go(0);start();
}

// ===== Tab layanan =====
var tabs=document.getElementById('tabs'),panels=document.getElementById('panels');
if(tabs && panels){
  bisnis.forEach(function(b,j){
    var t=document.createElement('button');t.setAttribute('role','tab');t.textContent=b.n;
    t.setAttribute('aria-selected',j===0);
    t.addEventListener('click',function(){
      tabs.querySelectorAll('button').forEach(function(x,y){x.setAttribute('aria-selected',y===j)});
      panels.querySelectorAll('.panel').forEach(function(x,y){x.hidden=y!==j});
    });
    tabs.appendChild(t);
    var p=document.createElement('div');p.className='panel';p.hidden=j!==0;p.setAttribute('role','tabpanel');
    p.innerHTML='<div><h3>'+b.t+'</h3><p>'+b.d+'</p><a class="btn" href="kontak.html">Tanya layanan ini</a></div><div class="motto">\"'+b.m+'\"</div>';
    panels.appendChild(p);
  });
}

// ===== Berita =====
var g=document.getElementById('newsGrid');
if(g){
  berita.forEach(function(b){
    var a=document.createElement('article');a.className='news';
    a.innerHTML='<div class="thumb" style="--c1:'+b.c[0]+';--c2:'+b.c[1]+'"></div><div class="b"><time>'+b.d+'</time><h3>'+b.t+'</h3><a href="#">Baca selengkapnya</a></div>';
    g.appendChild(a);
  });
}

// ===== Hitung angka =====
function run(el){var to=+el.dataset.count;if(reduce){el.textContent=to;return}
  (function s(t,t0){t0=t0||t;var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(to*p).toLocaleString('id-ID');
    if(p<1)requestAnimationFrame(function(x){s(x,t0)})})(performance.now())}
var cs=document.querySelectorAll('[data-count]');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target);io.unobserve(e.target)}})});cs.forEach(function(c){io.observe(c)})}else{cs.forEach(run)}

// Tombol bahasa (tampilan saja; terjemahan belum disiapkan)
document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){
  document.querySelectorAll('[data-lang]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})})});
document.getElementById('year').textContent=new Date().getFullYear();