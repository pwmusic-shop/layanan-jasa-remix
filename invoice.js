const $=id=>document.getElementById(id);let blob=null,filename='nota-pw-music.png',payload=null;
const admin='62895368416228';
$('date').value=new Date().toISOString().slice(0,10);
$('code').value='PWM-'+new Date().toISOString().slice(0,10).replaceAll('-','')+'-'+String(Math.floor(Math.random()*900)+100);
const rupiah=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
function draw(){
 const total=Number($('total').value);if(!Number.isFinite(total)||total<=0){alert('Masukkan harga final yang valid.');return}
 const dp=Math.ceil(total*.5),balance=total-dp;
 payload={code:$('code').value||'PWM-'+Date.now(),date:$('date').value,name:$('name').value||'-',phone:$('phone').value||'-',service:$('service').value,detail:$('detail').value||'-',total,dp,balance,note:$('note').value||'-'};
 const c=document.createElement('canvas');c.width=1000;c.height=1320;const x=c.getContext('2d');
 x.fillStyle='#111116';x.fillRect(0,0,1000,1320);x.fillStyle='#f5c542';x.fillRect(0,0,1000,18);
 x.textAlign='center';x.fillStyle='#f5c542';x.font='bold 68px Arial';x.fillText('PW MUSIC',500,125);
 x.fillStyle='#fff';x.font='bold 30px Arial';x.fillText('INVOICE / NOTA PEMESANAN',500,180);
 x.fillStyle='#aaa';x.font='22px Arial';x.fillText('JASA PRODUKSI MUSIK DIGITAL',500,220);
 x.strokeStyle='#555';x.lineWidth=2;x.beginPath();x.moveTo(70,260);x.lineTo(930,260);x.stroke();
 function line(label,value,y){x.textAlign='left';x.fillStyle='#aaa';x.font='22px Arial';x.fillText(label,80,y);x.textAlign='right';x.fillStyle='#fff';x.font='bold 23px Arial';x.fillText(String(value),920,y)}
 line('NO. INVOICE',payload.code,315);line('TANGGAL',payload.date,365);
 x.textAlign='left';x.fillStyle='#f5c542';x.font='bold 25px Arial';x.fillText('INFORMASI PELANGGAN',80,445);
 line('Nama',payload.name,495);line('WhatsApp',payload.phone,545);
 x.fillStyle='#f5c542';x.textAlign='left';x.font='bold 25px Arial';x.fillText('DETAIL PESANAN',80,625);
 line('Layanan',payload.service,680);line('Judul / Detail',payload.detail.slice(0,48),730);
 x.strokeStyle='#555';x.beginPath();x.moveTo(70,780);x.lineTo(930,780);x.stroke();
 x.textAlign='left';x.fillStyle='#aaa';x.font='24px Arial';x.fillText('TOTAL PEMBAYARAN',80,850);
 x.textAlign='right';x.fillStyle='#f5c542';x.font='bold 46px Arial';x.fillText(rupiah(total),920,855);
 x.fillStyle='#25252c';x.fillRect(70,900,860,220);
 x.textAlign='left';x.fillStyle='#fff';x.font='bold 28px Arial';x.fillText('DP WAJIB 50%',105,965);
 x.textAlign='right';x.fillStyle='#71e39b';x.font='bold 40px Arial';x.fillText(rupiah(dp),895,970);
 x.textAlign='left';x.fillStyle='#ccc';x.font='25px Arial';x.fillText('Sisa pelunasan',105,1040);
 x.textAlign='right';x.fillStyle='#fff';x.font='bold 28px Arial';x.fillText(rupiah(balance),895,1040);
 x.textAlign='center';x.fillStyle='#f5c542';x.font='bold 25px Arial';x.fillText('PENGERJAAN DIMULAI SETELAH DP DITERIMA',500,1185);
 x.fillStyle='#aaa';x.font='20px Arial';x.fillText('Terima kasih telah mempercayakan kebutuhan musik Anda kepada PW MUSIC',500,1240);
 x.fillStyle='#f5c542';x.fillText('WhatsApp Admin: 0895368416228',500,1280);
 c.toBlob(b=>{blob=b;$('preview').src=URL.createObjectURL(b);$('download').disabled=false;$('share').disabled=false;$('waAdmin').disabled=false;$('waClient').disabled=false});
 filename=payload.code+'.png';
}
function message(){return `Halo, berikut nota PW MUSIC.\\nKode: ${payload.code}\\nNama: ${payload.name}\\nLayanan: ${payload.service}\\nDetail: ${payload.detail}\\nTotal: ${rupiah(payload.total)}\\nDP wajib 50%: ${rupiah(payload.dp)}\\nSisa pelunasan: ${rupiah(payload.balance)}\\n\\nPengerjaan dimulai setelah DP diterima dan dikonfirmasi admin.`}
function openWA(number){if(!payload)return;window.open('https://wa.me/'+number+'?text='+encodeURIComponent(message()),'_blank','noopener')}
$('make').onclick=draw;
$('download').onclick=()=>{if(!blob)return;const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();URL.revokeObjectURL(a.href)};
$('share').onclick=async()=>{if(!blob)return;const file=new File([blob],filename,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Nota PW MUSIC',text:message()})}catch(e){}}else{$('download').click();alert('Gambar nota diunduh. Lampirkan PNG tersebut di WhatsApp admin dan pelanggan.') }};
$('waAdmin').onclick=()=>openWA(admin);
$('waClient').onclick=()=>{const n=($('phone').value||'').replace(/\D/g,'').replace(/^0/,'62');if(!n){alert('Isi nomor WhatsApp pelanggan.');return}openWA(n)};
draw();