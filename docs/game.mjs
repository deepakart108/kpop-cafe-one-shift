import {shifts,moves,settle,opening} from './rules.mjs';
const view=document.getElementById('view'), art=document.getElementById('art');
const tabs=Array.from(document.querySelectorAll('[data-shift]'));
const won=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'KRW',currencyDisplay:'narrowSymbol',maximumFractionDigits:0}).format(n);
let shiftKey='rush', moveKey=null, compare=false;
const row=(label,value,cls='')=>`<div class="${cls}"><dt>${label}</dt><dd>${value}</dd></div>`;
const reasons={
 rush:{seats:'The kitchen had room to make more drinks. Adding seats gave eight more fans somewhere to sit.',offer:'The offer drew a bigger crowd, but you couldn’t seat any more guests. You discounted orders you would have sold anyway.'},
 quiet:{seats:'There were eight empty seats before you added more. An extra chair didn’t bring in an extra order.',offer:'The offer brought people in while both the café and kitchen had room. Even after discounts, those extra orders more than paid for the promotion.'}
};
function render(target){
 const s=shifts[shiftKey];const closed=Boolean(moveKey);
 art.src=closed?'./close.webp':'./open.webp';
 art.style.objectPosition=closed?'center 40%':'center';
 tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.shift===shiftKey)));
 if(!closed){
  view.innerHTML=`<p class="eyebrow">${s.time} · ${won(opening)} OPENING CASH</p><h2 tabindex="-1">${s.name}</h2>
  <p class="lede">${s.scene}</p><dl class="clues">
  <div><dt>Seats open</dt><dd>${s.seats}</dd></div><div><dt>Guests expected</dt><dd>${s.guests}</dd></div><div><dt>Kitchen limit</dt><dd>${s.kitchen}</dd></div></dl>
  <p class="lede">${s.detail}</p><p class="goal">Which move leaves you with more cash at closing?</p>
  <div class="choices"><button class="choice" data-move="seats"><b>Buy more seats</b><span>${won(moves.seats.cost)}</span><small>Add eight places for this shift.</small></button>
  <button class="choice" data-move="offer"><b>Fill empty seats</b><span>${won(moves.offer.cost)}</span><small>Draw ten more guests. Give them and up to eight regulars ${won(1500)} off.</small></button></div>`;
 }else{
  const title=moveKey==='seats'?'Bought more seats':'Ran the drink offer';
  const r=settle(s,moves[moveKey]),a=settle(s,moves[moveKey==='seats'?'offer':'seats']);
  const diff=r.end-a.end;
  view.innerHTML=`<p class="eyebrow">CLOSED · ${s.name.toUpperCase()}</p><h2 tabindex="-1">${title}</h2>
  <p class="explain">${reasons[shiftKey][moveKey]}</p>
  <section class="ticket" aria-label="Closing receipt"><p class="label">CLOSING RECEIPT</p><dl>
  ${row('Orders served',r.served)}${row('Orders missed',r.missed)}
  ${row('Shift operating profit',won(r.profit))}${row('Cash spent on your move',won(r.spent))}
  ${row('Ending cash',won(r.end),'total')}</dl>
  <details><summary>How the receipt adds up</summary><dl>${row('Opening cash',won(opening))}${row('Sales after discounts',won(r.sales))}${row('Orders discounted',r.discounted)}${row('Drink costs',won(r.supply))}${row('Shift overhead',won(r.overhead))}${row('Promotion (in profit)',won(r.promo))}${row('Seat purchase (cash only)',won(r.equipment))}</dl><p>Ending cash = opening cash + operating profit − seat purchase. Any promotion is already in operating profit.</p></details></section>
  <button class="choice" data-action="compare" aria-expanded="${compare}" aria-controls="comparison">${compare?'Hide the other move':'What if I picked the other move?'}</button>
  <p id="comparison" class="compare" ${compare?'':'hidden'}>The other move serves ${a.served} and leaves ${won(a.end)}. Your move leaves ${won(Math.abs(diff))} ${diff>=0?'more':'less'} cash.</p>
  <div class="actions"><button data-action="replay">Replay shift</button><button data-action="next">${shiftKey==='rush'?'Play quiet afternoon':'Play encore rush'}</button></div>`;
 }
 if(target==='heading')view.querySelector('h2').focus();
 if(target==='compare')view.querySelector('[data-action="compare"]').focus();
}
function switchShift(key){shiftKey=key;moveKey=null;compare=false;render('heading');}
tabs.forEach(b=>b.addEventListener('click',()=>{if(b.dataset.shift!==shiftKey)switchShift(b.dataset.shift);}));
view.addEventListener('click',e=>{
 const b=e.target.closest('button'); if(!b)return;
 if(b.dataset.move){moveKey=b.dataset.move;render('heading');return;}
 switch(b.dataset.action){
 case 'replay':switchShift(shiftKey);break;
 case 'next':switchShift(shiftKey==='rush'?'quiet':'rush');break;
 case 'compare':compare=!compare;const comparison=document.getElementById('comparison');comparison.hidden=!compare;b.setAttribute('aria-expanded',String(compare));b.textContent=compare?'Hide the other move':'What if I picked the other move?';break;
 }
});
render();
