class App {
 static countdownTimer=null;static countdownMarkup=null;
 static async init(){await DB.init();UI.renderAll();Admin.init();Ceremony.init();this.router();this.countdown();
  window.addEventListener('hashchange',()=>this.router());document.getElementById('menu-toggle').onclick=()=>document.getElementById('main-nav').classList.toggle('open');
  document.getElementById('player-search').addEventListener('input',()=>UI.renderParticipants());document.getElementById('filter-clube-part').addEventListener('change',()=>UI.renderParticipants());
  ['winner-category','winner-club','winner-person'].forEach(id=>document.getElementById(id)?.addEventListener('change',()=>UI.renderWinners()));
  document.querySelectorAll('[data-close-modal]').forEach(e=>e.addEventListener('click',()=>UI.closeModal()));
  if(DB.remote){setInterval(async()=>{if(!DB.admin){await DB.loadRemote();UI.renderAll()}},20000)}
 }
 static router(){const hash=(location.hash||'#home').slice(1),view=document.getElementById('view-'+hash);document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));(view||document.getElementById('view-home')).classList.add('active');document.querySelectorAll('#main-nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+hash));document.getElementById('main-nav').classList.remove('open');if(['participantes','categorias','clubes','museu','hall'].includes(hash))UI.renderAll()}
 static countdown(){if(this.countdownTimer)clearInterval(this.countdownTimer);const box=document.getElementById('countdown');if(!this.countdownMarkup)this.countdownMarkup=box.innerHTML;box.innerHTML=this.countdownMarkup;const tick=()=>{const box=document.getElementById('countdown');if(!DB.ceremonyDate){box.innerHTML='<p class="countdown-live">Data a definir</p>';return}const date=new Date(DB.ceremonyDate).getTime(),dist=date-Date.now();if(isNaN(date)){box.innerHTML='<p class="countdown-live">Data a definir</p>';return}if(dist<=0){box.innerHTML='<p class="countdown-live">A cerimônia chegou!</p>';return}const vals=[Math.floor(dist/86400000),Math.floor(dist%86400000/3600000),Math.floor(dist%3600000/60000),Math.floor(dist%60000/1000)];['cd-days','cd-hours','cd-mins','cd-secs'].forEach((id,i)=>document.getElementById(id).textContent=String(vals[i]).padStart(2,'0'))};tick();this.countdownTimer=setInterval(tick,1000);return this.countdownTimer}
}
document.addEventListener('DOMContentLoaded',()=>App.init());
