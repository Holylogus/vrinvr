const field=id=>document.getElementById(id);
const type=new URLSearchParams(location.search).get('tipus');
if(['privat','rendezveny','ceges'].includes(type)) field('type').value=type;
const date=field('date');
const uncertain=field('date-uncertain');
function syncDate(){
  if(!uncertain) return;
  date.disabled=uncertain.checked;
  date.required=!uncertain.checked;
}
if(uncertain){
  uncertain.addEventListener('change',syncDate);
  window.addEventListener('pageshow',syncDate);
  syncDate();
}
if(location.hash==='#kiszallitas') field('kiszallitas').open=true;
field('request').addEventListener('submit',e=>{
e.preventDefault();
const message=['Szia VRinVR!','','Ajánlatot szeretnék kérni az alábbi eseményre:','Típus: '+field('type').selectedOptions[0].textContent,'Dátum: '+(uncertain?.checked?'Még nincs fix időpont':date.value),'Játékosok száma: '+field('guests').value,'Helyszín: '+field('place').value,'Egyéb részletek: '+field('notes').value].join('\n');
location.href='mailto:vrinvrmobil@gmail.com?subject='+encodeURIComponent('VRinVR ajánlatkérés')+'&body='+encodeURIComponent(message);
});
