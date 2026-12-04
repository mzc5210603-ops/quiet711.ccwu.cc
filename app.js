/* MOMENTO */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var KEY='momento_events';
var events;
try{events=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){events=[]}
function save(){localStorage.setItem(KEY,JSON.stringify(events))}
function tick(){
  var d=new Date();
  $('#nowTime').textContent=[d.getHours(),d.getMinutes(),d.getSeconds()].map(function(x){return x<10?'0'+x:x}).join(':');
  var wk=['星期日','星期一','星期二','星期三','星期四','星期五','星期六'][d.getDay()];
  $('#nowDate').textContent=d.getFullYear()+' / '+(d.getMonth()+1)+' / '+d.getDate()+' · '+wk;
}
function render(){
  var box=$('#events');
  if(!events.length){box.innerHTML='<div class="empty-main">还没有倒计时，添加一个吧</div>';return}
  var today=new Date();today.setHours(0,0,0,0);
  box.innerHTML=events.map(function(e,i){
    var target=new Date(e.date+'T00:00:00');
    var days=Math.round((target-today)/86400000);
    var past=days<0;
    return '<div class="ev '+(past?'past':'')+'"><div><div class="ev-name">'+escapeHtml(e.name)+'</div><div class="ev-date">'+e.date+'</div></div><div class="ev-days"><b>'+(past?Math.abs(days):days)+'</b><span>'+(past?'天前已过':'天后')+'</span></div><button class="ev-del" data-i="'+i+'">×</button></div>';
  }).join('');
  Array.prototype.forEach.call(box.querySelectorAll('.ev-del'),function(b){
    b.addEventListener('click',function(){events.splice(+b.getAttribute('data-i'),1);save();render()});
  });
}
function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
$('#addBtn').addEventListener('click',function(){
  var name=$('#evName').value.trim(),date=$('#evDate').value;
  if(!name||!date){alert('请填写名称并选择日期');return}
  events.push({name:name,date:date});save();render();
  $('#evName').value='';$('#evDate').value='';
});
tick();setInterval(tick,1000);render();
})();
