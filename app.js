function save(name,text,type){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type}));a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},1000)}
var $=function(i){return document.getElementById(i)};
var own=[];try{own=JSON.parse(localStorage.getItem('watpl')||'[]');if(!Array.isArray(own))own=[]}catch(e){own=[]}
function list(){return Core.TEMPLATES[$('lang').value].concat(own)}
function fill(){$('tpl').textContent='';list().forEach(function(t,i){var o=document.createElement('option');o.value=i;o.textContent=t[0];$('tpl').appendChild(o)})}
function store(){try{localStorage.setItem('watpl',JSON.stringify(own))}catch(e){}}
function go(){
 var P=Core.phone($('cc').value,$('ph').value),u=Core.link(P.value,$('msg').value);
 $('err').textContent=P.error;$('count').textContent=$('msg').value.length+' characters';
 if(!u){$('lnk').value='';$('qr').innerHTML='<div style="width:200px;height:200px;display:flex;align-items:center;justify-content:center;color:#888">Enter your number</div>';$('html').value='';$('tst').removeAttribute('href');return}
 $('lnk').value=u;$('tst').href=u;
 try{var q=qrcode(0,'M');q.addData(u);q.make();$('qr').innerHTML=q.createSvgTag({cellSize:5,margin:0,scalable:true});var s=$('qr').querySelector('svg');s.style.width='200px';s.style.height='200px'}catch(e){$('qr').textContent='The message is too long for a QR code. Shorten it.'}
 $('html').value=Core.button(u);
}
function pick(){var t=list()[$('tpl').value];if(t)$('msg').value=t[1];go()}
$('lang').onchange=function(){fill();pick()};$('tpl').onchange=pick;
$('saveTpl').onclick=function(){var name=$('tname').value.trim();if(!name||!$('msg').value)return;own=own.filter(function(t){return t[0]!==name});own.push([name,$('msg').value]);store();fill();$('tpl').value=list().length-1;$('tname').value=''};
$('delTpl').onclick=function(){var i=$('tpl').value-Core.TEMPLATES[$('lang').value].length;if(i<0)return;own.splice(i,1);store();fill();pick()};
['cc','ph','msg'].forEach(function(i){$(i).addEventListener('input',go)});
function cp(id,b,l){var v=$(id).value;if(!v)return;if(navigator.clipboard)navigator.clipboard.writeText(v).then(function(){$(b).textContent='Copied'},function(){$(id).select()});setTimeout(function(){$(b).textContent=l},1500)}
$('cp').onclick=function(){cp('lnk','cp','Copy link')};$('cph').onclick=function(){cp('html','cph','Copy HTML')};
$('dl').onclick=function(){var s=$('qr').querySelector('svg');if(!s||!$('lnk').value)return;var x=new XMLSerializer().serializeToString(s),img=new Image();img.onload=function(){var c=document.createElement('canvas');c.width=c.height=800;var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,800,800);g.drawImage(img,40,40,720,720);var a=document.createElement('a');a.download='whatsapp-qr.png';a.href=c.toDataURL('image/png');a.click()};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x)};
$('svg').onclick=function(){if($('lnk').value&&$('qr').querySelector('svg'))save('whatsapp-qr.svg',new XMLSerializer().serializeToString($('qr').querySelector('svg')),'image/svg+xml')};
fill();pick();
