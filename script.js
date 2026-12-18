const WA='62895368416228';
const products=[
{id:1,name:'Jasa Remix Maman Fvndy',cat:'Style Referensi',price:250000,rating:4.9,sold:320,bg:'linear-gradient(135deg,#22140f,#b33d20)',desc:'Remix dengan karakter drop khas dan aransemen modern.',badge:'POPULER'},
{id:2,name:'Jasa Remix Breakbeat Sidrap',cat:'Breakbeat',price:350000,rating:4.9,sold:188,bg:'linear-gradient(135deg,#101622,#1d6d86)',desc:'Breakbeat bertenaga dengan bass dan groove yang kuat.'},
{id:3,name:'Jasa Remix BKB',cat:'DJ Remix',price:250000,rating:4.8,sold:256,bg:'linear-gradient(135deg,#25110e,#8f2420)',desc:'Style BKB dengan karakter beat modern dan dinamis.'},
{id:4,name:'Jasa Remix Indobounce',cat:'Indobounce',price:250000,rating:4.9,sold:420,bg:'linear-gradient(135deg,#251a06,#a87413)',desc:'Indobounce enerjik untuk konten dan kebutuhan perform.',badge:'BEST SELLER'},
{id:5,name:'Jasa Remix Hard Techno',cat:'Techno',price:350000,rating:4.8,sold:143,bg:'linear-gradient(135deg,#150c25,#7030a0)',desc:'Hard techno dengan energi tinggi dan drop agresif.'},
{id:6,name:'Jasa Remix EDM',cat:'EDM',price:350000,rating:4.9,sold:398,bg:'linear-gradient(135deg,#0c1920,#17708b)',desc:'EDM modern dengan build-up dan drop yang solid.'},
{id:7,name:'Jasa Remix Candu Davanta',cat:'DJ Remix',price:250000,rating:4.8,sold:210,bg:'linear-gradient(135deg,#291214,#c14436)',desc:'Remix dengan karakter khas sesuai referensi style.'},
{id:8,name:'Jasa Slow Remix',cat:'Slow Remix',price:250000,rating:4.9,sold:610,bg:'linear-gradient(135deg,#182126,#42606c)',desc:'Nuansa slow remix yang cocok untuk berbagai jenis lagu.',badge:'TERLARIS'},
{id:9,name:'Jasa Remix Jungle Dutch',cat:'DJ Remix',price:250000,rating:4.7,sold:165,bg:'linear-gradient(135deg,#172510,#5b8c25)',desc:'Jungle dutch dengan beat khas dan energi dance.'},
{id:10,name:'Jasa Remix Horeg Trap',cat:'Trap',price:250000,rating:4.8,sold:233,bg:'linear-gradient(135deg,#251206,#a74d12)',desc:'Horeg trap dengan bass dalam dan drop kuat.'},
{id:11,name:'Jasa Remix Hipdut',cat:'Dangdut',price:250000,rating:4.8,sold:111,bg:'linear-gradient(135deg,#221a2d,#72449d)',desc:'Perpaduan hiphop dan dangdut dengan aransemen segar.'},
{id:12,name:'Jasa Remix Hiphop',cat:'Hiphop',price:250000,rating:4.7,sold:194,bg:'linear-gradient(135deg,#1e1e1e,#555)',desc:'Remix hiphop dengan beat dan flow yang modern.'},
{id:13,name:'Jasa Remix Jedag Jedug',cat:'DJ Remix',price:250000,rating:4.9,sold:750,bg:'linear-gradient(135deg,#3a0b0b,#dd401f)',desc:'Jedag jedug untuk konten dengan energi tinggi.',badge:'TERLARIS'},
{id:14,name:'Jasa Remix Velocity',cat:'DJ Remix',price:250000,rating:4.8,sold:354,bg:'linear-gradient(135deg,#101b2d,#2458a5)',desc:'Tempo cepat dan energik untuk kebutuhan dance.'},
{id:15,name:'Jasa Remix Lofi',cat:'Lo-Fi',price:250000,rating:4.9,sold:199,bg:'linear-gradient(135deg,#35291f,#9b7043)',desc:'Nuansa lofi santai dengan karakter hangat.'},
{id:16,name:'Jasa Remix Chillbeat',cat:'Lo-Fi',price:250000,rating:4.8,sold:244,bg:'linear-gradient(135deg,#132228,#32707a)',desc:'Chillbeat untuk suasana santai dan modern.'},
{id:17,name:'Jasa Remix Music Jazz',cat:'Jazz',price:250000,rating:4.7,sold:89,bg:'linear-gradient(135deg,#251b10,#806438)',desc:'Aransemen remix bernuansa jazz dan harmonis.'},
{id:18,name:'Jasa Remix Koplo Pond5',cat:'Dangdut',price:250000,rating:4.8,sold:173,bg:'linear-gradient(135deg,#21130c,#a7511f)',desc:'Koplo dengan karakter ritmis dan cengkok khas.'},
{id:19,name:'Jasa Inisial Remix',cat:'Inisial Remix',price:30000,rating:5,sold:96,bg:'linear-gradient(135deg,#171717,#a87516)',desc:'Pembuatan inisial / identitas suara DJ atau nama brand. Kirim nama, gaya suara dan referensi.',badge:'NEW'},
{id:20,name:'Paket Remix + AVE Player Jedag Jedug',cat:'Paket Bundling',price:300000,rating:5,sold:145,bg:'linear-gradient(135deg,#090909,#c28b20)',desc:'Paket lengkap 1x jasa remix + pembuatan AVE Player jedag-jedug. Cocok untuk branding DJ dan konten.',badge:'PAKET HEMAT'},
{id:21,name:'Jasa Pembuatan AVE Player Jedag Jedug',cat:'AVE Player',price:220000,rating:4.9,sold:78,bg:'linear-gradient(135deg,#111,#694e13)',desc:'Pembuatan AVE Player visual jedag-jedug dengan nama, foto/logo dan tema pilihan.',badge:'NEW'},
{id:22,name:'Jasa Mastering Audio',cat:'Mastering',price:200000,rating:4.9,sold:130,bg:'linear-gradient(135deg,#101010,#514117)',desc:'Finishing audio agar lebih rapi, balance dan siap dipublikasikan.'}
];
const addedCatalogProducts=[
{id:23,name:"Masjko Project",cat:'Style Referensi',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#171323,#7546a0)',desc:"Referensi karakter produksi remix Masjko Project; kirim contoh lagu untuk menyamakan nuansa.",badge:'KATALOG BARU'},
{id:24,name:"FASIPRMX",cat:'Style Referensi',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#171323,#7546a0)',desc:"Referensi karakter Slowed & Reverb; hasil disesuaikan dengan lagu dan arahan pelanggan.",badge:'KATALOG BARU'},
{id:25,name:"Maspin Rmx",cat:'Style Referensi',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#171323,#7546a0)',desc:"Referensi karakter Slow Bass Santuy; kirim contoh untuk acuan produksi.",badge:'KATALOG BARU'},
{id:26,name:"Elstrax.",cat:'Style Referensi',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#171323,#7546a0)',desc:"Referensi karakter Slowed, Reverb, dan Nightcore; disesuaikan dengan kebutuhan lagu.",badge:'KATALOG BARU'},
{id:27,name:"Jasa Slow Bass",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Bass sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:28,name:"Jasa Slow Reverb",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Reverb sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:29,name:"Jasa Slowed + Reverb",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slowed + Reverb sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:30,name:"Jasa Slow Deep Bass",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Deep Bass sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:31,name:"Jasa Slow Lofi",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Lofi sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:32,name:"Jasa Slow Trap",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Trap sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:33,name:"Jasa Slow EDM",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow EDM sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:34,name:"Jasa Slow House",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow House sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:35,name:"Jasa Slow Melodic",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Melodic sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:36,name:"Jasa Slow Breakbeat",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Breakbeat sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:37,name:"Jasa Slow Funkot",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Funkot sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:38,name:"Jasa Slow Koplo",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Koplo sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:39,name:"Jasa Slow Dugem",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Dugem sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:40,name:"Jasa Slow Night Drive",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Night Drive sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:41,name:"Jasa Slow Emotional",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Emotional sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:42,name:"Jasa Slow Ambient",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Ambient sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:43,name:"Jasa Slow Tropical",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Tropical sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:44,name:"Jasa Slow Reggae",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Reggae sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:45,name:"Jasa Slow Electro",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Electro sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:46,name:"Jasa Slow Bounce",cat:'Slow Remix',price:250000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#182126,#704b91)',desc:"Layanan produksi Slow Bounce sesuai referensi, karakter sound, dan request pelanggan.",badge:'SLOW REMIX'},
{id:47,name:"Jasa Remix House",cat:"House",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre House sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:48,name:"Jasa Remix Deep House",cat:"Deep House",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Deep House sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:49,name:"Jasa Remix Tech House",cat:"Tech House",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Tech House sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:50,name:"Jasa Remix Progressive House",cat:"Progressive House",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Progressive House sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:51,name:"Jasa Remix Future House",cat:"Future House",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Future House sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:52,name:"Jasa Remix Bass House",cat:"Bass House",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Bass House sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:53,name:"Jasa Remix Electro House",cat:"Electro House",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Electro House sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:54,name:"Jasa Remix Big Room",cat:"Big Room",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Big Room sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:55,name:"Jasa Remix Techno",cat:"Techno",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Techno sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:56,name:"Jasa Remix Trance",cat:"Trance",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Trance sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:57,name:"Jasa Remix Psytrance",cat:"Psytrance",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Psytrance sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:58,name:"Jasa Remix Hardstyle",cat:"Hardstyle",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Hardstyle sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:59,name:"Jasa Remix Hardcore",cat:"Hardcore",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Hardcore sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:60,name:"Jasa Remix Drum & Bass",cat:"Drum & Bass",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Drum & Bass sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:61,name:"Jasa Remix Dubstep",cat:"Dubstep",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Dubstep sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:62,name:"Jasa Remix Trap",cat:"Trap",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Trap sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:63,name:"Jasa Remix Future Bass",cat:"Future Bass",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Future Bass sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:64,name:"Jasa Remix Breakbeat",cat:"Breakbeat",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Breakbeat sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:65,name:"Jasa Remix UK Garage",cat:"UK Garage",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre UK Garage sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:66,name:"Jasa Remix Jersey Club",cat:"Jersey Club",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Jersey Club sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:67,name:"Jasa Remix Moombahton",cat:"Moombahton",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Moombahton sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:68,name:"Jasa Remix Funkot",cat:"Funkot",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Funkot sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:69,name:"Jasa Remix Dangdut Remix",cat:"Dangdut Remix",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Dangdut Remix sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:70,name:"Jasa Remix Koplo Remix",cat:"Koplo Remix",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Koplo Remix sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:71,name:"Jasa Remix Reggaeton",cat:"Reggaeton",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Reggaeton sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:72,name:"Jasa Remix Dancehall",cat:"Dancehall",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Dancehall sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:73,name:"Jasa Remix Disco",cat:"Disco",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Disco sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:74,name:"Jasa Remix Nu Disco",cat:"Nu Disco",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Nu Disco sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:75,name:"Jasa Remix Synthwave",cat:"Synthwave",price:350000,rating:4.9,sold:0,bg:'linear-gradient(135deg,#101622,#7b5a18)',desc:"Layanan produksi genre Synthwave sesuai referensi dan kebutuhan proyek musik Anda.",badge:'KATALOG EDM'},
{id:76,name:"Jasa Style Brazil",cat:'Style Referensi',price:250000,rating:5,sold:0,bg:'linear-gradient(135deg,#082b24,#1d9b62)',desc:"Produksi remix dengan karakter Brazilian style yang enerjik, groove khas, dan bass yang kuat.",badge:'STYLE BARU'},
{id:77,name:"Breakbeat Custom",cat:'Breakbeat',price:200000,rating:5,sold:0,bg:'linear-gradient(135deg,#101c30,#2679a5)',desc:"Pembuatan remix breakbeat custom mengikuti lagu, tempo, referensi, dan arahan pilihan Anda.",badge:'CUSTOM'},
{id:78,name:"Aransemen Jingle",cat:'Jasa Custom',price:800000,rating:5,sold:0,bg:'linear-gradient(135deg,#30200c,#b88636)',desc:"Pembuatan aransemen jingle untuk brand, usaha, acara, atau kebutuhan promosi dengan konsep sesuai brief.",badge:'PRODUCTION'}
];
products.push(...addedCatalogProducts);
const cats=['Semua','Slow Remix','Breakbeat','DJ Remix','Indobounce','Techno','EDM','Trap','Dangdut','Hiphop','Lo-Fi','Jazz','Inisial Remix','AVE Player','Paket Bundling','Mastering','Style Referensi',"House","Deep House","Tech House","Progressive House","Future House","Bass House","Electro House","Big Room","Trance","Psytrance","Hardstyle","Hardcore","Drum & Bass","Dubstep","Future Bass","UK Garage","Jersey Club","Moombahton","Reggaeton","Dancehall","Disco","Nu Disco","Synthwave",'Jasa Custom'];
const icons=['🎧','🥁','⚡','🔥','🎛️','🎚️','🎤','🎵','💿','🎶'];
function readSaved(key,fallback){try{const value=JSON.parse(localStorage.getItem(key)||'null');return Array.isArray(value)?value:fallback}catch(error){return fallback}}
let reviews=[];

let cart=readSaved('pw_cart',[]).filter(x=>x&&Number.isFinite(+x.id)&&Number.isFinite(+x.qty)&&+x.qty>0),wishes=readSaved('pw_wishes',[]).filter(Number.isFinite),activeCat='Semua',maxPrice=1000000,voucher=0,voucherCode='';
const fmt=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
function save(){try{localStorage.setItem('pw_cart',JSON.stringify(cart));localStorage.setItem('pw_wishes',JSON.stringify(wishes))}catch(error){toast('Penyimpanan browser penuh. Hapus data situs yang tidak diperlukan.')}}
function ratingStars(rating){const full=Math.max(0,Math.min(5,Math.round(Number(rating)||0)));return `<span class="rating-stars" aria-label="Penilaian ${rating} dari 5">${'★'.repeat(full)}${'☆'.repeat(5-full)}</span>`}
function card(p,flash=false){let fav=wishes.includes(p.id);return `<article class="product-card"><div class="product-art" style="--bg:${p.bg}">${p.badge?`<span class="badge-tag">${p.badge}</span>`:''}${p.old?'<span class="discount-tag">PROMO</span>':''}<strong>${p.cat}</strong></div><div class="product-info"><h3>${p.name}</h3><p class="product-desc">${p.desc||'Layanan produksi musik sesuai kebutuhan dan referensi Anda.'}</p><div class="rating">${ratingStars(p.rating)} <b>${Number(p.rating).toFixed(1)}/5</b>${p.sold?` • ${p.sold}+ terjual`:` • Layanan baru`}</div><div class="price">${fmt(p.price)} ${p.old?`<span class="old-price">${fmt(p.old)}</span>`:''}</div><div class="card-actions"><button onclick="toggleWish(${p.id})" class="${fav?'fav-active':''}">${fav?'♥':'♡'} Favorit</button><button onclick="detail(${p.id})">Detail</button><button onclick="addCart(${p.id})">+ Keranjang</button></div></div></article>`}
function renderProducts(){let q=document.getElementById('searchInput').value.toLowerCase(),arr=products.filter(p=>(activeCat==='Semua'||p.cat===activeCat)&&p.price<=maxPrice&&(p.name+p.cat+p.desc).toLowerCase().includes(q));let sort=document.getElementById('sortSelect').value;if(sort==='low')arr.sort((a,b)=>a.price-b.price);if(sort==='high')arr.sort((a,b)=>b.price-a.price);if(sort==='name')arr.sort((a,b)=>a.name.localeCompare(b.name));if(sort==='popular')arr.sort((a,b)=>b.sold-a.sold);document.getElementById('productGrid').innerHTML=arr.map(card).join('');document.getElementById('emptyState').classList.toggle('hidden',arr.length>0);const count=document.getElementById('resultCount');if(count)count.textContent=`${arr.length} layanan ditemukan`}
function renderCategories(){document.getElementById('categoryGrid').innerHTML=cats.slice(1,11).map((c,i)=>`<div class="category" onclick="selectCat('${c}')"><i>${icons[i%icons.length]}</i><b>${c}</b></div>`).join('')}
function renderChips(){document.getElementById('chips').innerHTML=cats.map(c=>`<button class="chip ${c===activeCat?'active':''}" onclick="selectCat('${c}')">${c}</button>`).join('')}
function selectCat(c){activeCat=c;renderChips();renderProducts();document.getElementById('produk').scrollIntoView({behavior:'smooth'})}
function addCart(id){let item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});save();updateCart();toast('Jasa berhasil ditambahkan ke keranjang')}
function toggleWish(id){wishes=wishes.includes(id)?wishes.filter(x=>x!==id):[...wishes,id];save();updateCounts();renderProducts();toast(wishes.includes(id)?'Ditambahkan ke favorit':'Dihapus dari favorit')}
function updateCounts(){document.getElementById('cartCount').textContent=cart.reduce((a,b)=>a+b.qty,0);document.getElementById('wishCount').textContent=wishes.length}
function updateCart(){updateCounts();let el=document.getElementById('cartItems');if(!cart.length){el.innerHTML='<div class="empty">Keranjang masih kosong.<br><small>Pilih jasa remix yang Anda inginkan.</small></div>';calc();return}el.innerHTML='<div class="cart-list">'+cart.map(x=>{let p=products.find(p=>p.id===x.id);return `<div class="cart-item"><div class="cart-thumb" style="--bg:${p.bg}"></div><div><b>${p.name}</b><br><small>${fmt(p.price)}</small><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><button class="remove" onclick="removeCart(${p.id})">Hapus</button></div>`}).join('')+'</div>';calc()}
function changeQty(id,n){let x=cart.find(x=>x.id===id);x.qty+=n;if(x.qty<=0)cart=cart.filter(x=>x.id!==id);save();updateCart()}
function removeCart(id){cart=cart.filter(x=>x.id!==id);save();updateCart()}
function calc(){let sub=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0),disc=Math.round(sub*voucher);document.getElementById('subtotal').textContent=fmt(sub);document.getElementById('discount').textContent='-'+fmt(disc);document.getElementById('discountRow').classList.toggle('hidden',!disc);document.getElementById('total').textContent=fmt(sub-disc);return{sub,disc,total:sub-disc}}
function openCart(){document.getElementById('overlay').classList.add('show');document.getElementById('overlay').setAttribute('aria-hidden','false');document.getElementById('cartDrawer').classList.add('show');document.body.classList.add('dialog-open');document.querySelector('#cartDrawer .close').focus()}
function closeCart(){document.getElementById('overlay').classList.remove('show');document.getElementById('overlay').setAttribute('aria-hidden','true');document.getElementById('cartDrawer').classList.remove('show');document.body.classList.remove('dialog-open')}
function toast(t){let e=document.querySelector('.toast')||Object.assign(document.createElement('div'),{className:'toast'});e.textContent=t;if(!e.parentNode)document.body.appendChild(e);requestAnimationFrame(()=>e.classList.add('show'));setTimeout(()=>e.classList.remove('show'),2200)}
function detail(id){let p=products.find(p=>p.id===id);let special=p.cat==='Inisial Remix'||p.cat==='AVE Player'||p.cat==='Paket Bundling';document.getElementById('modalContent').innerHTML=`<div class="detail"><div class="detail-hero" style="--bg:${p.bg}"><span>${p.badge||'PW MUSIC'}</span><h1>${p.cat}</h1></div><h2>${p.name}</h2><div class="rating">${ratingStars(p.rating)} <b>${Number(p.rating).toFixed(1)}/5</b>${p.sold?` • Terjual ${p.sold}+`:` • Layanan baru`}</div><div class="detail-price">${fmt(p.price)}</div><p>${p.desc}</p><div class="detail-grid"><div><b>✓ Konsultasi</b><br>Request dapat dikomunikasikan sebelum produksi.</div><div><b>✓ Estimasi otomatis</b><br>${estimateFor(p.cat)}</div><div><b>✓ File & referensi</b><br>Bisa mencantumkan link/file saat checkout.</div><div><b>✓ Checkout WhatsApp</b><br>Pesanan langsung dikirim ke admin.</div></div>${special?`<div class="special-note">💡 <b>Catatan paket:</b> Detail nama, logo, foto, teks, style visual atau request khusus dapat diisi pada form checkout.</div>`:''}<button class="big-add" onclick="addCart(${p.id});closeModal()">Tambah ke Keranjang</button><button class="consult-btn" onclick="consultProduct(${p.id})">💬 Konsultasi Sekarang</button></div>`;document.getElementById('modal').classList.add('show');document.getElementById('modal').setAttribute('aria-hidden','false');document.body.classList.add('dialog-open')}
function estimateFor(cat){if(cat==='Inisial Remix')return '1–2 hari kerja';if(cat==='AVE Player')return '2–4 hari kerja';if(cat==='Paket Bundling')return '3–6 hari kerja';if(cat==='Mastering')return '1–2 hari kerja';return '2–5 hari kerja'}
function consultProduct(id){let p=products.find(x=>x.id===id);window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`Halo PW MUSIC, saya ingin konsultasi: ${p.name} (${fmt(p.price)}).`)}`,'_blank')}
function closeModal(){document.getElementById('modal').classList.remove('show');document.getElementById('modal').setAttribute('aria-hidden','true');document.body.classList.remove('dialog-open')}
function openCheckout(){
 if(!cart.length){toast('Keranjang masih kosong');return}
 closeCart();const cc=calc(),items=cart.map(x=>{const p=products.find(p=>p.id===x.id);return {name:p.name,qty:x.qty,price:p.price}});
 const total=cc.total,dp=Math.ceil(total*.5),remaining=total-dp;
 document.getElementById('modalContent').innerHTML=`<form class="checkout-form" id="orderForm">
 <h2>Checkout & Pembayaran DP 50%</h2><p>Tanpa login. Pilih admin yang melayani, lengkapi data pesanan, lalu upload bukti pembayaran DP.</p>
 <div class="order-mini">${items.map(x=>`<div><b>${escapeText(x.name)}</b><span>x${x.qty} • ${fmt(x.price*x.qty)}</span></div>`).join('')}</div>
 <div class="form-grid">
 <div class="full"><label>Admin yang melayani *</label><select required name="admin"><option value="">Pilih admin</option><option value="Agung">Agung</option><option value="Rendy">Rendy</option></select></div>
 <div class="full"><label>Dapat informasi PW MUSIC dari admin siapa? *</label><select required name="source"><option value="">Pilih sumber informasi</option><option>Agung</option><option>Rendy</option><option>Live TikTok PW MUSIC</option><option>Teman / Rekomendasi</option><option>Lainnya</option></select></div>
 <div class="full"><label>Nama Customer *</label><input required name="client" placeholder="Masukkan nama Anda"></div>
 <div class="full"><label>Nomor WhatsApp Customer *</label><input required name="phone" type="tel" placeholder="08xxxxxxxxxx"></div>
 <div><label>Deadline *</label><select required name="deadline"><option value="">Pilih deadline</option><option>Normal</option><option>1–3 hari</option><option>4–7 hari</option><option>Diskusikan via WhatsApp</option></select></div>
 <div><label>Metode Pembayaran *</label><select required name="payment" id="paymentMethod"><option value="">Pilih pembayaran</option><option value="QRIS">QRIS</option><option value="Transfer Bank">Transfer Bank</option><option value="DANA">DANA</option></select></div>
 <div class="full" id="paymentInfo"><div class="payment-placeholder">Pilih metode pembayaran untuk melihat petunjuk pembayaran DP.</div></div>
 <div class="full"><label>Nominal DP yang wajib dibayar</label><div class="dp-summary"><div><span>Total pesanan</span><b>${fmt(total)}</b></div><div><span>DP 50% (wajib)</span><b>${fmt(dp)}</b></div><div><span>Sisa pelunasan</span><b>${fmt(remaining)}</b></div></div></div>
 <div class="full"><label>Upload bukti pembayaran DP 50% * (JPG, PNG, WEBP)</label><input required id="paymentProof" name="proof" type="file" accept="image/jpeg,image/png,image/webp"><small class="proof-help">Pastikan nominal dan status pembayaran terlihat jelas. Bukti ini akan disertakan saat membagikan nota ke WhatsApp.</small><img id="proofPreview" class="proof-preview" alt="Preview bukti pembayaran" hidden></div>
 <div class="full"><label>Keterangan / Request Pesanan *</label><textarea required name="note" placeholder="Tuliskan detail lagu, style remix, link referensi, permintaan khusus, atau informasi lainnya..."></textarea></div>
 </div>
 <div class="order-box"><b>DP 50% wajib dibayar sebelum pesanan diproses.</b><small>Pesanan baru diteruskan setelah customer mengunggah bukti pembayaran. Admin akan memeriksa bukti transfer dan mengonfirmasi pesanan.</small></div>
 <button class="big-add" type="submit">Buat Nota & Kirim ke WhatsApp Admin</button></form>`;
 const paymentMethod=document.getElementById('paymentMethod'),paymentInfo=document.getElementById('paymentInfo'),proofInput=document.getElementById('paymentProof'),proofPreview=document.getElementById('proofPreview');
 const paymentMarkup={
 'QRIS':`<div class="payment-info-card"><b>Bayar DP dengan QRIS</b><p>Scan QRIS resmi PW MUSIC. Masukkan nominal DP sebesar <b>${fmt(dp)}</b> dan pastikan nama merchant sesuai sebelum membayar.</p><img class="checkout-qris" src="assets/qris-pw-music.webp" alt="QRIS resmi PW MUSIC"><small>Setelah berhasil, upload screenshot bukti pembayaran di bawah.</small></div>`,
 'Transfer Bank':`<div class="payment-info-card"><b>Transfer Bank — DP ${fmt(dp)}</b><p>Hubungi admin pilihan Anda melalui WhatsApp untuk meminta nomor rekening bank resmi PW MUSIC sebelum transfer.</p><div class="payment-warning">Rekening bank belum dicantumkan pada website. Pastikan menerima nomor rekening dari admin resmi.</div></div>`,
 'DANA':`<div class="payment-info-card"><b>Pembayaran DANA — DP ${fmt(dp)}</b><p>Hubungi admin pilihan Anda untuk meminta nomor DANA resmi PW MUSIC sebelum melakukan transfer.</p><div class="payment-warning">Nomor DANA belum dicantumkan pada website. Pastikan nama penerima sesuai konfirmasi admin.</div></div>`};
 paymentMethod.addEventListener('change',()=>paymentInfo.innerHTML=paymentMarkup[paymentMethod.value]||'<div class="payment-placeholder">Pilih metode pembayaran untuk melihat petunjuk pembayaran DP.</div>');
 proofInput.addEventListener('change',()=>{const file=proofInput.files[0];if(!file){proofPreview.hidden=true;return}if(!/^image\/(jpeg|png|webp)$/.test(file.type)){proofInput.value='';toast('Gunakan bukti pembayaran JPG, PNG, atau WEBP');return}proofPreview.src=URL.createObjectURL(file);proofPreview.hidden=false});
 document.getElementById('modal').classList.add('show');document.getElementById('modal').setAttribute('aria-hidden','false');document.body.classList.add('dialog-open');
 document.getElementById('orderForm').onsubmit=async e=>{
  e.preventDefault();const f=new FormData(e.target),proof=proofInput.files[0];if(!proof){toast('Bukti pembayaran DP wajib diupload');return}
  const admin=f.get('admin'),adminNumbers={Agung:'62895368416228',Rendy:'6289659906413'},adminPhone=adminNumbers[admin];
  const orderId='PWM-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
  const details=items.map((x,i)=>`${i+1}. ${x.name} x${x.qty} — ${fmt(x.price*x.qty)}`).join('\n');
  const message=`Halo PW MUSIC, saya ingin mengirim pesanan dan bukti pembayaran DP.\n\nNo. Nota: ${orderId}\nAdmin pilihan: ${admin}\nDapat informasi dari: ${f.get('source')}\nNama Customer: ${f.get('client')}\nWhatsApp Customer: ${f.get('phone')}\nDeadline: ${f.get('deadline')}\nMetode Pembayaran: ${f.get('payment')}\n\nREKAP PESANAN\n${details}\n\nTotal: ${fmt(total)}\nDP 50% dibayar: ${fmt(dp)}\nSisa pelunasan: ${fmt(remaining)}\n\nKeterangan: ${f.get('note')}\n\nMohon admin ${admin} memeriksa bukti pembayaran dan mengonfirmasi pesanan saya. Terima kasih.`;
  const invoice=await createPWInvoice({orderId,admin,source:f.get('source'),client:f.get('client'),phone:f.get('phone'),deadline:f.get('deadline'),payment:f.get('payment'),items,total,dp,remaining,note:f.get('note')});
  const invoiceFile=new File([invoice],`${orderId}-nota-pw-music.png`,{type:'image/png'});
  const proofFile=proof;
  closeModal();
  try{
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[invoiceFile,proofFile]})){
    await navigator.share({title:`Nota ${orderId} - PW MUSIC`,text:message,files:[invoiceFile,proofFile]});
    toast('Pilih WhatsApp dan chat admin '+admin+' pada menu berbagi.');
   }else{
    downloadBlob(invoice,`${orderId}-nota-pw-music.png`);downloadBlob(proofFile,`${orderId}-bukti-pembayaran.${proofFile.type.split('/')[1]||'jpg'}`);
    window.open(`https://wa.me/${adminPhone}?text=${encodeURIComponent(message+'\n\nLampirkan gambar nota dan bukti pembayaran yang sudah diunduh.')}`,'_blank','noopener');
    toast('Nota dan bukti pembayaran diunduh. Lampirkan keduanya di WhatsApp admin.');
   }
  }catch(err){downloadBlob(invoice,`${orderId}-nota-pw-music.png`);window.open(`https://wa.me/${adminPhone}?text=${encodeURIComponent(message+'\n\nLampirkan nota dan bukti pembayaran.')}`,'_blank','noopener');toast('Nota diunduh. Silakan lampirkan nota dan bukti di WhatsApp.');}
 };
}
function downloadBlob(blob,name){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
async function createPWInvoice(data){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');canvas.width=1000;canvas.height=1420;
 ctx.fillStyle='#101014';ctx.fillRect(0,0,1000,1420);ctx.fillStyle='#d8b64a';ctx.fillRect(0,0,1000,16);
 ctx.fillStyle='#fff';ctx.font='bold 48px Arial';ctx.fillText('PW MUSIC',70,105);ctx.fillStyle='#d8b64a';ctx.font='24px Arial';ctx.fillText('NOTA PEMESANAN & PEMBAYARAN',70,150);
 try{const logo=new Image();logo.src='assets/pw-music-logo.webp';await new Promise((res,rej)=>{logo.onload=res;logo.onerror=rej});ctx.save();ctx.beginPath();ctx.arc(865,100,62,0,Math.PI*2);ctx.clip();ctx.drawImage(logo,803,38,124,124);ctx.restore()}catch(e){}
 ctx.strokeStyle='#d8b64a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(70,190);ctx.lineTo(930,190);ctx.stroke();
 const line=(label,value,y)=>{ctx.fillStyle='#aaa';ctx.font='22px Arial';ctx.fillText(label,70,y);ctx.fillStyle='#fff';ctx.font='bold 24px Arial';ctx.fillText(String(value||'-').slice(0,52),360,y)};
 line('Nomor Nota',data.orderId,250);line('Admin Pelayanan',data.admin,300);line('Sumber Informasi',data.source,350);line('Nama Customer',data.client,400);line('WhatsApp',data.phone,450);line('Deadline',data.deadline,500);line('Metode Pembayaran',data.payment,550);
 ctx.fillStyle='#d8b64a';ctx.font='bold 24px Arial';ctx.fillText('RINCIAN PESANAN',70,625);ctx.fillStyle='#fff';ctx.font='20px Arial';let y=675;
 data.items.forEach((it,i)=>{ctx.fillText(`${i+1}. ${it.name}  x${it.qty}`,75,y);ctx.textAlign='right';ctx.fillText(fmt(it.price*it.qty),925,y);ctx.textAlign='left';y+=42});
 y=Math.max(y+25,790);ctx.strokeStyle='#555';ctx.beginPath();ctx.moveTo(70,y);ctx.lineTo(930,y);ctx.stroke();y+=55;
 const amount=(label,value,highlight=false)=>{ctx.fillStyle=highlight?'#f1d16a':'#ccc';ctx.font=highlight?'bold 30px Arial':'24px Arial';ctx.fillText(label,75,y);ctx.textAlign='right';ctx.fillText(fmt(value),925,y);ctx.textAlign='left';y+=58};
 amount('TOTAL PESANAN',data.total);amount('DP 50% WAJIB',data.dp,true);amount('SISA PELUNASAN',data.remaining,true);
 ctx.fillStyle='#d8b64a';ctx.font='bold 22px Arial';ctx.fillText('KETERANGAN CUSTOMER',70,y+12);ctx.fillStyle='#fff';ctx.font='20px Arial';const words=String(data.note||'-').split(' ');let row='',yy=y+55;words.forEach(w=>{const test=row?row+' '+w:w;if(ctx.measureText(test).width>850){ctx.fillText(row,75,yy);row=w;yy+=30}else row=test});if(row)ctx.fillText(row,75,yy);
 ctx.fillStyle='#aaa';ctx.font='18px Arial';ctx.fillText('Terima kasih telah mempercayakan kebutuhan musik Anda kepada PW MUSIC.',70,1330);ctx.fillStyle='#d8b64a';ctx.fillText('Pesanan diproses setelah DP diterima dan diverifikasi admin.',70,1365);
 return await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
}
function estimateCart(){let days=2;cart.forEach(x=>{let p=products.find(p=>p.id===x.id);if(p.cat==='Inisial Remix')days=Math.max(days,2);else if(p.cat==='AVE Player')days=Math.max(days,4);else if(p.cat==='Paket Bundling')days=Math.max(days,6);else if(p.cat==='Mastering')days=Math.max(days,2);else days=Math.max(days,5)});return `sekitar ${days} hari kerja (dapat berubah sesuai antrean & revisi)`}
function showWish(){let arr=products.filter(p=>wishes.includes(p.id));document.getElementById('modalContent').innerHTML=`<h2>♡ Jasa Favorit</h2>${arr.length?'<div class="product-grid" style="grid-template-columns:repeat(2,1fr)">'+arr.map(p=>card(p)).join('')+'</div>':'<div class="empty">Belum ada jasa favorit.</div>'}`;document.getElementById('modal').classList.add('show');document.getElementById('modal').setAttribute('aria-hidden','false');document.body.classList.add('dialog-open')}

async function renderReviews(){let data=[{name:'PW MUSIC',rating:5,body:'Terima kasih telah mempercayakan kebutuhan musik Anda kepada PW MUSIC.'}];document.getElementById('reviewList').innerHTML=data.slice(0,8).map(r=>`<article class="review-card"><div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><b>${escapeText(r.name)}</b><p>${escapeText(r.body||r.text)}</p><small>${r.created_at||r.date||'Ulasan pelanggan'}</small></article>`).join('')}
function escapeText(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

function initSearch(){let inp=document.getElementById('searchInput'),box=document.getElementById('suggestions');inp.oninput=()=>{renderProducts();let q=inp.value.toLowerCase();let found=q?products.filter(p=>(p.name+p.cat).toLowerCase().includes(q)).slice(0,6):[];box.innerHTML=found.map(p=>`<div onclick="document.getElementById('searchInput').value='${p.name.replace(/'/g,"\\'")}';renderProducts();document.getElementById('suggestions').classList.remove('show')">${p.name}<small> — ${fmt(p.price)}</small></div>`).join('');box.classList.toggle('show',!!found.length)};document.getElementById('searchBtn').onclick=()=>{renderProducts();box.classList.remove('show');document.getElementById('produk').scrollIntoView({behavior:'smooth'})}}
renderReviews();

document.getElementById('cartBtn').onclick=openCart;document.getElementById('mobileCart').onclick=openCart;document.getElementById('wishlistBtn').onclick=showWish;document.getElementById('mobileWish').onclick=showWish;document.getElementById('overlay').onclick=closeCart;document.querySelectorAll('[data-close]').forEach(x=>x.onclick=closeCart);document.querySelector('[data-modal-close]').onclick=closeModal;document.getElementById('modal').onclick=e=>{if(e.target.id==='modal')closeModal()};document.getElementById('checkoutBtn').onclick=openCheckout;document.getElementById('priceRange').oninput=e=>{maxPrice=+e.target.value;document.getElementById('priceLabel').textContent=fmt(maxPrice);renderProducts()};document.getElementById('resetFilter').onclick=()=>{maxPrice=1000000;activeCat='Semua';document.getElementById('priceRange').value=1000000;document.getElementById('priceLabel').textContent=fmt(maxPrice);renderChips();renderProducts()};document.getElementById('sortSelect').onchange=renderProducts;document.getElementById('applyVoucher').onclick=()=>{let v=document.getElementById('voucherInput').value.trim().toUpperCase();if(v==='PW25'){voucher=.25;voucherCode='PW25';toast('Voucher PW25 berhasil dipakai!')}else if(v==='PW10'){voucher=.10;voucherCode='PW10';toast('Voucher PW10 berhasil dipakai!')}else{voucher=0;voucherCode='';toast('Kode voucher tidak valid')}calc()};document.getElementById('heroWA').onclick=()=>window.open(`https://wa.me/${WA}?text=${encodeURIComponent('Halo PW MUSIC, saya ingin konsultasi jasa remix.')}`,'_blank');document.getElementById('footerWA').onclick=e=>{e.preventDefault();window.open(`https://wa.me/${WA}`,'_blank')};
const clearSearch=document.getElementById('clearSearch');if(clearSearch)clearSearch.onclick=()=>{document.getElementById('searchInput').value='';activeCat='Semua';maxPrice=1000000;document.getElementById('priceRange').value=maxPrice;document.getElementById('priceLabel').textContent=fmt(maxPrice);renderChips();renderProducts();document.getElementById('searchInput').focus()};
const backToTop=document.getElementById('backToTop');if(backToTop){backToTop.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});window.addEventListener('scroll',()=>backToTop.classList.toggle('visible',window.scrollY>500),{passive:true})}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeModal()}});
renderCategories();renderChips();renderProducts();document.getElementById('flashGrid').innerHTML=products.filter(p=>p.old||p.cat==='Paket Bundling'||p.cat==='Inisial Remix').slice(0,5).map(p=>card(p,true)).join('');updateCart();initSearch();

// PW MUSIC V4: rotating promo messages and studio showcase carousel.
(()=>{
 const promo=document.getElementById('topbarMessage');
 const messages=['✦ PW MUSIC STUDIO — Sound lebih hidup, karakter lebih kuat.','🎧 REMIX • MIXING • MASTERING — Satu tempat untuk kebutuhan musik Anda.','✨ Punya referensi lagu? Konsultasikan style remix yang Anda inginkan.','⚡ Proses pemesanan mudah — pilih layanan, isi detail, lanjut WhatsApp.'];
 let promoIndex=0;
 if(promo){setInterval(()=>{promoIndex=(promoIndex+1)%messages.length;promo.textContent=messages[promoIndex];promo.style.animation='none';void promo.offsetWidth;promo.style.animation='promoTextIn .65s ease both'},4200)}
 const slider=document.getElementById('studioSlider');
 if(!slider)return;
 const slides=[...slider.querySelectorAll('.studio-slide')],dots=[...slider.querySelectorAll('.studio-dots button')];
 let active=0,timer;
 const show=(index)=>{active=(index+slides.length)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle('active',i===active));dots.forEach((dot,i)=>dot.classList.toggle('active',i===active))};
 const restart=()=>{clearInterval(timer);timer=setInterval(()=>show(active+1),6000)};
 document.getElementById('studioPrev')?.addEventListener('click',()=>{show(active-1);restart()});
 document.getElementById('studioNext')?.addEventListener('click',()=>{show(active+1);restart()});
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);restart()}));
 slider.addEventListener('mouseenter',()=>clearInterval(timer));slider.addEventListener('mouseleave',restart);
 slider.addEventListener('focusin',()=>clearInterval(timer));slider.addEventListener('focusout',restart);
 restart();
})();


// PW MUSIC V5.1 — Custom project WhatsApp order + daily free spin promotion.
(()=>{
 const customForm=document.getElementById('customProjectForm');
 if(customForm){customForm.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(customForm);const rupiah=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(n)||0);const msg=`Halo PW MUSIC, saya ingin mengajukan CUSTOM PROJECT.\n\nNama: ${f.get('name')}\nWhatsApp: ${f.get('phone')}\nJenis Project: ${f.get('type')}\nAnggaran: ${rupiah(f.get('budget'))}\nDeadline: ${f.get('deadline')}\n\nDeskripsi:\n${f.get('brief')}\n\nReferensi: ${f.get('reference')||'-'}\n\nMohon info estimasi biaya dan proses pengerjaan. Terima kasih.`;window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,'_blank','noopener');});}
 const spinBtn=document.getElementById('spinButton'),wheel=document.getElementById('spinWheel'),status=document.getElementById('spinStatus'),result=document.getElementById('spinResult');
 if(!spinBtn||!wheel||!status||!result)return;
 const today=()=>new Date().toLocaleDateString('en-CA');
 const storageKey='pw_music_daily_spin_v1';let saved=null;
 const fmtIDR=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
 const getStylePool=()=>products.filter(p=>!['Paket Bundling'].includes(p.cat));
 function showSaved(){if(saved&&saved.date===today()&&saved.prize){spinBtn.disabled=true;spinBtn.textContent='SUDAH SPIN HARI INI';status.textContent='Kesempatan gratis hari ini sudah digunakan.';renderPrize(saved.prize)}}
 function renderPrize(prize){
  result.hidden=false;
  result.innerHTML=`<b>🎉 SELAMAT! KAMU MENDAPATKAN</b><h3>${prize.name}</h3><p>Harga normal: <s>${fmtIDR(prize.price)}</s></p><div class="spin-discount">DISKON ${prize.discount}%</div><strong class="spin-final-price">${fmtIDR(prize.finalPrice)}</strong><small>Promo berlaku hari ini untuk style yang terpilih.</small><button type="button" id="claimSpinPrize" class="big-add">Klaim Promo via WhatsApp</button>`;
  document.getElementById('claimSpinPrize').onclick=()=>{
   const msg=`Halo PW MUSIC! Saya ingin klaim hadiah Spin Gratis.\n\nStyle: ${prize.name}\nHarga normal: ${fmtIDR(prize.price)}\nDiskon: ${prize.discount}%\nHarga spesial: ${fmtIDR(prize.finalPrice)}\nKode promo: SPIN${prize.discount}\n\nMohon bantu proses pemesanan style ini. Terima kasih.`;
   window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,'_blank','noopener');
  };
 }
 showSaved();
 
 spinBtn.addEventListener('click',async()=>{if(spinBtn.disabled)return;spinBtn.disabled=true;status.textContent='Memutar promo...';result.hidden=true;const pool=getStylePool();const chosen=pool[Math.floor(Math.random()*pool.length)];const discount=[10,15,20][Math.floor(Math.random()*3)];const prize={name:chosen.name,price:chosen.price,discount,finalPrice:Math.round(chosen.price*(100-discount)/100)};wheel.classList.remove('spinning');void wheel.offsetWidth;wheel.classList.add('spinning');wheel.style.setProperty('--spin-turns',6);setTimeout(()=>{saved={date:today(),prize};try{localStorage.setItem(storageKey,JSON.stringify(saved))}catch(e){}status.textContent='Promo siap diklaim melalui WhatsApp.';spinBtn.textContent='HADIAH DIDAPAT';renderPrize(prize)},4200)});
})();
